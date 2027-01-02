import { ProblemCards } from '@/components/brain/ProblemCards';
import { LeadForm } from '@/components/forms/LeadForm';
import { Button } from '@/components/ui/Button';
import { Section, SectionHeader } from '@/components/ui/Section';
import { pageMetadata, seo } from '@/content/seo';
import { ctas } from '@/content/site';
import { installPage as copy } from '@/content/install';

export const metadata = pageMetadata(seo.install);

// CHANGED 25 Dec 2026: this was the early access form. MindX AI is in the
// Shopify App Store now, so the page sends merchants there; the form below is
// for a demo request.
export default function SignupPage() {
  return (
    <>
      <Section theme="cream" className="pt-14 md:pt-20">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="t-eyebrow text-muted-fg">{copy.eyebrow}</p>
            <h1 className="t-h1 mt-3 text-heading">
              {copy.lead} <span className="text-highlight">{copy.brand}</span>
            </h1>
            <p className="t-body-l mt-5 max-w-[540px] text-muted-fg">{copy.body}</p>
            <Button href={ctas.install.href} variant="brand" arrow={false} className="mt-8 w-full sm:w-auto">
              {ctas.install.label}
            </Button>
            <p className="mt-4 text-small text-muted-fg">{copy.trust}</p>
          </div>
          <ol className="space-y-5 rounded-card border border-line bg-white p-6 shadow-card md:p-8">
            {copy.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-pill bg-brand text-[14px] font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[17px] font-semibold text-fg">{step.title}</p>
                  <p className="text-[15px] text-muted-fg">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <ProblemCards theme="cream2" />

      <Section theme="cream" id="demo" className="scroll-mt-4">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <SectionHeader title={copy.demo.title} body={copy.demo.body} />
          <div className="rounded-card border border-line bg-white p-6 shadow-card md:p-8">
            <LeadForm type="demo" />
          </div>
        </div>
      </Section>
    </>
  );
}
