import { AlertTriangle } from "lucide-react";
import type { ServiceOrder } from "../../../../app/entities/ServiceOrder";
import type { WorkflowStateCategory } from "../../../../app/entities/Workflow";
import { ACTIVITY_LABELS } from "../../../../app/config/activityOptions";
import { cn } from "../../../../app/utils/cn";
import { formatDate } from "../../../../app/utils/formatDate";
import { Button } from "../../../components/Button";
import { ChevronRightIcon } from "../../../components/icons/ChevronRightIcon";
import { ChevronsRightIcon } from "../../../components/icons/ChevronsRightIcon";
import { Spinner } from "../../../components/Spinner";
import { TableComponents } from "../../../components/TableElements";

interface ServiceOrdersTableProps {
  orders: ServiceOrder[];
  isLoading: boolean;
  totalCount: number;
  page: number;
  perPage: number;
  totalPages: number;
  onGoToFirstPage(): void;
  onGoToPreviousPage(): void;
  onGoToNextPage(): void;
  onGoToLastPage(): void;
  onView(order: ServiceOrder): void;
  selectedForPdf: Set<string>;
  onToggleSelectForPdf(id: string): void;
  onToggleSelectAllOnPage(orders: ServiceOrder[]): void;
}

const STATE_BADGE_COLOR: Record<WorkflowStateCategory, string> = {
  OPEN: "bg-slate-500",
  IN_PROGRESS: "bg-amber-500",
  DONE: "bg-green-500",
  CANCELLED: "bg-red-500",
};

function StateBadge({ order }: { order: ServiceOrder }) {
  return (
    <span
      className={cn(
        "inline-block px-3 py-1 rounded-full font-semibold text-white text-sm whitespace-nowrap",
        STATE_BADGE_COLOR[order.currentState.category] ?? "bg-slate-500",
      )}
    >
      {order.currentState.name}
    </span>
  );
}

function PriorityBadge({ order }: { order: ServiceOrder }) {
  if (!order.priority) return <>-</>;

  return (
    <span
      className={cn(
        "inline-block px-3 py-1 rounded-full font-semibold text-white text-sm",
        order.priority === "HIGH" ? "bg-red-500" : "bg-slate-500",
      )}
    >
      {order.priority === "HIGH" ? "Alta" : "Baixa"}
    </span>
  );
}

function BlockedBadge() {
  return (
    <span className="flex w-fit items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
      <AlertTriangle className="w-3 h-3" />
      Travada
    </span>
  );
}

