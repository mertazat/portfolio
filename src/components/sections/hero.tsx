"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { ArrowDown, ArrowRight, Download, Mail, MapPin } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Profile } from "@/content/types";
import { ButtonLink } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand";
import { cn, isPlaceholder } from "@/lib/utils";
import { HeroCodeCard } from "./hero-code-card";

type Props = { locale: Locale; t: Dictionary; profile: Profile };

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero({ locale, t, profile }: Props) {
  const cv = profile.cv[locale] ?? Object.values(profile.cv)[0];
  const socials = [
    profile.socials.github && { href: profile.socials.github, label: "GitHub", Icon: GithubIcon },
    profile.socials.linkedin && { href: profile.socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    profile.email && { href: `mailto:${profile.email}`, label: "E-mail", Icon: Mail },
  ].filter(Boolean) as { href: string; label: string; Icon: React.ComponentType<{ className?: string }> }[];

  return (
    <section id="top" aria-label={profile.name} className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Arka plan: ızgara + lacivert ışık */}
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute left-1/2 top-[-18rem] -z-10 h-[36rem] w-[64rem] -translate-x-1/2 rounded-full opacity-90 blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
      />

      <div
        className={cn(
          "mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:gap-16",
          profile.photo ? "lg:grid-cols-[1.35fr_1fr]" : "lg:grid-cols-[1.05fr_1fr]",
        )}
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className={profile.photo ? "order-2 lg:order-1" : "order-1"}
        >
          {profile.availability && (
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-muted backdrop-blur"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability[locale]}
            </motion.p>
          )}

          <motion.h1
            variants={item}
            className="text-gradient mt-6 text-5xl font-semibold tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p variants={item} className="mt-4 text-xl font-medium tracking-tight text-accent sm:text-2xl">
            {profile.title[locale]}
          </motion.p>

          {profile.intro && (
            <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.intro[locale]}
            </motion.p>
          )}

          {profile.location && !isPlaceholder(profile.location[locale]) && (
            <motion.p variants={item} className="mt-4 inline-flex items-center gap-1.5 text-sm text-subtle">
              <MapPin className="size-4" aria-hidden /> {profile.location[locale]}
            </motion.p>
          )}

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects">
              {t.hero.viewProjects}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </ButtonLink>
            {cv && (
              <ButtonLink href={cv} download variant="secondary">
                <Download className="size-4" aria-hidden />
                {t.hero.downloadCv}
              </ButtonLink>
            )}
          </motion.div>

          {socials.length > 0 && (
            <motion.ul variants={item} className="mt-10 flex items-center gap-2" aria-label={t.sections.contact.eyebrow}>
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="grid size-10 place-items-center rounded-full border border-border text-muted transition-colors hover:border-border-strong hover:text-foreground"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </motion.div>

        {profile.photo ? (
          <>
        {/* Portre */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 mx-auto w-full max-w-[14rem] sm:max-w-xs lg:order-2 lg:max-w-sm"
        >
          <div className="relative aspect-[4/5] rounded-[2rem] p-px [background:linear-gradient(160deg,var(--border-strong),transparent_40%,transparent_60%,var(--accent-soft))]">
            <div className="relative size-full overflow-hidden rounded-[calc(2rem-1px)] bg-surface">
              {profile.photo ? (
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 24rem, 18rem"
                  className="object-cover"
                />
              ) : (
                <div className="flex size-full flex-col items-center justify-center bg-[radial-gradient(ellipse_at_top,#1b3a8f,#0b1430_55%,#05070d)] text-white">
                  <span className="text-7xl font-semibold tracking-tighter sm:text-8xl">{profile.initials}</span>
                </div>
              )}
              <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[calc(2rem-1px)] ring-1 ring-inset ring-white/10" />
            </div>
            <div
              aria-hidden
              className="absolute -inset-x-6 -bottom-10 -z-10 h-24 rounded-full opacity-70 blur-2xl"
              style={{ background: "var(--glow)" }}
            />
          </div>
        </motion.div>
          </>
        ) : (
          <div className="order-2 min-w-0 pb-10 sm:px-6 lg:px-0">
            <HeroCodeCard profile={profile} locale={locale} />
          </div>
        )}
      </div>

      <a
        href="#about"
        aria-label={t.hero.scroll}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-subtle transition-colors hover:text-foreground lg:block"
      >
        <ArrowDown className="size-5 animate-bounce motion-reduce:animate-none" aria-hidden />
      </a>
    </section>
  );
}
