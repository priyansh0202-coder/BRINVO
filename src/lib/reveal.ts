import type { CSSProperties } from "react";

export type RevealVariant = "fade-up" | "slide-left" | "slide-right" | "fade";

export interface RevealAttributes {
  "data-reveal": RevealVariant;
  style?: CSSProperties;
}

const STAGGER_STEP_MS = 80;
const STAGGER_MAX_MS = 400;

export function getRevealProps(
  variant: RevealVariant = "fade-up",
  index = 0
): RevealAttributes {
  const delayMs = Math.min(Math.max(index, 0) * STAGGER_STEP_MS, STAGGER_MAX_MS);

  if (delayMs === 0) {
    return { "data-reveal": variant };
  }

  return {
    "data-reveal": variant,
    style: { "--reveal-delay": `${delayMs}ms` } as CSSProperties,
  };
}
