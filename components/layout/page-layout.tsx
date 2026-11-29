import type { ReactNode } from "react";

export function PageLayout({
  children,
  header,
  footer,
}: {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      {header}
      <main className="flex-auto">{children}</main>
      {footer}
    </div>
  );
}
