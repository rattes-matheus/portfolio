import Link from "next/link";
import type { ComponentProps } from "react";

export type NavigationLinkProps = ComponentProps<"a"> & { href: string };

export function NavigationLink({
  href,
  target,
  rel,
  download,
  ...props
}: NavigationLinkProps) {
  const relation =
    rel ?? (target === "_blank" ? "noopener noreferrer" : undefined);

  if (
    /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href) ||
    (download != null && download !== false)
  ) {
    return (
      <a
        {...props}
        href={href}
        target={target}
        rel={relation}
        download={download}
      />
    );
  }

  return <Link {...props} href={href} target={target} rel={relation} />;
}
