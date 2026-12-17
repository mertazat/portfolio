"use client";

import { locales, type Locale } from "@/i18n/config";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const next = locales.find((l) => l !== locale) ?? locale;

  function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; samesite=lax`;
    window.location.assign(`/${next}${window.location.hash}`);
  }

  return (
    <a
      href={`/${next}`}
      hrefLang={next}
      lang={next}
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid h-9 min-w-9 place-items-center rounded-full px-2 font-mono text-xs font-medium uppercase tracking-wider text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
    >
      {next satisfies Locale}
    </a>
  );
}
