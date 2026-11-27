// Search, filter and sort. Pure functions over the deal list so the list
// view and the counts in the header always agree.

import { discountPct } from "./verdict.js";

export const CATEGORIES = ["Audio", "Laptops", "Phones & Tablets", "TVs", "Smart Home", "Gaming", "Home & Kitchen", "PC Parts"];
export const STORES = ["Amazon", "Best Buy", "Walmart", "Target", "B&H Photo", "Newegg"];

export function applyFilters(all, f) {
  const q = (f.q || "").trim().toLowerCase();
  let out = all.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (f.category && d.category !== f.category) return false;
    if (f.store && d.store !== f.store) return false;
    if (f.minPct && discountPct(d) < Number(f.minPct)) return false;
    if (f.verdict && f.verdict !== "any") {
      const pct = discountPct(d);
      if (f.verdict === "low" && pct < 55) return false;
      if (f.verdict === "strong" && (pct < 40 || pct >= 55)) return false;
      if (f.verdict === "good" && (pct < 25 || pct >= 40)) return false;
      if (f.verdict === "routine" && pct >= 25) return false;
    }
    return true;
  });
  switch (f.sort) {
    case "discount":
      out = [...out].sort((a, b) => discountPct(b) - discountPct(a));
      break;
    case "price-asc":
      out = [...out].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      out = [...out].sort((a, b) => b.price - a.price);
      break;
    case "saved":
      out = [...out].sort((a, b) => (b.was - b.price) - (a.was - a.price));
      break;
    default:
      out = [...out].sort((a, b) => discountPct(b) - discountPct(a));
  }
  return out;
}
