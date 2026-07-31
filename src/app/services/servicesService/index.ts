import { getAll } from "./getAll";
import { getById } from "./getById";
import { getAvailableAssets } from "./getAvailableAssets";
import { create } from "./create";
import { update } from "./update";
import { requestImageUploadUrl } from "./requestImageUploadUrl";
import { confirmImage } from "./confirmImage";
import { removeImage } from "./removeImage";

export const servicesService = {
  getAll,
  getById,
  getAvailableAssets,
  create,
  update,
  requestImageUploadUrl,
  confirmImage,
  removeImage,
};
