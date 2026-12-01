/**
 * A API manda horas decimais (`0.2`, `10.5`). Ler "0,2 horas" não diz nada a
 * quem está operando, então abaixo de uma hora o texto vira minutos e acima
 * dela vira `1h 30min`.
 *
 * ⚠️ A precisão é da API, não daqui: ela arredonda para uma casa decimal, então
 * os minutos saem sempre em múltiplos de 6.
 */
function split(value: number) {
  const totalMinutes = Math.round(value * 60);

  return {
    totalMinutes,
    hours: Math.floor(totalMinutes / 60),
    minutes: totalMinutes % 60,
  };
}

/** Texto por extenso: `12 minutos`, `1 hora`, `1h 30min`. */
export function formatHours(value: number | null | undefined) {
  if (value === null || value === undefined) return null;

  const { totalMinutes, hours, minutes } = split(value);

  // Duas transições em sequência arredondam para zero — dizer "0 minutos"
  // pareceria erro de cálculo.
  if (totalMinutes === 0) return "menos de 1 minuto";

  if (hours === 0) return `${minutes} ${minutes === 1 ? "minuto" : "minutos"}`;

  if (minutes === 0) return `${hours} ${hours === 1 ? "hora" : "horas"}`;

  return `${hours}h ${minutes}min`;
}

/** Versão curta para badges e listas: `45min`, `6h`, `1h30`. */
export function formatHoursShort(value: number | null | undefined) {
  if (value === null || value === undefined) return null;

  const { totalMinutes, hours, minutes } = split(value);

  if (totalMinutes === 0) return "<1min";

  if (hours === 0) return `${minutes}min`;

  return minutes === 0 ? `${hours}h` : `${hours}h${minutes}`;
}
