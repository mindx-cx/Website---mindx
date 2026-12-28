// "How it works" page (route /brain). CHANGED 3 Oct 2026 (Rajesh): rebuilt as
// Connect / Find / Explain with product cards, a "what it keeps an eye on" grid,
// trust promises and an FAQ.
//
// Honesty rule from the 3 Oct audit of the AWS product: the Brain reads
// Shopify only. Every example below uses Shopify data (orders, returns,
// inventory, discount codes), never support tickets, and the page says so.

export const howHero = {
  eyebrow: 'How it works',
  titleLead: 'Connect. Find.',
  titleBrand: 'Explain.',
  subtitle:
    'Connect your Shopify store. MindX works out what needs your attention and shows you where it came from.',
  secondaryCta: { label: 'See integrations', href: '/integrations' },
} as const;

export const howConnect = {
  title: 'Connect. Start with your Shopify store.',
  body: [
    'Install MindX from the Shopify App Store and it opens inside your Shopify admin. It reads your orders, products and fulfilments, and starts finding what matters. It is read-only.',
    'Shopify is all it needs today. More tools are on the way.',
  ],
  cardTitle: 'Connected to aurora-outdoor',
  cardNote: 'Example store',
} as const;


export const howFind = {
  title: 'Find. MindX surfaces what needs attention, without being asked.',
  body: [
    "The moment your store connects, MindX looks for what's worth a minute: sales falling, products selling less, orders waiting to ship, stock running low.",
    "It keeps checking in the background. When something matters, it's waiting for you. On a quiet week, it says so and leaves you alone.",
  ],
  cardTitle: '5 things worth a look',
  rows: [
    { kind: 'revenue', title: 'Alpine Jacket', pill: 'Selling less', body: 'Units fell from 142 to 98 in the last 28 days.', source: 'Orders and returns', action: 'Show me' },
    { kind: 'fulfilment', title: '47 orders', pill: 'Waiting to ship', body: '12 of them have been waiting for more than a week.', source: 'Fulfilments', action: 'See orders' },
    { kind: 'customer', title: 'Returning customers', pill: 'Down', body: 'Fewer orders from returning customers than in the 28 days before.', source: 'Orders', action: 'Show me' },
    { kind: 'product', title: 'Linen Shirt · M', pill: 'Running out', body: 'About 6 days of stock left at this pace.', source: 'Inventory', action: 'Show me' },
    { kind: 'discounts', title: 'Discounts', pill: 'Up', body: 'Discounts take a bigger share of gross sales than in the 28 days before.', source: 'Orders', action: 'Look closer' },
  ],
} as const;

export const howAct = {
  title: 'Explain. See where it came from, then decide.',
  body: [
    'Open any finding to see which channels and products the change came from, with the orders behind each number.',
    'Ask a follow-up in plain English whenever you want more. What to do next is always your decision.',
  ],
  question: 'Why are sales down this month?',
  answer: [
    'Net sales are $4,200 lower than in the 28 days before, down 18%. Most of the gap is three products, led by the Alpine Jacket: units fell from 142 to 98 and returns doubled.',
    'Also worth a look: the Linen Shirt in M is running low. It sold 31 units in the last 28 days and has 7 left, about 6 days of stock at this pace.',
  ],
  source: 'From your Shopify orders, returns and inventory.',
  action: 'See the orders',
} as const;

export const howWatch = {
  title: 'What it keeps an eye on',
  body: 'Everything here comes from your Shopify data today. Support and marketing tools are on the way.',
  areas: [
    { icon: 'revenue', title: 'Sales and revenue', examples: ['Net sales or orders falling', 'One sales channel slowing down', 'Discounts taking a bigger share'] },
    { icon: 'fulfilment', title: 'Orders and delivery', examples: ['Orders waiting to ship', 'Orders only partly shipped', "Last week's orders not shipped yet"] },
    { icon: 'customer', title: 'Customers', examples: ['Fewer returning customers', 'One customer carrying a large share of sales', 'A rising refund rate'] },
    { icon: 'product', title: 'Products and stock', examples: ['Best sellers out of stock or running low', 'Products selling less', 'One product with many refunds'] },
  ],
} as const;

export const howTrust = {
  title: 'What you can count on',
  items: [
    { title: 'Read-only.', body: 'MindX reads your store. It never changes your products, orders or settings.' },
    { title: 'Never messages your customers.', body: 'MindX talks to you, not to them. It does not read customer names or emails.' },
    { title: 'Shows its working.', body: 'Every answer carries its numbers and where they came from, so you can check it in Shopify.' },
    { title: "Says when it doesn't know.", body: "If a question needs data MindX can't see yet, like support tickets, it tells you instead of guessing." },
    { title: 'Quiet on a quiet week.', body: 'When nothing needs your attention, it says so once and leaves you alone.' },
  ],
} as const;

export const howFaqTitle = 'Questions';
export const howFaq = [
  { id: 'how-stores', q: 'Which stores does MindX work with?', a: 'Shopify stores, today.' },
  {
    id: 'how-changes',
    q: 'Can MindX change my store?',
    a: 'No. MindX is read-only. It never changes your store and never messages your customers.',
  },
  {
    id: 'how-tickets',
    q: 'Does the Brain read my support tickets?',
    a: "Not yet. Today it reads Shopify. Helpdesks and messaging channels are on the way.",
  },
  {
    id: 'how-far-back',
    q: 'How far back does MindX look?',
    a: 'The last 60 days of orders. So it can compare the last 28 days with the 28 before, but not this year with last year.',
  },
  { id: 'how-cost', q: 'What does it cost?', a: 'MindX Free is $0 with 100 answers a month. Pro is $10 a month for 1,000 answers, Max $50 for 5,000 and Ultra $100 for 10,000. Your first paid plan starts with a 7-day free trial.' },
] as const;

export const howCta = {
  heading: 'See what MindX finds in your store.',
  body: 'Install from the Shopify App Store and start on the Free plan. Read-only, and no credit card.',
} as const;
