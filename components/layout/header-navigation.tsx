"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { navigation } from "@/data/portfolio";

export function HeaderNavigation() {
  const pathname = usePathname();
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
    if (trigger.current?.getClientRects().length) trigger.current.focus();
  }

  return (
    <div
      className="contents"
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
        className="col-start-2 row-start-1 rounded-full! shadow-paper lg:hidden"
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
        className={`col-span-full row-start-2 mt-2 min-w-48 justify-self-center rounded-3xl border border-border bg-surface p-2.5 font-mono text-caption shadow-paper lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:mt-0 lg:block lg:rounded-full ${open ? "block" : "hidden"}`}
      >
        <ul className="grid gap-1 lg:flex lg:items-center lg:gap-2">
          {navigation.map(({ label, href }) => {
            const active = href === pathname;
            const itemClass = "flex min-h-11 items-center rounded-full px-4";

            return (
              <li key={label}>
                {href ? (
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onClick={open ? closeMenu : undefined}
                    className={`${itemClass} ${active ? "bg-primary text-on-primary hover:bg-primary-hover" : "hover:bg-surface-hover"}`}
                  >
                    {label}
                  </Link>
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
