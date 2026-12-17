"use client";

import { useRef, type HTMLAttributes, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

/** Fare imlecini takip eden ince ışık efekti olan kart (Linear tarzı). */
export function SpotlightCard({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={cn(
        "group/card relative overflow-hidden rounded-2xl border border-border bg-surface/60 shadow-card transition-colors duration-300 hover:border-border-strong",
        className,
      )}
      {...rest}
    >
      <div
        aria-hidden
        className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
      />
      <div aria-hidden className="hairline-top pointer-events-none absolute inset-x-6 top-0 h-px" />
      <div className="relative">{children}</div>
    </div>
  );
}
