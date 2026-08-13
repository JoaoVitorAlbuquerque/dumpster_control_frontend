import { create } from "./create";
import { getById } from "./getById";
import { getDownloadUrl } from "./getDownloadUrl";
import { list } from "./list";
import { remove } from "./remove";

export type { ReportFilters } from "./list";

export const reportsService = {
  create,
  getById,
  getDownloadUrl,
  list,
  remove,
};
