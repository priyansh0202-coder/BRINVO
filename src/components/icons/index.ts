import { createElement } from "react";
import type { LucideIcon, LucideProps } from "lucide-react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  FileText,
  Globe,
  Layers,
  Menu,
  Send,
  ShoppingBag,
  Sparkles,
  X,
  Zap,
} from "lucide-react";

export type IconName =
  | "globe"
  | "layers"
  | "shopping-bag"
  | "sparkles"
  | "arrow-up-right"
  | "arrow-right"
  | "menu"
  | "x"
  | "check"
  | "code"
  | "cpu"
  | "file-text"
  | "send"
  | "zap";

const ICON_REGISTRY: Record<IconName, LucideIcon> = {
  globe: Globe,
  layers: Layers,
  "shopping-bag": ShoppingBag,
  sparkles: Sparkles,
  "arrow-up-right": ArrowUpRight,
  "arrow-right": ArrowRight,
  menu: Menu,
  x: X,
  check: Check,
  code: Code2,
  cpu: Cpu,
  "file-text": FileText,
  send: Send,
  zap: Zap,
};

export interface StudioIconProps extends Omit<LucideProps, "ref"> {
  name: IconName;
}

export function StudioIcon({
  name,
  size = 20,
  strokeWidth = 1.75,
  ...props
}: StudioIconProps) {
  const IconComponent = ICON_REGISTRY[name];
  return createElement(IconComponent, {
    size,
    strokeWidth,
    "aria-hidden": true,
    ...props,
  });
}

export {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  FileText,
  Globe,
  Layers,
  Menu,
  Send,
  ShoppingBag,
  Sparkles,
  X,
  Zap,
};
