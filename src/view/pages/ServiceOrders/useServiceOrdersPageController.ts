import { useNavigate } from "react-router-dom";
import { useServices } from "../../../app/hooks/useServices";

export function useServiceOrdersPageController() {
  const navigate = useNavigate();
  const { services, isLoading } = useServices();

  function handleSelectService(serviceId: string) {
    navigate(`/service-orders/${serviceId}`);
  }

  return {
    services,
    isLoading,
    handleSelectService,
  };
}
