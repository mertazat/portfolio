import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  index?: number;
  children: ReactNode;
  className?: string;
};

/** Tüm bölümler için ortak başlık ve yerleşim. */
export function Section({ id, eyebrow, title, subtitle, index, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("relative py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 max-w-2xl sm:mb-16">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
            {typeof index === "number" && <span className="text-subtle">{String(index).padStart(2, "0")}</span>}
            <span className="h-px w-6 bg-border-strong" aria-hidden />
            {eyebrow}
          </p>
          <h2 id={headingId} className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-[2.6rem] sm:leading-[1.1]">
            {title}
          </h2>
          {subtitle && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
