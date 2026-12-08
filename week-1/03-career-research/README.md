# AI Career Research Assistant

Assignment 03 of Week 1 (AI Engineering 2028, Batch A). Node.js + Express.

## How it works
`createAgent()` with the Tavily search tool. The system prompt requires a search before any market claim and forbids invented links. `finalAnswer()` returns only the last AI message that has text and no tool calls. Tool calls are logged to the terminal, not to the client. Bonus: optional `weeksAvailable`.

## Setup
```bash
cd week-1/03-career-research
npm install
cp .env.example .env   # add your own keys; never commit .env
npm start              # http://localhost:3003
```

## Endpoint
`POST /career/analyze`

```bash
curl -X POST http://localhost:3003/career/analyze -H "Content-Type: application/json" -d '{"targetRole":"Backend Developer","currentSkills":["JavaScript","Node.js","Express","MongoDB"],"experienceLevel":"Fresher","location":"India","weeksAvailable":4}'
```

Success: HTTP 200 `{"response":"..."}`. Invalid input: HTTP 400 `{"error":"..."}`. Upstream AI failure or empty answer: HTTP 502.

## Test scenarios
| # | Scenario | Result |
|---|---|---|
| 1 | Frontend role, React skills | _fill in after running_ |
| 2 | Backend role, Node.js skills | _fill in after running_ |
| 3 | AI Engineer, no skills (empty array) | _fill in after running_ |
| 4 | Different location | _fill in after running_ |
| 5 | Search failure (bad Tavily key) | _fill in after running_ |
| 6 | Missing targetRole (400) | _fill in after running_ |

Screenshots and terminal logs go in `evidence/` (no secrets).

## Explain-it notes (for the evaluation)
- Why is the client created once, outside the route? It is reused for every request instead of being rebuilt.
- Why validate before the model call? Bad input returns 400 and never costs an AI call.
- Why is user text treated as data? So pasted instructions cannot change the rules.
- What do we return? Only the final text in `response`, never raw tool messages.
