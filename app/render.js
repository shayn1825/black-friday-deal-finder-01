// Rendering for the deal finder: turns deal data into DOM.
// One job: build the HTML strings for cards, the detail page and the
// summary bar. All text from the data is escaped before it is inserted.

import { DEALS, VERDICTS, CHECKED_AT, CATEGORIES, STORES, DISCOUNT_STEPS } from './deals.js';
import { discountPct, savings, dealScore, formatPrice } from './filters.js';

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function verdictBadge(deal) {
  const meta = VERDICTS[deal.verdict];
  return `<span class="verdict verdict-${deal.verdict}" title="${escapeHtml(meta.blurb)}">${meta.label}</span>`;
}

export function storeBadge(store) {
  return `<span class="store store-${store.toLowerCase().replace(/[^a-z]/g, '')}">${escapeHtml(store)}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const save = savings(deal);
  const score = dealScore(deal);
  return `<article class="card" data-id="${escapeHtml(deal.id)}">
    <div class="card-top">${verdictBadge(deal)}<span class="score" title="Deal score: discount depth, dollars saved and verdict">Score ${score}</span></div>
    <h3 class="card-name"><a href="#/deal/${escapeHtml(deal.id)}">${escapeHtml(deal.name)}</a></h3>
    <div class="card-meta">${storeBadge(deal.store)}<span class="category">${escapeHtml(deal.category)}</span></div>
    <div class="card-prices">
      <span class="sale">${formatPrice(deal.sale)}</span>
      <span class="usual"><s>${formatPrice(deal.usual)}</s></span>
      <span class="pct">−${pct}%</span>
    </div>
    <p class="card-save">You save ${formatPrice(save)}</p>
    <p class="card-evidence">${escapeHtml(deal.evidence)}</p>
    <p class="card-checked">Checked ${escapeHtml(CHECKED_AT)} · ${escapeHtml(deal.source)}</p>
    <div class="card-actions">
      <a class="btn-store" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} ↗</a>
      <a class="btn-detail" href="#/deal/${escapeHtml(deal.id)}">Details</a>
    </div>
  </article>`;
}

export function dealDetail(deal) {
  const pct = discountPct(deal);
  const save = savings(deal);
  const score = dealScore(deal);
  const meta = VERDICTS[deal.verdict];
  const compareRows = (deal.compare || [])
    .map(
      (other) =>
        `<li><a href="${escapeHtml(other.url)}" target="_blank" rel="noopener">${escapeHtml(other.store)}</a> — <strong>${formatPrice(other.price)}</strong> <span class="compare-note">${escapeHtml(other.note)}</span></li>`,
    )
    .join('');
  const comparedStores = new Set((deal.compare || []).map((other) => other.store));
  const sameProduct = DEALS.filter(
    (d) => d.id !== deal.id && d.name === deal.name && !comparedStores.has(d.store),
  );
  const sameRows = sameProduct
    .map(
      (other) =>
        `<li><a href="#/deal/${escapeHtml(other.id)}">${escapeHtml(other.store)}</a> — <strong>${formatPrice(other.sale)}</strong> <span class="compare-note">${other.sale < deal.sale ? 'cheaper here' : other.sale > deal.sale ? 'dearer here' : 'same price'}</span></li>`,
    )
    .join('');
  const compareBlock =
    compareRows || sameRows
      ? `<section class="detail-compare"><h2>Same product, other stores</h2><ul>${compareRows}${sameRows}</ul></section>`
      : '';
  return `<article class="detail">
    <p class="detail-back"><a href="#/deals">← Back to all deals</a></p>
    <div class="detail-head">
      <div>${verdictBadge(deal)} ${storeBadge(deal.store)}<span class="category">${escapeHtml(deal.category)}</span></div>
      <h2>${escapeHtml(deal.name)}</h2>
    </div>
    <div class="detail-prices">
      <div class="detail-sale"><span class="label">Sale price</span><strong>${formatPrice(deal.sale)}</strong></div>
      <div class="detail-usual"><span class="label">Usual price</span><strong><s>${formatPrice(deal.usual)}</s></strong></div>
      <div class="detail-pct"><span class="label">Discount</span><strong>−${pct}%</strong></div>
      <div class="detail-save"><span class="label">You save</span><strong>${formatPrice(save)}</strong></div>
      <div class="detail-score"><span class="label">Deal score</span><strong>${score} / 100</strong></div>
    </div>
    <section class="detail-verdict">
      <h2>Is it really a deal? — ${meta.label}</h2>
      <p>${escapeHtml(deal.evidence)}</p>
      <p class="detail-math">The maths: ${formatPrice(deal.usual)} − ${formatPrice(deal.sale)} = ${formatPrice(save)} saved, which is ${pct}% off the usual price.</p>
    </section>
    ${compareBlock}
    <section class="detail-source">
      <h2>Where this price was checked</h2>
      <p>Checked ${escapeHtml(CHECKED_AT)} — ${escapeHtml(deal.source)}. Prices move during Black Friday: confirm the price at checkout before you buy.</p>
      <p><a class="btn-store" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View this product at ${escapeHtml(deal.store)} ↗</a></p>
    </section>
  </article>`;
}

export function summaryBar(deals) {
  const totalSaved = deals.reduce((sum, deal) => sum + savings(deal), 0);
  const newLows = deals.filter((deal) => deal.verdict === 'new-low').length;
  const stores = new Set(deals.map((deal) => deal.store)).size;
  const avgPct = deals.length
    ? Math.round(deals.reduce((sum, deal) => sum + discountPct(deal), 0) / deals.length)
    : 0;
  return `<div class="stats">
    <div class="stat"><strong>${deals.length}</strong><span>verified deals</span></div>
    <div class="stat"><strong>${stores}</strong><span>stores</span></div>
    <div class="stat"><strong>${newLows}</strong><span>new all-time lows</span></div>
    <div class="stat"><strong>${formatPrice(totalSaved)}</strong><span>total savings</span></div>
    <div class="stat"><strong>${avgPct}%</strong><span>average discount</span></div>
  </div>`;
}

export function toolbarHtml(state) {
  const categoryOptions = CATEGORIES.map(
    (cat) => `<option value="${escapeHtml(cat)}"${state.category === cat ? ' selected' : ''}>${escapeHtml(cat)}</option>`,
  ).join('');
  const storeOptions = STORES.map(
    (store) => `<option value="${escapeHtml(store)}"${state.store === store ? ' selected' : ''}>${escapeHtml(store)}</option>`,
  ).join('');
  const discountOptions = DISCOUNT_STEPS.map(
    (step) =>
      `<option value="${step.value}"${state.minDiscount === step.value ? ' selected' : ''}>${escapeHtml(step.label)}</option>`,
  ).join('');
  const sortOptions = [
    ['score', 'Best deal first'],
    ['discount', 'Biggest % off'],
    ['savings', 'Biggest $ saving'],
    ['price-low', 'Lowest price'],
    ['price-high', 'Highest price'],
  ]
    .map(
      ([value, label]) =>
        `<option value="${value}"${state.sort === value ? ' selected' : ''}>${escapeHtml(label)}</option>`,
    )
    .join('');
  return `<div class="toolbar" role="search">
    <label class="search-box"><span class="sr-only">Search deals</span><input id="search" type="search" placeholder="Search deals — airpods, tv, lego…" value="${escapeHtml(state.q)}"></label>
    <label>Category <select id="category">${categoryOptions}</select></label>
    <label>Store <select id="store">${storeOptions}</select></label>
    <label>Discount <select id="minDiscount">${discountOptions}</select></label>
    <label>Sort <select id="sort">${sortOptions}</select></label>
    <button id="clearFilters" type="button">Clear</button>
  </div>`;
}

export function resultCountHtml(shown, total) {
  if (shown === total) return `<p class="count">Showing all ${total} deals, best first.</p>`;
  return `<p class="count">Showing ${shown} of ${total} deals.</p>`;
}
