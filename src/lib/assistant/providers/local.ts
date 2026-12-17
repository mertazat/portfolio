import type { AssistantProvider } from "../types";

/**
 * Ücretsiz yerel sağlayıcı: LLM kullanmaz. En ilgili bilgi parçalarını
 * doğrudan sitedeki içerikten alıntılar. Hiçbir harici API çağrısı yapmaz.
 */
export const localProvider: AssistantProvider = {
  name: "local",
  async respond(req, context) {
    const tr = req.locale === "tr";
    if (context.length === 0) {
      return {
        provider: "local",
        sources: [],
        answer: tr
          ? "Bu konuda sitede bir bilgi bulamadım. Deneyimlerim, projelerim, yeteneklerim, eğitimim veya iletişim bilgilerim hakkında sorabilirsiniz."
          : "I couldn't find anything about that on this site. Try asking about my experience, projects, skills, education or contact details.",
      };
    }
    const intro = tr ? "Sitedeki bilgilere göre:" : "Based on the information on this site:";
    const body = context.map((c) => `• ${c.text}`).join("\n\n");
    return {
      provider: "local",
      answer: `${intro}\n\n${body}`,
      sources: context.map((c) => ({ title: c.title, anchor: c.anchor })),
    };
  },
};
