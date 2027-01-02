import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { ctaBand, ctas } from '@/content/site';

type Cta = { label: string; href: string };

type CTABandProps = {
  heading?: string;
  body?: string;
  primaryCta?: Cta;
  /** Pass null to show only the primary button. */
  secondaryCta?: Cta | null;
};

/**
 * Closing CTA at the bottom of every page except legal (A6). A peach
 * glow that fades into the lilac footer.
 */
export function CTABand({
  heading = ctaBand.heading,
  body = ctaBand.body,
  primaryCta = ctas.install,
  secondaryCta = ctas.demo,
}: CTABandProps) {
  return (
    <Section theme="chrome" className="md:py-[120px]">
      <div className="mx-auto max-w-text text-center">
        <h2 className="t-h2 text-heading">{heading}</h2>
        {body && <p className="t-body-l mt-4 text-muted-fg">{body}</p>}
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Button href={primaryCta.href} variant="brand" arrow={false}>
            {primaryCta.label}
          </Button>
          {secondaryCta && (
            <Button href={secondaryCta.href} variant="secondary" tone="light" className="h-12 rounded-ctl border-transparent bg-white text-[15px]">
              {secondaryCta.label}
            </Button>
          )}
        </div>
      </div>
    </Section>
  );
}
