import type { AccountOption } from "../../entities/User";
import { httpClient } from "../httpClient";

export type AccountOptionContext =
  | "SERVICE_ORDER_ASSIGNEE"
  | "ASSET_RESPONSIBLE";

export async function getOptions(context: AccountOptionContext) {
  const { data } = await httpClient.get<AccountOption[]>("/accounts/options", {
    params: { context },
  });
  return data;
}
