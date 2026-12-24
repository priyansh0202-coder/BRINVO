import { StudioIcon } from "@/components/icons";
import type { ServiceItemData } from "@/data/services";
import { cn } from "@/lib/utils";

interface ServiceItemProps {
  service: ServiceItemData;
  isActive: boolean;
  onSelect: () => void;
}

export function ServiceItem({
  service,
  isActive,
  onSelect,
}: ServiceItemProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      aria-controls={`service-panel-${service.id}`}
      id={`service-tab-${service.id}`}
      onClick={onSelect}
      className={cn(
        "group w-full text-left rounded-xl px-5 py-4 md:px-6 md:py-5 border transition-colors duration-200 cursor-pointer",
        "flex items-center justify-between gap-4",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender",
        isActive
          ? "bg-dark-surface-container border-lavender text-dark-on-surface"
          : "bg-dark-surface-container-low/60 border-dark-outline-variant text-dark-on-surface-variant hover:border-dark-on-surface-variant/50 hover:text-dark-on-surface"
      )}
    >
      <div className="flex items-center gap-4 min-w-0">
        <span
          className={cn(
            "type-mono-sm inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
            isActive
              ? "bg-lavender text-on-lavender"
              : "bg-dark-surface-container text-dark-on-surface-variant group-hover:text-dark-on-surface"
          )}
        >
          {service.index}
        </span>
        <div className="min-w-0">
          <p className="type-title-lg truncate">{service.title}</p>
          <p className="type-body-md text-dark-on-surface-variant truncate hidden sm:block">
            {service.summary}
          </p>
        </div>
      </div>

      <span
        className={cn(
          "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
          isActive
            ? "bg-yellow text-on-yellow"
            : "bg-dark-surface-container text-dark-on-surface-variant group-hover:text-dark-on-surface"
        )}
      >
        <StudioIcon
          name={isActive ? "arrow-up-right" : service.icon}
          size={18}
        />
      </span>
    </button>
  );
}
