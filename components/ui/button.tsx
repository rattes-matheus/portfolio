import type { ComponentProps, ReactNode } from "react";

const variants = {
  primary: "border-transparent bg-primary text-on-primary",
  secondary: "border-focus bg-surface text-foreground",
  ghost: "border-transparent text-foreground",
};

const hoverStyles = {
  primary: "hover:bg-primary-hover",
  secondary: "hover:bg-surface-hover",
  ghost: "hover:bg-surface-hover",
};

const sizes = {
  sm: "px-3 py-1.5 text-caption",
  md: "px-4 py-2 text-body",
  lg: "min-h-12 px-5 py-3 text-body",
};

export type ButtonAppearance = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

export function buttonClassName({
  variant = "primary",
  size = "md",
  className,
  disabled = false,
}: ButtonAppearance & { disabled?: boolean }) {
  const appearance = disabled
    ? "cursor-not-allowed border-dashed border-border bg-surface text-secondary"
    : `${variants[variant]} ${hoverStyles[variant]} active:bg-accent active:text-on-accent`;

  return [
    "inline-flex min-h-11 min-w-11 max-w-full items-center justify-center gap-2 rounded-button border text-center font-medium motion-safe:transition-colors",
    sizes[size],
    appearance,
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

type ButtonProps = ComponentProps<"button"> &
  ButtonAppearance & {
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
  };

export function Button({
  type = "button",
  variant,
  size,
  className,
  disabled,
  leadingIcon,
  trailingIcon,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      className={buttonClassName({ variant, size, className, disabled })}
    >
      {leadingIcon && (
        <span aria-hidden="true" className="shrink-0">
          {leadingIcon}
        </span>
      )}
      {children}
      {trailingIcon && (
        <span aria-hidden="true" className="shrink-0">
          {trailingIcon}
        </span>
      )}
    </button>
  );
}
