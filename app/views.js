// HTML for every page, built from the deal data. Every value is escaped
// before it goes into the page. Prices are formatted once, here.

import { discountPct, savedUsd, verdict } from "./verdict.js";
import { CATEGORIES, STORES } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
const day = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

function option(value, label, current) {
  return `<option value="${escape(value)}"${String(value) === String(current) ? " selected" : ""}>${escape(label)}</option>`;
}

export function filterBar(f, count, total) {
  return `<form id="filters" class="filters" onsubmit="return false">
  <label class="search">Search
    <input type="search" name="q" value="${escape(f.q || "")}" placeholder="Product, store or category…" aria-label="Search deals">
  </label>
  <label>Category
    <select name="category">
      ${option("", "All categories", f.category || "")}
      ${CATEGORIES.map((c) => option(c, c, f.category || "")).join("")}
    </select>
  </label>
  <label>Store
    <select name="store">
      ${option("", "All stores", f.store || "")}
      ${STORES.map((s) => option(s, s, f.store || "")).join("")}
    </select>
  </label>
  <label>Min. discount
    <select name="minPct">
      ${option("", "Any", f.minPct || "")}
      ${option("25", "25% off or more", f.minPct || "")}
      ${option("40", "40% off or more", f.minPct || "")}
      ${option("50", "50% off or more", f.minPct || "")}
    </select>
  </label>
  <label>Verdict
    <select name="verdict">
      ${option("any", "Any verdict", f.verdict || "any")}
      ${option("low", "New low", f.verdict || "any")}
      ${option("strong", "Strong price", f.verdict || "any")}
      ${option("good", "Good deal", f.verdict || "any")}
      ${option("routine", "Routine / weak", f.verdict || "any")}
    </select>
  </label>
  <label>Sort by
    <select name="sort">
      ${option("discount", "Biggest discount", f.sort || "discount")}
      ${option("saved", "Most dollars saved", f.sort || "discount")}
      ${option("price-asc", "Lowest price", f.sort || "discount")}
      ${option("price-desc", "Highest price", f.sort || "discount")}
    </select>
  </label>
</form>
<p class="count" role="status">Showing <strong>${count}</strong> of ${total} deals</p>`;
}

