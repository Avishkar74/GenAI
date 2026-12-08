# AI University Helpdesk Agent

Assignment 04 of Week 1 (AI Engineering 2028, Batch A). Node.js + Express.

## How it works
One custom tool `get_university_information` (LangChain `tool()` + Zod schema) over a plain JS lookup in `src/data.js`. Facts are not pasted into the system prompt, so the agent has to call the tool. Not-found returns a clear result, and the agent is told not to guess. Each execution is logged.

## Setup
```bash
cd week-1/04-university-helpdesk
npm install
cp .env.example .env   # add your own keys; never commit .env
npm start              # http://localhost:3004
```

## Endpoint
`POST /helpdesk/chat`

```bash
curl -X POST http://localhost:3004/helpdesk/chat -H "Content-Type: application/json" -d '{"prompt":"What happens if my attendance is 70%?"}'
```

Success: HTTP 200 `{"response":"..."}`. Invalid input: HTTP 400 `{"error":"..."}`. Upstream AI failure or empty answer: HTTP 502.

## Test scenarios
| # | Scenario | Result |
|---|---|---|
| 1 | Library at 9 PM | _fill in after running_ |
| 2 | When to pay fees | _fill in after running_ |
| 3 | Is 70% attendance enough | _fill in after running_ |
| 4 | Exams and fees together | _fill in after running_ |
| 5 | Hostel Wi-Fi password | _fill in after running_ |
| 6 | Scholarship with 9.2 CGPA | _fill in after running_ |

Screenshots and terminal logs go in `evidence/` (no secrets).

## Explain-it notes (for the evaluation)
- Why is the client created once, outside the route? It is reused for every request instead of being rebuilt.
- Why validate before the model call? Bad input returns 400 and never costs an AI call.
- Why is user text treated as data? So pasted instructions cannot change the rules.
- What do we return? Only the final text in `response`, never raw tool messages.
