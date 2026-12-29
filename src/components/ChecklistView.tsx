import { useState } from 'react';
import { CheckCircle2, Info, MapPin } from 'lucide-react';
import { Procedure } from '../types/gabaygo';

interface ChecklistViewProps {
  procedure: Procedure;
  checkedIndices: number[];
  onToggleItem: (itemIdx: number) => void;
  onFindOffices: () => void;
}

export function ChecklistView({
  procedure,
  checkedIndices,
  onToggleItem,
  onFindOffices,
}: ChecklistViewProps) {
  const [showRemainingOnly, setShowRemainingOnly] = useState(false);
  const total = procedure.checklist.length;
  const completedCount = checkedIndices.length;
  const pct = total === 0 ? 0 : Math.round((completedCount / total) * 100);
  const allDone = completedCount === total;

  const visibleItems = procedure.checklist
    .map((label, idx) => ({ label, idx, isDone: checkedIndices.includes(idx) }))
    .filter((item) => (!showRemainingOnly ? true : !item.isDone));

  return (
    <section
      aria-label={`Requirements Checklist for ${procedure.title}`}
      className="p-4 md:p-6 flex flex-col gap-5 max-w-3xl mx-auto w-full animate-view-enter"
    >
      {/* Summary Header Card */}
      <div className="bg-light-surface-container-lowest rounded-2xl p-5 md:p-6 border border-light-outline-variant shadow-xs flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-semibold text-light-primary-container">
              {procedure.agency}
            </span>
            <h2 className="font-headline text-xl md:text-2xl font-bold text-light-on-surface leading-snug mt-0.5">
              {procedure.title}
            </h2>
          </div>
          <span className="text-xs sm:text-sm font-semibold text-light-primary tabular-nums whitespace-nowrap shrink-0 pt-1">
            {completedCount} / {total} Completed
          </span>
        </div>

        <div
          className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Checklist completion"
        >
          <div
            className="h-full bg-success rounded-full transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="text-xs sm:text-sm text-light-on-surface-variant">
            Show Remaining Only
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={showRemainingOnly}
            onClick={() => setShowRemainingOnly((prev) => !prev)}
            className={`min-h-[38px] px-4 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              showRemainingOnly
                ? 'bg-light-primary-container text-light-on-primary-container'
                : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
            }`}
          >
            {showRemainingOnly ? 'On' : 'Off'}
          </button>
        </div>
      </div>

      {/* Checklist Items */}
      <div className="flex flex-col gap-2.5">
        {visibleItems.length > 0 ? (
          visibleItems.map(({ label, idx, isDone }) => (
            <label
              key={label}
              className="flex items-start gap-3.5 p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant cursor-pointer hover:border-light-primary-container transition-colors duration-150 min-h-[52px]"
            >
              <input
                type="checkbox"
                checked={isDone}
                onChange={() => onToggleItem(idx)}
                className="mt-0.5 w-5 h-5 rounded border-light-outline text-light-primary-container accent-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary-container shrink-0 cursor-pointer"
              />
              <span
                className={`text-sm leading-relaxed ${
                  isDone
                    ? 'line-through text-light-outline'
                    : 'text-light-on-surface'
                }`}
              >
                {label}
              </span>
            </label>
          ))
        ) : (
          <div className="bg-success-container text-on-success-container rounded-2xl p-6 text-center flex flex-col items-center gap-2">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            <p className="font-semibold text-base">
              All preparation items checked!
            </p>
          </div>
        )}

        {allDone && !showRemainingOnly && (
          <div className="bg-success-container text-on-success-container rounded-2xl p-4 flex items-center gap-2.5 mt-1">
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <p className="text-sm font-semibold">
              All preparation items checked! You are ready to review official portal schedules.
            </p>
          </div>
        )}
      </div>

      {/* Disclaimer Note */}
      <div className="bg-light-surface-container-low rounded-xl p-4 border border-light-outline-variant flex items-start gap-3">
        <Info
          className="w-5 h-5 text-light-on-surface-variant shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-xs leading-relaxed text-light-on-surface-variant text-pretty">
          Checking all items helps you prepare thoroughly, but does not guarantee
          government approval. Always confirm final requirements on{' '}
          <span className="font-mono font-medium text-light-on-surface">
            {procedure.portalUrl.replace('https://', '')}
          </span>
          .
        </p>
      </div>

      <button
        type="button"
        onClick={onFindOffices}
        className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-light-primary-container text-light-on-primary-container text-sm font-semibold hover:bg-light-primary inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
      >
        <MapPin className="w-5 h-5" aria-hidden="true" />
        <span>Find Nearby Offices</span>
      </button>
    </section>
  );
}
