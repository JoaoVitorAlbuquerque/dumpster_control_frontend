# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Vite dev server
npm run build      # tsc -b && vite build  <- the real gate; run before declaring done
npm run typecheck  # tsc --noEmit
npm run lint       # eslint .
```

Dependencies are locked by `yarn.lock` (no `package-lock.json`), so use `yarn` to add
packages even though the scripts above are written as `npm run`. Lint a single file with
`npx eslint src/path/to/file.tsx`.

There is **no test runner** in this project (no vitest/jest, no `*.test.*` files). Do not
invent test commands. `npm run build` + `npm run lint` is the verification loop.

`npm run lint` reports a **pre-existing baseline of ~33 problems** (mostly
`no-explicit-any` in older pages like `RequestsMap`). Don't treat that count as a
regression you caused — check whether *your* files appear in the output.

Env vars (`.env`, see `.env.example`): `VITE_API_URL`, `VITE_MAPBOX_TOKEN`,
`VITE_APP_BASE_DOMAIN`, `VITE_TENANT_SLUG`.

## Context: this is one package of a monorepo

`../api` (NestJS + Prisma + BullMQ) is the backend, `../infra` is AWS CDK. Root CI only
builds/tests `api/` — the frontend is not covered by CI.

**The backend source is the authoritative API contract.** `api/docs/frontend-integration.md`
is the integration spec, but it has repeatedly drifted from the real code (missing required
fields, renamed fields, response shapes that don't match). Before implementing against an
endpoint, verify the real DTO/controller/service in `api/src/modules/<module>/` and the
Prisma model in `api/prisma/schema.prisma`. When the doc and the code disagree, follow the
code and flag the discrepancy.

Two gotchas that come from Prisma and bite repeatedly:

- `Decimal` columns (latitude/longitude) serialize to **strings** in JSON. Normalize at the
  service layer — see `app/utils/toCoordinate.ts`.
- Backend error messages are in **English**; user-facing copy is **PT-BR**. Map known cases
  rather than surfacing raw API text (see `app/utils/getAssetErrorMessage.ts`).

## Architecture

Layered, with a hard split between domain/data and presentation:

- `src/app/` — entities (API response types), services (HTTP), hooks (react-query), config,
  contexts, utils. No JSX.
- `src/view/` — pages, components, layouts. No direct `httpClient` calls; go through
  `app/services` + `app/hooks`.
- `src/Router/` — route table and `AuthGuard`.

### Service pattern

One directory per resource, one file per operation, re-exported through a barrel:

```
app/services/<resource>Service/
  getAll.ts  getById.ts  create.ts  update.ts  index.ts
