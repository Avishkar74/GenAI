import express from "express";
import { createAgent } from "langchain";
import { llm, finalAnswer, logToolCalls } from "./llm.js";
import { tools } from "./tools.js";

const agent = createAgent({
  model: llm,
  tools,
  systemPrompt: `You are a budgeting assistant. All amounts are INR for one simulated month.
- Never state a figure that did not come from a tool result. Do not do arithmetic yourself; use the tools (get_budget_status accepts proposedAmount).
- Combined questions need several tool calls; make all that are required.
- For unknown categories, say there are no recorded expenses in that category.
- Keep saving suggestions grounded in get_expense_breakdown and clearly mark them as advice, not calculation.
Answer in plain text.`,
});

const app = express();
app.use(express.json());

app.post("/expenses/chat", async (req, res) => {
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

const port = process.env.PORT || 3005;
app.listen(port, () => console.log(`Expense assistant on http://localhost:${port}`));
