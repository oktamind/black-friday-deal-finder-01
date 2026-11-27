// Friday Check: the deal finder itself.
// Routes: #/ is the board (search + filters + sort), #/deal/<id> is one deal
// with its evidence. Everything renders from app/data.js; the page works
// with no network request. window.__shotReady tells a screenshot script
// the page has finished rendering.

import { CATEGORIES, CHECKED_LABEL, STORES, deals } from "./data.js";
import { applyFilters, activeFilterCount, defaultState, SORTS } from "./filters.js";
import { boardStats } from "./signals.js";
import { dealPage, dealRows, methodNote, missingPage, statStrip } from "./views.js";

const app = document.getElementById("app");
const state = defaultState();
const stats = boardStats(deals);

function chipGroup(name, pairs, current) {
  return pairs
    .map(
      ([v, label]) =>
        `<button type="button" class="chip${v === current ? " on" : ""}" data-${name}="${v}">${label}</button>`,
    )
    .join("");
}

function boardHtml(shown) {
  const active = activeFilterCount(state);
  return `${statStrip(stats)}
<section class="hero">
  <h1>Black Friday, checked.</h1>
  <p class="lede">${deals.length} real deals, each read at its store today — with the honest
  verdict on whether the cut is a new low, a strong price, or a routine sale.
  No inflated "was" prices, no placeholders.</p>
  <p class="hero-top">Best of the board: AirPods Pro 3 at $149 (new low) · TCL 65-inch 4K TV at $229.99 ·
  Shark robot vacuum and mop at $499.99 (half price).</p>
</section>
<section class="controls" aria-label="Search and filters">
  <label class="search">Search deals
    <input type="search" id="q" placeholder="Try “AirPods”, “TV” or “vacuum”…" value="${state.q.replace(/"/g, "&quot;")}">
  </label>
  <div class="group"><span>Category</span><div class="chips">${chipGroup("cat", ["All", ...CATEGORIES].map((v) => [v, v]), state.category)}</div></div>
  <div class="group"><span>Store</span><div class="chips">${chipGroup("store", ["All", ...STORES].map((v) => [v, v]), state.store)}</div></div>
  <div class="group"><span>Signal</span><div class="chips">${chipGroup("signal", [["All", "All"], ["new-low", "New low"], ["strong", "Strong price"], ["routine", "Routine sale"]], state.signal)}</div></div>
  <div class="group"><span>Discount</span><div class="chips">${chipGroup("minoff", [["0", "Any"], ["25", "25%+"], ["40", "40%+"], ["50", "50%+"]], String(state.minOff))}</div></div>
  <label class="sort">Sort
    <select id="sort">${Object.entries(SORTS)
      .map(([v, label]) => `<option value="${v}"${v === state.sort ? " selected" : ""}>${label}</option>`)
      .join("")}</select>
  </label>
  ${active > 0 ? `<button type="button" class="clear" data-clear>Clear ${active} filter${active > 1 ? "s" : ""}</button>` : ""}
</section>
<p class="count" role="status">Showing ${shown.length} of ${deals.length} deals · prices checked ${CHECKED_LABEL}</p>
<ul class="grid">${dealRows(shown)}</ul>
${methodNote()}`;
}

function renderBoard() {
  const shown = applyFilters(deals, state);
  document.title = "Friday Check — Black Friday deal finder";
  app.innerHTML = boardHtml(shown);
  const q = app.querySelector("#q");
  q.addEventListener("input", () => {
    state.q = q.value;
    refreshGrid();
  });
  app.querySelector("#sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    refreshGrid();
  });
  app.querySelectorAll("[data-cat]").forEach((b) =>
    b.addEventListener("click", () => {
      state.category = b.dataset.cat;
      renderBoard();
    }),
  );
  app.querySelectorAll("[data-store]").forEach((b) =>
    b.addEventListener("click", () => {
      state.store = b.dataset.store;
      renderBoard();
    }),
  );
  app.querySelectorAll("[data-signal]").forEach((b) =>
    b.addEventListener("click", () => {
      state.signal = b.dataset.signal;
      renderBoard();
    }),
  );
  app.querySelectorAll("[data-minoff]").forEach((b) =>
    b.addEventListener("click", () => {
      state.minOff = Number(b.dataset.minoff);
      renderBoard();
    }),
  );
  app.querySelectorAll("[data-clear]").forEach((b) =>
    b.addEventListener("click", () => {
      Object.assign(state, defaultState());
      renderBoard();
    }),
  );
}

function refreshGrid() {
  const shown = applyFilters(deals, state);
  const grid = app.querySelector(".grid");
  const count = app.querySelector(".count");
  if (grid) {
    grid.innerHTML = dealRows(shown);
    grid.querySelectorAll("[data-clear]").forEach((b) =>
      b.addEventListener("click", () => {
        Object.assign(state, defaultState());
        renderBoard();
      }),
    );
  }
  if (count) {
    count.textContent = `Showing ${shown.length} of ${deals.length} deals · prices checked ${CHECKED_LABEL}`;
  }
  const active = activeFilterCount(state);
  const controls = app.querySelector(".controls");
  let clear = app.querySelector(".clear");
  if (active > 0 && !clear && controls) {
    clear = document.createElement("button");
    clear.type = "button";
    clear.className = "clear";
    clear.setAttribute("data-clear", "");
    controls.appendChild(clear);
    clear.addEventListener("click", () => {
      Object.assign(state, defaultState());
      renderBoard();
    });
  }
  if (clear) {
    if (active === 0) clear.remove();
    else clear.textContent = `Clear ${active} filter${active > 1 ? "s" : ""}`;
  }
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Friday Check`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    renderBoard();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
