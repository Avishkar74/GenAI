import "dotenv/config";
import { ChatGoogle } from "@langchain/google";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is missing. Copy .env.example to .env and fill it in.");
}

// Created once and reused by every request.
export const llm = new ChatGoogle({
  model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
  apiKey: process.env.GEMINI_API_KEY,
  temperature: 0.2,
});

// Pull plain text out of an AIMessage (content can be a string or content blocks).
export function textOf(message) {
  const c = message?.content;
  if (typeof c === "string") return c.trim();
  if (Array.isArray(c)) {
    return c.map((b) => (typeof b === "string" ? b : b?.type === "text" ? b.text : "")).join("").trim();
  }
  return "";
}

// Final answer of an agent run = last AI message that has text and no pending tool calls.
export function finalAnswer(result) {
  const msgs = result?.messages ?? [];
  for (let i = msgs.length - 1; i >= 0; i--) {
    const m = msgs[i];
    const isAI = m?.type === "ai" || m?._getType?.() === "ai";
    if (isAI && !(m.tool_calls?.length)) {
      const t = textOf(m);
      if (t) return t;
    }
  }
  return "";
}

// Log which tools actually ran (for the evidence terminal logs; not sent to clients).
export function logToolCalls(result) {
  for (const m of result?.messages ?? []) {
    for (const c of m?.tool_calls ?? []) {
      console.log(`[tool call] ${c.name}(${JSON.stringify(c.args)})`);
    }
  }
}
