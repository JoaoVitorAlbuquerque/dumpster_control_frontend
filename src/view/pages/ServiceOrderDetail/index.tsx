import { ArrowLeft, ArrowRightCircle, UserPlus } from "lucide-react";
import { cn } from "../../../app/utils/cn";
import { formatDate } from "../../../app/utils/formatDate";
import { Button } from "../../components/Button";
import { GeocodeStatusPanel } from "../../components/GeocodeStatusPanel";
import { Spinner } from "../../components/Spinner";
import { AssignServiceOrderModal } from "./components/AssignServiceOrderModal";
import { ServiceOrderTimeline } from "./components/ServiceOrderTimeline";
import { TransitionServiceOrderModal } from "./components/TransitionServiceOrderModal";
import { useServiceOrderDetailController } from "./useServiceOrderDetailController";

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-gray-800 font-medium">{value ?? "-"}</p>
    </div>
  );
}

export function ServiceOrderDetailPage() {
  const {
    id,
    serviceOrder,
    isLoading,
    validTransitions,
    isAssignModalOpen,
    handleOpenAssignModal,
    handleCloseAssignModal,
    isTransitionModalOpen,
    handleOpenTransitionModal,
    handleCloseTransitionModal,
    handleBack,
  } = useServiceOrderDetailController();

  if (isLoading || !serviceOrder) {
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
        Voltar para Ordens de Serviço
      </button>

      <div className="bg-white rounded-md px-4 py-3 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-lg font-semibold text-gray-800">
              {serviceOrder.requesterName}
            </h1>

            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gray-200 text-gray-800">
              {serviceOrder.currentState.name}
            </span>

            {serviceOrder.priority && (
              <span
                className={cn(
                  "text-xs font-semibold px-3 py-1 rounded-full text-white",
                  serviceOrder.priority === "HIGH"
                    ? "bg-red-500"
                    : "bg-slate-500",
                )}
              >
                {serviceOrder.priority === "HIGH" ? "Alta" : "Baixa"}
              </span>
            )}
          </div>

          <p className="text-sm text-gray-500">{serviceOrder.service.name}</p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <p className="font-bold">Protocolo: </p>
          <span className="py-1 rounded-full bg-gray-200 text-gray-800">
            <p className="font-semibold px-3">{serviceOrder.protocol}</p>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" onClick={handleOpenAssignModal}>
            <div className="flex items-center gap-1">
              <UserPlus className="w-4 h-4" />
              <span>Atribuir</span>
            </div>
          </Button>

          {validTransitions.length > 0 && (
            <Button type="button" onClick={handleOpenTransitionModal}>
              <div className="flex items-center gap-1">
                <ArrowRightCircle className="w-4 h-4" />
                <span>Avançar status</span>
              </div>
            </Button>
          )}
        </div>
      </div>

      <div className="bg-[#f1f3f5] rounded-2xl w-full p-4 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Field label="Contato" value={serviceOrder.requesterContact} />
          <Field label="CPF" value={serviceOrder.requesterCpf} />
          <Field label="E-mail" value={serviceOrder.requesterEmail} />
          <Field label="Atribuído a" value={serviceOrder.assignedTo?.name} />
          <Field
            label="Concluído em"
            value={
              serviceOrder.completedAt
                ? formatDate(new Date(serviceOrder.completedAt))
                : undefined
            }
          />
          <Field label="Descrição" value={serviceOrder.description} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-2">Endereço</h2>
          <GeocodeStatusPanel
            address={serviceOrder.address}
            addressFormatted={serviceOrder.addressFormatted}
            geocodeStatus={serviceOrder.geocodeStatus}
            geocodeError={serviceOrder.geocodeError}
            insideCity={serviceOrder.insideCity}
            failureHint="Abra uma nova OS com o endereço corrigido."
          />
        </div>

        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-2">Timeline</h2>
          <ServiceOrderTimeline events={serviceOrder.events ?? []} />
        </div>
      </div>

      {isAssignModalOpen && (
        <AssignServiceOrderModal
          orderId={id}
          onClose={handleCloseAssignModal}
        />
      )}

      {isTransitionModalOpen && (
        <TransitionServiceOrderModal
          orderId={id}
          validTransitions={validTransitions}
          onClose={handleCloseTransitionModal}
        />
      )}
    </div>
  );
}
