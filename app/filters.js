// Filtering and sorting: the whole search behaviour of the finder, kept
// pure so the list view is just `applyFilters(deals, state)`.
// State shape: { q, category, store, minOff, signal, sort }.

import { percentOff, saveAmount, signalOf } from "./signals.js";

export const SORTS = {
  "best-first": "Best first",
  "biggest-save": "Biggest saving ($)",
  "biggest-pct": "Biggest discount (%)",
  "lowest-price": "Lowest price",
  "highest-price": "Highest price",
};

export function defaultState() {
  return {
    q: "",
    category: "All",
    store: "All",
    minOff: 0,
    signal: "All",
    sort: "best-first",
  };
}

export function applyFilters(deals, state) {
  const q = state.q.trim().toLowerCase();
  const shown = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (state.signal !== "All" && d.signal !== state.signal) return false;
    if (percentOff(d) < state.minOff) return false;
    return true;
  });
  const by = {
    "best-first": (a, b) =>
      signalOf(b).rank - signalOf(a).rank ||
      percentOff(b) - percentOff(a) ||
      saveAmount(b) - saveAmount(a),
    "biggest-save": (a, b) => saveAmount(b) - saveAmount(a),
    "biggest-pct": (a, b) => percentOff(b) - percentOff(a),
    "lowest-price": (a, b) => a.price - b.price,
    "highest-price": (a, b) => b.price - a.price,
  }[state.sort] ?? ((a, b) => 0);
  return [...shown].sort(by);
}

export function activeFilterCount(state) {
  let n = 0;
  if (state.q.trim()) n += 1;
  if (state.category !== "All") n += 1;
  if (state.store !== "All") n += 1;
  if (state.signal !== "All") n += 1;
  if (state.minOff > 0) n += 1;
  return n;
}
