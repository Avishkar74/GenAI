# AI Smart Expense Assistant

Assignment 05 of Week 1 (AI Engineering 2028, Batch A). Node.js + Express.

## How it works
Four independent tools (`get_total_expenses`, `get_category_expenses`, `get_expense_breakdown`, `get_budget_status`). All arithmetic is JavaScript in `src/expenses.js`; the model only explains results. `get_budget_status` takes an optional `proposedAmount`, so "can I spend another 8000?" is also computed in code. The starter array is never mutated. The optional add_expense bonus was not implemented.

## Setup
```bash
cd week-1/05-expense-assistant
npm install
cp .env.example .env   # add your own keys; never commit .env
npm start              # http://localhost:3005
```

## Endpoint
`POST /expenses/chat`

```bash
curl -X POST http://localhost:3005/expenses/chat -H "Content-Type: application/json" -d '{"prompt":"Where am I spending the most money and how much budget is left?"}'
```

Success: HTTP 200 `{"response":"..."}`. Invalid input: HTTP 400 `{"error":"..."}`. Upstream AI failure or empty answer: HTTP 502.

## Test scenarios
| # | Scenario | Result |
|---|---|---|
| 1 | Total spent | _fill in after running_ |
| 2 | Food spending | _fill in after running_ |
| 3 | Highest category | _fill in after running_ |
| 4 | Budget remaining | _fill in after running_ |
| 5 | Spend another INR 8,000 | _fill in after running_ |
| 6 | Reduce expenses | _fill in after running_ |
| 7 | Rent (unknown category) | _fill in after running_ |

Screenshots and terminal logs go in `evidence/` (no secrets).

## Explain-it notes (for the evaluation)
- Why is the client created once, outside the route? It is reused for every request instead of being rebuilt.
- Why validate before the model call? Bad input returns 400 and never costs an AI call.
- Why is user text treated as data? So pasted instructions cannot change the rules.
- What do we return? Only the final text in `response`, never raw tool messages.
