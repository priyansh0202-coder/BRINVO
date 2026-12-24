import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type EyebrowTone = "light" | "dark" | "lavender" | "yellow" | "indigo";

interface EyebrowProps {
  children: ReactNode;
  tone?: EyebrowTone;
  index?: string;
  className?: string;
}

const TONE_STYLES: Record<EyebrowTone, string> = {
  light:
    "bg-light-surface-container-low text-light-on-surface border border-light-outline-variant",
  dark: "bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant",
  lavender: "bg-lavender text-on-lavender",
  yellow: "bg-yellow text-on-yellow",
  indigo: "bg-indigo text-on-indigo",
};

export function Eyebrow({
  children,
  tone = "light",
  index,
  className,
}: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 type-mono-sm uppercase tracking-wider",
        TONE_STYLES[tone],
        className
      )}
    >
      {index ? (
        <span className="opacity-70" aria-hidden="true">
          {index}
        </span>
      ) : null}
      <span>{children}</span>
    </span>
  );
}
