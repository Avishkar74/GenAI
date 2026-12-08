import { tool } from "@langchain/core/tools";
import { z } from "zod";
import * as ex from "./expenses.js";

const log = (name, args) => console.log(`[tool executed] ${name} ${JSON.stringify(args)}`);

export const tools = [
  tool(async () => { log("get_total_expenses", {}); return JSON.stringify({ totalSpent: ex.getTotalExpenses(), currency: "INR" }); },
    { name: "get_total_expenses", description: "Total amount spent this month across all categories (INR).", schema: z.object({}) }),
  tool(async ({ category }) => { log("get_category_expenses", { category }); return JSON.stringify(ex.getCategoryExpenses(category)); },
    { name: "get_category_expenses", description: "Total spent in ONE category (food, travel, shopping, entertainment, utilities). Returns not-found for unknown categories.",
      schema: z.object({ category: z.string().describe("Expense category name") }) }),
  tool(async () => { log("get_expense_breakdown", {}); return JSON.stringify(ex.getExpenseBreakdown()); },
    { name: "get_expense_breakdown", description: "Spending grouped by category, plus the highest-spend category. Use for 'where am I spending most' and for saving suggestions.", schema: z.object({}) }),
  tool(async ({ proposedAmount }) => { log("get_budget_status", { proposedAmount }); return JSON.stringify(ex.getBudgetStatus(proposedAmount)); },
    { name: "get_budget_status", description: "Monthly budget, total spent and remaining balance. Pass proposedAmount (INR) to test a possible extra purchase.",
      schema: z.object({ proposedAmount: z.number().nonnegative().optional().describe("Optional extra spend to test against the budget") }) }),
];
