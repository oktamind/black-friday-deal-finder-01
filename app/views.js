// HTML for every page of the finder, built from the deal data.
// Every value that comes from data is escaped before it reaches the page.

import { checkedLabel, percentOff, saveAmount, signalOf, usd } from "./signals.js";
import { glyph } from "./glyphs.js";

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function signalPill(deal) {
  const s = signalOf(deal);
  return `<span class="pill pill-${deal.signal}" title="${escape(s.blurb)}">${escape(s.label)}</span>`;
}

export function dealCard(d) {
  return `<article class="card">
  <div class="card-top">
    <span class="card-cat">${glyph(d.category)} ${escape(d.category)}</span>
    ${signalPill(d)}
  </div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="card-store">${escape(d.store)}</p>
  <p class="card-price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s>
    <span class="off">−${percentOff(d)}%</span></p>
  <p class="card-save">You save ${usd(saveAmount(d))}</p>
  <p class="card-evidence">${escape(d.evidence)}</p>
  <p class="card-checked">Checked ${checkedLabel(d.checked)}</p>
  <p class="card-actions">
    <a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">See it at ${escape(d.store)} ↗</a>
    <a class="btn ghost" href="#/deal/${encodeURIComponent(d.id)}">Why this is a deal</a>
  </p>
</article>`;
}

export function dealRows(deals) {
  if (deals.length === 0) {
    return `<li class="empty">No deal matches those filters. <button type="button" data-clear>Clear all filters</button> — the full board is 38 deals.</li>`;
  }
  return deals.map((d) => `<li>${dealCard(d)}</li>`).join("");
}

export function statStrip(stats) {
  return `<section class="stats" aria-label="Board totals">
  <div><strong>${stats.count}</strong><span>checked deals</span></div>
  <div><strong>${stats.newLows}</strong><span>new lows</span></div>
  <div><strong>$${stats.totalSave.toLocaleString("en-US")}</strong><span>total savings if you bought one of each</span></div>
  <div><strong>${stats.bestPercent}%</strong><span>deepest cut</span></div>
</section>`;
}

export function dealPage(d) {
  const s = signalOf(d);
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="card-cat">${glyph(d.category)} ${escape(d.category)}</span>${signalPill(d)}</div>
  <h1>${escape(d.title)}</h1>
  <p class="detail-store">${escape(d.store)}</p>
  <p class="detail-price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s>
    <span class="off">−${percentOff(d)}% · save ${usd(saveAmount(d))}</span></p>
  <h2>Is it really a deal?</h2>
  <p class="verdict"><strong>${escape(s.label)}.</strong> ${escape(s.blurb)}</p>
  <p>${escape(d.evidence)}</p>
  ${d.also ? `<p class="also">Cross-store check: ${escape(d.also)}</p>` : ""}
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Checked</dt><dd>${checkedLabel(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="btn big" href="${escape(d.url)}" target="_blank" rel="noopener">See it at ${escape(d.store)} ↗</a></p>
  <p class="fine">Prices move on Black Friday — confirm the price at checkout before you pay. The link opens the store's search for this exact product.</p>
</article>`;
}

export function missingPage() {
  return `<h1>That deal is not on the board</h1>
<p>It may have sold out or the link may be mistyped. <a href="#/">See all 38 deals</a>.</p>`;
}

export function methodNote() {
  return `<section class="method">
  <h2>How these prices were checked</h2>
  <p>Every deal on this board was read on Friday 27 November 2026 (13:45 WIB) from the
  deal source named on the deal — 9to5Toys, Redmond Pie, Koupon or DealNews — each naming
  the store and the price. Nothing here is a guess, a past year's price, or a placeholder:
  if a price could not be read today, it is not on the board. Prices move all day on
  Black Friday, so check the price at checkout. The signal on each deal says whether the
  cut is a new low, a strong price, or a routine sale that comes back often.
  No coupon code is needed for any deal on this board — each is a straight price drop at the store.</p>
</section>`;
}
