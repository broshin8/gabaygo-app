import { useMemo } from 'react';
import { MapPin, Search, SearchX } from 'lucide-react';
import {
  I18N,
  PROCEDURE_CATEGORIES,
  PROCEDURES,
  getProcedureProgress,
} from '../data/gabaygoData';
import { CategoryKey, Language, Procedure } from '../types/gabaygo';
import { ProcedureIcon } from './ProcedureIcon';

interface HomeViewProps {
  language: Language;
  activeProcedureId: string;
  stepIndexByProc: Record<string, number>;
  checklistByProc: Record<string, number[]>;
  selectedCategory: CategoryKey;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: CategoryKey) => void;
  onResetFilters: () => void;
  onResumeActive: () => void;
  onOpenOfficesForActive: () => void;
  onOpenGuideDetail: (procId: string) => void;
  onOpenOfficesForProcedure: (procId: string) => void;
}

export function HomeView({
  language,
  activeProcedureId,
  stepIndexByProc,
  checklistByProc,
  selectedCategory,
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onResetFilters,
  onResumeActive,
  onOpenOfficesForActive,
  onOpenGuideDetail,
  onOpenOfficesForProcedure,
}: HomeViewProps) {
  const dict = I18N[language];
  const activeProc: Procedure =
    PROCEDURES.find((p) => p.id === activeProcedureId) || PROCEDURES[0];
  const activePct = getProcedureProgress(
    activeProc,
    stepIndexByProc,
    checklistByProc
  );

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROCEDURES.filter((p) => {
      const matchesCat =
        selectedCategory === 'All' || p.category === selectedCategory;
      const matchesQuery =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.agency.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.summary.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section
      aria-label="Procedure Guides Dashboard"
      className="p-4 md:p-6 flex flex-col gap-5 animate-view-enter"
    >
      {/* Greeting + Continue Card */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Greeting Banner */}
        <div className="md:col-span-5 bg-light-surface-container-lowest rounded-2xl p-5 border border-light-outline-variant shadow-xs flex flex-col justify-center gap-1.5">
          <p className="text-xs font-semibold text-light-primary-container">
            {dict.homeEyebrow}
          </p>
          <h2 className="font-headline text-xl md:text-2xl font-bold text-light-on-surface leading-snug text-balance">
            {dict.homeGreeting}
          </h2>
          <p className="text-xs text-light-on-surface-variant mt-1">
            12 Philippine government guides · Step-by-step checklists · Direct .gov.ph links
          </p>
        </div>

        {/* Dynamic Continue Your Guide Card */}
        <article className="md:col-span-7 bg-light-primary text-light-on-primary rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1 min-w-0">
              <span className="text-xs font-semibold text-light-on-primary/80">
                {dict.continueLabel}
              </span>
              <h3 className="font-title text-lg font-bold text-light-on-primary leading-snug">
                {activeProc.title}
              </h3>
            </div>
            <span className="text-sm font-bold text-light-on-primary tabular-nums shrink-0 pt-0.5">
              {activePct}%
            </span>
          </div>

          <div
            className="w-full h-2 rounded-full bg-light-on-primary/20 overflow-hidden"
            role="progressbar"
            aria-valuenow={activePct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${activeProc.title} progress`}
          >
            <div
              className="h-full bg-light-on-primary rounded-full transition-all duration-300"
              style={{ width: `${activePct}%` }}
            />
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onResumeActive}
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-light-surface-container-lowest text-light-primary text-xs sm:text-sm font-semibold hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              {dict.resumeStepBtn}
            </button>
            <button
              type="button"
              onClick={onOpenOfficesForActive}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-light-on-primary/15 text-light-on-primary text-xs sm:text-sm font-semibold hover:bg-light-on-primary/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white inline-flex items-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>{dict.officesBtn}</span>
            </button>
          </div>
        </article>
      </div>

      {/* Search + Category Filter Toolbar */}
      <div className="flex flex-col gap-3">
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="w-full flex items-center bg-light-surface-container-lowest border border-light-outline-variant rounded-xl px-3.5 min-h-[46px] shadow-xs focus-within:border-light-primary-container focus-within:ring-2 focus-within:ring-light-primary-container/15 transition-all"
        >
          <Search
            className="w-5 h-5 text-light-outline mr-2.5 shrink-0"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search procedures, acronyms, or keywords"
            placeholder={dict.searchPlaceholder}
            className="w-full border-0 bg-transparent p-0 text-sm text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-0"
          />
        </form>

        {/* Interactive Category Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          role="tablist"
          aria-label="Procedure categories"
        >
          {PROCEDURE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.key)}
                className={`shrink-0 min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary-container cursor-pointer ${
                  active
                    ? 'bg-light-primary-container text-light-on-primary-container shadow-xs'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Procedure Cards Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((proc) => {
            const pct = getProcedureProgress(
              proc,
              stepIndexByProc,
              checklistByProc
            );
            return (
              <article
                key={proc.id}
                className="bg-light-surface-container-lowest rounded-2xl p-5 border border-light-outline-variant shadow-xs hover:border-light-primary-container/60 transition-colors duration-150 flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-3">
                  <header className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-light-secondary-container text-light-secondary flex items-center justify-center shrink-0">
                      <ProcedureIcon icon={proc.icon} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-title text-base font-semibold text-light-on-surface leading-snug">
                        {proc.title}
                      </h3>
                      <p className="text-xs text-light-on-surface-variant mt-0.5 flex flex-wrap items-center gap-x-1.5">
                        <span className="font-semibold text-light-secondary">
                          {proc.agency}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{proc.readTime}</span>
                        {pct > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-light-primary tabular-nums">
                              {pct}% done
                            </span>
                          </>
                        )}
                      </p>
                    </div>
                  </header>
                  <p className="text-sm text-light-on-surface-variant text-pretty leading-relaxed">
                    {proc.summary}
                  </p>
                </div>

                <footer className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenOfficesForProcedure(proc.id)}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-light-surface-container-low text-light-primary text-xs font-semibold hover:bg-light-surface-container inline-flex items-center justify-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>{dict.findOfficesBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenGuideDetail(proc.id)}
                    className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-light-primary-container text-light-on-primary-container text-xs font-semibold hover:bg-light-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    {dict.viewGuideBtn}
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="bg-light-surface-container-lowest rounded-2xl p-8 border border-light-outline-variant text-center flex flex-col items-center gap-3">
          <SearchX className="w-9 h-9 text-light-outline" aria-hidden="true" />
          <h3 className="font-title text-base font-semibold text-light-on-surface">
            {dict.noMatchesTitle}
          </h3>
          <p className="text-sm text-light-on-surface-variant max-w-sm">
            {dict.noMatchesDesc}
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-light-secondary-container text-light-on-secondary-container text-sm font-semibold hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            {dict.showAllBtn}
          </button>
        </div>
      )}
    </section>
  );
}
