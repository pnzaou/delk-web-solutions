import { en } from "./en";
import { fr } from "./fr";
import type { Dictionary } from "./types";

export type { Dictionary } from "./types";

export const locales = ["fr", "en"] as const;

export type Locale = (typeof locales)[number];

/** Le français n'est pas préfixé : il reste servi à la racine du domaine. */
export const defaultLocale: Locale = "fr";

/** Nom de chaque langue écrit dans sa propre langue, comme le recommande le W3C. */
export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
};

const dictionaries: Record<Locale, Dictionary> = { fr, en };

const isLocale = (value: string | undefined): value is Locale =>
  locales.includes(value as Locale);

/**
 * Langue déduite de l'URL servie : `/en/...` est anglais, tout le reste est
 * français. L'URL est la seule source de vérité, il n'y a donc rien à passer
 * de composant en composant ni aucun état à synchroniser côté navigateur.
 */
export function getLocale(url: URL): Locale {
  const [segment] = url.pathname.split("/").filter(Boolean);
  return isLocale(segment) ? segment : defaultLocale;
}

export function useTranslations(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Chemin d'une route pour une langue : `/` ou `/404` deviennent `/en/`, `/en/404`. */
export function localizePath(path: string, locale: Locale): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean;
  return clean === "/" ? `/${locale}/` : `/${locale}${clean}`;
}

/** Remplace les `{clés}` d'un gabarit de traduction par leur valeur. */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
