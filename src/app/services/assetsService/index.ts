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
};
