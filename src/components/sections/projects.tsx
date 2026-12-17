"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FileText, Plus, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Project } from "@/content/types";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { GithubIcon } from "@/components/icons/brand";
import { cn, isPlaceholder } from "@/lib/utils";

type Props = { locale: Locale; t: Dictionary; items: Project[] };

export function Projects({ locale, t, items }: Props) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const open = items.find((p) => p.slug === openSlug) ?? null;

  // Paylaşılabilir bağlantı: /tr#project-local-rag-assistant
  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#project-(.+)$/);
      if (m && items.some((p) => p.slug === m[1])) setOpenSlug(m[1]);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [items]);

  const close = useCallback(() => {
    setOpenSlug(null);
    if (window.location.hash.startsWith("#project-")) {
      history.replaceState(null, "", window.location.pathname + "#projects");
    }
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  function openProject(slug: string, el: HTMLElement) {
    triggerRef.current = el;
    setOpenSlug(slug);
    history.replaceState(null, "", `#project-${slug}`);
  }

  if (items.length === 0) return null;

  return (
    <Section
      id="projects"
      index={3}
      eyebrow={t.sections.projects.eyebrow}
      title={t.sections.projects.title}
      subtitle={t.sections.projects.subtitle}
    >
      <ul className="grid gap-5 md:grid-cols-2">
        {items.map((p, i) => (
          <li key={p.slug} className="flex">
            <Reveal delay={(i % 2) * 0.08} className="flex w-full">
              <ProjectCard project={p} locale={locale} t={t} onOpen={openProject} />
            </Reveal>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open && <ProjectDialog key={open.slug} project={open} locale={locale} t={t} onClose={close} />}
      </AnimatePresence>
    </Section>
  );
}

function ProjectCard({
  project: p,
  locale,
  t,
  onOpen,
}: {
  project: Project;
  locale: Locale;
  t: Dictionary;
  onOpen: (slug: string, el: HTMLElement) => void;
}) {
  const maxTech = 5;
  return (
    <SpotlightCard className="flex w-full flex-col">
      <motion.article layoutId={`project-${p.slug}`} className="flex h-full flex-col p-6 sm:p-8">
        <header className="flex items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{p.category[locale]}</p>
          <div className="flex items-center gap-2">
            {p.featured && <Badge className="border-accent/20 bg-accent-soft text-accent">{t.projects.featured}</Badge>}
            {p.year && <span className="font-mono text-xs text-subtle">{p.year}</span>}
          </div>
        </header>

        <h3 className="mt-5 text-2xl font-semibold tracking-tight">{p.title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{p.summary[locale]}</p>

        {p.metrics.length > 0 && (
          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {p.metrics.slice(0, 3).map((m, i) => (
              <div key={i} className="rounded-xl border border-border bg-background/60 px-4 py-3">
                <dd className="text-xl font-semibold tracking-tight">{m.value}</dd>
                <dt className="mt-0.5 text-xs text-subtle">{m.label[locale]}</dt>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto pt-7">
          {p.tech.length > 0 && (
            <ul className="flex flex-wrap gap-1.5" aria-label={t.projects.tech}>
              {p.tech.slice(0, maxTech).map((tech) => (
                <li key={tech}>
                  <Badge>{tech}</Badge>
                </li>
              ))}
              {p.tech.length > maxTech && (
                <li>
                  <Badge>+{p.tech.length - maxTech}</Badge>
                </li>
              )}
            </ul>
          )}

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
            <button
              type="button"
              onClick={(e) => onOpen(p.slug, e.currentTarget)}
              aria-haspopup="dialog"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              <span className="grid size-6 place-items-center rounded-full border border-border-strong transition-transform group-hover/card:rotate-90">
                <Plus className="size-3.5" aria-hidden />
              </span>
              {t.projects.details}
              <span className="sr-only">: {p.title}</span>
            </button>
            <ProjectLinks project={p} t={t} compact />
          </div>
        </div>
      </motion.article>
    </SpotlightCard>
  );
}

function ProjectLinks({ project: p, t, compact = false }: { project: Project; t: Dictionary; compact?: boolean }) {
  const links = [
    p.links.github && { href: p.links.github, label: t.projects.code, Icon: GithubIcon },
    p.links.demo && { href: p.links.demo, label: t.projects.demo, Icon: ArrowUpRight },
    p.links.paper && { href: p.links.paper, label: t.projects.paper, Icon: FileText },
  ].filter(Boolean) as { href: string; label: string; Icon: React.ComponentType<{ className?: string }> }[];
  if (links.length === 0) return null;

  return (
    <ul className="flex items-center gap-1.5">
      {links.map(({ href, label, Icon }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={compact ? `${label} — ${p.title} (${t.a11y.externalLink})` : undefined}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border border-border text-sm text-muted transition-colors hover:border-border-strong hover:text-foreground",
              compact ? "size-8 justify-center" : "h-9 px-4",
            )}
          >
            <Icon className="size-4" aria-hidden />
            {!compact && label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function ProjectDialog({
  project: p,
  locale,
  t,
  onClose,
}: {
  project: Project;
  locale: Locale;
  t: Dictionary;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = `project-${p.slug}-title`;

  useEffect(() => {
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel) return;
      // Odak tuzağı: Tab pencere dışına çıkmasın
      const f = panel.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])');
      if (f.length === 0) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  // Doldurulmamış ([…]) alanlar ziyaretçiye gösterilmez.
  const results = p.results.filter((r) => !isPlaceholder(r[locale]));
  const blocks = [
    !isPlaceholder(p.problem[locale]) && { label: t.projects.problem, body: <p>{p.problem[locale]}</p> },
    !isPlaceholder(p.solution[locale]) && { label: t.projects.solution, body: <p>{p.solution[locale]}</p> },
    results.length > 0 && {
      label: t.projects.results,
      body: (
        <ul className="space-y-2">
          {results.map((r, i) => (
            <li key={i} className="flex gap-3">
              <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" />
              {r[locale]}
            </li>
          ))}
        </ul>
      ),
    },
  ].filter(Boolean) as { label: string; body: React.ReactNode }[];

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        ref={panelRef}
        layoutId={`project-${p.slug}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        transition={{ type: "spring", stiffness: 300, damping: 34 }}
        className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-border-strong bg-background shadow-2xl sm:rounded-3xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-background/85 px-6 py-5 backdrop-blur-xl sm:px-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{p.category[locale]}</p>
            <h3 id={titleId} className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              {p.title}
            </h3>
          </div>
          <button
            type="button"
            data-autofocus
            onClick={onClose}
            aria-label={t.a11y.close}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-muted transition-colors hover:text-foreground"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.15 } }}
          exit={{ opacity: 0 }}
          className="px-6 pb-8 pt-6 sm:px-8"
        >
          <p className="text-lg leading-relaxed text-muted">{p.summary[locale]}</p>

          {p.metrics.length > 0 && (
            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {p.metrics.map((m, i) => (
                <div key={i} className="rounded-xl border border-border bg-surface px-4 py-3">
                  <dd className="text-xl font-semibold tracking-tight">{m.value}</dd>
                  <dt className="mt-0.5 text-xs text-subtle">{m.label[locale]}</dt>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8 space-y-7">
            {blocks.map((b, i) => (
              <section key={b.label} className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-subtle sm:pt-1">
                  <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {b.label}
                </h4>
                <div className="leading-relaxed text-foreground/90">{b.body}</div>
              </section>
            ))}

            {p.role && (
              <section className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-subtle sm:pt-1">{t.projects.role}</h4>
                <p className="leading-relaxed text-foreground/90">{p.role[locale]}</p>
              </section>
            )}

            {p.tech.length > 0 && (
              <section className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-subtle sm:pt-1">{t.projects.tech}</h4>
                <ul className="flex flex-wrap gap-1.5">
                  {p.tech.map((tech) => (
                    <li key={tech}>
                      <Badge className="text-xs">{tech}</Badge>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <div className="mt-8 border-t border-border pt-6 empty:hidden">
            <ProjectLinks project={p} t={t} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
