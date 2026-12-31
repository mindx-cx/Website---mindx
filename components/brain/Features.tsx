import { Section, SectionHeader } from '@/components/ui/Section';
import { features, featuresIntro, mainFeature } from '@/content/features';

/** What the app does today: one wide screen, then four smaller ones. */
export function Features({ theme = 'cream' }: { theme?: 'cream' | 'cream2' } = {}) {
  const { image, phoneImage } = mainFeature;
  return (
    <Section id="features" theme={theme} className={theme === 'cream2' ? 'border-y border-line' : undefined} reveal>
      <SectionHeader title={featuresIntro.title} body={featuresIntro.body} />

      <article className="mt-12 overflow-hidden rounded-card border border-line bg-white shadow-card">
        <div className="p-6 md:p-8">
          <h3 className="font-display text-[26px] leading-tight text-fg">{mainFeature.title}</h3>
          <p className="mt-2 max-w-text text-[15px] text-muted-fg">{mainFeature.body}</p>
        </div>
        {/* The wide screen is unreadable on a phone, so phones get the app's own phone layout. */}
        <picture>
          <source media="(max-width: 767px)" srcSet={phoneImage.src} width={phoneImage.width} height={phoneImage.height} />
          {/* eslint-disable-next-line @next/next/no-img-element -- next/image cannot switch crops by screen size */}
          <img
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            className="h-auto w-full border-t border-line"
          />
        </picture>
      </article>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="flex flex-col overflow-hidden rounded-card border border-line bg-white shadow-card"
          >
            <div className="flex-1 p-6">
              <h3 className="font-display text-[22px] leading-tight text-fg">{feature.title}</h3>
              <p className="mt-2 text-[15px] text-muted-fg">{feature.body}</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- images are unoptimized in this static export */}
            <img
              src={feature.image.src}
              width={feature.image.width}
              height={feature.image.height}
              alt={feature.image.alt}
              loading="lazy"
              decoding="async"
              className="h-auto w-full border-t border-line"
            />
          </article>
        ))}
      </div>

      <p className="mt-6 text-small text-subtle-fg">{featuresIntro.disclaimer}</p>
    </Section>
  );
}
