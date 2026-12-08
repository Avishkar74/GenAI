import test from "node:test";
import assert from "node:assert/strict";
import * as ex from "../src/expenses.js";

test("total", () => assert.equal(ex.getTotalExpenses(), 13500));
test("food", () => assert.equal(ex.getCategoryExpenses("Food").total, 2200));
test("unknown category", () => assert.equal(ex.getCategoryExpenses("rent").found, false));
test("breakdown", () => {
  const b = ex.getExpenseBreakdown();
  assert.deepEqual(b.breakdown, { food: 2200, travel: 1800, shopping: 5500, entertainment: 2200, utilities: 1800 });
  assert.equal(b.highestCategory.category, "shopping");
});
test("budget", () => assert.equal(ex.getBudgetStatus().remaining, 6500));
test("extra 8000 exceeds by 1500", () => {
  const s = ex.getBudgetStatus(8000);
  assert.equal(s.withinBudget, false);
  assert.equal(s.exceedsBudgetBy, 1500);
});
test("does not mutate data", () => { ex.getExpenseBreakdown(); assert.equal(ex.expenses.length, 10); });
