import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { assetsService } from "../services/assetsService";
import type { AttachmentKind } from "../entities/Asset";

interface UploadAttachmentParams {
  assetId: string;
  kind: AttachmentKind;
  file: File;
}

export function useAssetAttachmentUpload(assetId: string) {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isUploading } = useMutation({
    mutationFn: async ({ kind, file }: UploadAttachmentParams) => {
      const { uploadUrl, storageKey } =
        await assetsService.createAttachmentUploadUrl({
          assetId,
          kind,
          filename: file.name,
          contentType: file.type,
        });

      // Upload direto pro S3 - não passa pela nossa API, então usa um axios
      // puro (sem Authorization/x-tenant do httpClient).
      await axios.put(uploadUrl, file, {
        headers: { "Content-Type": file.type },
      });

      return assetsService.createAttachment({
        assetId,
        kind,
        storageKey,
        filename: file.name,
        contentType: file.type,
        size: file.size,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["assets", assetId, "attachments"],
      });
    },
  });

  return {
    uploadAttachment: mutateAsync,
    isUploading,
  };
}
