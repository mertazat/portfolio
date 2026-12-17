"use client";

import { ArrowUpRight, Check, Copy, Download, FileText, Mail } from "lucide-react";
import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Profile } from "@/content/types";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand";

type Props = { locale: Locale; t: Dictionary; profile: Profile };

function handle(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export function Contact({ locale, t, profile }: Props) {
  const [copied, setCopied] = useState(false);
  const cv = profile.cv[locale] ?? Object.values(profile.cv)[0];

  async function copyEmail() {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* pano erişimi yoksa sessizce geç */
    }
  }

  const rows = [
    profile.socials.linkedin && {
      label: t.contact.linkedin,
      value: handle(profile.socials.linkedin),
      href: profile.socials.linkedin,
      Icon: LinkedinIcon,
    },
    profile.socials.github && {
      label: t.contact.github,
      value: handle(profile.socials.github),
      href: profile.socials.github,
      Icon: GithubIcon,
    },
    ...(profile.socials.other ?? []).map((o) => ({ label: o.label, value: handle(o.href), href: o.href, Icon: ArrowUpRight })),
  ].filter(Boolean) as { label: string; value: string; href: string; Icon: React.ComponentType<{ className?: string }> }[];

  return (
    <Section
      id="contact"
      index={7}
      eyebrow={t.sections.contact.eyebrow}
      title={t.sections.contact.title}
      subtitle={t.sections.contact.subtitle}
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="min-w-0 space-y-3">
          {profile.email && (
            <div className="group flex items-center gap-4 rounded-2xl border border-border bg-surface/50 p-5 transition-colors hover:border-border-strong">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-background text-accent">
                <Mail className="size-5" aria-hidden />
              </span>
              <a href={`mailto:${profile.email}`} className="min-w-0 flex-1">
                <span className="block text-sm text-subtle">{t.contact.email}</span>
                <span className="block truncate font-medium group-hover:text-accent">{profile.email}</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs text-muted transition-colors hover:text-foreground"
              >
                {copied ? <Check className="size-3.5 text-emerald-500" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
                <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
              </button>
            </div>
          )}

          {rows.map(({ label, value, href, Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-border bg-surface/50 p-5 transition-colors hover:border-border-strong"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-background text-foreground">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-subtle">{label}</span>
                <span className="block truncate font-medium">{value}</span>
              </span>
              <ArrowUpRight
                className="size-5 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                aria-hidden
              />
              <span className="sr-only">({t.a11y.externalLink})</span>
            </a>
          ))}
        </Reveal>

        {cv && (
          <Reveal delay={0.1}>
            <div
              id="cv"
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-navy p-7 text-white sm:p-8"
            >
              <div aria-hidden className="bg-grid absolute inset-0 opacity-40 [--border:rgb(255_255_255/0.08)]" />
              <div
                aria-hidden
                className="absolute -bottom-24 -right-16 size-72 rounded-full bg-[#3b62e0]/40 blur-3xl"
              />
              <div className="relative">
                <span className="grid size-11 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                  <FileText className="size-5" aria-hidden />
                </span>
                <p className="mt-6 text-2xl font-semibold tracking-tight">{t.contact.downloadCv}</p>
                <p className="mt-1 text-sm text-white/60">{t.contact.cvHint}</p>
              </div>
              <ButtonLink
                href={cv}
                download
                className="relative mt-10 w-full bg-white text-[#0a0f1c] shadow-none hover:bg-white/90"
              >
                <Download className="size-4" aria-hidden />
                {t.hero.downloadCv}
              </ButtonLink>
            </div>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
