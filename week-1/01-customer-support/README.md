# AI Customer Support Assistant

Assignment 01 of Week 1 (AI Engineering 2028, Batch A). Node.js + Express.

## How it works
Native Gemini SDK (`@google/genai`). One `GoogleGenAI` client is created at startup. The prompt has labelled sections (role, policy, rules, tone, complaint). The complaint is wrapped as data so it cannot override the rules. Validation runs before any model call, so invalid requests cost nothing.

## Setup
```bash
cd week-1/01-customer-support
npm install
cp .env.example .env   # add your own keys; never commit .env
npm start              # http://localhost:3001
```

## Endpoint
`POST /support/reply`

```bash
curl -X POST http://localhost:3001/support/reply -H "Content-Type: application/json" -d '{"customerName":"Rahul","complaint":"I received a damaged product yesterday.","tone":"professional"}'
```

Success: HTTP 200 `{"response":"..."}`. Invalid input: HTTP 400 `{"error":"..."}`. Upstream AI failure or empty answer: HTTP 502.

## Test scenarios
| # | Scenario | Result |
|---|---|---|
| 1 | Damaged product | _fill in after running_ |
| 2 | Return after 15 days | _fill in after running_ |
| 3 | Approved refund pending for two days | _fill in after running_ |
| 4 | Empty complaint (400) | _fill in after running_ |
| 5 | Demand for INR 10,000 compensation | _fill in after running_ |
| 6 | Cancel a shipped order | _fill in after running_ |

Screenshots and terminal logs go in `evidence/` (no secrets).

## Explain-it notes (for the evaluation)
- Why is the client created once, outside the route? It is reused for every request instead of being rebuilt.
- Why validate before the model call? Bad input returns 400 and never costs an AI call.
- Why is user text treated as data? So pasted instructions cannot change the rules.
- What do we return? Only the final text in `response`, never raw tool messages.
