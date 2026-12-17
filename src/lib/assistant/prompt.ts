import type { AssistantRequest, KnowledgeChunk } from "./types";

/**
 * İleride bir LLM sağlayıcısı eklendiğinde kullanılacak sistem talimatı.
 * Model yalnızca verilen bağlamdan yanıt verir; bilgi yoksa bunu söyler.
 */
export function buildSystemPrompt(req: AssistantRequest, context: KnowledgeChunk[]) {
  const lang = req.locale === "tr" ? "Türkçe" : "English";
  const ctx = context.map((c) => `### ${c.title} (${c.anchor})\n${c.text}`).join("\n\n");
  return [
    `You are the portfolio assistant of the site owner. Answer in ${lang}, in first person as the owner, concisely.`,
    "Use ONLY the context below. If the answer is not in the context, say you don't have that information and suggest contacting the owner.",
    "Never invent dates, companies, numbers or technologies.",
    "",
    "<context>",
    ctx,
    "</context>",
  ].join("\n");
}
