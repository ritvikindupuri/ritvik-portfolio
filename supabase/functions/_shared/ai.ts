/**
 * AI provider selection (OpenAI-compatible chat completions).
 * - LOVABLE_API_KEY set  -> Lovable AI gateway with the original Gemini models.
 * - else OPENAI_API_KEY  -> AI_CHAT_URL (default OpenAI) with AI_MODEL / AI_FAST_MODEL.
 */
const LOVABLE_KEY = Deno.env.get("LOVABLE_API_KEY") || "";
const OPENAI_KEY = Deno.env.get("OPENAI_API_KEY") || "";

export const AI_API_KEY = LOVABLE_KEY || OPENAI_KEY;
export const AI_CHAT_URL = LOVABLE_KEY
  ? "https://ai.gateway.lovable.dev/v1/chat/completions"
  : Deno.env.get("AI_CHAT_URL") || "https://api.openai.com/v1/chat/completions";

export function aiModel(original: string): string {
  if (LOVABLE_KEY) return original;
  return original.includes("flash")
    ? Deno.env.get("AI_FAST_MODEL") || "gpt-4o-mini"
    : Deno.env.get("AI_MODEL") || "gpt-4o";
}
