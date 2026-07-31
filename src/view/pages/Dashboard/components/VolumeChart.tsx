import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ServiceOrderAnalyticsTimePoint } from "../../../../app/entities/ServiceOrderAnalytics";

interface VolumeChartProps {
  data: ServiceOrderAnalyticsTimePoint[];
}

export function VolumeChart({ data }: VolumeChartProps) {
  return (
    <div className="bg-white rounded-xl p-4">
      <h3 className="font-bold text-gray-800">Volume no período</h3>
      <p className="text-sm text-gray-500 mb-3">
        Abertas × concluídas — entrada e vazão, não o mesmo conjunto de OS.
      </p>

      {data.length === 0 ? (
        <p className="text-sm text-gray-500 py-10 text-center">
          Sem dados no período.
        </p>
      ) : (
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="created"
                name="Abertas"
                stroke="#0d9488"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="completed"
                name="Concluídas"
                stroke="#16a34a"
                strokeWidth={2}
                strokeDasharray="4 4"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
