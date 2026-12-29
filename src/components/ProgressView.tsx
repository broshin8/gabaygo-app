import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { PROCEDURES, getProcedureProgress } from '../data/gabaygoData';

interface ProgressViewProps {
  stepIndexByProc: Record<string, number>;
  checklistByProc: Record<string, number[]>;
  completedProcs: string[];
  onResumeGuide: (procId: string) => void;
  onOpenChecklist: (procId: string) => void;
  onDeleteProgress: (procId: string) => void;
  onClearAllProgress: () => void;
  onBrowseGuides: () => void;
}

export function ProgressView({
  stepIndexByProc,
  checklistByProc,
  completedProcs,
  onResumeGuide,
  onOpenChecklist,
  onDeleteProgress,
  onClearAllProgress,
  onBrowseGuides,
}: ProgressViewProps) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const uniqueIds = Array.from(
    new Set([
      ...Object.keys(stepIndexByProc),
      ...Object.keys(checklistByProc),
    ])
  ).filter((id) => PROCEDURES.some((p) => p.id === id));

  const completedCount = completedProcs.filter((id) =>
    PROCEDURES.some((p) => p.id === id)
  ).length;
  const inProgressCount = uniqueIds.filter(
    (id) => !completedProcs.includes(id)
  ).length;

  return (
    <section
      aria-label="My Progress"
      className="p-4 md:p-6 flex flex-col gap-5 animate-view-enter"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-2xl font-bold text-light-on-surface">
            My Progress
          </h2>
          <p className="text-xs text-light-on-surface-variant mt-0.5 tabular-nums">
            {uniqueIds.length} of {PROCEDURES.length} guides started · Saved automatically on this device without logging in
          </p>
        </div>

        {uniqueIds.length > 1 && (
          <div>
            {confirmClearAll ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-light-surface-container-low text-light-on-surface text-xs font-semibold hover:bg-light-surface-container transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClearAllProgress();
                    setConfirmClearAll(false);
                    setConfirmDeleteId(null);
                  }}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-light-error text-white text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Confirm Clear All
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClearAll(true)}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-light-error-container text-light-on-error-container text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Summary Counts */}
      <div className="grid grid-cols-2 gap-4 max-w-xl">
        <div className="bg-light-surface-container-lowest rounded-2xl p-5 border border-light-outline-variant shadow-xs flex flex-col gap-1">
          <span className="text-xs font-semibold text-light-on-surface-variant">
            In Progress
          </span>
          <span className="font-display text-3xl font-extrabold text-light-primary-container tabular-nums">
            {inProgressCount}
          </span>
        </div>
        <div className="bg-light-surface-container-lowest rounded-2xl p-5 border border-light-outline-variant shadow-xs flex flex-col gap-1">
          <span className="text-xs font-semibold text-light-on-surface-variant">
            Completed
          </span>
          <span className="font-display text-3xl font-extrabold text-success tabular-nums">
            {completedCount}
          </span>
        </div>
      </div>

      {uniqueIds.length === 0 ? (
        <div className="bg-light-surface-container-lowest rounded-2xl p-8 border border-light-outline-variant text-center flex flex-col items-center gap-3">
          <p className="text-sm text-light-on-surface-variant">
            Start any guide to track your preparation progress here.
          </p>
          <button
            type="button"
            onClick={onBrowseGuides}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-light-primary-container text-light-on-primary-container text-sm font-semibold hover:bg-light-primary transition-colors cursor-pointer"
          >
            Browse 12 Guides
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {uniqueIds.map((id) => {
            const proc = PROCEDURES.find((p) => p.id === id);
            if (!proc) return null;
            const pct = getProcedureProgress(
              proc,
              stepIndexByProc,
              checklistByProc
            );
            const isDone = completedProcs.includes(id);
            const isConfirming = confirmDeleteId === id;

            return (
              <article
                key={proc.id}
                className="bg-light-surface-container-lowest rounded-2xl p-5 border border-light-outline-variant shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span
                      className={`text-xs font-semibold ${
                        isDone
                          ? 'text-success'
                          : 'text-light-primary-container'
                      }`}
                    >
                      {isDone ? 'Completed' : 'In Progress'}
                    </span>
                    <h3 className="font-title text-base font-semibold text-light-on-surface leading-snug mt-0.5">
                      {proc.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-sm font-bold text-light-on-surface tabular-nums">
                      {pct}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDeleteId(isConfirming ? null : proc.id)
                      }
                      aria-label={`Delete progress for ${proc.title}`}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-light-on-surface-variant hover:text-light-error hover:bg-light-error-container/60 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isDone ? 'bg-success' : 'bg-light-primary-container'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                {isConfirming ? (
                  <div className="bg-light-error-container/60 rounded-xl p-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-light-on-error-container">
                      Delete this progress?
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="min-h-[36px] px-3 py-1 rounded-lg bg-white text-light-on-surface text-xs font-semibold hover:bg-light-surface-container-low cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteProgress(proc.id);
                          setConfirmDeleteId(null);
                        }}
                        className="min-h-[36px] px-3 py-1 rounded-lg bg-light-error text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onResumeGuide(proc.id)}
                      className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-light-primary-container text-light-on-primary-container text-xs font-semibold hover:bg-light-primary transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Resume Guide
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenChecklist(proc.id)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-light-surface-container-low text-light-primary text-xs font-semibold hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Checklist
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
