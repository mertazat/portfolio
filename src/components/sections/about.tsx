import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Profile } from "@/content/types";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

type Props = { locale: Locale; t: Dictionary; profile: Profile };

export function About({ locale, t, profile }: Props) {
  return (
    <Section id="about" index={1} eyebrow={t.sections.about.eyebrow} title={t.sections.about.title}>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          {profile.about.map((p, i) => (
            <p key={i} className={i === 0 ? "text-foreground" : undefined}>
              {p[locale]}
            </p>
          ))}
        </Reveal>

        {profile.facts.length > 0 && (
          <Reveal delay={0.1}>
            <dl className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface/50">
              {profile.facts.map((f, i) => (
                <div key={i} className="flex items-baseline justify-between gap-6 px-5 py-4">
                  <dt className="shrink-0 text-sm text-subtle">{f.label[locale]}</dt>
                  <dd className="text-right text-sm font-medium">{f.value[locale]}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
