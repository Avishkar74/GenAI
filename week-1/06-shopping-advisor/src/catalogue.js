export const products = [
  { id: 1, name: "Lenovo IdeaPad", category: "laptop", price: 45000, stock: 8, ram: "8GB" },
  { id: 2, name: "ASUS Vivobook", category: "laptop", price: 55000, stock: 5, ram: "16GB" },
  { id: 3, name: "MacBook Air", category: "laptop", price: 90000, stock: 3, ram: "16GB" },
  { id: 4, name: "Dell Inspiron", category: "laptop", price: 60000, stock: 0, ram: "16GB" },
  { id: 5, name: "Logitech Mouse", category: "accessories", price: 1500, stock: 20 },
  { id: 6, name: "Mechanical Keyboard", category: "accessories", price: 3500, stock: 12 },
];

const norm = (s) => String(s ?? "").trim().toLowerCase().replace(/\s+/g, " ");
const ramGB = (p) => (p.ram ? parseInt(p.ram, 10) : null);

export function searchProduct(productName) {
  const n = norm(productName);
  if (!n) return { found: false, message: "No product name given." };
  const matches = products.filter((p) => norm(p.name) === n || norm(p.name).includes(n) || n.includes(norm(p.name)));
  if (!matches.length) return { found: false, message: `No product matching "${productName}".` };
  return { found: true, matches, ambiguous: matches.length > 1 };
}

export function filterProducts({ category, maxPrice, minRamGB }) {
  const c = norm(category).replace(/s$/, ""); // "laptops" -> "laptop"
  const results = products.filter((p) => {
    if (norm(p.category).replace(/s$/, "") !== c) return false;
    if (maxPrice !== undefined && p.price > maxPrice) return false; // inclusive
    if (minRamGB !== undefined) {
      const r = ramGB(p);
      if (r === null || r < minRamGB) return false;
    }
    return true;
  }).map((p) => ({ ...p, inStock: p.stock > 0 }));
  return { count: results.length, results };
}

export function checkStock(productName) {
  const s = searchProduct(productName);
  if (!s.found) return s;
  return { found: true, items: s.matches.map((p) => ({ name: p.name, stock: p.stock, available: p.stock > 0 })) };
}

// Bonus: combined price of selected products with quantities, optional budget.
export function bundlePrice(items, budget) {
  const lines = [];
  let total = 0;
  for (const { productName, quantity } of items) {
    const s = searchProduct(productName);
    if (!s.found || s.ambiguous) return { ok: false, message: `Cannot resolve a single product for "${productName}".` };
    const p = s.matches[0];
    if (p.stock < quantity) return { ok: false, message: `Only ${p.stock} of ${p.name} in stock.` };
    lines.push({ name: p.name, quantity, unitPrice: p.price, subtotal: p.price * quantity });
    total += p.price * quantity;
  }
  const out = { ok: true, lines, total };
  if (budget !== undefined) Object.assign(out, { budget, withinBudget: total <= budget, difference: budget - total });
  return out;
}
