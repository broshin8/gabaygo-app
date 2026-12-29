import { ExternalLink, Lightbulb, MapPin } from 'lucide-react';
import { Procedure } from '../types/gabaygo';

interface StepGuideViewProps {
  procedure: Procedure;
  stepIndex: number;
  onPrevStep: () => void;
  onNextStep: () => void;
  onJumpToStep: (idx: number) => void;
  onFindOffices: () => void;
}

export function StepGuideView({
  procedure,
  stepIndex,
  onPrevStep,
  onNextStep,
  onJumpToStep,
  onFindOffices,
}: StepGuideViewProps) {
  const safeIdx = Math.min(Math.max(stepIndex, 0), procedure.steps.length - 1);
  const step = procedure.steps[safeIdx];
  const pct = Math.round(((safeIdx + 1) / procedure.steps.length) * 100);
  const isLast = safeIdx === procedure.steps.length - 1;

  return (
    <section
      aria-label={`Interactive Step Guide for ${procedure.title}`}
      className="p-4 md:p-6 flex flex-col gap-5 max-w-3xl mx-auto w-full animate-view-enter"
    >
      {/* Progress Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs sm:text-sm font-semibold text-light-primary-container truncate">
            {procedure.title}
          </span>
          <span className="text-xs sm:text-sm font-semibold text-light-on-surface tabular-nums shrink-0">
            Step {safeIdx + 1} of {procedure.steps.length}
          </span>
        </div>
        <div
          className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Step progress"
        >
          <div
            className="h-full bg-light-primary-container rounded-full transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        {/* Step Jump Tabs */}
        <div className="flex items-center gap-1.5 pt-1 overflow-x-auto no-scrollbar">
          {procedure.steps.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => onJumpToStep(i)}
              className={`shrink-0 min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors tabular-nums cursor-pointer ${
                i === safeIdx
                  ? 'bg-light-primary text-light-on-primary'
                  : i < safeIdx
                  ? 'bg-light-secondary-container text-light-on-secondary-container'
                  : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
              }`}
            >
              {i + 1}. {s.phase}
            </button>
          ))}
        </div>
      </div>

      {/* Main Step Card */}
      <article className="bg-light-surface-container-lowest rounded-2xl p-6 md:p-8 border border-light-outline-variant shadow-xs flex flex-col gap-4">
        <span className="text-xs font-semibold text-light-secondary">
          {step.phase}
        </span>
        <h2 className="font-headline text-2xl font-bold text-light-on-surface leading-tight text-balance">
          {step.title}
        </h2>
        <p className="text-base text-light-on-surface-variant text-pretty leading-relaxed">
          {step.text}
        </p>

        {/* Official Step Links */}
        {step.links && step.links.length > 0 && (
          <div className="flex flex-col gap-2 pt-1">
            <p className="text-xs font-semibold text-light-on-surface">
              Official Link{step.links.length > 1 ? 's' : ''} for This Step
            </p>
            <div className="flex flex-col gap-2">
              {step.links.map((link) => {
                const displayUrl = link.url.replace(/^https?:\/\/(www\.)?/, '');
                return (
                  <a
                    key={link.url + link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-light-secondary-container/70 hover:bg-light-secondary-container border border-light-outline-variant/60 transition-colors duration-150"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-light-primary truncate">
                        {link.label}
                      </p>
                      <p className="text-xs font-mono text-light-secondary truncate mt-0.5">
                        {displayUrl}
                      </p>
                    </div>
                    <ExternalLink
                      className="w-4 h-4 text-light-primary shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        )}

        {/* Important Reminder / Pro Tip Callout */}
        <div className="bg-warning-container text-on-warning-container rounded-xl p-4 flex items-start gap-3 mt-1">
          <Lightbulb className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold">Important Reminder / Pro Tip</p>
            <p className="text-xs sm:text-sm text-pretty leading-relaxed mt-0.5">
              {step.tip}
            </p>
          </div>
        </div>
      </article>

      {/* Quick Find Offices Card */}
      <div className="bg-light-surface-container-lowest rounded-2xl p-4 border border-light-outline-variant flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <MapPin
            className="w-5 h-5 text-light-primary-container shrink-0"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-light-on-surface">
              Find {procedure.agency} Offices
            </p>
            <p className="text-xs text-light-on-surface-variant">
              Check requirements on official agency portals.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onFindOffices}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-light-secondary-container text-light-on-secondary-container text-xs font-semibold hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Offices
        </button>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center gap-3 pt-1">
        <button
          type="button"
          onClick={onPrevStep}
          disabled={safeIdx === 0}
          className="min-h-[48px] px-5 py-2.5 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-sm font-semibold hover:bg-light-surface-container-low disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={onNextStep}
          className="flex-1 min-h-[48px] px-5 py-2.5 rounded-xl bg-light-primary-container text-light-on-primary-container text-sm font-semibold hover:bg-light-primary transition-colors duration-150 cursor-pointer"
        >
          {isLast ? 'Go to Checklist' : 'Next Step'}
        </button>
      </div>
    </section>
  );
}
