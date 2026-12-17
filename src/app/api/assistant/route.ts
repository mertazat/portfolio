import { NextResponse } from "next/server";
import { isLocale } from "@/i18n/config";
import { buildKnowledge } from "@/lib/assistant/knowledge";
import { retrieve } from "@/lib/assistant/retrieval";
import { getProvider } from "@/lib/assistant/providers";
import type { ChatMessage } from "@/lib/assistant/types";

const MAX_MESSAGE = 500;
const MAX_HISTORY = 8;

// Basit, örnek başına bellek içi hız sınırı (dakikada 20 istek / IP).
const hits = new Map<string, { count: number; reset: number }>();
function rateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + 60_000 });
    return false;
  }
  entry.count++;
  return entry.count > 20;
}

export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_ASSISTANT_ENABLED !== "true") {
    return NextResponse.json({ error: "Assistant disabled" }, { status: 404 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";
  if (rateLimited(ip)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { message, locale, history } = (body ?? {}) as { message?: unknown; locale?: unknown; history?: unknown };
  if (typeof message !== "string" || !message.trim() || message.length > MAX_MESSAGE) {
    return NextResponse.json({ error: "Invalid message" }, { status: 400 });
  }
  const loc = typeof locale === "string" && isLocale(locale) ? locale : "tr";
  const hist: ChatMessage[] = Array.isArray(history)
    ? history
        .filter(
          (m): m is ChatMessage =>
            !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string",
        )
        .slice(-MAX_HISTORY)
        .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }))
    : [];

  const knowledge = buildKnowledge(loc);
  const context = retrieve(message, knowledge, 3);
  const provider = getProvider();

  try {
    const result = await provider.respond({ locale: loc, message: message.trim(), history: hist }, context);
    return NextResponse.json(result);
  } catch (err) {
    console.error("[assistant]", err);
    return NextResponse.json({ error: "Assistant error" }, { status: 500 });
  }
}
