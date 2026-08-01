import { useState } from "react";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { tenantsService } from "../../../app/services/tenantsService";
import { useCityBoundary } from "../../../app/hooks/useCityBoundary";
import {
  useIbgeMunicipalities,
  useIbgeStates,
} from "../../../app/hooks/useIbgeLocations";
import { getApiErrorMessage } from "../../../app/utils/getApiErrorMessage";

export function useTenantDetailController() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [uf, setUf] = useState("");
  const [ibgeCode, setIbgeCode] = useState("");

  const { data: tenant, isFetching: isLoadingTenant } = useQuery({
    queryKey: ["tenants", id],
    queryFn: () => tenantsService.getById(id!),
    enabled: !!id,
    staleTime: Infinity,
  });

  const { boundary, isLoading: isLoadingBoundary } = useCityBoundary(id);
  const { states } = useIbgeStates();
  const { municipalities, isLoadingMunicipalities } =
    useIbgeMunicipalities(uf || undefined);

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: ["tenants"] });
  }

  // ---- logo (mesmo fluxo pre-signed de 3 passos da capa de serviço) ----

  const { mutateAsync: uploadLogo, isPending: isUploadingLogo } = useMutation({
    mutationFn: async (file: File) => {
      const { uploadUrl, storageKey } =
        await tenantsService.requestLogoUploadUrl({
          tenantId: id!,
          filename: file.name,
          contentType: file.type,
        });

      // Vai direto pro S3: axios puro, sem Authorization/x-tenant.
      await axios.put(uploadUrl, file, {
        headers: { "Content-Type": file.type },
      });

      return tenantsService.confirmLogo({
        tenantId: id!,
        storageKey,
        contentType: file.type,
      });
    },
    onSuccess: invalidate,
  });

  const { mutateAsync: removeLogo, isPending: isRemovingLogo } = useMutation({
    mutationFn: async () => tenantsService.removeLogo(id!),
    onSuccess: invalidate,
  });

  async function handleUploadLogo(file: File) {
    try {
      await uploadLogo(file);
      toast.success("Logo atualizada!");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao enviar a logo."));
    }
  }

  async function handleRemoveLogo() {
    try {
      await removeLogo();
      toast.success("Logo removida.");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao remover a logo."));
    }
  }

  // ---- limite geográfico ----

  function invalidateBoundary() {
    queryClient.invalidateQueries({ queryKey: ["tenants", id, "city-boundary"] });
    invalidate();
  }

  const { mutateAsync: importBoundary, isPending: isImporting } = useMutation({
    mutationFn: async () =>
      tenantsService.importCityBoundaryFromIbge({
        tenantId: id!,
        ibgeCode,
      }),
    onSuccess: invalidateBoundary,
  });

  const { mutateAsync: uploadBoundary, isPending: isUploadingBoundary } =
    useMutation({
      mutationFn: async (file: File) => {
        const { uploadUrl, storageKey } =
          await tenantsService.requestCityBoundaryUploadUrl({
            tenantId: id!,
            filename: file.name,
          });

        await axios.put(uploadUrl, file, {
          headers: { "Content-Type": "application/geo+json" },
        });

        return tenantsService.confirmCityBoundary({
          tenantId: id!,
          storageKey,
        });
      },
      onSuccess: invalidateBoundary,
    });

  const { mutateAsync: removeBoundary, isPending: isRemovingBoundary } =
    useMutation({
      mutationFn: async () => tenantsService.removeCityBoundary(id!),
      onSuccess: invalidateBoundary,
    });

  async function handleImportBoundary() {
    if (!ibgeCode) {
      toast.error("Selecione o município.");
      return;
    }

    try {
      await importBoundary();
      toast.success("Limite oficial importado do IBGE!");
    } catch (error) {
      toast.error(
        getApiErrorMessage(
          error,
          "Não foi possível importar do IBGE. Tente novamente.",
        ),
      );
    }
  }

  async function handleUploadBoundary(file: File) {
    try {
      await uploadBoundary(file);
      toast.success("Limite geográfico atualizado!");
    } catch (error) {
      // A API já devolve 400 com mensagem pronta (não é JSON, sem polígono,
      // coordenadas em UTM em vez de WGS84).
      toast.error(getApiErrorMessage(error, "Arquivo inválido."));
    }
  }

  async function handleRemoveBoundary() {
    try {
      await removeBoundary();
      toast.success("Limite geográfico removido.");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao remover o limite."));
    }
  }

  const stateOptions = states.map((state) => ({
    value: state.sigla,
    label: `${state.sigla} — ${state.nome}`,
  }));

  const municipalityOptions = municipalities.map((city) => ({
    // O id do município É o código IBGE usado na importação.
    value: String(city.id),
    label: city.nome,
  }));

  return {
    tenant,
    isLoadingTenant: isLoadingTenant && !tenant,
    boundary,
    isLoadingBoundary,
    uf,
    setUf: (value: string) => {
      setUf(value);
      setIbgeCode("");
    },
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
    handleBack: () => navigate("/tenants"),
  };
}
