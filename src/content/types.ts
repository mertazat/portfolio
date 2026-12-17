/**
 * İçerik tipleri. Sitedeki tüm kişisel veriler `profile.ts` içinde bu tiplere göre tutulur.
 * İki dilli alanlar `Localized` tipindedir: { tr: "...", en: "..." }.
 */
import type { Locale } from "@/i18n/config";

export type Localized = Record<Locale, string>;

/** "2024-06" gibi YYYY-MM biçiminde tarih. Devam eden işler için `end` boş bırakılır. */
export type YearMonth = `${number}-${number}`;

export interface SocialLinks {
  linkedin?: string;
  github?: string;
  /** Ek profiller (Kaggle, Medium, kişisel blog vb.). */
  other?: { label: string; href: string }[];
}

export interface Profile {
  name: string;
  /** Fotoğraf yoksa gösterilecek baş harfler. */
  initials: string;
  title: Localized;
  /** Hero'daki kısa tanıtım (1–2 cümle). */
  intro?: Localized;
  /** About bölümündeki paragraflar. */
  about: Localized[];
  /** About bölümünde gösterilen kısa bilgiler (konum, ilgi alanları vb.). Boşsa gizlenir. */
  facts: { label: Localized; value: Localized }[];
  location?: Localized;
  /** `public/` altındaki yol, örn. "/images/profile.jpg". Boşsa baş harfler gösterilir. */
  photo?: string;
  email?: string;
  socials: SocialLinks;
  /** Dil başına CV dosyası, örn. "/cv/cv-tr.pdf". Boşsa indirme butonu gizlenir. */
  cv: Partial<Record<Locale, string>>;
  /**
   * Hero'daki kod kartı (fotoğraf yoksa gösterilir).
   * focus/stack: kartta dizi olarak yazılır; badges: kartın üzerinde süzülen rozetler.
   */
  heroCard?: {
    focus: string[];
    stack: string[];
    badges: { label: string; sub: Localized }[];
  };
  /** Hero'daki durum rozeti, örn. "Tam zamanlı pozisyonlara açığım". Boşsa gizlenir. */
  availability?: Localized;
}

export interface Experience {
  company: string;
  /** Şirketin web sitesi (opsiyonel). */
  url?: string;
  role: Localized;
  employmentType: Localized;
  location?: Localized;
  start?: YearMonth;
  end?: YearMonth;
  summary: Localized;
  highlights: Localized[];
  tech: string[];
}

export interface ProjectMetric {
  value: string;
  label: Localized;
}

export interface Project {
  /** URL dostu benzersiz kimlik. */
  slug: string;
  title: string;
  category: Localized;
  year?: string;
  /** Kartta görünen kısa özet. */
  summary: Localized;
  /** Detay penceresi: çözülen problem. */
  problem: Localized;
  /** Detay penceresi: yaklaşım / çözüm. */
  solution: Localized;
  /** Detay penceresi: elde edilen sonuçlar (madde madde). */
  results: Localized[];
  /** Kartta öne çıkan ölçülebilir sonuçlar. Boşsa gizlenir. */
  metrics: ProjectMetric[];
  /** Projedeki rolünüz (opsiyonel). */
  role?: Localized;
  tech: string[];
  links: { github?: string; demo?: string; paper?: string };
  /** Öne çıkan projeler geniş kart olarak gösterilir. */
  featured?: boolean;
}

export type SkillIcon = "code" | "brain" | "database" | "layers" | "cloud" | "wrench" | "cpu" | "smartphone";

export interface SkillGroup {
  icon: SkillIcon;
  title: Localized;
  items: string[];
}

export interface Education {
  school: string;
  url?: string;
  degree: Localized;
  location?: Localized;
  start?: YearMonth;
  end?: YearMonth;
  /** Not ortalaması vb. Boşsa gizlenir. */
  grade?: string;
  details: Localized[];
}

export interface Certification {
  name: string;
  issuer: string;
  date?: YearMonth;
  url?: string;
  credentialId?: string;
}

export interface SiteContent {
  profile: Profile;
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  certifications: Certification[];
}
