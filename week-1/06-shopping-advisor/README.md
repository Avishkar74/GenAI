# AI Shopping Advisor and Market Comparison Agent

Assignment 06 of Week 1 (AI Engineering 2028, Batch A). Node.js + Express.

## How it works
Three custom tools (`search_product`, `filter_products`, `check_stock`) plus Tavily. Filtering is JavaScript (maxPrice inclusive, RAM parsed to a number, accessories without RAM excluded when a RAM minimum is given). Filter results carry stock so the model can mark unavailable items. The system prompt limits web search to market research or explicit comparison and requires separate store/external labels. Bonus: `calculate_bundle_price` with quantities and budget.

## Setup
```bash
cd week-1/06-shopping-advisor
npm install
cp .env.example .env   # add your own keys; never commit .env
npm start              # http://localhost:3006
```

## Endpoint
`POST /shopping/chat`

```bash
curl -X POST http://localhost:3006/shopping/chat -H "Content-Type: application/json" -d '{"prompt":"I am a software engineering student looking for a laptop within 60000 with at least 16GB RAM. What should I buy from your store?"}'
```

Success: HTTP 200 `{"response":"..."}`. Invalid input: HTTP 400 `{"error":"..."}`. Upstream AI failure or empty answer: HTTP 502.

## Test scenarios
| # | Scenario | Result |
|---|---|---|
| 1 | Price of MacBook Air | _fill in after running_ |
| 2 | Laptops <= 60000 | _fill in after running_ |
| 3 | Is Dell Inspiron available | _fill in after running_ |
| 4 | Recommend available 16GB laptop <= 60000 | _fill in after running_ |
| 5 | Compare ASUS Vivobook online | _fill in after running_ |
| 6 | Laptop + accessories <= 60000 | _fill in after running_ |
| 7 | What is an operating system | _fill in after running_ |

Screenshots and terminal logs go in `evidence/` (no secrets).

## Explain-it notes (for the evaluation)
- Why is the client created once, outside the route? It is reused for every request instead of being rebuilt.
- Why validate before the model call? Bad input returns 400 and never costs an AI call.
- Why is user text treated as data? So pasted instructions cannot change the rules.
- What do we return? Only the final text in `response`, never raw tool messages.
