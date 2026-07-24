import { useParams } from "react-router-dom";
import { Spinner } from "../../components/Spinner";
import { useAsset } from "../../../app/hooks/useAsset";
import { useAssetCategories } from "../../../app/hooks/useAssetCategories";
import { AssetFormBody } from "./components/AssetFormBody";

export function AssetFormPage() {
  const { id } = useParams<{ id: string }>();
  const isEditing = !!id;

  const { asset, isLoading: isLoadingAsset } = useAsset(id);
  const { categories, isLoading: isLoadingCategories } = useAssetCategories();

  // Só monta o formulário quando os dados já estão disponíveis, pra o
  // react-hook-form/Select nascerem com os valores certos em vez de vazios
  // e precisarem de um reset() posterior.
  if ((isEditing && isLoadingAsset) || isLoadingCategories) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner className="w-6 h-6" />
      </div>
    );
  }

  return (
    <AssetFormBody
      key={asset?.id ?? "new"}
      id={id}
      isEditing={isEditing}
      asset={asset}
      categories={categories}
    />
  );
}
