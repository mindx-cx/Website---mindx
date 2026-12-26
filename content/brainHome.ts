// Home page copy, prototype v3 (2 Oct 2026). Replaces the Resolve/Convert/Grow
// worker story with the Brain: the page now says what MindX notices about a
// store, not what seats it sells.
//
// The order: show the thing, show it finding something, show the merchant
// still holding the pen, then answer the four objections.

export const brainHero = {
  // Headline, subtitle and trust line come from content/home.ts -- they are
  // Rajesh's words and that file owns them. What lives here is only what the
  // prototype's hero adds: the entity ring.
  /**
   * What the Brain reads, framing the MX mark: "all of this, in one place".
   * CHANGED 3 Oct 2026: Shopify and the parts of a store it reads, in place of
   * tool names (Klaviyo, AfterShip, Stripe, Meta Ads) the Brain cannot read
   * yet, per the audit of the AWS product.
   */
  entities: [
    'SHOPIFY',
    'ORDERS',
    'CUSTOMERS',
    'PRODUCTS',
    'RETURNS',
    'INVENTORY',
    'FULFILMENT',
    'REFUNDS',
    'DISCOUNTS',
  ],
} as const;

// What connects today. CHANGED 25 Dec 2026: the App Store app reads Shopify
// only, so the support channels are no longer shown as available.
export const integrationStrip = {
  label: 'Works with',
  live: 'Shopify',
  liveTag: 'Live',
  more: { label: 'More on the way', href: '/integrations' },
} as const;

export const buildsItself = {
  title: 'Ask your store anything.',
  body: 'No dashboards to configure, no reports to set up. Connect Shopify and ask in plain English.',
  questions: [
    'How did revenue do in the last 28 days compared to the 28 before?',
    'Which products have gone quiet in the last 30 days?',
    'How many orders are still waiting to ship?',
    'What is coming back, and why?',
    'Which products were refunded most last month?',
  ],
} as const;

// CHANGED 25 Dec 2026: replaces "You approve every message". The app is
// read-only and does not write or send messages, so the page shows what it
// does do: the working behind each number.
export const evidenceSection = {
  title: 'Every number shows its working.',
  body: 'Open any answer to see the period it covers, how it was worked out and the orders behind it. MindX is read-only: it never changes your store and never messages your customers.',
  question: 'What were my net sales last week?',
  answer: 'Net sales were $18,420, from 214 orders.',
  rows: [
    { label: 'Period', value: 'Monday to Sunday, in your store\u2019s time zone' },
    { label: 'Formula', value: 'Gross sales, less discounts and returns' },
    { label: 'Orders used', value: '214' },
  ],
  note: 'Illustrative. Sample data, not your store\u2019s data.',
} as const;

export const knowsYourStore = {
  // The heading is composed in the component so the second sentence can carry
  // the brand colour; kept here too for anything that needs it as one string.
  title: 'ChatGPT knows ecommerce. MindX knows your store.',
  lead: 'ChatGPT knows ecommerce.',
  brand: 'MindX knows your store.',
  body: 'A general model can tell you what a good return rate looks like. MindX can tell you yours, and which product is driving it — because every number it gives you is computed from your data, not guessed.',
} as const;

// Replaces the four text steps (Find. Understand. Decide. Act.), which
// repeated the How it works page; this points there instead (3 Oct 2026).
export const howTeaser = {
  title: 'From a connected store to a clear answer.',
  steps: [
    { title: 'Connect', body: 'Install from the Shopify App Store. Read-only.' },
    { title: 'Find', body: 'MindX surfaces what needs your attention.' },
    { title: 'Explain', body: 'See where the change came from, with the orders behind it.' },
  ],
  link: { label: 'See how it works', href: '/brain' },
} as const;

export const brainFaqTitle = 'Questions merchants ask us';

export const brainFaq = [
  {
    id: 'what-is-mindx',
    q: 'What is MindX, exactly?',
    a: 'A brain for your store. It connects to your Shopify store, keeps one live model of what is happening, and answers questions about it in plain English. It also tells you, unprompted, when something has moved enough to be worth looking at.',
  },
  {
    id: 'cost',
    q: 'What does it cost?',
    a: 'There is a free plan with 100 answers a month and no card to enter. Pro is $10 a month for 1,000 answers, Max $50 for 5,000 and Ultra $100 for 10,000. Every plan has every feature; the price depends on how many answers you get each month, not on seats.',
  },
  {
    id: 'data',
    q: 'What data does it read?',
    a: 'Only what you connect, and only the read scopes needed to answer. On Shopify that is orders from the last 60 days, products and customer totals. It is read-only: it never changes your store.',
  },
  {
    id: 'replace-apps',
    q: 'Do I need to replace the apps I already use?',
    a: 'No. MindX starts with Shopify, and your helpdesk, email tool and shipping app carry on exactly as they are. MindX will read more of your tools as those connections arrive.',
  },
] as const;

export const brainCta = {
  heading: 'Connect your store. See what MindX finds.',
  body: 'The first scan takes a few minutes and costs nothing.',
} as const;
