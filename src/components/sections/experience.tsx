import { ArrowUpRight, Briefcase } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Experience } from "@/content/types";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { formatRange } from "@/lib/utils";

type Props = { locale: Locale; t: Dictionary; items: Experience[] };

export function ExperienceSection({ locale, t, items }: Props) {
  if (items.length === 0) return null;
  return (
    <Section id="experience" index={2} eyebrow={t.sections.experience.eyebrow} title={t.sections.experience.title}>
      <ol className="relative space-y-6 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-border-strong before:via-border before:to-transparent sm:space-y-8">
        {items.map((job, i) => {
          const range = formatRange(job.start, job.end, locale, t.experience.present);
          return (
            <li key={job.company + i} className="relative pl-14">
              <span
                aria-hidden
                className="absolute left-0 top-1 grid size-10 place-items-center rounded-xl border border-border bg-background text-accent shadow-card"
              >
                <Briefcase className="size-4" />
              </span>
              <Reveal delay={i * 0.05}>
                <article className="rounded-2xl border border-border bg-surface/50 p-6 transition-colors hover:border-border-strong sm:p-7">
                  <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight">
                        {job.url ? (
                          <a href={job.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                            {job.company}
                            <ArrowUpRight className="size-4" aria-hidden />
                          </a>
                        ) : (
                          job.company
                        )}
                      </h3>
                      <p className="mt-0.5 text-sm text-muted">{job.role[locale]}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                      <Badge className="border-accent/20 bg-accent-soft text-accent">{job.employmentType[locale]}</Badge>
                      {range && <span className="font-mono text-xs text-subtle">{range}</span>}
                    </div>
                  </header>

                  <p className="mt-4 leading-relaxed text-muted">{job.summary[locale]}</p>

                  {job.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2" aria-label={t.experience.highlights}>
                      {job.highlights.map((h, j) => (
                        <li key={j} className="flex gap-3 text-sm leading-relaxed text-muted">
                          <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                          {h[locale]}
                        </li>
                      ))}
                    </ul>
                  )}

                  {job.tech.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {job.tech.map((tech) => (
                        <li key={tech}>
                          <Badge>{tech}</Badge>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
