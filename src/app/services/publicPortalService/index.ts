import { getServices } from "./getServices";
import { getTenant } from "./getTenant";
import { createServiceOrder } from "./createServiceOrder";
import { getServiceOrderByProtocol } from "./getServiceOrderByProtocol";
import { rateServiceOrder } from "./rateServiceOrder";

export const publicPortalService = {
  getServices,
  getTenant,
  createServiceOrder,
  getServiceOrderByProtocol,
  rateServiceOrder,
};