```

Each op owns its `Params` interface and calls `httpClient`. `index.ts` exports a single
object (`export const assetsService = { getAll, create, ... }`). Follow this even for
one-off endpoints.

### Page + Controller pattern

Each page is `index.tsx` (JSX only) + `use<Page>Controller.ts` (state, mutations,
handlers, derived options). Sub-pieces live in `components/` and `modals/` beside the page,
each following the same split. Keep business logic out of `index.tsx`.

### Multi-tenancy

Every request carries `x-tenant` (+ `x-correlation-id`), injected by the `httpClient`
request interceptor. The slug is resolved from the **subdomain**
(`moreira-sales.example.com` → `moreira-sales`), falling back to `VITE_TENANT_SLUG` for
localhost/previews — see `app/utils/getTenantSlug.ts`. Public routes depend on this header
to identify the city, so never bypass `httpClient` for API calls.

The one deliberate exception: S3 attachment uploads use a **raw axios** instance because the
pre-signed PUT goes straight to S3 and must not carry `Authorization`/`x-tenant` (see
`app/hooks/useAssetAttachmentUpload.ts` — a 3-step flow: request URL → PUT to S3 → register).

### Auth / session

JWT access token + **rotating single-use refresh token** in localStorage. The response
interceptor in `app/services/httpClient.ts` handles 401 by refreshing through a *separate*
axios instance (avoids recursion) behind an `isRefreshing` mutex with a `pendingRequests`
queue, so concurrent 401s trigger exactly one refresh. It also toasts on 429.

Because the interceptor lives outside React, it signals failure via a
`SESSION_EXPIRED_EVENT` window event that `AuthContext` listens for. Keep that bridge
intact when touching either side. Role and `tenantId` come from decoding the JWT
(`app/utils/decodeAccessToken.ts`), not from an API call.

### RBAC

`ROLES` / `Role` in `app/config/roles.ts` (`SUPER_ADMIN`, `ADMIN`, `OPERATOR`, `USER`).
Access control has two halves that must be kept in sync:

- Routes: `<AuthGuard isPrivate roles={[ROLES.ADMIN]} />` groups in `Router/index.tsx`.
- Nav: `roles` on each item in `app/config/navigation.ts`, filtered by
  `getVisibleNavItems` (empty array = any authenticated role).

Adding a role-restricted screen means editing both.

`SUPER_ADMIN` is a wildcard on **both** halves (`AuthGuard` and `getVisibleNavItems`
short-circuit for it), so don't list it in `roles` unless a screen is *exclusively* its
own (e.g. `/tenants`). Route guard redirects are not 403 pages: a signed-in user hitting a
public (`isPrivate={false}`) route, or a role-forbidden route, is sent to `/admin`; a
signed-out user hitting a private route is sent to `/`.

### Two generations of domain

The codebase carries two overlapping flows. Don't mix them up or "consolidate" them
without being asked:

- **Legacy "requests"** (`requestsService`, `Request`, `AdminRequest`, `RequestsMap`,
  `Order`, `RequestSuccess`) — the original dumpster-rental flow. Its admin nav entries
  are currently commented out in `navigation.ts` but the routes are still registered.
- **Current "service orders" / assets / workflows / maintenances / tenants** — the
  generic multi-tenant model, plus the public citizen portal under `/portal/*`
  (`publicPortalService`, `Portal*` pages), which is unauthenticated and relies purely on
  the `x-tenant` header.

Commented-out nav items and routes are intentional parking, not dead code to delete.

Service-order routes: `/service-orders` (service catalog) → `/service-orders/:serviceId`
(board) and `/service-orders/:serviceId/list` (table), both children of
`ServiceOrdersWorkspacePage`, which owns the shared header and passes
`{ serviceId, assignedToId }` down via `<Outlet context>`. The OS detail lives at
`/service-orders/detail/:id` precisely so it doesn't collide with `:serviceId`.

The list view filters and paginates **on the server** (`startDate`/`endDate` as
`YYYY-MM-DD`, `assignedToId=null` = unassigned, `limit` ≤ 200) and exports PDFs via
`/service-orders/export/pdf` and `/today/pdf`. Those are `responseType: "blob"` calls, so a
400 arrives as JSON *inside a Blob* — use `getBlobErrorMessage`, not `getApiErrorMessage`.

### Data fetching

react-query v5. Hooks in `app/hooks` wrap a service op and return a friendly shape
(`{ services, isLoading }`). Conventions:

- Array `queryKey`s scoped by resource (`["service-orders", id]`); mutations
  `invalidateQueries` the resource key.
- `staleTime: Infinity` for stable reference data.
- For volatile data (e.g. asset availability) use `staleTime: 0, gcTime: 0`.
- The global `QueryClient` (`App.tsx`) defaults to `retry: false` and
  `refetchOnWindowFocus: false`; opt in per query when you want either.
- For polling, drive `refetchInterval` off the data and stop when done. Also return
  `isLoading: isFetching && !data` so polling doesn't flash the page into a spinner.

### Forms

react-hook-form + zod via `zodResolver`. Conventions:

- Edits send **only dirty fields** (`formState.dirtyFields`) as a PATCH.
- Number inputs are typed as `z.string().optional()` and converted manually at submit —
  `z.preprocess`/`z.coerce.number()` breaks the resolver's inferred types.
- **Modals must be mounted fresh per open** so `defaultValues` see loaded data:
  `{isOpen && <FormModal key={editing?.id ?? "new"} ... />}`. Without this, selects and
  inputs render empty when editing. For full-page forms, split into a gate component that
  waits for data plus a body that owns `useForm`.

### Address geocoding

For requests and service orders the client sends **only the typed address** — never
coordinates. The backend geocodes in the background; poll `geocodeStatus`
(`PENDING` → `DONE`/`FAILED`) and render via the shared `view/components/GeocodeStatusPanel`.
Maps only plot records the API already filtered to `geocodeStatus: DONE`.

## Conventions

- **No path aliases** — use relative imports (`../../app/services/...`).
- `verbatimModuleSyntax` is on: type-only imports **must** use `import type { X }`.
- TS is strict with `noUnusedLocals`/`noUnusedParameters` — dead variables fail the build.
- Styling is Tailwind v4 + the `cn()` helper (clsx + tailwind-merge). Radix primitives,
  `lucide-react` icons plus hand-rolled SVGs in `view/components/icons/`.
- Toasts via `react-hot-toast`; API errors normalized through `app/utils/getApiErrorMessage.ts`.
- **All UI copy is PT-BR.** Match it.
- **New screens must be responsive.** The established list pattern is a
  `hidden md:block` table plus a `md:hidden` stack of cards showing the same data.

### Tenant features

`TenantContext.hasFeature(key, fallback)` is a stub: the feature map is empty because no
public endpoint exposes tenant config yet, so every call returns its `fallback`. Don't
assume a flag can ever be `true` until that data source is wired in.

### Deployment

Vercel SPA (`vercel.json` rewrites everything to `/`); there is no server-side routing.

### Known naming quirks (do not "fix" casually — they're wired into the router)

- `Login/`, `ForgotPassword/`, `ResetPassword/` use **`indes.tsx`**, not `index.tsx`.
- `app/services/usersService.ts/` is a **directory** whose name ends in `.ts`.