export function ServiceOrdersTable({
  orders,
  isLoading,
  totalCount,
  page,
  perPage,
  totalPages,
  onGoToFirstPage,
  onGoToPreviousPage,
  onGoToNextPage,
  onGoToLastPage,
  onView,
  selectedForPdf,
  onToggleSelectForPdf,
  onToggleSelectAllOnPage,
}: ServiceOrdersTableProps) {
  const allOnPageSelected =
    orders.length > 0 && orders.every((order) => selectedForPdf.has(order.id));

  return (
    <>
      <div className="bg-[#f1f3f5] rounded-2xl w-full h-full pb-8 px-4 pt-4 md:pt-0 overflow-auto max-h-[640px]">
        {/* Desktop: tabela */}
        <div className="hidden md:block">
          <TableComponents.Table>
            <thead className="sticky top-0 bg-gray-200 z-10">
              <tr className="bg-gray-600/20">
                <TableComponents.Header>
                  <input
                    type="checkbox"
                    checked={allOnPageSelected}
                    onChange={() => onToggleSelectAllOnPage(orders)}
                    className="w-4 h-4 cursor-pointer accent-teal-600"
                    title="Selecionar todos desta página"
                  />
                </TableComponents.Header>
                <TableComponents.Header>Data Pedido</TableComponents.Header>
                <TableComponents.Header>Protocolo</TableComponents.Header>
                <TableComponents.Header>Solicitante</TableComponents.Header>
                <TableComponents.Header>Endereço</TableComponents.Header>
                <TableComponents.Header>Atividade</TableComponents.Header>
                <TableComponents.Header>Contato</TableComponents.Header>
                <TableComponents.Header>Andamento</TableComponents.Header>
                <TableComponents.Header>Prioridade</TableComponents.Header>
                <TableComponents.Header>Operador</TableComponents.Header>
                <TableComponents.Header>Ativo</TableComponents.Header>
                <TableComponents.Header>Observação</TableComponents.Header>
              </tr>
            </thead>

            {!isLoading &&
              orders.map((order) => (
                <tbody key={order.id}>
                  <TableComponents.Row
                    onClick={() => onView(order)}
                    className={cn(
                      "border-b border-gray-200 bg-white cursor-pointer hover:!bg-gray-50",
                      selectedForPdf.has(order.id) && "!bg-teal-50",
                    )}
                  >
                    <TableComponents.Cell onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selectedForPdf.has(order.id)}
                        onChange={() => onToggleSelectForPdf(order.id)}
                        className="w-4 h-4 cursor-pointer accent-teal-600"
                      />
                    </TableComponents.Cell>
                    <TableComponents.Cell>
                      {formatDate(new Date(order.createdAt))}
                    </TableComponents.Cell>
                    <TableComponents.Cell>
                      {order.protocol ?? "-"}
                    </TableComponents.Cell>
                    <TableComponents.Cell>
                      {order.requesterName}
                    </TableComponents.Cell>
                    <TableComponents.Cell>
                      {order.addressFormatted ?? order.address ?? "-"}
                    </TableComponents.Cell>
                    <TableComponents.Cell>
                      {order.activity ? ACTIVITY_LABELS[order.activity] : "-"}
                    </TableComponents.Cell>
                    <TableComponents.Cell>
                      {order.requesterContact ?? "-"}
                    </TableComponents.Cell>
                    <TableComponents.Cell>
                      <div className="space-y-1">
                        <StateBadge order={order} />
                        {order.hasOpenDivergence && <BlockedBadge />}
                      </div>
                    </TableComponents.Cell>
                    <TableComponents.Cell>
                      <PriorityBadge order={order} />
                    </TableComponents.Cell>
                    <TableComponents.Cell>
                      {order.assignedTo?.name ?? "Não atribuído"}
                    </TableComponents.Cell>
                    <TableComponents.Cell>
                      {order.asset
                        ? `${order.asset.code} — ${order.asset.name}`
                        : "-"}
                    </TableComponents.Cell>
                    <TableComponents.Cell>
                      {order.description ?? "-"}
                    </TableComponents.Cell>
                  </TableComponents.Row>
                </tbody>
              ))}
          </TableComponents.Table>
        </div>

        {/* Mobile: pilha de cards com os mesmos dados */}
        {!isLoading && (
          <div className="md:hidden space-y-2">
            {orders.length > 0 && (
              <label className="flex items-center gap-2 text-sm text-gray-700 px-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allOnPageSelected}
                  onChange={() => onToggleSelectAllOnPage(orders)}
                  className="w-4 h-4 cursor-pointer accent-teal-600"
                />
                Selecionar todos desta página
              </label>
            )}

            {orders.map((order) => (
              <div
                key={order.id}
                className={cn(
                  "flex items-start gap-3 rounded-xl p-3 shadow-sm",
                  selectedForPdf.has(order.id) ? "bg-teal-50" : "bg-white",
                )}
              >
                <input
                  type="checkbox"
                  checked={selectedForPdf.has(order.id)}
                  onChange={() => onToggleSelectForPdf(order.id)}
                  aria-label={`Selecionar ${order.requesterName}`}
                  className="w-4 h-4 mt-1 cursor-pointer accent-teal-600 shrink-0"
                />

                <button
                  type="button"
                  onClick={() => onView(order)}
                  className="flex-1 min-w-0 text-left space-y-2 cursor-pointer"
                >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-medium text-gray-800 text-sm">
                    {order.requesterName}
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatDate(new Date(order.createdAt))}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <StateBadge order={order} />
                  <PriorityBadge order={order} />
                  {order.hasOpenDivergence && <BlockedBadge />}
                </div>

                <dl className="text-xs text-gray-600 space-y-0.5">
                  {order.protocol && (
                    <div>
                      <dt className="inline font-semibold">Protocolo: </dt>
                      <dd className="inline">{order.protocol}</dd>
                    </div>
                  )}
                  {(order.addressFormatted ?? order.address) && (
                    <div>
                      <dt className="inline font-semibold">Endereço: </dt>
                      <dd className="inline">
                        {order.addressFormatted ?? order.address}
                      </dd>
                    </div>
                  )}
                  {order.activity && (
                    <div>
                      <dt className="inline font-semibold">Atividade: </dt>
                      <dd className="inline">
                        {ACTIVITY_LABELS[order.activity]}
                      </dd>
                    </div>
                  )}
                  {order.requesterContact && (
                    <div>
                      <dt className="inline font-semibold">Contato: </dt>
                      <dd className="inline">{order.requesterContact}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="inline font-semibold">Operador: </dt>
                    <dd className="inline">
                      {order.assignedTo?.name ?? "Não atribuído"}
                    </dd>
                  </div>
                  {order.asset && (
                    <div>
                      <dt className="inline font-semibold">Ativo: </dt>
                      <dd className="inline">
                        {order.asset.code} — {order.asset.name}
                      </dd>
                    </div>
                  )}
                  {order.description && (
                    <div>
                      <dt className="inline font-semibold">Observação: </dt>
                      <dd className="inline">{order.description}</dd>
                    </div>
                  )}
                </dl>
                </button>
              </div>
            ))}
          </div>
        )}

        {isLoading && (
          <div className="w-full mt-2 flex items-center justify-center">
            <Spinner className="w-6 h-6" />
          </div>
        )}

        {!isLoading && orders.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            Nenhuma ordem de serviço encontrada.
          </p>
        )}
      </div>

      {totalCount > perPage && (
        <div className="flex flex-col md:flex-row items-center justify-center gap-2 mt-4">
          <Button
            onClick={onGoToFirstPage}
            disabled={page === 1}
            className="px-4 py-2 rounded disabled:opacity-50 transition-all"
          >
            <div className="flex items-center justify-center gap-1">
              <ChevronsRightIcon className="rotate-180" />
              <span>Primeira página</span>
            </div>
          </Button>

          <Button
            onClick={onGoToPreviousPage}
            disabled={page === 1}
            className="px-4 py-2 rounded disabled:opacity-50 transition-all"
          >
            <div className="flex items-center justify-center gap-1">
              <ChevronRightIcon className="rotate-180" />
              <span>Página anterior</span>
            </div>
          </Button>

          <span className="flex items-center font-semibold border border-slate-700 p-1 rounded-md">
            Página {page} de {totalPages}
          </span>

          <Button
            onClick={onGoToNextPage}
            disabled={page === totalPages}
            className="px-4 py-2 rounded disabled:opacity-50 transition-all"
          >
            <div className="flex items-center justify-center gap-1">
              <span>Próxima página</span>
              <ChevronRightIcon />
            </div>
          </Button>

          <Button
            onClick={onGoToLastPage}
            disabled={page === totalPages}
            className="px-4 py-2 rounded disabled:opacity-50 transition-all"
          >
            <div className="flex items-center justify-center gap-1">
              <span>Última página</span>
              <ChevronsRightIcon />
            </div>
          </Button>
        </div>
      )}
    </>
  );
}
