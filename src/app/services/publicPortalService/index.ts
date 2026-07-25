import { getServices } from "./getServices";
import { createServiceOrder } from "./createServiceOrder";
import { getServiceOrderByProtocol } from "./getServiceOrderByProtocol";
import { rateServiceOrder } from "./rateServiceOrder";

export const publicPortalService = {
  getServices,
  createServiceOrder,
  getServiceOrderByProtocol,
  rateServiceOrder,
};
