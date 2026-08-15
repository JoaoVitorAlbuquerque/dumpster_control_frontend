import { useMemo } from "react";
import { useAccountOptions } from "./useAccountOptions";

/**
 * Resolve o nome de quem executou uma ação a partir do `actorAccountId` que os
 * eventos trazem. A API guarda só o id — não há relação com a conta no modelo —
 * então o join é feito no cliente contra a lista de staff (ADMIN + OPERATOR).
 * Contas desativadas não entram nessa lista: aí não há nome a exibir.
 */
export function useActorNames() {
  const { accounts } = useAccountOptions("ASSET_RESPONSIBLE");

  const namesById = useMemo(
    () => new Map(accounts.map((account) => [account.id, account.name])),
    [accounts],
  );

  function getActorName(actorAccountId?: string | null) {
    return actorAccountId ? (namesById.get(actorAccountId) ?? null) : null;
  }

  return { getActorName };
}
