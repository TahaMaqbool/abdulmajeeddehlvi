export const locales = ["en", "ur"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeConfig = {
  en: {
    direction: "ltr",
    htmlLang: "en",
    label: "English",
  },
  ur: {
    direction: "rtl",
    htmlLang: "ur",
    label: "اردو",
  },
} as const satisfies Record<
  Locale,
  { direction: "ltr" | "rtl"; htmlLang: string; label: string }
>;

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function getOppositeLocale(locale: Locale): Locale {
  return locale === "en" ? "ur" : "en";
}

export function localizePath(locale: Locale, pathname: string): string {
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;

  if (locale === defaultLocale && normalizedPath === "/") {
    return "/";
  }

  return `/${locale}${normalizedPath === "/" ? "" : normalizedPath}`;
}

export function languageAlternates(pathname: string) {
  const englishPath = localizePath(defaultLocale, pathname);

  return {
    en: englishPath,
    ur: localizePath("ur", pathname),
    "x-default": englishPath,
  };
}

export function formatIndex(locale: Locale, value: number): string {
  return new Intl.NumberFormat(locale === "ur" ? "ur-PK" : "en-PK", {
    minimumIntegerDigits: 2,
    useGrouping: false,
  }).format(value);
}
