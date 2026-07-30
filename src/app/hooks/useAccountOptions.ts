import { useQuery } from "@tanstack/react-query";
import {
  usersService,
} from "../services/usersService.ts";
import type { AccountOptionContext } from "../services/usersService.ts/getOptions";

export function useAccountOptions(context: AccountOptionContext) {
  const query = useQuery({
    queryKey: ["account-options", context],
    queryFn: () => usersService.getOptions(context),
    staleTime: 5 * 60 * 1000,
  });

  return {
    accounts: query.data ?? [],
    isLoading: query.isLoading,
  };
}
