/**
 * The features section on the home page.
 *
 * List a feature here only when every store has it today. Anything switched on
 * for a few test stores waits until it is on for all of them.
 *
 * The pictures are the product's own screens (the email is its own words),
 * filled with the made-up store from content/sampleStore.ts.
 */
export type FeatureImage = { src: string; width: number; height: number; alt: string };
export type Feature = { title: string; body: string; image: FeatureImage };

export const featuresIntro = {
  title: 'What MindX does for your store today.',
  body: 'These are the app’s own screens and emails. Every plan has all of it.',
  disclaimer: 'Shown with sample data from a made-up store.',
};

export const mainFeature: Feature & { phoneImage: Omit<FeatureImage, 'alt'> } = {
  title: 'Finds problems for you',
  body: 'MindX checks your sales, orders and stock about every 6 hours, even when the app is closed. The most urgent problem comes first.',
  image: {
    src: '/features/home.webp',
    width: 2080,
    height: 1336,
    alt: 'The MindX home screen with three problems: 27 orders waiting to ship for more than 2 days, Merino Socks with 6 days of stock left, and net sales down 18%.',
  },
  phoneImage: { src: '/features/home-phone.webp', width: 780, height: 1240 },
};

export const features: Feature[] = [
  {
    title: 'Reminds you about late orders',
    body: 'When an order has waited 5 days to ship, MindX emails you a list with the order numbers. It reminds you again while they wait.',
    image: {
      src: '/features/late-orders-email.webp',
      width: 1040,
      height: 780,
      alt: 'A reminder email from MindX about 27 orders waiting to ship, listing each order number and how many days it has waited.',
    },
  },
  {
    title: 'Warns you before you run out',
    body: 'MindX compares your stock with how fast each product sells. You get an alert when a selling product has less than a week left.',
    image: {
      src: '/features/low-stock-alert.webp',
      width: 1040,
      height: 780,
      alt: 'The MindX notifications list, with an alert that Merino Socks has 50 units left, about 6 days at the recent pace.',
    },
  },
  {
    title: 'Answers questions and shows the proof',
    body: 'Ask about your store in plain English. Open the evidence under an answer to see the formula, the dates and the orders behind it.',
    image: {
      src: '/features/answer-evidence.webp',
      width: 1040,
      height: 780,
      alt: 'The evidence under an answer about top products, showing the formula, the period, 342 orders counted, and the orders themselves.',
    },
  },
  {
    title: 'Shows if an order was delivered',
    body: 'Ask about an order or a list of orders. MindX shows what is delivered and what is on the way, from the delivery updates in Shopify.',
    image: {
      src: '/features/delivery-status.webp',
      width: 1040,
      height: 780,
      alt: 'An answer listing orders from 23 December, with a Delivery column that says Delivered or On the way.',
    },
  },
];
