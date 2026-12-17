import { ArrowUpRight, Award } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Certification } from "@/content/types";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { formatYearMonth } from "@/lib/utils";

type Props = { locale: Locale; t: Dictionary; items: Certification[] };

export function Certifications({ locale, t, items }: Props) {
  if (items.length === 0) return null;
  return (
    <Section
      id="certifications"
      index={6}
      eyebrow={t.sections.certifications.eyebrow}
      title={t.sections.certifications.title}
      className="pt-0 sm:pt-0"
    >
      <Reveal>
        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border">
          {items.map((c, i) => {
            const inner = (
              <>
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-background text-accent">
                  <Award className="size-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{c.name}</span>
                  <span className="mt-0.5 block text-sm text-subtle">
                    {c.issuer}
                    {c.credentialId && ` · ${t.certifications.credential}: ${c.credentialId}`}
                  </span>
                </span>
                {c.date && <span className="hidden font-mono text-xs text-subtle sm:block">{formatYearMonth(c.date, locale)}</span>}
                {c.url && <ArrowUpRight className="size-4 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" aria-hidden />}
              </>
            );
            return (
              <li key={c.name + i}>
                {c.url ? (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 bg-surface/40 px-5 py-4 transition-colors hover:bg-surface"
                  >
                    {inner}
                    <span className="sr-only">({t.a11y.externalLink})</span>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 bg-surface/40 px-5 py-4">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}
