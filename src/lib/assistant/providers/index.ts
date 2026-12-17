import type { AssistantProvider } from "../types";
import { localProvider } from "./local";

/**
 * Sağlayıcı seçimi ASSISTANT_PROVIDER ortam değişkenine göre yapılır.
 *
 * Yeni bir LLM sağlayıcısı eklemek için:
 *   1. providers/openai.ts (vb.) dosyası oluşturun ve AssistantProvider'ı uygulayın.
 *      Sistem talimatı için ../prompt.ts içindeki buildSystemPrompt'u kullanın.
 *   2. Aşağıdaki registry'ye ekleyin.
 *   3. Vercel'de ASSISTANT_PROVIDER ve API anahtarını ortam değişkeni olarak tanımlayın.
 */
const registry: Record<string, AssistantProvider> = {
  local: localProvider,
};

export function getProvider(): AssistantProvider {
  const key = process.env.ASSISTANT_PROVIDER ?? "local";
  return registry[key] ?? localProvider;
}
