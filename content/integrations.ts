// Integrations page (spec B8, C7).
//
// Two honest levels, checked against the App Store app on 25 Dec 2026:
//   brain -- the app reads it today. Only Shopify.
//   soon  -- planned, including the helpdesk and messaging channels, which the
//            App Store app does not offer.
// Re-check these levels with engineering whenever the product changes.

export type Level = 'brain' | 'soon';

export type Integration = {
  name: string;
  level: Level;
  category: string;
  /** File in /public/logos (Simple Icons, CC0). Without one, a letter badge shows. */
  logo?: string;
  /** lucide icon name for our own channels that have no brand logo. */
  icon?: 'chat' | 'mail';
  oneLine?: string;
  reads?: string;
};

export const integrationsHero = {
  eyebrow: 'Integrations',
  title: 'Starts with Shopify. More tools on the way.',
  subtitle:
    'MindX works with Shopify today. Helpdesk, messaging, shipping and marketing tools are on the way.',
  secondaryCta: { label: 'Request an integration', href: '#request-integration' },
} as const;

export const levels: Record<Level, { label: string; title: string; body: string }> = {
  brain: {
    label: 'Live',
    title: 'The Brain reads it',
    body: 'Connect Shopify and the Brain starts working straight away. It reads your store, finds what needs attention and answers your questions. Read-only.',
  },
  soon: {
    label: 'Coming soon',
    title: 'On the way',
    body: "Tools we're building next. Choose Notify me and we'll email you when yours is ready.",
  },
};

export const cardLabels = {
  reads: 'Reads',
  connect: 'Install',
  notify: 'Notify me',
} as const;

export const integrations: Integration[] = [
  // The Brain reads it
  {
    name: 'Shopify',
    level: 'brain',
    category: 'Store',
    logo: 'shopify',
    oneLine: 'Your orders, products and fulfilments, in one live picture.',
    reads: 'Orders from the last 60 days, customer totals, products, fulfilments',
  },

  // On the way
  { name: 'Gorgias', level: 'soon', category: 'Support and inbox' },
  { name: 'Zendesk', level: 'soon', category: 'Support and inbox', logo: 'zendesk' },
  { name: 'WhatsApp', level: 'soon', category: 'Messaging', logo: 'whatsapp' },
  { name: 'Instagram', level: 'soon', category: 'Messaging', logo: 'instagram' },
  { name: 'Facebook Messenger', level: 'soon', category: 'Messaging', logo: 'messenger' },
  { name: 'Website chat', level: 'soon', category: 'Messaging', icon: 'chat' },
  { name: 'Email', level: 'soon', category: 'Support and inbox', icon: 'mail' },
  { name: 'Gmail', level: 'soon', category: 'Support and inbox', logo: 'gmail' },
  { name: 'Shopify Inbox', level: 'soon', category: 'Support and inbox', logo: 'shopify' },
  { name: 'Intercom', level: 'soon', category: 'Support and inbox', logo: 'intercom' },
  { name: 'Re:amaze', level: 'soon', category: 'Support and inbox' },
  { name: 'Richpanel', level: 'soon', category: 'Support and inbox' },
  { name: 'AfterShip', level: 'soon', category: 'Shipping and tracking', logo: 'aftership' },
  { name: 'ShipStation', level: 'soon', category: 'Shipping and tracking' },
  { name: 'UPS', level: 'soon', category: 'Shipping and tracking', logo: 'ups' },
  { name: 'FedEx', level: 'soon', category: 'Shipping and tracking', logo: 'fedex' },
  { name: 'USPS', level: 'soon', category: 'Shipping and tracking', logo: 'usps' },
  { name: 'Loop Returns', level: 'soon', category: 'Returns' },
  { name: 'Shopify Returns', level: 'soon', category: 'Returns', logo: 'shopify' },
  { name: 'Recharge', level: 'soon', category: 'Subscriptions' },
  { name: 'Skio', level: 'soon', category: 'Subscriptions' },
  { name: 'Klaviyo', level: 'soon', category: 'Marketing' },
  { name: 'Attentive', level: 'soon', category: 'Marketing' },
  { name: 'Postscript', level: 'soon', category: 'Marketing' },
  { name: 'Slack', level: 'soon', category: 'Team and AI tools' },
  { name: 'Claude (via MCP)', level: 'soon', category: 'Team and AI tools', logo: 'claude' },
  { name: 'ChatGPT (via MCP)', level: 'soon', category: 'Team and AI tools' },
];

export const byLevel = (level: Level) => integrations.filter((i) => i.level === level);
export const soonCategories = Array.from(new Set(byLevel('soon').map((i) => i.category)));

export const integrationsStart = {
  title: 'How to start',
  steps: [
    { title: 'Install from the Shopify App Store', body: 'MindX opens inside your Shopify admin and starts reading your store. Read-only.' },
    { title: 'See what needs attention', body: 'Falling sales, slower products, orders waiting to ship.' },
    { title: 'Ask your store anything', body: 'Every answer shows the orders behind it.' },
  ],
} as const;

export const integrationsTrust = 'MindX is read-only. It never changes your store and never messages your customers.';

export const integrationsCta = {
  heading: 'Connect your Shopify store. See what MindX finds.',
  body: "Install free from the Shopify App Store.",
} as const;
