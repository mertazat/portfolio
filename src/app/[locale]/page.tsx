import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { content } from "@/content/profile";
import { assistantEnabled } from "@/lib/site";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { EducationSection } from "@/components/sections/education";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { PersonJsonLd } from "@/components/seo/json-ld";
import { AssistantWidget } from "@/components/assistant/assistant-widget";
import { notFound } from "next/navigation";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDictionary(locale);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        {t.a11y.skipToContent}
      </a>
      <PersonJsonLd locale={locale} />
      <Navbar locale={locale} t={t} name={content.profile.name} initials={content.profile.initials} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero locale={locale} t={t} profile={content.profile} />
        <About locale={locale} t={t} profile={content.profile} />
        <ExperienceSection locale={locale} t={t} items={content.experience} />
        <Projects locale={locale} t={t} items={content.projects} />
        <Skills locale={locale} t={t} groups={content.skills} />
        <EducationSection locale={locale} t={t} items={content.education} />
        <Certifications locale={locale} t={t} items={content.certifications} />
        <Contact locale={locale} t={t} profile={content.profile} />
      </main>
      <Footer locale={locale} t={t} profile={content.profile} />
      {assistantEnabled && <AssistantWidget locale={locale} t={t.assistant} />}
    </>
  );
}
