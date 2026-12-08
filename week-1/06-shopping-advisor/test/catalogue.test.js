import test from "node:test";
import assert from "node:assert/strict";
import { searchProduct, filterProducts, checkStock, bundlePrice } from "../src/catalogue.js";

test("macbook price", () => assert.equal(searchProduct("MacBook Air").matches[0].price, 90000));
test("unknown product", () => assert.equal(searchProduct("iPhone").found, false));
test("<=60000 laptops incl. boundary and out-of-stock", () => {
  const r = filterProducts({ category: "laptop", maxPrice: 60000 });
  assert.deepEqual(r.results.map((p) => p.name), ["Lenovo IdeaPad", "ASUS Vivobook", "Dell Inspiron"]);
  assert.equal(r.results.find((p) => p.name === "Dell Inspiron").inStock, false);
});
test("16GB within budget", () => {
  const r = filterProducts({ category: "laptop", maxPrice: 60000, minRamGB: 16 });
  assert.deepEqual(r.results.filter((p) => p.inStock).map((p) => p.name), ["ASUS Vivobook"]);
});
test("ram filter excludes accessories", () => assert.equal(filterProducts({ category: "accessories", minRamGB: 8 }).count, 0));
test("stock", () => assert.equal(checkStock("Dell Inspiron").items[0].available, false));
test("bundle", () => {
  const b = bundlePrice([{ productName: "Logitech Mouse", quantity: 2 }, { productName: "Mechanical Keyboard", quantity: 1 }], 5000);
  assert.equal(b.total, 6500);
  assert.equal(b.withinBudget, false);
});
