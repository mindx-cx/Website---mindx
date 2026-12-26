// "Try it on a sample store" on the home page: five questions MindX answers today, about one
// made-up store. Every figure comes from the tables below, and tests/sampleStore.test.mts adds
// them up, so the answers never disagree with each other or with the example findings in
// content/home.ts (net sales down 18%, 47 orders waiting, Alpine Jacket down 31%).
//
// Only questions the app answers from Shopify orders belong here. No stock questions until the
// stock permission is confirmed.

export type SampleRow = { label: string; value: string; share: number; tone?: 'down' | 'up' };

export type SampleQuestion = {
  id: string;
  question: string;
  answer: string;
  detail: string;
  tableTitle: string;
  rows: readonly SampleRow[];
  evidence: readonly { label: string; value: string }[];
};

/** Last 28 full days against the 28 before. Money is net sales in dollars. */
export const sampleProducts = [
  { name: 'Alpine Jacket', before: 5800, now: 4000, unitsBefore: 100, units: 69, returned: 9 },
  { name: 'Rain Shell', before: 5900, now: 4500, unitsBefore: 66, units: 50, returned: 5 },
  { name: 'Trail Backpack', before: 5200, now: 4480, unitsBefore: 65, units: 56, returned: 2 },
  { name: 'Camp Mug', before: 2430, now: 1950, unitsBefore: 101, units: 81, returned: 1 },
  { name: 'Merino Socks', before: 4000, now: 4200, unitsBefore: 222, units: 233, returned: 3 },
] as const;

export const sampleOrders = 342;

export const sampleWaiting = [
  { label: 'Up to 2 days', orders: 20 },
  { label: '3 to 7 days', orders: 15 },
  { label: 'More than 7 days', orders: 12 },
] as const;

export const sampleDiscounts = [
  { label: 'WELCOME10', amount: 612 },
  { label: 'TRAIL15', amount: 388 },
  { label: 'TAKE5', amount: 140 },
] as const;

type Product = (typeof sampleProducts)[number];

export const sum = <T,>(items: readonly T[], pick: (item: T) => number) =>
  items.reduce((total, item) => total + pick(item), 0);

const usd = (n: number) => `$${Math.abs(n).toLocaleString('en-US')}`;
const signed = (n: number) => `${n < 0 ? '−' : '+'}${usd(n)}`;

const now = sum(sampleProducts, (p) => p.now);
const before = sum(sampleProducts, (p) => p.before);
const change = now - before;
const waiting = sum(sampleWaiting, (w) => w.orders);
const returned = sum(sampleProducts, (p) => p.returned);
const discounts = sum(sampleDiscounts, (d) => d.amount);

/** Bars are drawn against the largest row. */
function rows<T extends { label: string; amount: number; value: string; tone?: 'down' | 'up' }>(items: T[]): SampleRow[] {
  const largest = Math.max(...items.map((i) => Math.abs(i.amount)));
  return items.map(({ label, value, amount, tone }) => ({ label, value, share: Math.abs(amount) / largest, tone }));
}

const byProduct = (pick: (p: Product) => number) => [...sampleProducts].sort((a, b) => pick(b) - pick(a));

const PERIOD = 'Last 28 full days, in the store’s time zone';

export const sampleStore = {
  titleLead: 'Ask your store anything.',
  titleBrand: 'Try it here.',
  body: 'No dashboards to configure, no reports to set up. Pick a question and see how MindX answers for a sample outdoor store.',
  readOnly: 'MindX is read-only: it never changes your store and never messages your customers.',
  storeName: 'Sample store',
  pickLabel: 'Pick a question',
  evidenceLabel: 'See how this was worked out',
  note: 'Sample data from a made-up store, with answers written in advance. After you install, MindX answers from your own orders.',
  ctaLead: 'Now ask about your own store.',
} as const;

export const sampleQuestions: readonly SampleQuestion[] = [
  {
    id: 'sales-fell',
    question: 'Why did sales fall?',
    answer: `Net sales were ${usd(now)}, down ${usd(change)} (${Math.round((-change / before) * 100)}%) on the 28 days before.`,
    detail: 'The Alpine Jacket is the largest part of the fall. Merino Socks went the other way.',
    tableTitle: 'Change in net sales by product',
    rows: rows(
      [...sampleProducts]
        .sort((a, b) => a.now - a.before - (b.now - b.before))
        .map((p) => ({
          label: p.name,
          amount: p.now - p.before,
          value: signed(p.now - p.before),
          tone: p.now < p.before ? ('down' as const) : ('up' as const),
        })),
    ),
    evidence: [
      { label: 'Period', value: `${PERIOD}, against the 28 before` },
      { label: 'Formula', value: 'Gross sales, less discounts and returns' },
      { label: 'Orders used', value: `${sampleOrders} in the last 28 days` },
    ],
  },
  {
    id: 'best-sellers',
    question: 'Which products sold the most?',
    answer: `${byProduct((p) => p.units)[0].name} sold the most, with ${byProduct((p) => p.units)[0].units} units.`,
    detail: 'Selling the most units is not the same as earning the most: the Rain Shell brought in more money.',
    tableTitle: 'Units sold by product',
    rows: rows(byProduct((p) => p.units).map((p) => ({ label: p.name, amount: p.units, value: String(p.units) }))),
    evidence: [
      { label: 'Period', value: PERIOD },
      { label: 'Formula', value: 'Units ordered, less units returned' },
      { label: 'Orders used', value: String(sampleOrders) },
    ],
  },
  {
    id: 'waiting-to-ship',
    question: 'How many orders are waiting to ship?',
    answer: `${waiting} orders are waiting to ship.`,
    detail: `${sampleWaiting[2].orders} of them have been waiting for more than a week.`,
    tableTitle: 'Orders waiting, by how long',
    rows: rows(sampleWaiting.map((w) => ({ label: w.label, amount: w.orders, value: String(w.orders) }))),
    evidence: [
      { label: 'Period', value: 'Now, counting orders from the last 60 days' },
      { label: 'Formula', value: 'Paid orders that have not been fulfilled' },
      { label: 'Orders used', value: String(waiting) },
    ],
  },
  {
    id: 'returns',
    question: 'Which products are coming back?',
    answer: `${returned} units came back. The ${byProduct((p) => p.returned)[0].name} had the most returns, with ${byProduct((p) => p.returned)[0].returned}.`,
    detail: 'It is also the product whose sales fell the most.',
    tableTitle: 'Units returned by product',
    rows: rows(byProduct((p) => p.returned).map((p) => ({ label: p.name, amount: p.returned, value: String(p.returned) }))),
    evidence: [
      { label: 'Period', value: PERIOD },
      { label: 'Formula', value: 'Units on returns recorded in Shopify' },
      { label: 'Units counted', value: String(returned) },
    ],
  },
  {
    id: 'discounts',
    question: 'What did discount codes cost me?',
    answer: `Discount codes took ${usd(discounts)} off your sales.`,
    detail: `${sampleDiscounts[0].label} was the largest, at ${usd(sampleDiscounts[0].amount)}.`,
    tableTitle: 'Discounts by code',
    rows: rows(sampleDiscounts.map((d) => ({ label: d.label, amount: d.amount, value: usd(d.amount) }))),
    evidence: [
      { label: 'Period', value: PERIOD },
      { label: 'Formula', value: 'Discount amounts on orders, by code' },
      { label: 'Orders used', value: String(sampleOrders) },
    ],
  },
];
