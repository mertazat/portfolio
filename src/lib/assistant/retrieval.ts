import type { KnowledgeChunk } from "./types";

/** Türkçe karakterleri sadeleştirip kelimelere ayırır. */
export function tokenize(text: string): string[] {
  return text
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP.has(w));
}

const STOP = new Set(
  "ve ile bir bu su da de mi mu ne icin hangi neler nedir nasil ben sen sana bana senin benim misin musun var mi hakkinda biraz bahseder bahset anlat " +
    "the a an and or of to in on for is are was were do does did you your me my about what which how tell with have has".split(" "),
);

/** Bölüm adlarına göre ek anahtar kelimeler (soru "staj" dediğinde deneyimler gelsin vb.). */
const SECTION_HINTS: Record<KnowledgeChunk["section"], string[]> = {
  profile: ["kimsin", "kendin", "hakkinda", "about", "yourself", "who"],
  experience: ["staj", "stajlar", "deneyim", "is", "calistin", "internship", "internships", "experience", "work", "worked", "job"],
  project: ["proje", "projeler", "projelerin", "project", "projects", "built", "gelistirdin"],
  skills: ["yetenek", "teknoloji", "teknolojiler", "dil", "diller", "biliyorsun", "skills", "technologies", "languages", "stack", "know"],
  education: ["egitim", "universite", "okul", "bolum", "mezun", "education", "university", "degree", "school", "gpa"],
  certification: ["sertifika", "sertifikalar", "certificate", "certificates", "certification", "certifications", "course"],
  contact: ["iletisim", "eposta", "mail", "e-posta", "linkedin", "github", "ulas", "contact", "email", "reach"],
};

/** Basit BM25 benzeri puanlama — ücretsiz, harici servis gerektirmez. */
export function retrieve(query: string, chunks: KnowledgeChunk[], k = 3): KnowledgeChunk[] {
  const q = tokenize(query);
  if (q.length === 0) return [];

  const docs = chunks.map((c) => tokenize(`${c.title} ${c.title} ${c.text}`));
  const avgLen = docs.reduce((s, d) => s + d.length, 0) / Math.max(docs.length, 1);
  const df = new Map<string, number>();
  for (const d of docs) for (const w of new Set(d)) df.set(w, (df.get(w) ?? 0) + 1);

  const scored = chunks.map((c, i) => {
    const d = docs[i];
    let score = 0;
    for (const term of q) {
      // önek eşleşmesi: "projelerin" ~ "proje"
      const tf = d.filter((w) => w === term || (term.length >= 4 && (w.startsWith(term) || term.startsWith(w)) && w.length >= 4)).length;
      if (tf > 0) {
        const idf = Math.log(1 + (chunks.length - (df.get(term) ?? 0) + 0.5) / ((df.get(term) ?? 0) + 0.5));
        score += (idf * tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * (d.length / avgLen)));
      }
      if (SECTION_HINTS[c.section].some((h) => h === term || (term.length >= 4 && term.startsWith(h)))) score += 1.5;
    }
    return { c, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map((s) => s.c);
}