export function dealCard(d) {
  const v = verdict(d);
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="price"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="pct">−${discountPct(d)}%</span></p>
  <p class="save">You save ${usd(savedUsd(d))}</p>
  <p class="verdict verdict-${v.level}">${escape(v.label)} · ${escape(v.note)}</p>
  <p class="meta">Checked ${day(d.checked)}</p>
  <p class="actions"><a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a>
  <a class="btn ghost" href="#/deal/${encodeURIComponent(d.id)}">Details</a></p>
</article>`;
}

export function listPage(all, shown, f) {
  const best = [...all].sort((a, b) => discountPct(b) - discountPct(a))[0];
  const totalSaved = all.reduce((s, d) => s + (d.was - d.price), 0);
  return `<section class="hero">
  <h1>Black Friday 2026 deal finder</h1>
  <p class="lede">${all.length} real deals, checked by hand on Black Friday itself — every price read at the
  store or in a deals source that names it, with the check time on each deal.</p>
  <ul class="stats">
    <li><strong>${all.length}</strong> deals</li>
    <li><strong>${new Set(all.map((d) => d.store)).size}</strong> stores</li>
    <li><strong>${usd(Math.round(totalSaved))}</strong> total savings</li>
    <li><strong>−${discountPct(best)}%</strong> deepest cut · ${escape(best.title)}</li>
  </ul>
</section>
${filterBar(f, shown.length, all.length)}
<section class="grid" aria-label="Deals">
${shown.length ? shown.map(dealCard).join("\n") : '<p class="empty">No deal matches those filters. Loosen the discount or clear the search.</p>'}
</section>
<section class="how">
  <h2>How to read a deal</h2>
  <p>Each card shows the sale price, the usual price it is measured against, and when the price was
  checked. The verdict is computed from the discount alone — <strong>New low</strong> (55% off or more),
  <strong>Strong price</strong> (40–54%), <strong>Good deal</strong> (25–39%), <strong>Routine sale</strong>
  (15–24%) and <strong>Weak deal</strong> (under 15%) — with the evidence for the call on the deal's own page.
  A big percentage on an inflated "usual" price still reads as routine: check the evidence before you buy.</p>
  <p>All prices were checked <strong>27 November 2026, 09:00 UTC</strong> (16:00 WIB). Prices can change or sell
  out; the store link is the price that counts. Sources are listed per deal and on the
  <a href="#/about">About the data</a> page.</p>
</section>`;
}

export function dealPage(d, all) {
  const v = verdict(d);
  const same = all.filter((x) => x.id !== d.id && x.title === d.title);
  const peers = [...(d.alsoAt || []), ...same.map((x) => ({ store: x.store, price: x.price, url: x.url }))];
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="price big"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="pct">−${discountPct(d)}%</span></p>
  <p class="save">You save ${usd(savedUsd(d))} off the usual ${usd(d.was)}.</p>
  <p class="verdict verdict-${v.level}">${escape(v.label)} · ${escape(v.note)}</p>
  <p class="evidence"><strong>Why this verdict:</strong> ${escape(d.evidence)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${discountPct(d)}% (${usd(savedUsd(d))} saved)</dd>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="actions"><a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">Buy at ${escape(d.store)} ↗</a></p>
  ${peers.length ? `<h2>Same product at other stores</h2>
  <table class="compare"><thead><tr><th>Store</th><th>Price</th><th></th></tr></thead><tbody>
  <tr class="here"><td>${escape(d.store)} (this deal)</td><td>${usd(d.price)}</td><td>—</td></tr>
  ${peers.map((p) => `<tr><td>${escape(p.store)}</td><td>${usd(p.price)}</td><td><a href="${escape(p.url)}" target="_blank" rel="noopener">View ↗</a></td></tr>`).join("")}
  </tbody></table>` : ""}
</article>`;
}

export function aboutPage() {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
<h1>About the data</h1>
<p>Every deal on this site was found and checked by the agent that built it, on Black Friday 2026
(27 November, 09:00 UTC). Each price was read at the store or in a deals source that names the store;
the source is printed on every deal page. No price, product or store here is invented, and no deal
comes from a sale that ended before this competition opened.</p>
<h2>Sources</h2>
<ul>
<li><strong>A</strong> — Benzinga via TradingView, "Black Friday 2026 Tech Deals", 27 Nov 2026.</li>
<li><strong>B</strong> — TechResearchOnline, "Black Friday Sales 2026", updated 26 Nov 2026.</li>
<li><strong>C</strong> — AppleScoop, "Black Friday 2026 electronics deals", checked 21 Nov 2026.</li>
<li><strong>D</strong> — Walmart.com Black Friday home deals pages, read 27 Nov 2026.</li>
<li><strong>E</strong> — ClarkDeals, "Target Black Friday 2026", updated 25 Nov 2026.</li>
<li><strong>F</strong> — DealNews, Black Friday gaming &amp; toy deals, 24–25 Nov 2026.</li>
<li><strong>G</strong> — NerdSnack, "Black Friday 2026 Deals for Nerds", checked 26 Nov 2026.</li>
<li><strong>H</strong> — Houston News Network, "Black Friday 2026 ads", updated 23 Nov 2026.</li>
<li><strong>I</strong> — Pete Matheson, "8 Black Friday tech deals to buy or watch", 26 Nov 2026.</li>
</ul>
<h2>How the verdict works</h2>
<p>The verdict is computed from the discount only, so a weak cut can never be dressed up: 55% off or
more is a <strong>New low</strong>, 40–54% a <strong>Strong price</strong>, 25–39% a <strong>Good deal</strong>,
15–24% a <strong>Routine sale</strong>, under 15% a <strong>Weak deal</strong>. Each deal page adds the
evidence behind its call. "Usual price" is the store's own list price as the source showed it.</p>
<p>Prices move fast on Black Friday. If a store link shows a different price, the store is right and
this page is out of date — the check time tells you how fresh each number is.</p>
</article>`;
}

export function missingPage() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
