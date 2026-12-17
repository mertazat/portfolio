import { ArrowUpRight, GraduationCap } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Education } from "@/content/types";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { formatRange } from "@/lib/utils";

type Props = { locale: Locale; t: Dictionary; items: Education[] };

export function EducationSection({ locale, t, items }: Props) {
  if (items.length === 0) return null;
  return (
    <Section id="education" index={5} eyebrow={t.sections.education.eyebrow} title={t.sections.education.title}>
      <div className="space-y-4">
        {items.map((e, i) => {
          const range = formatRange(e.start, e.end, locale, t.experience.present);
          return (
            <Reveal key={e.school + i} delay={i * 0.05}>
              <article className="relative overflow-hidden rounded-3xl border border-border bg-surface/50 p-7 sm:p-10">
                <div
                  aria-hidden
                  className="absolute -right-24 -top-24 size-72 rounded-full opacity-60 blur-3xl"
                  style={{ background: "var(--glow)" }}
                />
                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-navy text-white ring-1 ring-white/10">
                    <GraduationCap className="size-6" aria-hidden />
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="text-2xl font-semibold tracking-tight">
                        {e.url ? (
                          <a href={e.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                            {e.school}
                            <ArrowUpRight className="size-5" aria-hidden />
                          </a>
                        ) : (
                          e.school
                        )}
                      </h3>
                      {range && <span className="font-mono text-xs text-subtle">{range}</span>}
                    </div>
                    <p className="mt-1.5 text-muted">{e.degree[locale]}</p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-subtle">
                      {e.location && <span>{e.location[locale]}</span>}
                      {e.grade && <span>GPA {e.grade}</span>}
                    </div>
                    {e.details.length > 0 && (
                      <ul className="mt-5 space-y-2 border-t border-border pt-5">
                        {e.details.map((d, j) => (
                          <li key={j} className="flex gap-3 text-sm leading-relaxed text-muted">
                            <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                            {d[locale]}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
