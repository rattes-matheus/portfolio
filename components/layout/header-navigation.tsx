"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { navigation } from "@/data/portfolio";

export function HeaderNavigation() {
  const pathname = usePathname();
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    if (pathname !== "/" || typeof IntersectionObserver === "undefined") return;

    const about = document.getElementById("sobre");
    if (!about) return;

    let observer: IntersectionObserver | undefined;

    function observeSection(section: HTMLElement) {
      observer?.disconnect();

      const height = document.documentElement.clientHeight;
      // Keep the observation line reachable when Sobre is shorter than the viewport.
      const line = Math.max(
        Math.floor(height * 0.4),
        height - section.offsetHeight + 1,
      );
      observer = new IntersectionObserver(
        ([entry]) =>
          setActiveSection(entry.isIntersecting ? "sobre" : "inicio"),
        { rootMargin: `-${line}px 0px -${height - line - 1}px 0px` },
      );
      observer.observe(section);
    }

    const refresh = () => observeSection(about);
    const resizeObserver = new ResizeObserver(refresh);
    resizeObserver.observe(about);
    window.addEventListener("resize", refresh);

    return () => {
      window.removeEventListener("resize", refresh);
      resizeObserver.disconnect();
      observer?.disconnect();
    };
  }, [pathname]);

  function closeMenu() {
    setOpen(false);
    if (trigger.current?.getClientRects().length) trigger.current.focus();
  }

  return (
    <div
      className="pointer-events-none fixed top-(--site-header-top) left-1/2 z-50 flex max-w-[calc(100%-2rem)] -translate-x-1/2 flex-col items-center"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.preventDefault();
          closeMenu();
        }
      }}
    >
      <Button
        ref={trigger}
        size="sm"
        variant="secondary"
        className="pointer-events-auto rounded-full! shadow-paper lg:hidden"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        {open ? (
          <X aria-hidden="true" size={20} />
        ) : (
          <Menu aria-hidden="true" size={20} />
        )}
      </Button>
      <nav
        id={id}
        aria-label="Navegação principal"
        className={`pointer-events-auto mt-2 max-h-[calc(100dvh-5rem)] min-w-48 overflow-y-auto rounded-3xl border border-border bg-surface p-2.5 font-mono text-caption shadow-paper lg:mt-0 lg:block lg:rounded-full ${open ? "block" : "hidden"}`}
      >
        <ul className="grid gap-1 lg:flex lg:items-center lg:gap-2">
          {navigation.map(({ label, section, available }) => {
            const active = pathname === "/" && section === activeSection;
            const itemClass = "flex min-h-11 items-center rounded-full px-4";

            return (
              <li key={label}>
                {available ? (
                  <a
                    href={`${pathname === "/" ? "" : "/"}#${section}`}
                    aria-current={active ? "location" : undefined}
                    onClick={open ? closeMenu : undefined}
                    className={`${itemClass} ${active ? "bg-primary text-on-primary hover:bg-primary-hover" : "hover:bg-surface-hover"}`}
                  >
                    {label}
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className={`${itemClass} justify-between gap-2 text-secondary`}
                  >
                    {label}
                    <span className="lg:sr-only">Em breve</span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
