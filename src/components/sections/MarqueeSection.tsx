import { MARQUEE_ITEMS } from "@/lib/constants";
import { getRevealProps } from "@/lib/reveal";

function MarqueeTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {MARQUEE_ITEMS.map((item) => (
        <div key={item} className="flex items-center gap-8">
          <span className="font-display text-sm md:text-base font-semibold tracking-wider uppercase text-light-on-surface whitespace-nowrap">
            {item}
          </span>
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent-orange text-on-accent-orange font-mono text-xs leading-none"
          >
            &#x2733;&#xFE0E;
          </span>
        </div>
      ))}
    </div>
  );
}

export function MarqueeSection() {
  return (
    <section
      aria-label="Core studio capabilities"
      {...getRevealProps("fade")}
      className="marquee-wrapper w-full overflow-hidden border-y border-light-outline-variant bg-light-surface-container-low py-4 md:py-5"
    >
      <div className="animate-marquee">
        <MarqueeTrack />
        <MarqueeTrack hidden />
      </div>
    </section>
  );
}
