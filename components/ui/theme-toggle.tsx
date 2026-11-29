"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-label="Tema escuro"
      aria-checked={isDark}
      disabled={!mounted}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex min-h-11 w-20 cursor-pointer items-center justify-center rounded-full disabled:cursor-default"
    >
      <span
        aria-hidden="true"
        className="relative isolate grid h-10 w-full grid-cols-2 gap-2 place-items-center rounded-full border border-focus bg-primary text-on-primary shadow-paper"
      >
        <span
          className={`absolute inset-s-0.5 -z-10 size-8 rounded-full bg-background motion-safe:transition-transform ${isDark ? "translate-x-[2.625rem]" : ""}`}
        />
        <Sun size={16} className={isDark ? undefined : "text-foreground"} />
        <Moon size={16} className={isDark ? "text-foreground" : undefined} />
      </span>
    </button>
  );
}
