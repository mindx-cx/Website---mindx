// Public runtime settings (spec A4). NEXT_PUBLIC_* values are inlined at build time.
//
// `||`, not `??`: a GitHub Actions expression for a repository variable that
// has not been set arrives as an empty string rather than as undefined, and ??
// keeps the empty string. That built fine locally, where the variable is simply
// absent, and failed in CI with "TypeError: Invalid URL, input: ''" the moment
// metadataBase tried to parse it.

// themindx.com is the canonical home now: one domain, marketing at the root
// and the product at /app. This feeds canonical URLs and OpenGraph images, so
// leaving it on .ai pointed every share preview and every search result at the
// old site.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://themindx.com';

// Absolute, on app.themindx.com, because that is the address where Google
// sign-in works.
//
// It used to be the relative '/app'. The same product answers there, but Google
// sign-in started on themindx.com ended on a "Whitelabel Error Page", while
// the same sign-in started on app.themindx.com worked (checked 27 Dec 2026).
// The sign-in service only returns people to addresses on its approved list.
//
// Still overridable with NEXT_PUBLIC_APP_URL.
export const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://app.themindx.com/app';

/** Highlight [placeholders] in preview builds. */
export const showPlaceholders = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === 'true';

/**
 * The Shopify App Store listing (live since 24 Nov 2026). Every install button
 * opens it: merchants install, start on Free and choose a paid plan inside the
 * app, where Shopify bills them. There is no other way to sign up or pay.
 */
export const appStoreUrl = 'https://apps.shopify.com/mindx-brain';

/** Cloudflare Turnstile site key; the widget only renders when this is set. */
export const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';
