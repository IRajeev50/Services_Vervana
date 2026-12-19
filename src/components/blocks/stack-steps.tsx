import type { Step } from "@/content/process";

/**
 * Numbered cards that stack as you scroll (from 1024px): each card sticks a
 * little lower than the one before, so the pile builds up step by step.
 */
export function StackSteps({ steps, label }: { steps: Step[]; label: string }) {
  return (
    <ol aria-label={label} className="grid gap-4 lg:gap-0">
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="lg:sticky lg:pb-6"
          style={{ top: `calc(var(--header-h) + 48px + ${i * 18}px)`, zIndex: i + 1 }}
        >
          <article className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 rounded-[16px] border border-line bg-surface p-6 shadow-[0_20px_60px_rgba(48,38,25,.08)] md:p-10 lg:min-h-[260px]">
            <span
              aria-hidden="true"
              className="tabular row-span-2 font-display text-[clamp(3.5rem,6vw,5.5rem)] font-medium leading-[0.9] tracking-[-0.03em] text-olive"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="self-end">
              {s.time && <p className="mono tabular mb-2 text-ink-2">{s.time}</p>}
              <h3 className="text-[clamp(1.5rem,2.6vw,2.25rem)]">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
            </div>
            <p className="prose-width text-ink-2 md:text-lead">{s.body}</p>
          </article>
        </li>
      ))}
    </ol>
  );
}
