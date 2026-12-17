"use client";

import { motion } from "framer-motion";
import { Award, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { Profile } from "@/content/types";

/* Sözdizimi renkleri (editör her iki temada da koyu) */
const C = {
  kw: "text-[#c792ea]",
  name: "text-[#82aaff]",
  key: "text-[#8fb4ff]",
  str: "text-[#c3e88d]",
  bool: "text-[#f78c6c]",
  punct: "text-white/45",
  comment: "text-white/30 italic",
};

const str = (s: string) => <span className={C.str}>&quot;{s}&quot;</span>;
const arr = (items: string[]) => (
  <>
    <span className={C.punct}>[</span>
    {items.map((it, i) => (
      <span key={it}>
        {str(it)}
        {i < items.length - 1 && <span className={C.punct}>, </span>}
      </span>
    ))}
    <span className={C.punct}>]</span>
  </>
);

/** Fotoğraf yerine gösterilen, satır satır yazılan kod editörü kartı. */
export function HeroCodeCard({ profile, locale }: { profile: Profile; locale: Locale }) {
  const card = profile.heroCard;
  const firstName = profile.name.split(" ")[0]?.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "") || "me";
  const fileName = `${firstName}.ts`;

  const prop = (k: string, v: ReactNode) => (
    <>
      {"  "}
      <span className={C.key}>{k}</span>
      <span className={C.punct}>: </span>
      {v}
      <span className={C.punct}>,</span>
    </>
  );

  const lines: ReactNode[] = [
    <span key="c" className={C.comment}>
      {locale === "tr" ? "// merhaba 👋" : "// hello 👋"}
    </span>,
    <>
      <span className={C.kw}>const</span> <span className={C.name}>engineer</span>{" "}
      <span className={C.punct}>=</span> <span className={C.punct}>{"{"}</span>
    </>,
    prop("name", str(profile.name)),
    prop("role", str(profile.title[locale])),
    ...(profile.location ? [prop("location", str(profile.location[locale]))] : []),
    ...(card?.focus.length ? [prop("focus", arr(card.focus))] : []),
    ...(card?.stack.length ? [prop("stack", arr(card.stack))] : []),
    ...(profile.availability ? [prop("openToWork", <span className={C.bool}>true</span>)] : []),
    <span key="end" className={C.punct}>
      {"};"}
    </span>,
  ];

  return (
    <div className="relative mx-auto w-full max-w-[30rem]">
      {/* Arka ışık */}
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[2.5rem] opacity-80 blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden rounded-2xl border border-white/10 bg-[#070b16]/95 shadow-2xl shadow-black/40 ring-1 ring-black/5 backdrop-blur"
        role="img"
        aria-label={`${profile.name} — ${profile.title[locale]}`}
      >
        {/* Pencere başlığı */}
        <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.03] px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 rounded-md bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-white/60">
            {fileName}
          </span>
        </div>

        {/* Kod */}
        <pre aria-hidden className="overflow-x-auto px-4 pb-9 pt-5 font-mono text-[11px] leading-[1.9] text-white/90 sm:px-5 sm:text-[13px]">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              className="flex whitespace-pre"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55 + i * 0.12, duration: 0.35, ease: "easeOut" }}
            >
              <span className="mr-4 w-4 shrink-0 select-none text-right text-white/20">{i + 1}</span>
              <span>
                {line}
                {i === lines.length - 1 && (
                  <span className="ml-1 inline-block h-[1.05em] w-[0.5em] translate-y-[0.2em] animate-pulse bg-[#86a2ff]/80" />
                )}
              </span>
            </motion.div>
          ))}
        </pre>
      </motion.div>

      {/* Süzülen rozetler */}
      {card?.badges.map((b, i) => (
        <motion.div
          key={b.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: [0, -6, 0] }}
          transition={{
            opacity: { delay: 1.6 + i * 0.2, duration: 0.5 },
            y: { delay: 1.6 + i * 0.2, duration: 5 + i, repeat: Infinity, ease: "easeInOut" },
          }}
          className={
            i === 0
              ? "absolute -right-3 -top-6 hidden sm:block lg:-right-8"
              : "absolute -bottom-9 -left-3 hidden sm:block lg:-left-10"
          }
        >
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/85 py-2.5 pl-2.5 pr-4 shadow-card backdrop-blur-xl">
            <span className="grid size-8 place-items-center rounded-xl bg-navy text-white">
              {i === 0 ? <Sparkles className="size-4" aria-hidden /> : <Award className="size-4" aria-hidden />}
            </span>
            <span>
              <span className="block text-[13px] font-semibold leading-tight">{b.label}</span>
              <span className="block text-[11px] text-subtle">{b.sub[locale]}</span>
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
