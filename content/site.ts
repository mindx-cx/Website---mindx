// Site-wide copy: nav, footer, CTA labels and company facts (spec B1, B10).
import { appStoreUrl, appUrl } from '@/lib/config';

export type WorkerId = 'brain' | 'resolve' | 'convert' | 'grow';

export type NavLink = {
  label: string;
  href: string;
  description?: string;
  /** Shows the worker's icon tile next to the link. */
  worker?: WorkerId;
  /** false = page not built yet; the link is hidden until it is. */
  live?: boolean;
};

export type FooterLink = NavLink & { action?: 'cookie-settings' };

export const site = {
  name: 'MindX',
  // Company name shown on the site (founder decision 29 Sep 2026).
  // [The privacy policy and terms still name "MindX Digital Softwares Inc."; legal to confirm the registered entity.]
  legalName: 'MindX AI',
  tagline: 'The Ecommerce Brain for Shopify merchants.',
  taglineSecondary: 'Find. Understand. Decide. Act.',
  oneLiner:
    'MindX is the Ecommerce Brain for Shopify merchants. It connects your business, understands what is happening, and powers AI Workers that do the work.',
  contactEmail: 'founders@themindx.com',
} as const;

// CHANGED 25 Dec 2026: MindX AI is in the Shopify App Store, so the main
// button installs it. "Book a demo" opens the request form on /signup.
export const ctas = {
  install: { label: 'Install on Shopify', href: appStoreUrl },
  demo: { label: 'Book a demo', href: '/signup/#demo' },
  login: { label: 'Log in', href: `${appUrl}/signin` },
  waitlist: 'Join the waitlist',
  apply: 'Apply now',
} as const;

export const announcement = {
  id: 'founding-2026-v2',
  text: 'Founding Merchant Program — 25 US Shopify brands.',
  linkLabel: 'Apply →',
  // /design-partners was removed; the program is applied for through signup.
  href: '/signup',
} as const;

export const productNav: NavLink[] = [];

export const mainNav: NavLink[] = [
  // Labelled "How it works" for first-time visitors; the URL stays /brain so links keep working.
  { label: 'How it works', href: '/brain' },
  { label: 'Integrations', href: '/integrations' },
  // Back in the nav as of the v3 rebuild: /pricing is now Free vs Pro, which
  // is a question a visitor wants answered, rather than the per-resolution
  // worker price list it used to be.
  { label: 'Pricing', href: '/pricing' },
];

export const companyNav: NavLink[] = [
  { label: 'About', href: '/about' },
];

export const footer = {
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'How it works', href: '/brain' },
        { label: 'Integrations', href: '/integrations' },
        { label: 'Pricing', href: '/pricing' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Email support', href: 'mailto:support@themindx.ai' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Cookie settings', href: '#', action: 'cookie-settings' },
      ],
    },
  ] satisfies { title: string; links: FooterLink[] }[],
  newsletter: {
    label: 'Get one practical ecommerce-AI idea a week.',
    placeholder: 'you@yourstore.com',
    button: 'Subscribe',
  },
  copyright: '© 2026 MindX Digital Softwares Inc. All rights reserved.',
} as const;

// Default CTA band (B10.4 heading, B2.12 body).
export const ctaBand = {
  heading: 'Give your team the operating power of a billion-dollar brand',
  body: 'Install MindX from the Shopify App Store. Start free, with 100 answers a month.',
} as const;

// B10.6
export const cookieBanner = {
  text: "We use cookies to run this site and understand how it's used.",
  acceptAll: 'Accept all',
  necessaryOnly: 'Only necessary',
  settings: 'Settings',
  // Settings panel labels are not in the spec; kept short and literal.
  necessaryLabel: 'Necessary (always on)',
  analyticsLabel: 'Analytics',
  save: 'Save choices',
} as const;

export const isLive = (link: NavLink) => link.live !== false;
