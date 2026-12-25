import { Section, SectionHeader } from '@/components/ui/Section';
import { evidenceSection as copy } from '@/content/brainHome';

/** One answer with the working behind it: the period, the formula and the orders used. */
export function EvidenceCard({ theme = 'cream' }: { theme?: 'cream' | 'cream2' } = {}) {
  return (
    <Section theme={theme} className={theme === 'cream2' ? 'border-y border-line' : undefined} reveal>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center">
        <SectionHeader title={copy.title} body={copy.body} />

        <div>
          <div className="rounded-card border border-line bg-white p-5 shadow-card md:p-6">
            <p className="ml-auto w-fit max-w-[85%] rounded-[18px] rounded-br-[4px] bg-brand px-4 py-2.5 font-medium text-white">
              {copy.question}
            </p>
            <p className="mt-5 text-[17px] font-semibold text-fg">{copy.answer}</p>
            <dl className="mt-4 border-t border-line">
              {copy.rows.map((row) => (
                <div key={row.label} className="grid gap-1 border-b border-line py-3 text-small sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-4">
                  <dt className="font-semibold text-fg">{row.label}</dt>
                  <dd className="text-muted-fg">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-4 text-small text-subtle-fg">{copy.note}</p>
        </div>
      </div>
    </Section>
  );
}
