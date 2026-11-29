import type { ComponentPropsWithoutRef } from "react";

export function Section({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"section">) {
  return <section {...props} className={`py-section ${className}`} />;
}
