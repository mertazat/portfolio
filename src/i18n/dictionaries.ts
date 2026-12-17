import type { Locale } from "./config";

/** Arayüz metinleri (kişisel içerik değil). Kişisel içerik: src/content/profile.ts */
const tr = {
  meta: {
    titleSuffix: "Portfolyo",
    description:
      "Bilgisayar mühendisliği son sınıf öğrencisi. Projeler, deneyimler, yetenekler ve iletişim bilgileri.",
  },
  a11y: {
    skipToContent: "İçeriğe geç",
    mainNav: "Ana menü",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    toggleTheme: "Temayı değiştir",
    switchLanguage: "Switch to English",
    close: "Kapat",
    externalLink: "yeni sekmede açılır",
  },
  nav: {
    about: "Hakkımda",
    experience: "Deneyim",
    projects: "Projeler",
    skills: "Yetenekler",
    education: "Eğitim",
    certifications: "Sertifikalar",
    contact: "İletişim",
  },
  hero: {
    viewProjects: "Projeleri incele",
    downloadCv: "CV indir",
    contact: "İletişime geç",
    scroll: "Aşağı kaydır",
  },
  sections: {
    about: { eyebrow: "Hakkımda", title: "Kısaca ben" },
    experience: { eyebrow: "Deneyim", title: "Çalıştığım yerler" },
    projects: {
      eyebrow: "Projeler",
      title: "Seçili çalışmalar",
      subtitle: "Her projede çözülen problemi, yaklaşımı ve elde edilen sonuçları inceleyebilirsiniz.",
    },
    skills: { eyebrow: "Yetenekler", title: "Teknik yetkinlikler" },
    education: { eyebrow: "Eğitim", title: "Akademik geçmiş" },
    certifications: { eyebrow: "Sertifikalar", title: "Sertifikalar ve eğitimler" },
    contact: {
      eyebrow: "İletişim",
      title: "Birlikte çalışalım",
      subtitle: "İş fırsatları, projeler veya sorularınız için bana ulaşabilirsiniz.",
    },
  },
  experience: { present: "Günümüz", highlights: "Öne çıkanlar" },
  projects: {
    details: "Detayları gör",
    problem: "Problem",
    solution: "Çözüm",
    results: "Sonuçlar",
    tech: "Teknolojiler",
    role: "Rolüm",
    code: "Kaynak kod",
    demo: "Canlı demo",
    paper: "Rapor / Makale",
    featured: "Öne çıkan",
  },
  certifications: { view: "Görüntüle", credential: "Kimlik no" },
  contact: {
    email: "E-posta",
    linkedin: "LinkedIn",
    github: "GitHub",
    copy: "Kopyala",
    copied: "Kopyalandı",
    downloadCv: "Özgeçmişi indir",
    cvHint: "PDF · Güncel özgeçmiş",
  },
  footer: { rights: "Tüm hakları saklıdır.", built: "Next.js ile geliştirildi.", backToTop: "Başa dön" },
  assistant: {
    open: "Asistana sor",
    close: "Asistanı kapat",
    title: "Portfolyo Asistanı",
    subtitle: "Özgeçmişim ve projelerim hakkında sorular sorun.",
    placeholder: "Örn. Hangi projelerde yapay zekâ kullandın?",
    send: "Gönder",
    thinking: "Düşünüyor…",
    error: "Bir sorun oluştu. Lütfen tekrar deneyin.",
    sources: "Kaynaklar",
    disclaimer: "Yanıtlar yalnızca bu sitedeki bilgilere dayanır.",
    suggestions: ["Hangi stajları yaptın?", "Projelerinden bahseder misin?", "Hangi teknolojileri biliyorsun?"],
  },
  notFound: { title: "Sayfa bulunamadı", back: "Ana sayfaya dön" },
};

export type Dictionary = typeof tr;

const en: Dictionary = {
  meta: {
    titleSuffix: "Portfolio",
    description:
      "Senior computer engineering student. Projects, experience, skills and contact information.",
  },
  a11y: {
    skipToContent: "Skip to content",
    mainNav: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle theme",
    switchLanguage: "Türkçeye geç",
    close: "Close",
    externalLink: "opens in a new tab",
  },
  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    education: "Education",
    certifications: "Certifications",
    contact: "Contact",
  },
  hero: {
    viewProjects: "View projects",
    downloadCv: "Download CV",
    contact: "Get in touch",
    scroll: "Scroll down",
  },
  sections: {
    about: { eyebrow: "About", title: "A little about me" },
    experience: { eyebrow: "Experience", title: "Where I've worked" },
    projects: {
      eyebrow: "Projects",
      title: "Selected work",
      subtitle: "Each project covers the problem, the approach, and the results achieved.",
    },
    skills: { eyebrow: "Skills", title: "Technical skills" },
    education: { eyebrow: "Education", title: "Academic background" },
    certifications: { eyebrow: "Certifications", title: "Certifications & training" },
    contact: {
      eyebrow: "Contact",
      title: "Let's work together",
      subtitle: "Reach out about job opportunities, projects, or any questions.",
    },
  },
  experience: { present: "Present", highlights: "Highlights" },
  projects: {
    details: "View details",
    problem: "Problem",
    solution: "Solution",
    results: "Results",
    tech: "Tech stack",
    role: "My role",
    code: "Source code",
    demo: "Live demo",
    paper: "Report / Paper",
    featured: "Featured",
  },
  certifications: { view: "View", credential: "Credential ID" },
  contact: {
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub",
    copy: "Copy",
    copied: "Copied",
    downloadCv: "Download résumé",
    cvHint: "PDF · Latest résumé",
  },
  footer: { rights: "All rights reserved.", built: "Built with Next.js.", backToTop: "Back to top" },
  assistant: {
    open: "Ask the assistant",
    close: "Close assistant",
    title: "Portfolio Assistant",
    subtitle: "Ask questions about my résumé and projects.",
    placeholder: "e.g. Which projects used AI?",
    send: "Send",
    thinking: "Thinking…",
    error: "Something went wrong. Please try again.",
    sources: "Sources",
    disclaimer: "Answers are based only on information on this site.",
    suggestions: ["Which internships have you done?", "Tell me about your projects", "What technologies do you know?"],
  },
  notFound: { title: "Page not found", back: "Back to home" },
};

const dictionaries: Record<Locale, Dictionary> = { tr, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
