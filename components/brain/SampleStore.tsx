'use client';

import { useRef, useState } from 'react';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Section, SectionHeader } from '@/components/ui/Section';
import { sampleQuestions, sampleStore as copy } from '@/content/sampleStore';
import { ctas } from '@/content/site';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/cn';

/**
 * "Try it" on the home page: a visitor picks a question and sees the answer, the breakdown and the
 * working behind it, for a sample store. Nothing is sent anywhere; the answers are in
 * content/sampleStore.ts. The first answer is in the page's HTML, so it shows without JavaScript.
 */
export function SampleStore({ theme = 'cream' }: { theme?: 'cream' | 'cream2' } = {}) {
  const [activeId, setActiveId] = useState(sampleQuestions[0].id);
  const active = sampleQuestions.find((q) => q.id === activeId) ?? sampleQuestions[0];

  const answer = useRef<HTMLDivElement>(null);

  function pick(id: string) {
    setActiveId(id);
    // On a phone the answer sits below the questions: bring it into view when it is off the screen.
    const card = answer.current;
    if (card && card.getBoundingClientRect().top > window.innerHeight * 0.6) {
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      card.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    }
    track('sample_question', { question_id: id });
  }

  return (
    <Section id="try" theme={theme} className={cn('scroll-mt-16', theme === 'cream2' && 'border-y border-line')} reveal>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12">
        <div>
          <SectionHeader
            title={
              <>
                {copy.titleLead} <span className="block text-brand">{copy.titleBrand}</span>
              </>
            }
            body={copy.body}
          />
          <div role="group" aria-label={copy.pickLabel} className="mt-6 space-y-2.5 lg:mt-8">
            {sampleQuestions.map((q) => {
              const selected = q.id === active.id;
              return (
                <button
                  key={q.id}
                  type="button"
                  aria-pressed={selected}
                  aria-controls="sample-answer"
                  onClick={() => pick(q.id)}
                  className={cn(
                    'grid w-full grid-cols-[24px_1fr] items-center gap-3 rounded-row border bg-white px-4 py-3 text-left text-[15px] leading-snug transition-colors',
                    selected ? 'border-brand font-semibold text-brand' : 'border-line text-fg hover:border-brand/50',
                  )}
                >
                  <MessageCircleQuestion className="h-[18px] w-[18px] text-brand" aria-hidden="true" />
                  {q.question}
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-w-0">
          <div ref={answer} id="sample-answer" className="scroll-mt-20 rounded-card border border-line bg-white p-5 shadow-card md:p-6">
            <p className="text-xs font-semibold text-muted-fg">{copy.storeName}</p>
            <p className="ml-auto mt-3 w-fit max-w-[85%] rounded-[18px] rounded-br-[4px] bg-brand px-4 py-2.5 font-medium text-white">
              {active.question}
            </p>
            <div aria-live="polite">
              <p className="mt-5 text-[17px] font-semibold text-fg">{active.answer}</p>
              <p className="mt-2 text-[15px] text-muted-fg">{active.detail}</p>
            </div>

            <p className="mt-6 text-small font-semibold text-fg">{active.tableTitle}</p>
            <ul className="mt-3 space-y-2.5">
              {active.rows.map((row) => (
                <li
                  key={row.label}
                  className="grid grid-cols-[minmax(0,120px)_minmax(0,1fr)_60px] items-center gap-3 text-small"
                >
                  <span className="text-fg">{row.label}</span>
                  <span className="h-2 overflow-hidden rounded-pill bg-surface" aria-hidden="true">
                    <span
                      className={cn(
                        'block h-full rounded-pill transition-[width] duration-500 ease-out',
                        row.tone === 'down' ? 'bg-signal-revenue' : 'bg-brand',
                      )}
                      style={{ width: `${Math.round(row.share * 100)}%` }}
                    />
                  </span>
                  <span className="text-right font-semibold tabular-nums text-fg">{row.value}</span>
                </li>
              ))}
            </ul>

            <details className="group mt-6 border-t border-line pt-4">
              <summary className="flex cursor-pointer list-none items-center gap-1.5 text-small font-semibold text-brand [&::-webkit-details-marker]:hidden">
                {copy.evidenceLabel}
                <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <dl className="mt-3">
                {active.evidence.map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-1 border-t border-line py-3 text-small sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-4"
                  >
                    <dt className="font-semibold text-fg">{row.label}</dt>
                    <dd className="text-muted-fg">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </div>

          <p className="mt-4 text-small text-muted-fg">
            {copy.note} {copy.readOnly}
          </p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <p className="text-[17px] font-semibold text-fg">{copy.ctaLead}</p>
            <Button href={ctas.install.href} variant="brand" arrow={false}>
              {ctas.install.label}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
