import { cn } from "@/lib/utils";
import { Eyebrow, type EyebrowTone } from "@/components/ui/Eyebrow";

export type SectionTone = "light" | "dark" | "lavender";

interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowIndex?: string;
  eyebrowTone?: EyebrowTone;
  title: string;
  description?: string;
  tone?: SectionTone;
  align?: "left" | "center";
  size?: "display" | "headline";
  className?: string;
}

const TITLE_TONE: Record<SectionTone, string> = {
  light: "text-light-on-surface",
  dark: "text-dark-on-surface",
  lavender: "text-on-lavender",
};

const DESC_TONE: Record<SectionTone, string> = {
  light: "text-light-on-surface-variant",
  dark: "text-dark-on-surface-variant",
  lavender: "text-on-lavender/80",
};

const DEFAULT_EYEBROW_TONE: Record<SectionTone, EyebrowTone> = {
  light: "light",
  dark: "dark",
  lavender: "light",
};

export function SectionHeading({
  eyebrow,
  eyebrowIndex,
  eyebrowTone,
  title,
  description,
  tone = "light",
  align = "left",
  size = "display",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center mx-auto max-w-2xl" : "items-start max-w-3xl",
        className
      )}
    >
      {eyebrow ? (
        <Eyebrow
          index={eyebrowIndex}
          tone={eyebrowTone ?? DEFAULT_EYEBROW_TONE[tone]}
        >
          {eyebrow}
        </Eyebrow>
      ) : null}
      <h2
        className={cn(
          size === "display" ? "type-display-md" : "type-headline-lg",
          TITLE_TONE[tone]
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn("type-body-lg max-w-2xl", DESC_TONE[tone])}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
