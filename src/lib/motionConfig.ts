export const easing = {
  expo: [0.22, 1, 0.36, 1] as const,
  smooth: [0.65, 0, 0.35, 1] as const,
  spring: { type: "spring" as const, stiffness: 300, damping: 30 },
  springBouncy: { type: "spring" as const, stiffness: 400, damping: 25 },
};

export const duration = {
  fast: 0.2,
  normal: 0.4,
  slow: 0.8,
  cinematic: 1.2,
};

export const stagger = {
  fast: 0.04,
  normal: 0.08,
  slow: 0.12,
};
