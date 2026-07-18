export const HEALTH_GOALS = [
  "Weight management",
  "Diabetes & blood sugar control",
  "Sports & performance nutrition",
  "Digestive health",
  "General wellness",
  "Other",
] as const;

export type HealthGoal = (typeof HEALTH_GOALS)[number];