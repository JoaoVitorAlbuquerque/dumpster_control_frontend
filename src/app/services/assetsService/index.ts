import { getAll } from "./getAll";
import { getById } from "./getById";
import { create } from "./create";
import { update } from "./update";
import { remove } from "./remove";
import { getEvents } from "./getEvents";
import { getAttachments } from "./getAttachments";
import { createAttachmentUploadUrl } from "./createAttachmentUploadUrl";
import { createAttachment } from "./createAttachment";
import { getAttachmentDownloadUrl } from "./getAttachmentDownloadUrl";
import { createFueling, getFuelings, removeFueling } from "./fuelings";
import {
  createExpense,
  getExpenses,
  removeExpense,
  updateExpense,
} from "./expenses";
import { getAssetCosts, getCostsRanking } from "./costs";

export const assetsService = {
  getAll,
  getById,
  create,
  update,
  remove,
  getEvents,
  getAttachments,
  createAttachmentUploadUrl,
  createAttachment,
  getAttachmentDownloadUrl,
  getFuelings,
  createFueling,
  removeFueling,
  getExpenses,
  createExpense,
  updateExpense,
  removeExpense,
  getAssetCosts,
  getCostsRanking,
};
