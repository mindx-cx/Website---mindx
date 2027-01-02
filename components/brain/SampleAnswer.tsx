import type { SampleQuestion } from '@/content/sampleStore';
import { sampleStore as copy } from '@/content/sampleStore';
import { cn } from '@/lib/cn';

/** One sample question with its answer and breakdown. Used by the hero and by "Try it" (SampleStore). */
export function SampleAnswer({ item }: { item: SampleQuestion }) {
  return (
    <>
      <p className="text-xs font-semibold text-muted-fg">{copy.storeName}</p>
      <p className="ml-auto mt-3 w-fit max-w-[85%] rounded-[18px] rounded-br-[4px] bg-brand px-4 py-2.5 font-medium text-white">
        {item.question}
      </p>
      <div aria-live="polite">
        <p className="mt-5 text-[17px] font-semibold text-fg">{item.answer}</p>
        <p className="mt-2 text-[15px] text-muted-fg">{item.detail}</p>
      </div>

      <p className="mt-6 text-small font-semibold text-fg">{item.tableTitle}</p>
      <ul className="mt-3 space-y-2.5">
        {item.rows.map((row) => (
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
    </>
  );
}
