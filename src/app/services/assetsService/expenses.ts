import type {
  AssetExpense,
  ExpenseCategoryValue,
} from "../../entities/AssetCosts";
import { httpClient } from "../httpClient";

export async function getExpenses({
  assetId,
  ...filters
}: {
  assetId: string;
  category?: ExpenseCategoryValue;
  startDate?: string;
  endDate?: string;
}) {
  const params: Record<string, unknown> = { ...filters };
  Object.keys(params).forEach((key) => {
    if (params[key] === undefined || params[key] === "") delete params[key];
  });

  const { data } = await httpClient.get<AssetExpense[]>(
    `/assets/${assetId}/expenses`,
    { params },
  );

  return data;
}

export interface CreateExpenseParams {
  assetId: string;
  category: ExpenseCategoryValue;
  amount: number;
  incurredAt: string;
  description?: string;
  dueDate?: string;
  supplier?: string;
  documentNumber?: string;
}

export async function createExpense({
  assetId,
  ...params
}: CreateExpenseParams) {
  const { data } = await httpClient.post<AssetExpense>(
    `/assets/${assetId}/expenses`,
    params,
  );

  return data;
}

export interface UpdateExpenseParams
  extends Partial<Omit<CreateExpenseParams, "assetId">> {
  assetId: string;
  expenseId: string;
}

export async function updateExpense({
  assetId,
  expenseId,
  ...params
}: UpdateExpenseParams) {
  const { data } = await httpClient.patch<AssetExpense>(
    `/assets/${assetId}/expenses/${expenseId}`,
    params,
  );

  return data;
}

export async function removeExpense({
  assetId,
  expenseId,
}: {
  assetId: string;
  expenseId: string;
}) {
  const { data } = await httpClient.delete(
    `/assets/${assetId}/expenses/${expenseId}`,
  );

  return data;
}
