import { useRef } from "react";
import { Download, FileText, ImageIcon } from "lucide-react";
import toast from "react-hot-toast";
import { useAssetAttachments } from "../../../../app/hooks/useAssetAttachments";
import { useAssetAttachmentUpload } from "../../../../app/hooks/useAssetAttachmentUpload";
import { assetsService } from "../../../../app/services/assetsService";
import { getApiErrorMessage } from "../../../../app/utils/getApiErrorMessage";
import { Button } from "../../../components/Button";
import { Spinner } from "../../../components/Spinner";
import { formatDate } from "../../../../app/utils/formatDate";

interface AssetAttachmentsTabProps {
  assetId: string;
}

export function AssetAttachmentsTab({ assetId }: AssetAttachmentsTabProps) {
  const { attachments, isLoading } = useAssetAttachments(assetId);
  const { uploadAttachment, isUploading } = useAssetAttachmentUpload(assetId);

  const photoInputRef = useRef<HTMLInputElement>(null);
  const documentInputRef = useRef<HTMLInputElement>(null);

  async function handleFileSelected(
    event: React.ChangeEvent<HTMLInputElement>,
    kind: "PHOTO" | "DOCUMENT",
  ) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    try {
      await uploadAttachment({ assetId, kind, file });
      toast.success("Anexo enviado com sucesso!");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao enviar o anexo."));
    }
  }

  async function handleDownload(attachmentId: string) {
    try {
      const { downloadUrl } =
        await assetsService.getAttachmentDownloadUrl(attachmentId);
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao baixar o anexo."));
    }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          ref={photoInputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(event) => handleFileSelected(event, "PHOTO")}
        />

        <input
          ref={documentInputRef}
          type="file"
          hidden
          onChange={(event) => handleFileSelected(event, "DOCUMENT")}
        />

        <Button
          type="button"
          onClick={() => photoInputRef.current?.click()}
          isLoading={isUploading}
          disabled={isUploading}
        >
          <div className="flex items-center gap-1">
            <ImageIcon className="w-4 h-4" />
            <span>Enviar foto</span>
          </div>
        </Button>

        <Button
          type="button"
          variant="ghost"
          onClick={() => documentInputRef.current?.click()}
          isLoading={isUploading}
          disabled={isUploading}
        >
          <div className="flex items-center gap-1">
            <FileText className="w-4 h-4" />
            <span>Enviar documento</span>
          </div>
        </Button>
      </div>

      {isLoading && (
        <div className="w-full py-6 flex items-center justify-center">
          <Spinner className="w-6 h-6" />
        </div>
      )}

      {!isLoading && attachments.length === 0 && (
        <p className="text-center text-gray-500 py-6">
          Nenhum anexo enviado ainda.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
        {attachments.map((attachment) => (
          <div
            key={attachment.id}
            className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3"
          >
            {attachment.kind === "PHOTO" ? (
              <ImageIcon className="w-5 h-5 text-gray-500 shrink-0" />
            ) : (
              <FileText className="w-5 h-5 text-gray-500 shrink-0" />
            )}

            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-800 truncate">
                {attachment.filename}
              </p>
              <p className="text-xs text-gray-500">
                {formatDate(new Date(attachment.createdAt))}
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleDownload(attachment.id)}
              className="cursor-pointer shrink-0"
              title="Baixar"
            >
              <Download className="w-5 h-5 text-teal-700" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
