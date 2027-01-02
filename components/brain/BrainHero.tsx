import Image from 'next/image';
import { SampleAnswer } from '@/components/brain/SampleAnswer';
import { Button } from '@/components/ui/Button';
import { brainHero } from '@/content/brainHome';
import { hero } from '@/content/home';
import { sampleQuestions } from '@/content/sampleStore';
import { ctas } from '@/content/site';

// The labels live in the hero's left and right gutters, vertically spread, so
// they frame the headline instead of queueing up underneath it. Positioning
// them on a ring below the text pushed the whole picture off the first screen,
// which defeats the point of having it.
const LEFT = ['top-[6%]', 'top-[30%]', 'top-[55%]', 'top-[79%]'];
const RIGHT = ['top-[2%]', 'top-[25%]', 'top-[48%]', 'top-[70%]', 'top-[90%]'];

const labelClass =
  'rounded-pill border border-line bg-white px-4 py-2 text-[14px] font-bold tracking-[0.06em] text-heading shadow-card xl:text-[16px]';

export function BrainHero() {
  const left = brainHero.entities.slice(0, LEFT.length);
  const right = brainHero.entities.slice(LEFT.length);

  return (
    <section className="relative overflow-hidden bg-hero-glow pb-16 pt-6 sm:pt-16 md:pb-20 lg:pt-9">
      <div className="container-x relative">
        {/* xl+ only: below it the gutters are too narrow and the labels would
            sit under the sample answer card. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden xl:block">
          {left.map((entity, i) => (
            <span key={entity} className={`absolute left-0 ${LEFT[i]} ${labelClass}`}>
              {entity}
            </span>
          ))}
          {right.map((entity, i) => (
            <span key={entity} className={`absolute right-0 ${RIGHT[i]} ${labelClass}`}>
              {entity}
            </span>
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

        {/* What MindX answers, on the first screen. A picture of the "Try it"
            section further down, so it is hidden from screen readers here. */}
        <div
          aria-hidden="true"
          className="relative mx-auto mt-11 max-w-[860px] rounded-[24px] border border-white/90 bg-white/45 p-3 shadow-[0_50px_100px_-30px_rgba(150,70,200,0.4)]"
        >
          <div className="rounded-card border border-line bg-white p-5 md:p-6">
            <SampleAnswer item={sampleQuestions[0]} />
          </div>
        </div>

        {/* Below xl the labels become a plain wrapped row: same information,
            no collisions, no absolute positioning to go wrong. */}
        <ul className="mt-12 flex flex-wrap items-center justify-center gap-2.5 xl:hidden">
          {brainHero.entities.map((entity) => (
            <li key={entity} className={labelClass}>
              {entity}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
