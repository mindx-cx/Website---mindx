import Image from 'next/image';
import { BadgePercent, Banknote, Boxes, Check, Package, ShoppingCart, Truck, Undo2, Users, type LucideIcon } from 'lucide-react';
import { SampleAnswer } from '@/components/brain/SampleAnswer';
import { Button } from '@/components/ui/Button';
import { brainHero } from '@/content/brainHome';
import { hero } from '@/content/home';
import { sampleQuestions } from '@/content/sampleStore';
import { ctas } from '@/content/site';

type Entity = (typeof brainHero.entities)[number];

const ICONS: Record<Entity, LucideIcon> = {
  ORDERS: ShoppingCart,
  CUSTOMERS: Users,
  PRODUCTS: Package,
  RETURNS: Undo2,
  INVENTORY: Boxes,
  FULFILMENT: Truck,
  REFUNDS: Banknote,
  DISCOUNTS: BadgePercent,
};

// The scan: a soft glow checks the labels one after the other and leaves a tick,
// or a peach mark on the ones where a problem was found. Every label runs the
// same CSS loop, started a step later (see .mx-scan in globals.css).
const FOUND: readonly Entity[] = ['RETURNS', 'INVENTORY'];
const SCAN_STEP = 0.65; // seconds between two labels

// On wide screens the labels live in the hero's left and right gutters, level
// with the headline: the same number a side and all one width.
const PER_SIDE = brainHero.entities.length / 2;

function Label({ entity, className }: { entity: Entity; className: string }) {
  const Icon = ICONS[entity];
  const found = FOUND.includes(entity);
  const delay = { animationDelay: `${(brainHero.entities.indexOf(entity) * SCAN_STEP).toFixed(2)}s` };
  return (
    <span
      className={`mx-scan ${found ? 'mx-scan-found' : ''} flex h-11 items-center rounded-pill border border-line bg-white pl-3.5 font-bold text-heading shadow-card min-[380px]:pl-2 ${className}`}
      style={delay}
    >
      <span className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-pill bg-surface text-brand min-[380px]:flex">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      {entity}
      <span
        aria-hidden="true"
        className={`mx-scan-mark ml-auto flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-pill ${found ? 'bg-accent text-heading' : 'bg-brand text-white'}`}
        style={delay}
      >
        {found ? <span className="text-[14px] leading-none tracking-normal">!</span> : <Check className="h-3 w-3" strokeWidth={4} />}
      </span>
    </span>
  );
}

export function BrainHero() {
  const left = brainHero.entities.slice(0, PER_SIDE);
  const right = brainHero.entities.slice(PER_SIDE);

  return (
    <section className="relative overflow-hidden bg-hero-glow pb-16 pt-6 sm:pt-16 md:pb-20 lg:pt-9">
      <div className="container-x relative">
        <div className="relative pb-11">
          {/* lg+ only: below it the gutters are too narrow and the labels would
              sit on the headline. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
            {[left, right].map((side, i) => (
              <div
                key={i}
                className={`absolute bottom-[300px] flex translate-y-1/2 flex-col gap-3.5 ${i === 0 ? 'left-0' : 'right-0'}`}
              >
                {side.map((entity) => (
                  <Label
                    key={entity}
                    entity={entity}
                    className="w-[176px] gap-2 pr-2.5 text-[14px] tracking-[0.04em] xl:w-[206px] xl:text-[16px] xl:tracking-[0.06em]"
                  />
                ))}
              </div>
            ))}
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

        {/* Below lg the labels become a plain two-column grid (four from sm): same
            information, no absolute positioning to go wrong. */}
        <ul className="mx-auto mt-12 grid max-w-[760px] grid-cols-2 gap-2.5 sm:grid-cols-4 lg:hidden">
          {brainHero.entities.map((entity) => (
            <li key={entity}>
              <Label entity={entity} className="gap-1.5 pr-2 text-[13px] tracking-[0.02em]" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
