export const expenses = [
  { id: 1, category: "food", amount: 450 },
  { id: 2, category: "travel", amount: 1200 },
  { id: 3, category: "shopping", amount: 2500 },
  { id: 4, category: "food", amount: 800 },
  { id: 5, category: "entertainment", amount: 1500 },
  { id: 6, category: "travel", amount: 600 },
  { id: 7, category: "food", amount: 950 },
  { id: 8, category: "shopping", amount: 3000 },
  { id: 9, category: "utilities", amount: 1800 },
  { id: 10, category: "entertainment", amount: 700 },
];
export const monthlyBudget = 20000; // INR, one simulated month

// Deterministic business logic. The LLM never does this arithmetic.
export const getTotalExpenses = () => expenses.reduce((s, e) => s + e.amount, 0);

export function getCategoryExpenses(category) {
  const c = String(category ?? "").trim().toLowerCase();
  const rows = expenses.filter((e) => e.category === c);
  if (!rows.length) return { found: false, category: c, message: `No recorded expenses in category "${c}".` };
  return { found: true, category: c, total: rows.reduce((s, e) => s + e.amount, 0), count: rows.length };
}

export function getExpenseBreakdown() {
  const out = {};
  for (const e of expenses) out[e.category] = (out[e.category] ?? 0) + e.amount;
  const entries = Object.entries(out).sort((a, b) => b[1] - a[1]);
  return { breakdown: out, highestCategory: { category: entries[0][0], total: entries[0][1] } };
}

export function getBudgetStatus(proposedAmount) {
  const total = getTotalExpenses();
  const remaining = monthlyBudget - total;
  const status = { budget: monthlyBudget, totalSpent: total, remaining };
  if (proposedAmount !== undefined) {
    const after = remaining - proposedAmount;
    Object.assign(status, {
      proposedAmount,
      remainingAfterProposed: after,
      withinBudget: after >= 0,
      exceedsBudgetBy: after < 0 ? -after : 0,
    });
  }
  return status;
}
