import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ServiceOrderAnalyticsStatus } from "../../../../app/entities/ServiceOrderAnalytics";
import type { WorkflowStateCategory } from "../../../../app/entities/Workflow";

interface StatusChartProps {
  data: ServiceOrderAnalyticsStatus[];
}

/** A cor vem da categoria: o nome do estado é configurável por tenant. */
const CATEGORY_COLOR: Record<WorkflowStateCategory, string> = {
  OPEN: "#64748b",
  IN_PROGRESS: "#f59e0b",
  DONE: "#16a34a",
  CANCELLED: "#dc2626",
};

export function StatusChart({ data }: StatusChartProps) {
  return (
    <div className="bg-white rounded-xl p-4">
      <h3 className="font-bold text-gray-800 mb-3">
        Ordens por status
        <span className="font-normal text-sm text-gray-500">
          {" "}
          · na ordem do workflow
        </span>
      </h3>

      {data.length === 0 ? (
        <p className="text-sm text-gray-500 py-10 text-center">
          Sem dados no período.
        </p>
      ) : (
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="state"
                tick={{ fontSize: 12 }}
                interval={0}
                angle={-15}
                textAnchor="end"
                height={60}
              />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip labelFormatter={(label) => String(label)} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {data.map((entry) => (
                  <Cell
                    key={entry.stateId}
                    fill={
                      entry.category
                        ? CATEGORY_COLOR[entry.category]
                        : CATEGORY_COLOR.OPEN
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
