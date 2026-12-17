import { Brain, Cloud, Code2, Cpu, Database, Layers, Smartphone, Wrench, type LucideIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { SkillGroup, SkillIcon } from "@/content/types";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const icons: Record<SkillIcon, LucideIcon> = {
  code: Code2,
  brain: Brain,
  database: Database,
  layers: Layers,
  cloud: Cloud,
  wrench: Wrench,
  cpu: Cpu,
  smartphone: Smartphone,
};

type Props = { locale: Locale; t: Dictionary; groups: SkillGroup[] };

export function Skills({ locale, t, groups }: Props) {
  if (groups.length === 0) return null;
  return (
    <Section id="skills" index={4} eyebrow={t.sections.skills.eyebrow} title={t.sections.skills.title}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {groups.map((g, i) => {
          const Icon = icons[g.icon];
          return (
            <li key={i} className="flex">
              <Reveal delay={(i % 2) * 0.06} className="flex w-full">
                <SpotlightCard className="w-full p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-lg border border-border bg-background text-accent">
                      <Icon className="size-[18px]" aria-hidden />
                    </span>
                    <h3 className="font-semibold tracking-tight">{g.title[locale]}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li
                        key={s}
                        className="rounded-lg border border-border bg-background/70 px-3 py-1.5 text-sm text-foreground/90 transition-colors hover:border-border-strong"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
