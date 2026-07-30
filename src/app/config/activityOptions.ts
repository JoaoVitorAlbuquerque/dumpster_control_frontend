/** Uso da caçamba. Só se aplica a serviços com `requiresActivity: true`. */
export type Activity = "CLEANING" | "TREE" | "CONSTRUCTION" | "GROUND";

export const ACTIVITY_LABELS: Record<Activity, string> = {
  CLEANING: "Limpeza",
  TREE: "Árvore",
  CONSTRUCTION: "Construção",
  GROUND: "Terra",
};

export const activityOptions = Object.entries(ACTIVITY_LABELS).map(
  ([value, label]) => ({ value, label }),
);
