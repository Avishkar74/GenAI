import express from "express";
import { createAgent } from "langchain";
import { llm, finalAnswer, logToolCalls } from "./llm.js";
import { getUniversityInformation } from "./tool.js";

const agent = createAgent({
  model: llm,
  tools: [getUniversityInformation],
  systemPrompt: `You are a university helpdesk assistant.
Topics you can look up with the tool: attendance, examination, fees, library, assignments, scholarship.
- Every university-specific fact MUST come from the tool result. Call the tool once per topic; use several calls for multi-topic questions.
- If the tool says nothing was found, say the information is not available and suggest contacting the administration. Never guess.
- Do not invent consequences of low attendance and never guarantee a scholarship (eligibility to apply is not approval).
Answer concisely.`,
});

const app = express();
app.use(express.json());

app.post("/helpdesk/chat", async (req, res) => {
  const prompt = req.body?.prompt;
  if (typeof prompt !== "string" || prompt.trim() === "") return res.status(400).json({ error: "prompt must be a non-empty string" });
  try {
    const result = await agent.invoke({ messages: [{ role: "user", content: prompt.trim() }] });
    logToolCalls(result);
    const text = finalAnswer(result);
    if (!text) return res.status(502).json({ error: "The AI service returned an empty answer." });
    res.status(200).json({ response: text });
  } catch (err) {
    console.error("Agent failed:", err.message);
    res.status(502).json({ error: "The AI service is unavailable. Please try again." });
  }
});

const port = process.env.PORT || 3004;
app.listen(port, () => console.log(`University helpdesk on http://localhost:${port}`));
