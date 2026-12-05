import { en } from "./en";
import { ptBR } from "./pt-BR";

export const defaultLocale = "pt-BR";
export const languageStorageKey = "portfolio-language";
export const dictionaries = { [defaultLocale]: ptBR, en };

export type Locale = keyof typeof dictionaries;

export function isLocale(value: string | null): value is Locale {
  return value === defaultLocale || value === "en";
}

export function interpolate(
  message: string,
  values: Record<string, string | number>,
) {
  return message.replace(/\{(\w+)\}/g, (token, name: string) =>
    Object.hasOwn(values, name) ? String(values[name]) : token,
  );
}
