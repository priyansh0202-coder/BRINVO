import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "lavender"
  | "yellow"
  | "outline-light"
  | "outline-dark";

export type ButtonSize = "md" | "lg" | "sm";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-dark-surface text-dark-on-surface hover:bg-indigo hover:text-on-indigo focus-visible:outline-indigo",
  secondary:
    "bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container focus-visible:outline-dark-surface",
  lavender:
    "bg-lavender text-on-lavender hover:bg-yellow hover:text-on-yellow focus-visible:outline-lavender",
  yellow:
    "bg-yellow text-on-yellow hover:bg-lavender hover:text-on-lavender focus-visible:outline-yellow",
  "outline-light":
    "bg-transparent text-light-on-surface border border-light-outline-variant hover:border-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-dark-surface",
  "outline-dark":
    "bg-transparent text-dark-on-surface border border-dark-outline-variant hover:border-lavender hover:text-lavender focus-visible:outline-lavender",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 type-label-sm",
  md: "px-6 py-3 type-label-lg",
  lg: "px-7 py-3.5 type-label-lg",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed";

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

type AnchorProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
  };

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

export type ButtonProps = AnchorProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
    ...rest
  } = props;

  const classes = cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  if ("href" in props && props.href !== undefined) {
    const anchorProps = rest as Omit<
      AnchorHTMLAttributes<HTMLAnchorElement>,
      keyof CommonProps
    >;
    return (
      <a href={props.href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof CommonProps
  >;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={classes}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
