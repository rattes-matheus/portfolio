"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/data/portfolio";

export function HeaderNavigation() {
  const {
    messages: { navigation: copy },
  } = useLanguage();
  const pathname = usePathname();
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

  return (
    <div className="pointer-events-none fixed top-(--site-header-top) left-1/2 z-50 hidden max-w-[calc(100%-2rem)] -translate-x-1/2 flex-col items-center lg:flex">
      <nav
        aria-label={copy.label}
        className="pointer-events-auto max-h-[calc(100dvh-5rem)] min-w-48 overflow-y-auto rounded-full border border-border bg-surface p-2.5 font-mono text-caption shadow-paper"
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
