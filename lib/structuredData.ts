// Structured data (spec C4).
import { seoKeywords } from '@/content/seo';
import { site } from '@/content/site';
import { siteUrl } from './config';

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.legalName,
  alternateName: site.name,
  url: siteUrl,
  // CHANGED 3 Oct 2026: the MindX AI app icon (white MX on blue), as a PNG
  // because search engines want a raster logo of at least 112 px.
  // The PNG this pointed at was the old headset mark, and it was deleted
  // with it -- leaving the organisation's logo in search results and
  // social cards pointing at a file that is not there. Note that nginx
  // answers missing paths with the 404 page at status 200, so this broke
  // silently rather than 404ing where anyone would notice.
  logo: `${siteUrl}/brand/mindx-ai-icon-512.png`,
  email: site.contactEmail,
  description: 'MindX is the Ecommerce Brain for Shopify merchants.',
};

export const softwareApplicationLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'MindX',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'USD',
    lowPrice: '0',
    highPrice: '100',
    offerCount: '4',
  },
  description:
    'Reads a Shopify store, finds what needs attention and answers questions with the orders behind every number.',
};

// Site-wide brand schema added by marketing on 10 Oct 2026 (it arrived inline
// in app/layout.tsx; it lives here with the other schemas). Its keywords are
// the GEO list in content/seo.ts, so there is one list to maintain.
export const commerceBrainLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'MindX AI',
  alternateName: [
    'Commerce Brain',
    'Ecommerce Brain',
    'Commerce OS',
    'Ecommerce OS',
    'Commerce Copilot',
    'Ecommerce Copilot',
    'Commerce Intelligence',
    'Commerce Engine',
  ],
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Shopify, Web',
  description:
    'MindX AI reads a Shopify store, finds what needs attention and answers questions with the orders behind every number.',
  keywords: seoKeywords.geoKeywords,
};
