import Image from 'next/image';
import { SampleAnswer } from '@/components/brain/SampleAnswer';
import { Button } from '@/components/ui/Button';
import { brainHero } from '@/content/brainHome';
import { hero } from '@/content/home';
import { sampleQuestions } from '@/content/sampleStore';
import { ctas } from '@/content/site';

// The labels live in the hero's left and right gutters, one tight group a side,
// level with the headline, so each side reads as a set and all of them are on
// the first screen.
const LEFT_COUNT = 4;
const groupClass = 'absolute top-[300px] flex -translate-y-1/2 flex-col gap-5';

const labelClass =
  'rounded-pill border border-line bg-white px-4 py-2 text-[14px] font-bold tracking-[0.06em] text-heading shadow-card xl:text-[16px]';

export function BrainHero() {
  const left = brainHero.entities.slice(0, LEFT_COUNT);
  const right = brainHero.entities.slice(LEFT_COUNT);

  return (
    <section className="relative overflow-hidden bg-hero-glow pb-16 pt-6 sm:pt-16 md:pb-20 lg:pt-9">
      <div className="container-x relative">
        {/* lg+ only: below it the gutters are too narrow and the labels would
            sit on the headline. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
          <div className={`left-6 items-start ${groupClass}`}>
            {left.map((entity) => (
              <span key={entity} className={labelClass}>
                {entity}
              </span>
            ))}
          </div>
          <div className={`right-6 items-end ${groupClass}`}>
            {right.map((entity) => (
              <span key={entity} className={labelClass}>
                {entity}
              </span>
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

        {/* Below lg the labels become a plain wrapped row: same information,
            no collisions, no absolute positioning to go wrong. */}
        <ul className="mt-12 flex flex-wrap items-center justify-center gap-2.5 lg:hidden">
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
