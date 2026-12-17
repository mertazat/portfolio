import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Locale } from "@/i18n/config";
import type { YearMonth } from "@/content/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "2025-07" → "Tem 2025" / "Jul 2025" */
export function formatYearMonth(value: YearMonth, locale: Locale) {
  const [y, m] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, (m || 1) - 1, 1)));
}

export function formatRange(
  start: YearMonth | undefined,
  end: YearMonth | undefined,
  locale: Locale,
  presentLabel: string,
) {
  if (!start && !end) return null;
  const s = start ? formatYearMonth(start, locale) : "";
  const e = end ? formatYearMonth(end, locale) : presentLabel;
  return s ? `${s} — ${e}` : e;
}

/** Metin bir yer tutucu mu? ("[Doldurun: …]" vb.) */
export function isPlaceholder(text: string | undefined) {
  return !!text && /^\[.*\]$/.test(text.trim());
}

export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}
