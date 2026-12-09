"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { PreferenceSwitch } from "./preference-switch";

export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { locale, messages, setLocale } = useLanguage();
  const isEnglish = locale === "en";

  return (
    <PreferenceSwitch
      compact={compact ? "language" : undefined}
      label={messages.preferences.english}
      checked={isEnglish}
      onToggle={() => setLocale(isEnglish ? "pt-BR" : "en")}
      first={
        <span
          className={`font-mono text-caption font-medium ${isEnglish ? "" : "text-foreground"}`}
        >
          PT
        </span>
      }
      second={
        <span
          className={`font-mono text-caption font-medium ${isEnglish ? "text-foreground" : ""}`}
        >
          EN
        </span>
      }
    />
  );
}
