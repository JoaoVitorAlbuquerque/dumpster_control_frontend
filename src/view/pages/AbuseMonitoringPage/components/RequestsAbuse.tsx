import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { SheetIcon } from "../../../components/icons/SheetIcon";
import { Spinner } from "../../../components/Spinner";
import { Button } from "../../../components/Button";
import { Select } from "../../../components/Select";
import { AbuseHistoryModal } from "../modals/AbuseHistoryModal";
import { useAbuseMonitoringPageController } from "../useAbuseMonitoringPageController";

const YEARS = [2023, 2024, 2025, 2026, 2027];

/** Painel legado de solicitações de caçamba, preservado ao lado do de OS. */
export function RequestsAbuse() {
  const {
    selectedYear,
    setSelectedYear,
    abuseReportData,
    isinitialLoadingAbuseReport,
    isErrorAbuseReport,
    handleDownloadExcel,
    isHistoryModalOpen,
    historyModalPayload,
    handleOpenHistoryModal,
    handleCloseHistoryModal,
  } = useAbuseMonitoringPageController();

  if (isinitialLoadingAbuseReport) {
    return (
      <div className="w-full py-20 flex items-center justify-center">
        <Spinner className="w-6 h-6" />
      </div>
    );
  }

  if (isErrorAbuseReport) {
    return (
      <p className="text-center text-gray-500 py-10 bg-[#f1f3f5] rounded-2xl">
        Não foi possível carregar o relatório. Tente novamente.
      </p>
    );
  }

  const topCpfs = abuseReportData?.rankingCpf.slice(0, 10) ?? [];
  const topAddresses = abuseReportData?.rankingAddress.slice(0, 10) ?? [];

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Ano</span>

          <Select
            placeholder="Ano"
            value={String(selectedYear)}
            onChange={(value) => setSelectedYear(Number(value))}
            options={YEARS.map((year) => ({
              value: String(year),
              label: String(year),
            }))}
          />
        </div>

        <Button
          type="button"
          onClick={handleDownloadExcel}
          className="w-full sm:w-auto"
        >
          <div className="flex items-center justify-center gap-1">
            <SheetIcon />
            <span>Exportar XLSX</span>
          </div>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4">
          <h2 className="font-bold mb-3 text-red-600">Top 10 CPFs</h2>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topCpfs} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" allowDecimals={false} />
                <YAxis
                  dataKey="cpf"
                  type="category"
                  width={100}
                  fontSize={12}
                />
                <Tooltip />
                <Bar
                  dataKey="total"
                  fill="#ef4444"
                  radius={[0, 4, 4, 0]}
                  name="Qtd. caçambas"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4">
          <h2 className="font-bold mb-3 text-orange-600">
            Top 10 endereços
          </h2>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topAddresses}
                layout="vertical"
                margin={{ left: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" allowDecimals={false} />
                <YAxis
                  dataKey="address"
                  type="category"
                  width={150}
                  fontSize={10}
                />
                <Tooltip />
                <Bar
                  dataKey="total"
                  fill="#f97316"
                  radius={[0, 4, 4, 0]}
                  name="Qtd. caçambas"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <RankingTable
          title="Por CPF (limite: 6/ano)"
          rows={abuseReportData?.rankingCpf ?? []}
          valueKey="cpf"
          badgeClass="bg-red-100 text-red-800"
          onOpen={(item) => handleOpenHistoryModal("cpf", item)}
        />

        <RankingTable
          title="Por endereço (limite: 4/ano)"
          rows={abuseReportData?.rankingAddress ?? []}
          valueKey="address"
          badgeClass="bg-orange-100 text-orange-800"
          onOpen={(item) => handleOpenHistoryModal("address", item)}
        />
      </div>

      {historyModalPayload && (
        <AbuseHistoryModal
          open={isHistoryModalOpen}
          onClose={handleCloseHistoryModal}
          payload={historyModalPayload}
        />
      )}
    </div>
  );
}

interface RankingRow {
  total: number;
  [key: string]: unknown;
}

function RankingTable({
  title,
  rows,
  valueKey,
  badgeClass,
  onOpen,
}: {
  title: string;
  rows: RankingRow[];
  valueKey: string;
  badgeClass: string;
  onOpen(item: RankingRow): void;
}) {
  return (
    <div className="bg-white rounded-xl overflow-hidden">
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-100">
        <h3 className="font-semibold text-gray-700">{title}</h3>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {rows.length === 0 ? (
          <p className="text-center text-gray-500 py-6">
            Nenhum abuso detectado.
          </p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {rows.map((item) => (
              <li
                key={String(item[valueKey])}
                className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-gray-50"
              >
                <span
                  className="font-medium text-gray-900 truncate"
                  title={String(item[valueKey])}
                >
                  {String(item[valueKey])}
                </span>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`text-xs font-medium px-2.5 py-0.5 rounded ${badgeClass}`}
                  >
                    {item.total}
                  </span>

                  <button
                    type="button"
                    onClick={() => onOpen(item)}
                    className="text-[#00786f] hover:underline font-medium cursor-pointer text-sm"
                  >
                    Ver histórico
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
