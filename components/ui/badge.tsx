import type { ReactNode } from "react";

const variants = {
  default: "bg-surface text-foreground",
  outline: "text-foreground",
  accent: "bg-accent text-on-accent",
};

export function Badge({
  variant = "default",
  className = "",
  children,
}: {
  variant?: keyof typeof variants;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-block max-w-full rounded-paper border border-border px-2 py-0.5 font-mono text-caption wrap-break-word ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
