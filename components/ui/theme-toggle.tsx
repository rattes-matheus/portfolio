"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useId, useSyncExternalStore } from "react";

const options = [
  { value: "light", label: "Claro", Icon: Sun },
  { value: "dark", label: "Escuro", Icon: Moon },
  { value: "system", label: "Sistema", Icon: Monitor },
] as const;

// The server snapshot keeps the controls inactive until browser preferences can be read.
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const name = useId();
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  return (
    <fieldset
      disabled={!mounted}
      className={compact ? "min-w-0" : "mt-6 min-w-0"}
    >
      <legend
        className={
          compact ? "sr-only" : "mb-2 font-mono text-caption text-secondary"
        }
      >
        Tema da página
      </legend>
      <div className={compact ? "flex" : "flex flex-wrap gap-2"}>
        {options.map(({ value, label, Icon }) => (
          <div key={value} className="relative">
            <input
              id={`${name}-${value}`}
              className="peer sr-only"
              type="radio"
              name={name}
              value={value}
              checked={mounted && theme === value}
              onChange={() => setTheme(value)}
            />
            <label
              htmlFor={`${name}-${value}`}
              className={`flex min-h-11 cursor-pointer items-center gap-1.5 rounded-paper border border-focus bg-surface px-2.5 text-caption font-medium text-foreground peer-checked:bg-primary peer-checked:text-on-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-focus peer-disabled:cursor-default hover:bg-surface-hover peer-checked:hover:bg-primary-hover motion-safe:transition-colors ${compact ? "min-w-11 justify-center" : ""}`}
            >
              <Icon aria-hidden="true" className="size-4 shrink-0" />
              <span className={compact ? "sr-only" : undefined}>{label}</span>
            </label>
          </div>
        ))}
      </div>
    </fieldset>
  );
}
