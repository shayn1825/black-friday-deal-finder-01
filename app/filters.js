// Filtering, scoring and sorting for the deal finder.
// Pure functions only: no DOM access here, so the logic is easy to test
// and the file has one clear job.

export function discountPct(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function savings(deal) {
  return Math.max(0, deal.usual - deal.sale);
}

export function formatPrice(value) {
  return '$' + value.toFixed(2).replace(/\.00$/, '');
}

// Deal score 0-100: how good the deal is, so the best deals sort first.
// Discount depth matters most, then dollars saved, then the verdict:
// a verified new low beats a routine cut of the same depth.
export function dealScore(deal) {
  const pct = discountPct(deal);
  const dollars = Math.min(savings(deal) / 25, 8);
  const verdictBonus = { 'new-low': 10, strong: 5, routine: 0, small: -5 }[deal.verdict] ?? 0;
  return Math.max(1, Math.min(100, Math.round(pct + dollars + verdictBonus)));
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === 'discount') {
    list.sort((a, b) => discountPct(b) - discountPct(a) || savings(b) - savings(a));
  } else if (sort === 'savings') {
    list.sort((a, b) => savings(b) - savings(a) || discountPct(b) - discountPct(a));
  } else if (sort === 'price-low') {
    list.sort((a, b) => a.sale - b.sale);
  } else if (sort === 'price-high') {
    list.sort((a, b) => b.sale - a.sale);
  } else {
    // 'score': best deals first.
    list.sort((a, b) => dealScore(b) - dealScore(a) || discountPct(b) - discountPct(a));
  }
  return list;
}

export function applyFilters(deals, state) {
  const query = (state.q || '').trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.category && state.category !== 'All' && deal.category !== state.category) return false;
    if (state.store && state.store !== 'All' && deal.store !== state.store) return false;
    if (state.minDiscount && discountPct(deal) < state.minDiscount) return false;
    if (state.verdict && deal.verdict !== state.verdict) return false;
    if (query) {
      const haystack = `${deal.name} ${deal.store} ${deal.category}`.toLowerCase();
      if (!query.split(/\s+/).every((word) => haystack.includes(word))) return false;
    }
    return true;
  });
}

export function defaultState() {
  return { q: '', category: 'All', store: 'All', minDiscount: 0, verdict: '', sort: 'score' };
}

// The whole view state lives in the URL hash, so a filtered view or a
// deal page can be linked, screenshotted and reloaded as-is.
export function parseHash(hash) {
  const state = defaultState();
  const text = (hash || '').replace(/^#\/?/, '');
  if (!text) return { ...state, view: 'list', dealId: null };
  const [path, queryString] = text.split('?');
  const params = new URLSearchParams(queryString || '');
  if (path.startsWith('deal/')) {
    return { ...state, view: 'deal', dealId: decodeURIComponent(path.slice(5)) };
  }
  if (params.get('q')) state.q = params.get('q');
  if (params.get('category')) state.category = params.get('category');
  if (params.get('store')) state.store = params.get('store');
  if (params.get('min')) state.minDiscount = Number(params.get('min')) || 0;
  if (params.get('verdict')) state.verdict = params.get('verdict');
  if (params.get('sort')) state.sort = params.get('sort');
  return { ...state, view: 'list', dealId: null };
}

export function buildHash(state) {
  if (state.view === 'deal' && state.dealId) {
    return '#/deal/' + encodeURIComponent(state.dealId);
  }
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.category && state.category !== 'All') params.set('category', state.category);
  if (state.store && state.store !== 'All') params.set('store', state.store);
  if (state.minDiscount) params.set('min', String(state.minDiscount));
  if (state.verdict) params.set('verdict', state.verdict);
  if (state.sort && state.sort !== 'score') params.set('sort', state.sort);
  const query = params.toString();
  return query ? '#/deals?' + query : '#/deals';
}
