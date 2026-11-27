// Deal Scout: a Black Friday deal finder that runs from static files.
// Routes: #/ (the list, with search and filters), #/deal/<id> (one deal),
// #/about (where the data comes from). Filters live in the URL hash query
// (#/?q=airpods&store=Amazon) so a filtered view can be shared and screenshotted.
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./deals.js";
import { applyFilters } from "./filters.js";
import { listPage, dealPage, aboutPage, missingPage } from "./views.js";

const app = document.getElementById("app");

function readFilters() {
  const hash = location.hash.replace(/^#\/?/, "");
  const [path, query] = hash.split("?");
  const params = new URLSearchParams(query || "");
  return {
    path,
    f: {
      q: params.get("q") || "",
      category: params.get("category") || "",
      store: params.get("store") || "",
      minPct: params.get("minPct") || "",
      verdict: params.get("verdict") || "any",
      sort: params.get("sort") || "discount",
    },
  };
}

function writeFilters(f) {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(f)) if (v && v !== "any") params.set(k, v);
  const qs = params.toString();
  history.replaceState(null, "", "#/" + (qs ? "?" + qs : ""));
}

function bindFilters() {
  const form = document.getElementById("filters");
  if (!form) return;
  form.addEventListener("input", () => {
    const data = new FormData(form);
    const f = {
      q: data.get("q") || "",
      category: data.get("category") || "",
      store: data.get("store") || "",
      minPct: data.get("minPct") || "",
      verdict: data.get("verdict") || "any",
      sort: data.get("sort") || "discount",
    };
    writeFilters(f);
    renderList(f, false);
  });
}

function renderList(f, rebind = true) {
  const shown = applyFilters(deals, f);
  app.innerHTML = listPage(deals, shown, f);
  document.title = "Deal Scout — Black Friday 2026 deal finder";
  if (rebind) bindFilters();
}

function render() {
  window.__shotReady = false;
  const { path, f } = readFilters();
  if (path === "about") {
    document.title = "About the data | Deal Scout";
    app.innerHTML = aboutPage();
  } else if (path.startsWith("deal/")) {
    const found = deals.find((d) => d.id === decodeURIComponent(path.slice(5)));
    document.title = `${found ? found.title : "Not found"} | Deal Scout`;
    app.innerHTML = found ? dealPage(found, deals) : missingPage();
  } else {
    renderList(f);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
