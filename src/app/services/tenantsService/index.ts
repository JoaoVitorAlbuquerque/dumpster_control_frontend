import { getAll } from "./getAll";
import { getById } from "./getById";
import { create } from "./create";
import { update } from "./update";
import { deactivate } from "./deactivate";
import { confirmLogo, removeLogo, requestLogoUploadUrl } from "./logo";
import {
  confirmCityBoundary,
  getCityBoundary,
  importCityBoundaryFromIbge,
  removeCityBoundary,
  requestCityBoundaryUploadUrl,
} from "./cityBoundary";
import { getIbgeMunicipalities, getIbgeStates } from "./ibge";

export const tenantsService = {
  getAll,
  getById,
  create,
  update,
  deactivate,
  requestLogoUploadUrl,
  confirmLogo,
  removeLogo,
  getCityBoundary,
  importCityBoundaryFromIbge,
  requestCityBoundaryUploadUrl,
  confirmCityBoundary,
  removeCityBoundary,
  getIbgeStates,
  getIbgeMunicipalities,
};
