import { create } from "./create";
import { getAll } from "./getAll";
import { getById } from "./getById";
import { getForMap } from "./getForMap";
import { getAnalytics } from "./getAnalytics";
import { getAbuseReport } from "./getAbuseReport";
import { exportAbuseReport } from "./exportAbuseReport";
import { assign } from "./assign";
import { assignAsset } from "./assignAsset";
import { removeAsset } from "./removeAsset";
import { transition } from "./transition";

export const serviceOrdersService = {
  create,
  getAll,
  getById,
  getForMap,
  getAnalytics,
  getAbuseReport,
  exportAbuseReport,
  assign,
  assignAsset,
  removeAsset,
  transition,
};
