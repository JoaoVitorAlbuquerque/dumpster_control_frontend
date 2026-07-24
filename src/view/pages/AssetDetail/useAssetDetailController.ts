import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAsset } from "../../../app/hooks/useAsset";
import type { AssetDetailTab } from "./components/AssetTabs";

export function useAssetDetailController() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AssetDetailTab>("data");

  const { asset, isLoading } = useAsset(id);

  function handleEdit() {
    navigate(`/assets/${id}/edit`);
  }

  function handleBack() {
    navigate("/assets");
  }

  return {
    id: id!,
    asset,
    isLoading,
    activeTab,
    setActiveTab,
    handleEdit,
    handleBack,
  };
}
