import type { Modifier } from "@dnd-kit/core";

/**
 * Trava o arraste no eixo vertical. Equivale ao modificador homônimo de
 * `@dnd-kit/modifiers` — local para não adicionar um pacote inteiro por uma
 * função pura de uma linha.
 */
export const restrictToVerticalAxis: Modifier = ({ transform }) => ({
  ...transform,
  x: 0,
});
