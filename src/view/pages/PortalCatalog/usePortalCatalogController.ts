import { useNavigate } from "react-router-dom";
import { usePublicServices } from "../../../app/hooks/usePublicServices";

export function usePortalCatalogController() {
  const navigate = useNavigate();
  const { services, isLoading } = usePublicServices();

  function handleRequest(serviceId: string) {
    navigate(`/portal/solicitar/${serviceId}`);
  }

  function handleTrack() {
    navigate("/portal/acompanhar");
  }

  return {
    services,
    isLoading,
    handleRequest,
    handleTrack,
  };
}
