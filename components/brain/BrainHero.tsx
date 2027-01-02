import Image from 'next/image';
import { BadgePercent, Banknote, Boxes, Package, ShoppingBag, ShoppingCart, Truck, Undo2, Users, type LucideIcon } from 'lucide-react';
import { SampleAnswer } from '@/components/brain/SampleAnswer';
import { Button } from '@/components/ui/Button';
import { brainHero } from '@/content/brainHome';
import { hero } from '@/content/home';
import { sampleQuestions } from '@/content/sampleStore';
import { ctas } from '@/content/site';

type Entity = (typeof brainHero.entities)[number];

const ICONS: Record<Entity, LucideIcon> = {
  SHOPIFY: ShoppingBag,
  ORDERS: ShoppingCart,
  CUSTOMERS: Users,
  PRODUCTS: Package,
  RETURNS: Undo2,
  INVENTORY: Boxes,
  FULFILMENT: Truck,
  REFUNDS: Banknote,
  DISCOUNTS: BadgePercent,
};

// The labels live in the hero's left and right gutters, one tight group a side,
// level with the headline. On wide screens a soft line runs from each label into
// the sample answer card: the store's data flowing into MindX. Everything is
// measured up from the card's top edge, so the lines always meet it.
const LEFT_COUNT = 4;
const LABEL_STEP = 66; // label height (44) + gap (22)
const LINES_HEIGHT = 600;
const GROUP_CENTRE = 300; // both from the card's top edge
const CARD_HALF = 430; // half of the card's max width

const groupClass = 'absolute bottom-[300px] flex translate-y-1/2 flex-col gap-[22px]';

function Label({ entity, className = '', delay }: { entity: Entity; className?: string; delay?: number }) {
  const Icon = ICONS[entity];
  return (
    <span
      className={`inline-flex h-11 items-center gap-2 rounded-pill border border-line bg-white pl-2 pr-4 text-[14px] font-bold tracking-[0.06em] text-heading shadow-card xl:text-[16px] ${className}`}
      style={delay === undefined ? undefined : { animationDelay: `${delay}s` }}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-pill bg-surface text-brand">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      {entity}
    </span>
  );
}

/** One line per label: out from behind it, round a soft corner, down to the card. */
function Lines({ count, mirrored = false }: { count: number; mirrored?: boolean }) {
  const corner = 40;
  const first = GROUP_CENTRE - ((count - 1) * LABEL_STEP) / 2;
  const gradient = mirrored ? 'hero-lines-right' : 'hero-lines-left';
  return (
    <svg
      width={CARD_HALF}
      height={LINES_HEIGHT}
      className={`absolute bottom-0 hidden overflow-visible xl:block ${mirrored ? 'left-1/2 -scale-x-100' : 'right-1/2'}`}
      fill="none"
    >
      <defs>
        <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="0" y1={first} x2="0" y2={LINES_HEIGHT}>
          <stop offset="0" stopColor="rgb(var(--brand-rgb))" stopOpacity="0.25" />
          <stop offset="1" stopColor="rgb(var(--brand-rgb))" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      {Array.from({ length: count }, (_, i) => {
        const y = first + i * LABEL_STEP;
        // The top label takes the lane nearest the headline, so no two lines cross.
        const x = 122 - i * (count > 4 ? 19 : 22);
        return (
          <g key={i}>
            <path
              d={`M -40 ${y} H ${x - corner} Q ${x} ${y} ${x} ${y + corner} V ${LINES_HEIGHT}`}
              stroke={`url(#${gradient})`}
              strokeWidth="1.5"
            />
            <circle cx={x} cy={LINES_HEIGHT} r="3.5" className="fill-accent" />
          </g>
        );
      })}
    </svg>
  );
}

export function BrainHero() {
  const left = brainHero.entities.slice(0, LEFT_COUNT);
  const right = brainHero.entities.slice(LEFT_COUNT);

  return (
    <section className="relative overflow-hidden bg-hero-glow pb-16 pt-6 sm:pt-16 md:pb-20 lg:pt-9">
      <div className="container-x relative">
        <div className="relative pb-11">
          {/* lg+ only: below it the gutters are too narrow and the labels would
              sit on the headline. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
            <Lines count={left.length} />
            <Lines count={right.length} mirrored />
            <div className={`left-0 items-start ${groupClass}`}>
              {left.map((entity, i) => (
                <Label key={entity} entity={entity} className="mx-float" delay={i * -1.3} />
              ))}
            </div>
            <div className={`right-0 items-end ${groupClass}`}>
              {right.map((entity, i) => (
                <Label key={entity} entity={entity} className="mx-float" delay={i * -1.7 - 0.8} />
              ))}
            </div>
          </div>

          <div className="relative mx-auto max-w-[760px] text-center">
            {/* The brain at the centre of the integrations: the real MX mark, white
                on the brand circle. */}
            <span className="mx-auto mb-5 flex h-12 w-12 sm:mb-8 sm:h-[88px] sm:w-[88px] lg:mb-4 lg:h-[60px] lg:w-[60px] items-center justify-center rounded-pill bg-brand shadow-[0_18px_50px_-12px_rgba(139,53,184,0.6)]">
              <Image src="/brand/mindx-ai-mark-white.svg" alt="" width={52} height={33} className="h-auto w-7 sm:w-[52px] lg:w-9" />
            </span>

            <h1 className="t-display text-heading">
              {/* The sentence screen readers and search engines get is whole; the
                  split into two coloured lines is presentational only. */}
              <span className="sr-only">{hero.title}</span>
              <span aria-hidden="true" className="block">
                {hero.titleLead}
              </span>
              <span aria-hidden="true" className="block text-highlight">
                {hero.titleRotatingPrefix} {hero.titleRotating[0]}
              </span>
            </h1>

            <p className="t-body-l mx-auto mt-4 max-w-[560px] sm:mt-6 text-muted-fg">{hero.subtitle}</p>

            <div className="mt-6 flex flex-col items-center sm:mt-8 justify-center gap-3 sm:flex-row">
              <Button href={ctas.install.href} variant="brand" arrow={false}>
                {ctas.install.label}
              </Button>
              <Button
                href={ctas.demo.href}
                variant="secondary"
                tone="light"
                className="h-[46px] rounded-ctl border border-line bg-white text-[15px]"
              >
                {ctas.demo.label}
              </Button>
            </div>

            <p className="mt-4 text-small text-muted-fg">{hero.trustLine}</p>
            <a href="#try" className="mt-3 inline-block py-1 text-[15px] font-medium text-brand-dark hover:underline">
              {hero.tryLink} ↓
            </a>
          </div>
        </div>

        {/* What MindX answers, on the first screen. A picture of the "Try it"
            section further down, so it is hidden from screen readers here. */}
        <div
          aria-hidden="true"
          className="relative mx-auto max-w-[860px] rounded-[24px] border border-white/90 bg-white/45 p-3 shadow-[0_50px_100px_-30px_rgba(150,70,200,0.4)]"
        >
          <div className="rounded-card border border-line bg-white p-5 md:p-6">
            <SampleAnswer item={sampleQuestions[0]} />
          </div>
        </div>

        {/* Below lg the labels become a plain wrapped row: same information,
            no collisions, no absolute positioning to go wrong. */}
        <ul className="mt-12 flex flex-wrap items-center justify-center gap-2.5 lg:hidden">
          {brainHero.entities.map((entity) => (
            <li key={entity}>
              <Label entity={entity} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
