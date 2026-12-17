import { ArrowUp } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Profile } from "@/content/types";

export function Footer({ t, profile }: { locale: Locale; t: Dictionary; profile: Profile }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-sm text-subtle sm:flex-row sm:px-8">
        <p>
          © {year} {profile.name}. {t.footer.rights}
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
          {t.footer.backToTop}
          <ArrowUp className="size-3.5" aria-hidden />
        </a>
      </div>
    </footer>
  );
}
