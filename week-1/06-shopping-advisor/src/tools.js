import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { searchProduct, filterProducts, checkStock, bundlePrice } from "./catalogue.js";

const log = (n, a) => console.log(`[tool executed] ${n} ${JSON.stringify(a)}`);

export const customTools = [
  tool(async ({ productName }) => { log("search_product", { productName }); return JSON.stringify(searchProduct(productName)); },
    { name: "search_product", description: "Exact lookup of a store product by name: price, stock, specs. Use for 'price of X' questions.",
      schema: z.object({ productName: z.string().describe("Product name, e.g. 'MacBook Air'") }) }),
  tool(async (args) => { log("filter_products", args); return JSON.stringify(filterProducts(args)); },
    { name: "filter_products", description: "List store products in a category with optional inclusive maxPrice (INR) and minimum RAM in GB. Results include stock; out-of-stock items cannot be recommended as purchasable.",
      schema: z.object({
        category: z.string().describe("'laptop' or 'accessories'"),
        maxPrice: z.number().nonnegative().finite().optional(),
        minRamGB: z.number().positive().finite().optional(),
      }) }),
  tool(async ({ productName }) => { log("check_stock", { productName }); return JSON.stringify(checkStock(productName)); },
    { name: "check_stock", description: "Check whether a store product is currently in stock.",
      schema: z.object({ productName: z.string() }) }),
  tool(async ({ items, budget }) => { log("calculate_bundle_price", { items, budget }); return JSON.stringify(bundlePrice(items, budget)); },
    { name: "calculate_bundle_price", description: "Combined store price of several products with quantities, optionally checked against a budget (INR).",
      schema: z.object({
        items: z.array(z.object({ productName: z.string(), quantity: z.number().int().positive() })).min(1),
        budget: z.number().nonnegative().finite().optional(),
      }) }),
];
