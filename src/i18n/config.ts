export const locales = ["tr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "tr";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const localeNames: Record<Locale, string> = {
  tr: "Türkçe",
  en: "English",
};

/** Open Graph / html lang için bölge kodları. */
export const localeRegions: Record<Locale, string> = {
  tr: "tr_TR",
  en: "en_US",
};
