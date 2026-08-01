import { ArrowLeft } from "lucide-react";
import { cn } from "../../../app/utils/cn";
import { Spinner } from "../../components/Spinner";
import { TenantBrandingPanel } from "./components/TenantBrandingPanel";
import { CityBoundaryPanel } from "./components/CityBoundaryPanel";
import { useTenantDetailController } from "./useTenantDetailController";

export function TenantDetailPage() {
  const {
    tenant,
    isLoadingTenant,
    boundary,
    isLoadingBoundary,
    uf,
    setUf,
    ibgeCode,
    setIbgeCode,
    stateOptions,
    municipalityOptions,
    isLoadingMunicipalities,
    handleImportBoundary,
    isImporting,
    handleUploadBoundary,
    isUploadingBoundary,
    handleRemoveBoundary,
    isRemovingBoundary,
    handleUploadLogo,
    isUploadingLogo,
    handleRemoveLogo,
    isRemovingLogo,
    handleBack,
  } = useTenantDetailController();

  if (isLoadingTenant || !tenant) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner className="w-6 h-6" />
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleBack}
        className="flex items-center gap-1 text-gray-600 hover:text-gray-800 text-sm mb-3 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar para Prefeituras
      </button>

      <div className="bg-white rounded-md px-4 py-3 mb-4 flex items-center gap-3 flex-wrap">
        <h1 className="text-lg font-semibold text-gray-800">{tenant.name}</h1>

        <span className="text-sm text-gray-500">{tenant.slug}</span>

        <span
          className={cn(
            "text-xs font-semibold px-3 py-1 rounded-full",
            tenant.isActive === false
              ? "bg-red-100 text-red-700"
              : "bg-green-100 text-green-700",
          )}
        >
          {tenant.isActive === false ? "Inativa" : "Ativa"}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        <TenantBrandingPanel
          tenant={tenant}
          onUpload={handleUploadLogo}
          isUploading={isUploadingLogo}
          onRemove={handleRemoveLogo}
          isRemoving={isRemovingLogo}
        />

        <CityBoundaryPanel
          boundary={boundary}
          isLoading={isLoadingBoundary}
          uf={uf}
          setUf={setUf}
          ibgeCode={ibgeCode}
          setIbgeCode={setIbgeCode}
          stateOptions={stateOptions}
          municipalityOptions={municipalityOptions}
          isLoadingMunicipalities={isLoadingMunicipalities}
          onImport={handleImportBoundary}
          isImporting={isImporting}
          onUpload={handleUploadBoundary}
          isUploading={isUploadingBoundary}
          onRemove={handleRemoveBoundary}
          isRemoving={isRemovingBoundary}
        />
      </div>
    </div>
  );
}
