"use client";

import { LanguageToggle } from "@/components/ui/language-toggle";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { usePathname } from "next/navigation";
import { HeaderNavigation } from "./header-navigation";
import { useMobileLayout } from "./use-mobile-layout";

export function Header() {
  const isHome = usePathname() === "/";
  const isMobile = useMobileLayout();

  if (isHome && isMobile) return null;

  return (
    <header
      className={`relative mx-auto mt-(--site-header-top) grid min-h-(--site-header-height) w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-gutter ${isHome ? "max-lg:hidden" : ""}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-gutter top-1/2 hidden h-px bg-focus/35 lg:block"
      />
      <HeaderNavigation />
      {isHome && (
        <div className="relative col-start-1 row-start-1 justify-self-start">
          <LanguageToggle />
        </div>
      )}
      <div className="relative col-start-3 row-start-1 justify-self-end">
        <ThemeToggle />
      </div>
    </header>
  );
}
