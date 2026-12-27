// Consent-aware analytics (A10). Google Analytics, the Meta Pixel and PostHog
// each load only after "Accept all" and only when their id is set; with no id
// set, track() is a no-op.
import type { PostHog } from 'posthog-js';
import { readConsent } from './consent';

const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com';

export type AnalyticsEvent =
  | 'page_view'
  | 'install_click'
  | 'cta_demo_click'
  | 'demo_request'
  | 'shopify_connect_start'
  | 'demo_booked'
  | 'design_partner_apply'
  | 'waitlist_join'
  | 'pricing_toggle'
  | 'pricing_calculator_used'
  | 'integration_search'
  | 'integration_request'
  | 'sample_question'
  | 'faq_open';

type Props = Record<string, string | number | boolean | undefined>;

type Fbq = ((...args: unknown[]) => void) & { queue?: unknown[]; callMethod?: (...args: unknown[]) => void };

declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

/** Meta's own names, so its ads can optimise for them. Anything else is a custom event. */
const META_EVENTS: Partial<Record<AnalyticsEvent, string>> = {
  page_view: 'PageView',
  install_click: 'InitiateCheckout',
  demo_request: 'Lead',
};

let tagsLoaded = false;

function addScript(src: string): void {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function gtag(..._args: unknown[]): void {
  // Google's tag reads the arguments object itself, not an array.
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
}

/** Loads the Google and Meta tags whose ids are set, once, after consent. */
function loadTags(): void {
  if (tagsLoaded) return;
  tagsLoaded = true;
  if (GA_ID) {
    gtag('js', new Date());
    gtag('config', GA_ID, { send_page_view: false }); // page_view is sent on route change
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
  }
  if (META_PIXEL_ID) {
    const fbq: Fbq = (...args) => (fbq.callMethod ? fbq.callMethod(...args) : fbq.queue!.push(args));
    Object.assign(fbq, { queue: [], push: fbq, loaded: true, version: '2.0' });
    window.fbq = window._fbq = fbq;
    fbq('init', META_PIXEL_ID);
    addScript('https://connect.facebook.net/en_US/fbevents.js');
  }
}

function sendToTags(event: AnalyticsEvent, props: Props): void {
  loadTags();
  if (GA_ID) gtag('event', event, props);
  if (META_PIXEL_ID) {
    const name = META_EVENTS[event];
    window.fbq?.(name ? 'track' : 'trackCustom', name ?? event, props);
  }
}

let client: PostHog | null = null;
let loading: Promise<void> | null = null;
const queue: Array<[AnalyticsEvent, Props]> = [];

function allowed(): boolean {
  return typeof window !== 'undefined' && readConsent() === 'all';
}

/** Loads PostHog once consent is given. Safe to call repeatedly. */
export function initAnalytics(): void {
  if (!KEY || !allowed() || client || loading) return;
  loading = import('posthog-js').then(({ default: posthog }) => {
    posthog.init(KEY as string, {
      api_host: HOST,
      capture_pageview: false, // page_view is sent by AnalyticsProvider on route change
      autocapture: false,
      persistence: 'localStorage+cookie',
    });
    client = posthog;
    while (queue.length) {
      const [event, props] = queue.shift()!;
      client.capture(event, props);
    }
  });
}

/** Stops capturing if the visitor withdraws consent. */
export function disableAnalytics(): void {
  client?.opt_out_capturing();
  queue.length = 0;
}

export function track(event: AnalyticsEvent, props: Props = {}): void {
  if (!allowed()) return;
  sendToTags(event, props);
  if (!KEY) return;
  if (client) {
    client.opt_in_capturing();
    client.capture(event, props);
    return;
  }
  queue.push([event, props]);
  initAnalytics();
}
