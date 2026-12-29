import {
  BadgeCheck,
  CheckSquare,
  ExternalLink,
  MapPin,
  PlayCircle,
} from 'lucide-react';
import { Procedure } from '../types/gabaygo';

interface GuideDetailViewProps {
  procedure: Procedure;
  progressPct: number;
  onStartStepGuide: () => void;
  onOpenChecklist: () => void;
  onFindOffices: () => void;
}

export function GuideDetailView({
  procedure,
  progressPct,
  onStartStepGuide,
  onOpenChecklist,
  onFindOffices,
}: GuideDetailViewProps) {
  return (
    <section
      aria-label={`${procedure.title} Guide Details`}
      className="p-4 md:p-6 flex flex-col gap-5 animate-view-enter"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left / Main Info Column */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="bg-light-surface-container-lowest rounded-2xl p-5 md:p-6 border border-light-outline-variant shadow-xs flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-light-on-surface-variant">
              <span className="font-bold text-light-primary">{procedure.agency}</span>
              <span aria-hidden="true">·</span>
              <span>Philippines</span>
              <span aria-hidden="true">·</span>
              <span>{procedure.verifiedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{procedure.readTime}</span>
            </div>

            <h2 className="font-headline text-2xl font-bold text-light-on-surface leading-tight text-balance">
              {procedure.title}
            </h2>
            <p className="text-sm text-light-on-surface-variant text-pretty leading-relaxed">
              {procedure.summary}
            </p>

            {progressPct > 0 && (
              <div className="flex flex-col gap-1.5 pt-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-light-on-surface-variant">
                    Preparation progress
                  </span>
                  <span className="font-semibold text-light-primary tabular-nums">
                    {progressPct}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className="h-full bg-light-primary-container rounded-full transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={onStartStepGuide}
                className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-light-primary-container text-light-on-primary-container text-sm font-semibold hover:bg-light-primary inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
              >
                <PlayCircle className="w-5 h-5" aria-hidden="true" />
                <span>Start Interactive Guide</span>
              </button>
              <button
                type="button"
                onClick={onOpenChecklist}
                className="w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-light-surface-container-lowest text-light-primary border border-light-outline-variant text-sm font-semibold hover:bg-light-surface-container-low inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
              >
                <CheckSquare className="w-5 h-5" aria-hidden="true" />
                <span>View Requirements Checklist</span>
              </button>
            </div>
          </div>

          {/* Find Nearby Offices Banner */}
          <div className="bg-light-secondary-container rounded-2xl p-5 border border-light-outline-variant flex items-center justify-between gap-4">
            <div className="min-w-0">
              <h3 className="font-title text-base font-semibold text-light-on-secondary-container">
                Need to visit a branch?
              </h3>
              <p className="text-xs text-light-on-secondary-container/90 mt-0.5">
                Locate nearby {procedure.agency} offices and mall desks.
              </p>
            </div>
            <button
              type="button"
              onClick={onFindOffices}
              className="shrink-0 min-h-[44px] px-4 py-2 rounded-xl bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Find Nearby Offices</span>
            </button>
          </div>
        </div>

        {/* Right / Steps Overview + Official Resource */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="bg-light-surface-container-lowest rounded-2xl p-5 md:p-6 border border-light-outline-variant shadow-xs flex flex-col gap-4">
            <h3 className="font-title text-base font-bold text-light-on-surface">
              Overview of Steps ({procedure.steps.length})
            </h3>
            <ol className="flex flex-col divide-y divide-light-surface-container">
              {procedure.steps.map((s, idx) => (
                <li key={s.title} className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0">
                  <span className="w-7 h-7 rounded-full bg-light-primary-container text-light-on-primary-container text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-light-secondary">
                      {s.phase}
                    </p>
                    <p className="font-title text-sm md:text-base font-semibold text-light-on-surface mt-0.5">
                      {s.title}
                    </p>
                    <p className="text-xs md:text-sm text-light-on-surface-variant text-pretty leading-relaxed mt-1">
                      {s.text}
                    </p>
                    {s.links && s.links.length > 0 && (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2">
                        {s.links.map((link) => (
                          <a
                            key={link.url + link.label}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary-container hover:text-light-primary hover:underline transition-colors"
                          >
                            <span>{link.label}</span>
                            <ExternalLink
                              className="w-3.5 h-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-light-surface-container-lowest rounded-2xl p-5 border border-light-outline-variant shadow-xs flex flex-col gap-3">
            <h3 className="font-title text-base font-bold text-light-on-surface">
              Official &amp; Trusted Resource Links
            </h3>
            <a
              href={procedure.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-4 rounded-xl bg-light-surface-container-low hover:bg-light-surface-container transition-colors duration-150"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <BadgeCheck
                  className="w-5 h-5 text-light-primary-container shrink-0"
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-light-primary truncate">
                  {procedure.portalLabel}
                </span>
              </div>
              <ExternalLink
                className="w-4 h-4 text-light-primary shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
