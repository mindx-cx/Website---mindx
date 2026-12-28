// /signup: how to get MindX AI, and the demo request.
export const installPage = {
  eyebrow: 'MindX AI · On the Shopify App Store',
  lead: 'Install MindX.',
  brand: 'See what it finds in your store.',
  body: 'MindX reads your Shopify store, shows you what needs attention and answers your questions with the orders behind every number.',
  trust: 'Free plan · Read-only access · No credit card',
  steps: [
    { title: 'Install from the Shopify App Store', body: 'MindX opens inside your Shopify admin. There is no separate account to create.' },
    { title: 'See what needs attention', body: 'Falling sales, products selling less, orders waiting to ship.' },
    { title: 'Ask your store anything', body: 'The Free plan includes 100 answers a month, about your last 60 days of orders.' },
    { title: 'Need more answers?', body: 'Choose Pro, Max or Ultra under Billing in the app. The first one starts with a 7-day free trial, then Shopify adds it to your Shopify invoice.' },
  ],
  demo: {
    title: 'Want to see it first?',
    body: "Ask for a demo. Tell us about your store and we'll email you to pick a time.",
  },
} as const;
