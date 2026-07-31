import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { servicesService } from "../services/servicesService";

interface UploadServiceImageParams {
  /** Passado por chamada: na criação o id só existe depois do POST. */
  serviceId: string;
  file: File;
}

export function useServiceImageUpload() {
  const queryClient = useQueryClient();

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: ["services"] });
  }

  const { mutateAsync: uploadImage, isPending: isUploading } = useMutation({
    mutationFn: async ({ serviceId, file }: UploadServiceImageParams) => {
      const { uploadUrl, storageKey } =
        await servicesService.requestImageUploadUrl({
          serviceId,
          filename: file.name,
          contentType: file.type,
        });

      // Upload direto pro S3 - não passa pela nossa API, então usa um axios
      // puro (sem Authorization/x-tenant do httpClient).
      await axios.put(uploadUrl, file, {
        headers: { "Content-Type": file.type },
      });

      return servicesService.confirmImage({
        serviceId,
        storageKey,
        contentType: file.type,
      });
    },
    onSuccess: invalidate,
  });

  const { mutateAsync: removeImage, isPending: isRemoving } = useMutation({
    mutationFn: async (serviceId: string) =>
      servicesService.removeImage(serviceId),
    onSuccess: invalidate,
  });

  return {
    uploadImage,
    removeImage,
    isUploading,
    isRemoving,
  };
}
