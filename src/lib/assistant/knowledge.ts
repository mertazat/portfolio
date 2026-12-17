import { content } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { KnowledgeChunk } from "./types";

/** Doldurulmamış yer tutucuları bilgi tabanına almayız (asistan uydurmasın). */
const clean = (s: string | undefined) => (s && !/^\[.*\]$/.test(s.trim()) ? s.trim() : "");
const join = (...parts: (string | undefined)[]) => parts.map(clean).filter(Boolean).join(" ");

/**
 * profile.ts içeriğinden dil bazlı bilgi tabanı üretir.
 * Bu fonksiyon hem ücretsiz yerel aramada hem de ileride bir LLM'e bağlam (RAG) vermek için kullanılır.
 */
export function buildKnowledge(locale: Locale): KnowledgeChunk[] {
  const { profile, experience, projects, skills, education, certifications } = content;
  const L = locale;
  const tr = L === "tr";
  const chunks: KnowledgeChunk[] = [];

  chunks.push({
    id: "profile",
    section: "profile",
    title: tr ? "Hakkımda" : "About",
    anchor: "#about",
    text: join(
      `${profile.name} — ${profile.title[L]}.`,
      profile.intro?.[L],
      ...profile.about.map((p) => p[L]),
      ...profile.facts.map((f) => (clean(f.value[L]) ? `${f.label[L]}: ${f.value[L]}.` : "")),
    ),
  });

  experience.forEach((e, i) => {
    chunks.push({
      id: `experience-${i}`,
      section: "experience",
      title: e.company,
      anchor: "#experience",
      text: join(
        clean(e.role[L]) ? `${e.company} — ${e.role[L]} (${e.employmentType[L]}).` : `${e.company} — ${e.employmentType[L]}.`,
        e.summary[L],
        ...e.highlights.map((h) => h[L]),
        e.tech.filter((x) => clean(x)).length ? `${tr ? "Teknolojiler" : "Tech"}: ${e.tech.filter((x) => clean(x)).join(", ")}.` : "",
      ),
    });
  });

  projects.forEach((p) => {
    const tech = p.tech.filter((x) => clean(x));
    chunks.push({
      id: `project-${p.slug}`,
      section: "project",
      title: p.title,
      anchor: `#project-${p.slug}`,
      text: join(
        `${p.title} (${p.category[L]}).`,
        p.summary[L],
        clean(p.problem[L]) ? `Problem: ${p.problem[L]}` : "",
        clean(p.solution[L]) ? `${tr ? "Çözüm" : "Solution"}: ${p.solution[L]}` : "",
        ...p.results.map((r) => r[L]),
        ...p.metrics.map((m) => `${m.label[L]}: ${m.value}.`),
        tech.length ? `${tr ? "Teknolojiler" : "Tech"}: ${tech.join(", ")}.` : "",
      ),
    });
  });

  skills.forEach((g, i) => {
    const items = g.items.filter((x) => clean(x));
    if (items.length)
      chunks.push({
        id: `skills-${i}`,
        section: "skills",
        title: g.title[L],
        anchor: "#skills",
        text: `${g.title[L]}: ${items.join(", ")}.`,
      });
  });

  education.forEach((e, i) => {
    chunks.push({
      id: `education-${i}`,
      section: "education",
      title: e.school,
      anchor: "#education",
      text: join(`${e.school} — ${e.degree[L]}.`, e.grade ? `GPA: ${e.grade}.` : "", ...e.details.map((d) => d[L])),
    });
  });

  const certs = certifications.filter((c) => clean(c.name));
  if (certs.length)
    chunks.push({
      id: "certifications",
      section: "certification",
      title: tr ? "Sertifikalar" : "Certifications",
      anchor: "#certifications",
      text: certs.map((c) => `${c.name} (${c.issuer})`).join("; ") + ".",
    });

  const contact = [
    clean(profile.email) && `E-mail: ${profile.email}`,
    profile.socials.linkedin && !profile.socials.linkedin.includes("[") && `LinkedIn: ${profile.socials.linkedin}`,
    profile.socials.github && !profile.socials.github.includes("[") && `GitHub: ${profile.socials.github}`,
  ].filter(Boolean);
  if (contact.length)
    chunks.push({
      id: "contact",
      section: "contact",
      title: tr ? "İletişim" : "Contact",
      anchor: "#contact",
      text: contact.join(" · "),
    });

  return chunks.filter((c) => c.text.length > 0);
}
