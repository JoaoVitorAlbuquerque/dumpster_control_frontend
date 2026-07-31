import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from "recharts";

import { useRequestsAnalytics } from "../../../../app/hooks/useRequestsAnalytics";
import { StatusBarShape } from "./StatusBarShape";
import { Spinner } from "../../../components/Spinner";
import { StatCard } from "./StatCard";

/** Painel legado de solicitações de caçamba, preservado ao lado do de OS. */
export function RequestsDashboard() {
  const { requestAnalytics, isLoadingAnalytics, isErrorAnalytics } =
    useRequestsAnalytics({ bucket: "day" });

  if (isLoadingAnalytics) {
    return (
      <div className="w-full py-20 flex items-center justify-center">
        <Spinner className="w-6 h-6" />
      </div>
    );
  }

  if (isErrorAnalytics || !requestAnalytics) {
    return (
      <p className="text-center text-gray-500 py-10 bg-[#f1f3f5] rounded-2xl">
        Não foi possível carregar os indicadores. Tente novamente.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        <StatCard title="Total" value={requestAnalytics.summary.total} />
        <StatCard title="Abertas" value={requestAnalytics.summary.open} />
        <StatCard
          title="Entregues"
          value={requestAnalytics.summary.delivered}
        />
        <StatCard
          title="Concluídas"
          value={requestAnalytics.summary.completed}
          tone="success"
        />
        <StatCard
          title="Canceladas"
          value={requestAnalytics.summary.cancelled}
          tone="danger"
        />
      </div>

      <div className="bg-white rounded-xl p-4">
        <h3 className="font-bold text-gray-800 mb-3">
          Volume (criado × entregue)
        </h3>

        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={requestAnalytics.timeSeries}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="created" name="Criadas" />
              <Line type="monotone" dataKey="delivered" name="Entregues" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4">
        <h3 className="font-bold text-gray-800 mb-3">
          Solicitações por status
        </h3>

        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={requestAnalytics.byStatus}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="status" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" shape={<StatusBarShape />} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <StatCard
          title="Tempo médio até entrega"
          value={requestAnalytics.sla.avgToDeliverHours?.toFixed?.(1)}
          suffix="h"
        />
        <StatCard
          title="Tempo médio até conclusão"
          value={requestAnalytics.sla.avgToCompleteHours?.toFixed?.(1)}
          suffix="h"
        />
      </div>
    </div>
  );
}
