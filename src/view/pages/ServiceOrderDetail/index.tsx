import {
  AlertTriangle,
  ArrowLeft,
  ArrowRightCircle,
  Truck,
  UserPlus,
} from "lucide-react";
import { cn } from "../../../app/utils/cn";
import { formatDate } from "../../../app/utils/formatDate";
import { formatHours, formatHoursShort } from "../../../app/utils/formatHours";
import {
  ASSET_KIND_LABELS,
  ASSET_STATUS_LABELS,
} from "../../../app/config/assetOptions";
import { ACTIVITY_LABELS } from "../../../app/config/activityOptions";
import { Button } from "../../components/Button";
import { GeocodeStatusPanel } from "../../components/GeocodeStatusPanel";
import { Spinner } from "../../components/Spinner";
import { AssetServiceOrderModal } from "./components/AssetServiceOrderModal";
import { AssignServiceOrderModal } from "./components/AssignServiceOrderModal";
import { DivergenceFormModal } from "./components/DivergenceFormModal";
import { ServiceOrderDivergences } from "./components/ServiceOrderDivergences";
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
    serviceId,
    requiresAsset,
    isAssetModalOpen,
    handleOpenAssetModal,
    handleCloseAssetModal,
    handleRemoveAsset,
    isRemovingAsset,
    divergences,
    hasOpenDivergence,
    isDivergenceModalOpen,
    handleOpenDivergenceModal,
    handleCloseDivergenceModal,
    resolvingDivergence,
    setResolvingDivergence,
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

            {hasOpenDivergence && (
              <span className="flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-800">
                <AlertTriangle className="w-3 h-3" />
                Travada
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
          {serviceOrder.activity && (
            <Field
              label="Uso da caçamba"
              value={ACTIVITY_LABELS[serviceOrder.activity]}
            />
          )}
          <Field
            label="Concluído em"
            value={
              serviceOrder.completedAt
                ? formatDate(new Date(serviceOrder.completedAt))
                : undefined
            }
          />
          {/*
            Horas corridas — relógio de parede, sem descontar noite nem fim de
            semana. Para de contar quando a OS chega ao estado final.
          */}
          <Field
            label="Tempo total"
            value={
              formatHours(serviceOrder.timing?.totalHours) && (
                <>
                  {formatHours(serviceOrder.timing?.totalHours)}
                  {serviceOrder.timing?.isFinished === false && (
                    <span className="text-xs text-gray-500">
                      {" "}
                      (em andamento)
                    </span>
                  )}
                  {!!serviceOrder.timing?.totalBlockedHours && (
                    <span className="text-xs text-amber-700">
                      {" "}
                      ·{" "}
                      {formatHoursShort(serviceOrder.timing.totalBlockedHours)}{" "}
                      em divergência
                    </span>
                  )}
                </>
              )
            }
          />
          <Field label="Descrição" value={serviceOrder.description} />
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
            <h2 className="text-lg font-bold text-gray-800">Ativo</h2>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={handleOpenAssetModal}
              >
                <div className="flex items-center gap-1">
                  <Truck className="w-4 h-4" />
                  <span>{serviceOrder.asset ? "Trocar" : "Atribuir"}</span>
                </div>
              </Button>

              {serviceOrder.asset && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleRemoveAsset}
                  isLoading={isRemovingAsset}
                  disabled={isRemovingAsset}
                >
                  Remover
                </Button>
              )}
            </div>
          </div>

          {serviceOrder.asset ? (
            <div className="bg-white rounded-xl p-4 space-y-1">
              <p className="font-semibold text-gray-800">
                {serviceOrder.asset.code} — {serviceOrder.asset.name}
              </p>

              <p className="text-sm text-gray-600">
                {ASSET_KIND_LABELS[serviceOrder.asset.kind]} ·{" "}
                {ASSET_STATUS_LABELS[serviceOrder.asset.status]}
              </p>

              {serviceOrder.currentState.isFinal && (
                <p className="text-xs text-gray-500">
                  A OS está finalizada — o ativo já foi liberado, mas fica
                  registrado como quem atendeu.
                </p>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-4">
              <p className="text-sm text-gray-500">
                Nenhum ativo atribuído.
                {requiresAsset &&
                  " Este serviço exige um ativo antes de iniciar a execução."}
              </p>
            </div>
          )}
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

        <ServiceOrderDivergences
          divergences={divergences}
          isFinished={serviceOrder.currentState.isFinal ?? false}
          onOpen={handleOpenDivergenceModal}
          onResolve={setResolvingDivergence}
        />

        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-2">Timeline</h2>
          <ServiceOrderTimeline
            events={serviceOrder.events ?? []}
            timing={serviceOrder.timing}
          />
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
          hasOpenDivergence={hasOpenDivergence}
          onClose={handleCloseTransitionModal}
        />
      )}

      {isDivergenceModalOpen && (
        <DivergenceFormModal
          orderId={id}
          onClose={handleCloseDivergenceModal}
        />
      )}

      {resolvingDivergence && (
        <DivergenceFormModal
          key={resolvingDivergence.id}
          orderId={id}
          divergence={resolvingDivergence}
          onClose={() => setResolvingDivergence(null)}
        />
      )}

      {isAssetModalOpen && serviceId && (
        <AssetServiceOrderModal
          orderId={id}
          serviceId={serviceId}
          isReplacing={!!serviceOrder.asset}
          onClose={handleCloseAssetModal}
        />
      )}
    </div>
  );
}
