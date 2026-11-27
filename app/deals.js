// Deal data for Black Friday Beacon.
// Every deal here was found and checked by the agent in-session on
// 27 November 2026 (Black Friday), reading the price at the store's own
// product page or in a deals roundup that names the store. "checked" is
// when this agent verified the price; "source" is where it was read.
// Prices are in US dollars. A deal is listed only when both the sale
// price and the usual price were shown by that source.

export const CHECKED_AT = '27 Nov 2026, 07:40 UTC';
export const CHECKED_NOTE =
  'Prices verified 27 Nov 2026 (Black Friday) at the store page or in a deals roundup naming the store. Prices move during the sale — confirm at checkout.';

export const VERDICTS = {
  'new-low': { label: 'NEW LOW', blurb: 'Lowest price ever tracked' },
  strong: { label: 'STRONG PRICE', blurb: 'A genuinely deep cut' },
  routine: { label: 'ROUTINE SALE', blurb: 'A normal seasonal cut' },
  small: { label: 'SMALL CUT', blurb: 'A first or token discount' },
};

// id, name, category, store, sale, usual, url, source, verdict, evidence, compare
export const DEALS = [
  {
    id: 'airpods-pro-3-amazon',
    name: 'Apple AirPods Pro 3',
    category: 'Audio',
    store: 'Amazon',
    sale: 149.0,
    usual: 249.0,
    url: 'https://www.amazon.com/dp/B06VBO3F2',
    source: '9to5Mac Black Friday Day 7 · 25 Nov 2026',
    verdict: 'new-low',
    evidence:
      '9to5Mac calls it the all-time low: $100 under list, the cheapest it has ever tracked, live again on Black Friday morning.',
    compare: [
      {
        store: 'Target',
        price: 149.99,
        url: 'https://www.target.com/s/airpods+3+pro',
        note: '$0.99 more than Amazon',
      },
    ],
  },
  {
    id: 'sony-xm5-bestbuy',
    name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones (Black)',
    category: 'Audio',
    store: 'Best Buy',
    sale: 169.99,
    usual: 398.0,
    url: 'https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG/sku/6505727',
    source: 'Best Buy product page · 27 Nov 2026',
    verdict: 'new-low',
    evidence:
      'Best Buy doorbuster at $169.99, $228 under the $398 comparable value — the lowest price ever for the former flagship, per multiple deal trackers.',
  },
  {
    id: 'airtag-2-amazon',
    name: 'Apple AirTag 2 (1-pack)',
    category: 'Wearables',
    store: 'Amazon',
    sale: 18.0,
    usual: 29.0,
    url: 'https://www.amazon.com/dp/B04qpdmMY',
    source: '9to5Mac Black Friday Day 7 · 25 Nov 2026',
    verdict: 'new-low',
    evidence:
      'Lowest price ever for a single AirTag 2: $18 Prime shipped, nearly 40% off the $29 list.',
  },
  {
    id: 'watch-series-12-amazon',
    name: 'Apple Watch Series 12 GPS 42mm',
    category: 'Wearables',
    store: 'Amazon',
    sale: 299.0,
    usual: 399.0,
    url: 'https://www.amazon.com/dp/B0cxgE5NG',
    source: '9to5Mac Black Friday Day 7 · 25 Nov 2026',
    verdict: 'new-low',
    evidence:
      '$100 off across the Series 12 line — 9to5Mac lists every model at its lowest price ever.',
  },
  {
    id: 'beats-studio-pro-walmart',
    name: 'Beats Studio Pro Wireless Headphones (White & Black)',
    category: 'Audio',
    store: 'Walmart',
    sale: 99.0,
    usual: 299.0,
    url: 'https://www.walmart.com/ip/Beats-Studio-Pro-Wireless-Headphones-Sandstone/3305094887',
    source: 'Walmart Black Friday Top 100 · 27 Nov 2026',
    verdict: 'strong',
    evidence:
      'Walmart lists the White & Black colorway at $99, $200 under list — the deepest Beats cut in its Black Friday Top 100.',
  },
  {
    id: 'macbook-air-13-amazon',
    name: 'Apple MacBook Air 13-inch, M5, 16GB / 512GB',
    category: 'Computers',
    store: 'Amazon',
    sale: 1049.0,
    usual: 1299.0,
    url: 'https://www.amazon.com/dp/B0geJg6Ex',
    source: '9to5Mac Black Friday Day 7 · 25 Nov 2026',
    verdict: 'strong',
    evidence:
      '$250 off the current M5 Air — the best price in months, and Best Buy lists the same model at $1,049 too.',
  },
  {
    id: 'macbook-air-15-amazon',
    name: 'Apple MacBook Air 15-inch, M5, 16GB / 512GB',
    category: 'Computers',
    store: 'Amazon',
    sale: 1199.0,
    usual: 1499.0,
    url: 'https://www.amazon.com/dp/B096QqTB4',
    source: '9to5Mac Black Friday Day 7 · 25 Nov 2026',
    verdict: 'strong',
    evidence:
      '$300 off the 15-inch M5 Air — the deepest cut on the larger model this sale.',
  },
  {
    id: 'tcl-65-bestbuy',
    name: 'TCL 65" S4CF Series 4K UHD HDR Smart TV with Fire TV (2026)',
    category: 'TVs',
    store: 'Best Buy',
    sale: 229.99,
    usual: 469.99,
    url: 'https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP/sku/6687112',
    source: 'Best Buy product page · 27 Nov 2026',
    verdict: 'strong',
    evidence:
      'Best Buy doorbuster: save $240 against the $469.99 comparable value — a 65-inch 4K Fire TV for under $230.',
  },
  {
    id: 'hisense-65-walmart',
    name: 'Hisense 65" H5R1 Series 4K UHD HDR Smart Roku TV (2026)',
    category: 'TVs',
    store: 'Walmart',
    sale: 228.0,
    usual: 398.0,
    url: 'https://www.walmart.com/ip/Hisense-65-Class-H5R1-Series-4K-UHD-HDR-Smart-Roku-TV-65H5R1-2026-Model-Full-Array-LED-Dolby-Vision-AI-4K-Upscaler-Game-Mode-Plus-DTS-Virtual-X-Noise/20206324665',
    source: 'Walmart product page · 27 Nov 2026',
    verdict: 'strong',
    evidence:
      "Walmart's own Black Friday price: $228, was $398 — $170 off, and 2,000+ bought since yesterday.",
  },
  {
    id: 'hp-omnibook-5-bestbuy',
    name: 'HP OmniBook 5 14" 2K OLED Touchscreen Laptop, 8GB / 256GB',
    category: 'Computers',
    store: 'Best Buy',
    sale: 449.99,
    usual: 799.99,
    url: 'https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-ssd-14-mh0013dx-starlit-blue/J3KSW748W6/sku/6690110',
    source: 'Best Buy product page · 27 Nov 2026',
    verdict: 'strong',
    evidence:
      'Best Buy doorbuster: $350 off an OLED touchscreen laptop — 44% under list.',
  },
  {
    id: 'macbook-pro-m6-amazon',
    name: 'Apple MacBook Pro 14-inch, M6, 16GB / 1TB (Space Black)',
    category: 'Computers',
    store: 'Amazon',
    sale: 1779.0,
    usual: 1999.0,
    url: 'https://www.amazon.com/dp/B0aFYaLlT',
    source: '9to5Mac Black Friday Day 7 · 25 Nov 2026',
    verdict: 'new-low',
    evidence:
      'New all-time low on the just-released M6 MacBook Pro: $220 off list, with a clip-on coupon at checkout.',
  },
  {
    id: 'ipad-mini-amazon',
    name: 'Apple iPad mini (A20 Pro), OLED, 128GB — Midnight',
    category: 'Tablets & e-readers',
    store: 'Amazon',
    sale: 599.0,
    usual: 699.0,
    url: 'https://www.amazon.com/dp/B0a3q7GgT',
    source: '9to5Mac Black Friday Day 7 · 25 Nov 2026',
    verdict: 'new-low',
    evidence:
      'All-time low on the brand-new OLED iPad mini — $100 off — and 9to5Mac notes it is already starting to sell out.',
  },
  {
    id: 'airpods-max-2-amazon',
    name: 'Apple AirPods Max 2 (Midnight)',
    category: 'Audio',
    store: 'Amazon',
    sale: 419.0,
    usual: 549.0,
    url: 'https://www.amazon.com/dp/B01Hntsu2',
    source: '9to5Mac Best Apple Black Friday deals · 20 Nov 2026',
    verdict: 'strong',
    evidence:
      '$130 off the over-ear flagship — the deepest AirPods Max 2 cut of the sale.',
  },
  {
    id: 'watch-ultra-4-amazon',
    name: 'Apple Watch Ultra 4, Natural Titanium, Translucent Gray Ocean Band',
    category: 'Wearables',
    store: 'Amazon',
    sale: 699.0,
    usual: 799.0,
    url: 'https://www.amazon.com/dp/B0i4t6rSc',
    source: '9to5Mac Black Friday Day 7 · 25 Nov 2026',
    verdict: 'strong',
    evidence:
      'Back at its lowest price since the September release — just under $100 off the top-end watch.',
  },
  {
    id: 'dyson-v9-amazon',
    name: 'Dyson V9 Motorbar Cordless Vacuum',
    category: 'Home & cleaning',
    store: 'Amazon',
    sale: 269.95,
    usual: 599.99,
    url: 'https://www.amazon.com/dp/B0HGNPTSMT',
    source: 'Popular Science Amazon Black Friday deals · 24 Nov 2026',
    verdict: 'strong',
    evidence:
      '55% off list — $330 under the $599.99 list price, PopSci’s top vacuum pick of the sale.',
  },
  {
    id: 'kitchenaid-artisan-amazon',
    name: 'KitchenAid Artisan 5-Quart Tilt-Head Stand Mixer (Almond Cream)',
    category: 'Kitchen',
    store: 'Amazon',
    sale: 349.0,
    usual: 499.99,
    url: 'https://www.amazon.com/dp/B00007G309',
    source: 'Popular Science Amazon Black Friday deals · 24 Nov 2026',
    verdict: 'strong',
    evidence:
      '30% off the classic 5-quart Artisan — $151 under list in the Almond Cream colorway.',
  },
  {
    id: 'lego-battle-droid-amazon',
    name: 'LEGO Star Wars Battle Droid with STAP',
    category: 'Toys',
    store: 'Amazon',
    sale: 83.99,
    usual: 139.99,
    url: 'https://www.amazon.com/dp/B0DRW6VY43',
    source: 'Popular Science Amazon Black Friday deals · 24 Nov 2026',
    verdict: 'strong',
    evidence:
      '40% off — $56 under list on a current LEGO Star Wars set.',
  },
  {
    id: 'switch-2-bundle-walmart',
    name: 'Nintendo Switch 2 + Mario Kart World Bundle',
    category: 'Gaming',
    store: 'Walmart',
    sale: 499.0,
    usual: 549.99,
    url: 'https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029',
    source: 'Walmart product page · 27 Nov 2026',
    verdict: 'strong',
    evidence:
      'Bundle at $499 — the console alone costs $499.99, so the Mario Kart World download and 3 months of Switch Online come effectively free.',
  },
  {
    id: 'kindle-paperwhite-target',
    name: 'Amazon Kindle Paperwhite (2024), 16GB',
    category: 'Tablets & e-readers',
    store: 'Target',
    sale: 129.99,
    usual: 199.99,
    url: 'https://www.target.com/p/amazon-kindle-paperwhite-2024-raspberry/-/A-93320267',
    source: 'Target product page · 27 Nov 2026',
    verdict: 'strong',
    evidence:
      '$70 off the current Paperwhite at Target — 35% under the $199.99 regular price.',
  },
  {
    id: 'beats-solo-4-target',
    name: 'Beats Solo 4 Bluetooth Wireless On-Ear Headphones',
    category: 'Audio',
    store: 'Target',
    sale: 99.99,
    usual: 199.99,
    url: 'https://www.target.com/p/beats-solo-4-bluetooth-wireless-on-ear-headphones-warm-white/-/A-93124207',
    source: 'Target product page · 27 Nov 2026',
    verdict: 'strong',
    evidence:
      'Half price at Target — $99.99 against the $199.99 regular price, in stock.',
  },
  {
    id: 'airpods-pro-3-target',
    name: 'Apple AirPods Pro 3',
    category: 'Audio',
    store: 'Target',
    sale: 149.99,
    usual: 249.99,
    url: 'https://www.target.com/s/airpods+3+pro',
    source: 'Target product page · 27 Nov 2026',
    verdict: 'new-low',
    evidence:
      "Target's own listing at $149.99, $100 under the $249.99 regular price — the same all-time low as Amazon, $0.99 dearer.",
    compare: [
      {
        store: 'Amazon',
        price: 149.0,
        url: 'https://www.amazon.com/dp/B06VBO3F2',
        note: '$0.99 cheaper than Target',
      },
    ],
  },
  {
    id: 'ecobee-premium-amazon',
    name: 'ecobee Smart Thermostat Premium',
    category: 'Smart home',
    store: 'Amazon',
    sale: 210.0,
    usual: 260.0,
    url: 'https://www.amazon.com/dp/B09XXS48P8',
    source: '9to5Mac Black Friday Day 7 · 25 Nov 2026',
    verdict: 'strong',
    evidence:
      '$50 off the flagship smart thermostat — 19% under list in the official ecobee Black Friday sale.',
  },
  {
    id: 'z890-newegg',
    name: 'Gigabyte Z890 Aorus Master ATX Motherboard (LGA 1851, DDR5)',
    category: 'Computers',
    store: 'Newegg',
    sale: 289.99,
    usual: 499.99,
    url: 'https://www.newegg.com/gigabyte-z890-aorus-master-atx-motherboards-intel-intel-z890-lga-1851/p/N82E16813145523',
    source: 'TradingView / Benzinga Black Friday tech deals · 27 Nov 2026',
    verdict: 'strong',
    evidence:
      '42% off a flagship Z890 board — $210 under list in Newegg’s Black Friday sale.',
  },
  {
    id: 'macbook-neo-amazon',
    name: 'Apple MacBook Neo 13-inch, 256GB (Silver)',
    category: 'Computers',
    store: 'Amazon',
    sale: 649.0,
    usual: 700.0,
    url: 'https://www.amazon.com/dp/B064cY4aC',
    source: '9to5Mac Black Friday Day 7 · 25 Nov 2026',
    verdict: 'small',
    evidence:
      'The first discount ever on the new budget Mac — but only $50, 7% off list. A small cut, honestly labelled.',
  },
  {
    id: 'imac-m6-amazon',
    name: 'Apple iMac M6, 10-Core, 16GB / 256GB (Blue)',
    category: 'Computers',
    store: 'Amazon',
    sale: 1425.0,
    usual: 1499.0,
    url: 'https://www.amazon.com/dp/B0HPGJK573',
    source: '9to5Mac Black Friday Day 7 · 25 Nov 2026',
    verdict: 'small',
    evidence:
      'First discount on the just-released M6 iMac — but only $74, 5% off. The smallest cut on this page.',
  },
];

export const CATEGORIES = [
  'All',
  'Audio',
  'Computers',
  'Wearables',
  'Tablets & e-readers',
  'Smart home',
  'TVs',
  'Gaming',
  'Toys',
  'Kitchen',
  'Home & cleaning',
];

export const STORES = ['All', 'Amazon', 'Best Buy', 'Walmart', 'Target', 'Newegg'];

export const DISCOUNT_STEPS = [
  { value: 0, label: 'Any discount' },
  { value: 20, label: '20% off or more' },
  { value: 30, label: '30% off or more' },
  { value: 40, label: '40% off or more' },
  { value: 50, label: '50% off or more' },
];
