import {
  eachDayOfInterval,
  eachMonthOfInterval,
  eachWeekOfInterval,
  format,
  parseISO,
} from "date-fns";
import type {
  AnalyticsBucket,
  ServiceOrderAnalyticsTimePoint,
} from "../entities/ServiceOrderAnalytics";

// Um switch em vez de um mapa: as três funções do date-fns têm assinaturas
// genéricas distintas, e a união delas não é chamável.
function eachOfInterval(
  interval: { start: Date; end: Date },
  bucket: AnalyticsBucket,
): Date[] {
  switch (bucket) {
    case "week":
      return eachWeekOfInterval(interval);
    case "month":
      return eachMonthOfInterval(interval);
    default:
      return eachDayOfInterval(interval);
  }
}

/**
 * A API omite buckets sem movimento. O gráfico de linha precisa da série
 * contínua, senão períodos parados viram uma reta ligando pontos distantes.
 */
export function fillTimeSeriesGaps(
  points: ServiceOrderAnalyticsTimePoint[],
  bucket: AnalyticsBucket,
): ServiceOrderAnalyticsTimePoint[] {
  if (points.length < 2) return points;

  const byDate = new Map(points.map((point) => [point.date, point]));

  const start = parseISO(points[0].date);
  const end = parseISO(points[points.length - 1].date);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return points;
  }

  return eachOfInterval({ start, end }, bucket).map((date) => {
    const key = format(date, "yyyy-MM-dd");

    return byDate.get(key) ?? { date: key, created: 0, completed: 0 };
  });
}
