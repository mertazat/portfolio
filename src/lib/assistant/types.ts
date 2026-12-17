import type { Locale } from "@/i18n/config";

/** Bilgi tabanındaki tek bir parça (bir proje, bir staj, bir yetenek grubu…). */
export interface KnowledgeChunk {
  id: string;
  section: "profile" | "experience" | "project" | "skills" | "education" | "certification" | "contact";
  title: string;
  text: string;
  /** Sayfada ilgili yere bağlantı, örn. "#project-local-rag-assistant". */
  anchor: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AssistantRequest {
  locale: Locale;
  message: string;
  history: ChatMessage[];
}

export interface AssistantSource {
  title: string;
  anchor: string;
}

export interface AssistantResponse {
  answer: string;
  sources: AssistantSource[];
  provider: string;
}

/**
 * Asistan sağlayıcı arayüzü. Yeni bir LLM (OpenAI, Anthropic, Ollama…) eklemek için
 * bu arayüzü uygulayan bir dosya oluşturup providers/index.ts'e kaydetmeniz yeterli.
 */
export interface AssistantProvider {
  name: string;
  respond(req: AssistantRequest, context: KnowledgeChunk[]): Promise<AssistantResponse>;
}
