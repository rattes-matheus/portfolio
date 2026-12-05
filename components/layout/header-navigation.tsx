"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { navigation } from "@/data/portfolio";

export function HeaderNavigation() {
  const {
    messages: { navigation: copy },
  } = useLanguage();
  const pathname = usePathname();
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = navigation
      .filter(({ available }) => available)
      .map(({ section }) => document.getElementById(section))
      .filter((section) => section !== null);

    let frame: number | undefined;

    function updateActiveSection() {
      frame = undefined;
      const readingLine = document.documentElement.clientHeight * 0.4;
      let active = "inicio";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= readingLine) {
          active = section.id;
        }
      }
      setActiveSection(active);
    }

    function scheduleUpdate() {
      frame ??= window.requestAnimationFrame(updateActiveSection);
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    sections.forEach((section) => resizeObserver.observe(section));
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      resizeObserver.disconnect();
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  function closeMenu() {
    setOpen(false);
    if (trigger.current?.getClientRects().length) trigger.current.focus();
  }

  return (
    <div
      className="pointer-events-none relative z-50 flex flex-col items-start max-lg:col-start-1 max-lg:row-start-1 max-lg:justify-self-start lg:fixed lg:top-(--site-header-top) lg:left-1/2 lg:max-w-[calc(100%-2rem)] lg:-translate-x-1/2 lg:items-center"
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
        className="pointer-events-auto size-11 rounded-button shadow-paper lg:hidden"
        aria-label={open ? copy.close : copy.open}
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
        aria-label={copy.label}
        className={`pointer-events-auto mt-2 max-h-[calc(100dvh-5rem)] min-w-48 overflow-y-auto rounded-3xl border border-border bg-surface p-2.5 font-mono text-caption shadow-paper max-lg:absolute max-lg:top-full max-lg:left-0 lg:mt-0 lg:block lg:rounded-full ${open ? "block" : "hidden"}`}
      >
        <ul className="grid gap-1 lg:flex lg:items-center xl:gap-2">
          {navigation.map(({ section, available }) => {
            const active = pathname === "/" && section === activeSection;
            const itemClass =
              "flex min-h-11 items-center rounded-full px-4 lg:px-3 xl:px-4";

            return (
              <li key={section}>
                {available ? (
                  <a
                    href={`${pathname === "/" ? "" : "/"}#${section}`}
                    aria-current={active ? "location" : undefined}
                    onClick={open ? closeMenu : undefined}
                    className={`${itemClass} ${active ? "bg-primary text-on-primary hover:bg-primary-hover" : "hover:bg-surface-hover"}`}
                  >
                    {copy[section]}
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className={`${itemClass} justify-between gap-2 text-secondary`}
                  >
                    {copy[section]}
                    <span className="lg:sr-only">{copy.soon}</span>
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
