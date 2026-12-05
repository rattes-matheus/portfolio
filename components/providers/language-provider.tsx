"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import {
  defaultLocale,
  dictionaries,
  isLocale,
  languageStorageKey,
  type Locale,
} from "@/i18n/locale";

let currentLocale: Locale | undefined;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getLocale() {
  const { lang } = document.documentElement;
  return (currentLocale ??= isLocale(lang) ? lang : defaultLocale);
}

function updateLocale(locale: Locale) {
  if (getLocale() === locale) return;

  const root = document.documentElement;
  const { scrollX, scrollY } = window;
  const dialog = document.querySelector<HTMLDialogElement>(
    "dialog[data-portfolio-dialog][open]",
  );
  const dialogTop = dialog?.scrollTop;
  root.dataset.languageChanging = "";

  flushSync(() => {
    currentLocale = locale;
    listeners.forEach((listener) => listener());
  });

  window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
  if (dialog && dialogTop !== undefined) dialog.scrollTop = dialogTop;

  requestAnimationFrame(() => {
    delete root.dataset.languageChanging;
  });
}

function setLocale(locale: Locale) {
  updateLocale(locale);
  try {
    localStorage.setItem(languageStorageKey, locale);
  } catch {
    // The language still changes if storage is unavailable.
  }
}

const LanguageContext = createContext<Locale>(defaultLocale);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore<Locale>(
    subscribe,
    getLocale,
    () => defaultLocale,
  );
  const pathname = usePathname();

  useLayoutEffect(() => {
    const root = document.documentElement;
    // On an English reload the first hydration pass still matches the PT HTML.
    if (
      root.hasAttribute("data-language-pending") &&
      locale === defaultLocale
    ) {
      return;
    }
    root.lang = locale;
    delete root.dataset.languagePending;
  }, [locale]);

  useEffect(() => {
    const metadata = dictionaries[locale].metadata;
    if (pathname === "/") document.title = metadata.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", metadata.description);
  }, [locale, pathname]);

  useEffect(() => {
    function syncLanguage(event: StorageEvent) {
      if (event.key === languageStorageKey || event.key === null) {
        updateLocale(isLocale(event.newValue) ? event.newValue : defaultLocale);
      }
    }
    window.addEventListener("storage", syncLanguage);
    return () => window.removeEventListener("storage", syncLanguage);
  }, []);

  return <LanguageContext value={locale}>{children}</LanguageContext>;
}

export function useLanguage() {
  const locale = useContext(LanguageContext);

  return { locale, messages: dictionaries[locale], setLocale };
}
