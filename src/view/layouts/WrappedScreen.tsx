import { Outlet, useLocation } from "react-router-dom";
import {
  authenticatedNavItems,
  getActiveNavPath,
  getVisibleNavItems,
  publicNavItems,
} from "../../app/config/navigation";
import { useAuth } from "../../app/hooks/useAuth";
import { usePublicTenant } from "../../app/hooks/usePublicTenant";
import logo from "../../assets/logo-urbanops.png";
import { MobileMenu } from "../components/MobileMenu";
import { NavigateLink } from "../components/NavigateLink";
import { UserMenu } from "../components/UserMenu";
import { UserIcon } from "../components/icons/UserIcon";

export function WrappedScreen() {
  const { signedIn, role } = useAuth();
  const { tenant } = usePublicTenant();
  const { pathname } = useLocation();

  const visibleNavItems = signedIn
    ? getVisibleNavItems(authenticatedNavItems, role)
    : publicNavItems;

  const activePath = getActiveNavPath(visibleNavItems, pathname);

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      <header className="w-full bg-white shadow-md">
        <div className="mx-auto flex w-full max-w-7xl min-w-0 items-center justify-between gap-4 px-4 py-3 md:px-8">
          <div className="flex shrink-0 items-center gap-3">
            {/*
              O PNG é quadrado e a arte ocupa só ~55% da altura, então ele
              aparentava ser menor que a logo da prefeitura mesmo com uma altura
              maior. A altura compensa a margem transparente e o `-my` devolve
              esse excedente ao layout, para o cabeçalho não crescer junto.
            */}
            <img
              src={logo}
              alt="UrbanOps"
              className="-my-2 h-16 shrink-0 object-contain select-none md:-my-3 md:h-25"
            />

            {/* A logo da prefeitura só entra nas telas de quem está logado. */}
            {signedIn && tenant?.logoUrl && (
              <>
                <span
                  aria-hidden
                  className="h-8 w-px shrink-0 bg-gray-300 md:h-12"
                />

                <img
                  src={tenant.logoUrl}
                  alt={tenant.displayName}
                  title={tenant.displayName}
                  className="h-9 shrink-0 object-contain select-none md:h-14"
                />
              </>
            )}
          </div>

          <nav className="hidden min-w-0 flex-1 flex-wrap items-center justify-center gap-2 xl:flex">
            {visibleNavItems.map((item) => (
              <NavigateLink
                key={item.to}
                icon={<item.icon />}
                linkTo={item.to}
                isActive={item.to === activePath}
              >
                {item.label}
              </NavigateLink>
            ))}
          </nav>

          <div className="hidden shrink-0 xl:flex">
            {!signedIn ? (
              <NavigateLink
                icon={<UserIcon />}
                linkTo="/login"
                isActive={pathname === "/login"}
              >
                Log-in
              </NavigateLink>
            ) : (
              <UserMenu />
            )}
          </div>

          <MobileMenu signedIn={signedIn} navItems={visibleNavItems} />
        </div>
      </header>

      <main className="flex-1 px-4 md:px-8 py-4">
        <Outlet />
      </main>

      <footer className="w-full bg-white px-4 py-3 text-center text-sm shadow-2xl">
        Developed by <span className="text-gray-800 font-bold">CodeLand</span> -
        Todos os direitos reservados®
      </footer>
    </div>
  );
}
