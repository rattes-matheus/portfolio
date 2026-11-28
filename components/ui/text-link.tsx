import type { ReactNode } from "react";
import { NavigationLink, type NavigationLinkProps } from "./navigation-link";

export function TextLink({
  className = "",
  children,
  icon,
  ...props
}: NavigationLinkProps & { icon?: ReactNode }) {
  return (
    <NavigationLink
      {...props}
      className={`text-foreground underline decoration-primary underline-offset-4 hover:decoration-2 active:bg-accent active:text-on-accent ${className}`}
    >
      {children}
      {icon && (
        <span aria-hidden="true" className="ms-1 inline-flex align-text-bottom">
          {icon}
        </span>
      )}
    </NavigationLink>
  );
}
