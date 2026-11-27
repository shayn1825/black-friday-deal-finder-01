// Wiring for the deal finder: reads the view state from the URL hash,
// renders the list or a deal page, and keeps the hash in sync as the
// shopper searches and filters. No network requests: everything renders
// from the data in deals.js.
//
// The search box updates the grid live without rebuilding the toolbar,
// so typing never steals focus; the hash is updated with replaceState
// while typing and with a real hash change for the other controls.

import { DEALS, CHECKED_NOTE } from './deals.js';
import { applyFilters, sortDeals, parseHash, buildHash, defaultState } from './filters.js';
import { dealCard, dealDetail, summaryBar, toolbarHtml, resultCountHtml } from './render.js';

const app = document.getElementById('app');
const statsEl = document.getElementById('stats');
const toolbarEl = document.getElementById('toolbar');

function renderGrid(state) {
  const filtered = applyFilters(DEALS, state);
  const sorted = sortDeals(filtered, state.sort);
  const cards = sorted.map(dealCard).join('');
  app.innerHTML =
    resultCountHtml(sorted.length, DEALS.length) +
    (sorted.length
      ? `<div class="grid">${cards}</div>`
      : '<p class="empty">No deals match those filters. Try clearing the search or lowering the discount.</p>') +
    `<p class="method">${CHECKED_NOTE}</p>`;
}

function renderList(state) {
  statsEl.innerHTML = summaryBar(DEALS);
  toolbarEl.innerHTML = toolbarHtml(state);
  renderGrid(state);
  wireToolbar(state);
  document.title = 'Black Friday Beacon — 25 verified deals';
}

function renderDeal(state) {
  const deal = DEALS.find((d) => d.id === state.dealId);
  statsEl.innerHTML = '';
  toolbarEl.innerHTML = '';
  if (!deal) {
    app.innerHTML =
      '<p class="empty">That deal is not on this page. <a href="#/deals">Back to all deals</a>.</p>';
    document.title = 'Deal not found — Black Friday Beacon';
    return;
  }
  app.innerHTML = dealDetail(deal);
  document.title = `${deal.name} — ${deal.store} — Black Friday Beacon`;
}

function render() {
  const state = parseHash(window.location.hash);
  if (state.view === 'deal') renderDeal(state);
  else renderList(state);
  window.scrollTo(0, 0);
}

function wireToolbar(state) {
  const search = document.getElementById('search');
  const category = document.getElementById('category');
  const store = document.getElementById('store');
  const minDiscount = document.getElementById('minDiscount');
  const sort = document.getElementById('sort');
  const clear = document.getElementById('clearFilters');
  if (!search) return;

  let typingTimer = null;
  search.addEventListener('input', () => {
    state.q = search.value;
    window.clearTimeout(typingTimer);
    typingTimer = window.setTimeout(() => {
      const hash = buildHash({ ...state, view: 'list', dealId: null });
      window.history.replaceState(null, '', hash);
    }, 200);
    renderGrid(state);
  });
  const push = (patch) => {
    const next = { ...state, ...patch, view: 'list', dealId: null };
    const hash = buildHash(next);
    if (window.location.hash !== hash) window.location.hash = hash;
    else render();
  };
  category.addEventListener('change', () => push({ category: category.value }));
  store.addEventListener('change', () => push({ store: store.value }));
  minDiscount.addEventListener('change', () => push({ minDiscount: Number(minDiscount.value) }));
  sort.addEventListener('change', () => push({ sort: sort.value }));
  clear.addEventListener('click', () => {
    const fresh = defaultState();
    const hash = buildHash({ ...fresh, view: 'list', dealId: null });
    if (window.location.hash !== hash) window.location.hash = hash;
    else render();
  });
}

window.addEventListener('hashchange', render);
render();
