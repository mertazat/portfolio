import { content } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import { getSiteUrl } from "@/lib/site";
import { isPlaceholder } from "@/lib/utils";

/** Arama motorları için yapılandırılmış veri (schema.org/Person). */
export function PersonJsonLd({ locale }: { locale: Locale }) {
  const { profile, education } = content;
  const url = `${getSiteUrl()}/${locale}`;
  const sameAs = [profile.socials.linkedin, profile.socials.github, ...(profile.socials.other ?? []).map((o) => o.href)]
    .filter((v): v is string => !!v && !v.includes("["));

  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title[locale],
    url,
    ...(profile.email && !isPlaceholder(profile.email) ? { email: `mailto:${profile.email}` } : {}),
    ...(profile.photo ? { image: `${getSiteUrl()}${profile.photo}` } : {}),
    sameAs,
    alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school, ...(e.url ? { url: e.url } : {}) })),
  };

  return (
    <script
      type="application/ld+json"
      // JSON içinde "<" karakterinin script'i kapatmasını önle
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
