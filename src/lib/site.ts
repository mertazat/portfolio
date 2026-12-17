/** Sitenin mutlak adresi. Vercel'de NEXT_PUBLIC_SITE_URL ayarlanmazsa otomatik adres kullanılır. */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const assistantEnabled = process.env.NEXT_PUBLIC_ASSISTANT_ENABLED === "true";

/** Sayfadaki bölümler ve sırası (menü + scroll takibi). */
export const sectionIds = [
  "about",
  "experience",
  "projects",
  "skills",
  "education",
  "certifications",
  "contact",
] as const;
export type SectionId = (typeof sectionIds)[number];
