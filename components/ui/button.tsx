"use client";

import type { ReactNode } from "react";
import { Button as HeroUIButton } from "@heroui/react";
import type { ButtonProps as HeroUIButtonProps } from "@heroui/react";

export type AppButtonVariant =
  | "primary"
  | "brand"
  | "secondary"
  | "ghost"
  | "borderless"
  | "danger"
  | "warning"
  | "success"
  | "indigo"
  | "transparent";

export type AppButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends Omit<HeroUIButtonProps, "variant" | "size"> {
  variant?: AppButtonVariant;
  size?: AppButtonSize;
  children: ReactNode;
  fullWidth?: boolean;
  isIconOnly?: boolean;
  isCompact?: boolean;
  id?: string;
}

const getHeroVariant = (variant: AppButtonVariant): HeroUIButtonProps["variant"] => {
  switch (variant) {
    case "brand":
    case "primary":
      return "primary";
    case "secondary":
      return "secondary";
    case "ghost":
    case "borderless":
      return "ghost";
    case "danger":
      return "danger";
    case "transparent":
      return "ghost";
    default:
      return "primary";
  }
};

export function Button({
  variant = "primary",
  size = "md",
  children,
  id = "",
  fullWidth = false,
  isIconOnly = false,
  isCompact = false,
  className = "",
  ...props
}: ButtonProps) {
  const heroVariant = getHeroVariant(variant);

  const baseStyles =
    "font-semibold transition-all duration-200 flex items-center justify-center active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed rounded-sm";

  const variantStyles: Record<AppButtonVariant, string> = {
    primary:
      "!bg-brand !text-white !border-transparent hover:!bg-brand-hover",
    brand:
      "cta-btn !bg-brand !text-bg !border-transparent hover:!bg-brand-hover",
    secondary:
      "!bg-surface !text-foreground !border-border-muted hover:!bg-surface-hover",
    ghost:
      "!bg-transparent !border-border-muted !text-foreground hover:!bg-bg/50",
    borderless:
      "!border-transparent !text-foreground hover:!bg-bg/50",
    danger:
      "!bg-danger/20 !text-destructive !border-danger/20 hover:!bg-danger/30",
    warning:
      "!bg-warning/20 !text-warning !border-warning/20 hover:!bg-warning/30",
    success:
      "!bg-success/20 !text-success !border-success/20 hover:!bg-success/30",
    indigo:
      "!bg-label-indigo/10 !text-label-indigo !border-label-indigo/20 hover:!bg-label-indigo/20",

      transparent:
        " !backdrop-blur-xl !bg-white/15 !border-[var(--btn-border)] !text-foreground  hover:!bg-white/25",
  };

  const sizeStylesByIcon = {
    sm: "w-9 h-9 min-w-0 p-0",
    md: "w-10 h-10 min-w-0 p-0",
    lg: "w-11 h-11 min-w-0 p-0",
  } as const;

  const sizeStyles = {
    sm: "px-6 h-9 text-xs tracking-[0.2em] uppercase",
    md: "px-4 h-10 text-sm tracking-[0.15em] uppercase",
    lg: "px-12 py-4 h-auto text-sm tracking-[0.25em] uppercase",
  } as const;

  const finalSizeStyles = isIconOnly
    ? sizeStylesByIcon[size]
    : sizeStyles[size];

  const finalClassName = `${baseStyles} ${variantStyles[variant]} ${finalSizeStyles} ${
    fullWidth ? "w-full" : "w-fit"
  } ${isCompact ? "px-3 h-auto py-2" : ""} ${className}`.trim();

  return (
    <HeroUIButton
      id={id}
      variant={heroVariant}
      fullWidth={fullWidth}
      isIconOnly={isIconOnly}
      className={finalClassName}
      {...props}
    >
      {children}
    </HeroUIButton>
  );
}
