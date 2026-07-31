interface RankingItem {
  id: string;
  label: string;
  count: number;
}

interface RankingListProps {
  title: string;
  items: RankingItem[];
  emptyMessage?: string;
}

/** Ranking em barras proporcionais — mais legível que pizza para nomes longos. */
export function RankingList({
  title,
  items,
  emptyMessage = "Sem dados no período.",
}: RankingListProps) {
  const max = Math.max(...items.map((item) => item.count), 1);

  return (
    <div className="bg-white rounded-xl p-4">
      <h3 className="font-bold text-gray-800 mb-3">{title}</h3>

      {items.length === 0 && (
        <p className="text-sm text-gray-500 py-4 text-center">{emptyMessage}</p>
      )}

      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id} className="space-y-1">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="text-gray-700 truncate">{item.label}</span>
              <span className="font-semibold text-gray-800 shrink-0">
                {item.count}
              </span>
            </div>

            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-600 rounded-full"
                style={{ width: `${(item.count / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
