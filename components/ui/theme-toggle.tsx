"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { useLanguage } from "@/components/providers/language-provider";
import { PreferenceSwitch } from "./preference-switch";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { messages } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <PreferenceSwitch
      compact={compact ? "theme" : undefined}
      label={messages.preferences.darkTheme}
      checked={isDark}
      disabled={!mounted}
      onToggle={() => setTheme(isDark ? "light" : "dark")}
      first={
        <Sun size={16} className={isDark ? undefined : "text-foreground"} />
      }
      second={
        <Moon size={16} className={isDark ? "text-foreground" : undefined} />
      }
    />
  );
}
