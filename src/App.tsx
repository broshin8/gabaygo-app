import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckSquare,
  Compass,
  Globe,
  GraduationCap,
  MapPin,
  User,
} from 'lucide-react';
import { ChecklistView } from './components/ChecklistView';
import { GuideDetailView } from './components/GuideDetailView';
import { HomeView } from './components/HomeView';
import { AboutModal, DirectionsModal } from './components/Modals';
import { OfficesView } from './components/OfficesView';
import { ProfileView } from './components/ProfileView';
import { ProgressView } from './components/ProgressView';
import { ResourcesView } from './components/ResourcesView';
import { StepGuideView } from './components/StepGuideView';
import { WelcomeScreen } from './components/WelcomeScreen';
import {
  DEFAULT_STATE,
  I18N,
  PROCEDURES,
  REPORTS_STORAGE_KEY,
  STORAGE_KEY,
  getProcedureProgress,
} from './data/gabaygoData';
import {
  AppState,
  CategoryKey,
  FeedbackReport,
  Language,
  Office,
  OfficeFilter,
  TabId,
  TextScale,
} from './types/gabaygo';

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

function persistState(next: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
}

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (isPlainObject(parsed)) {
        const merged: AppState = {
          ...DEFAULT_STATE,
          ...(parsed as Partial<AppState>),
          stepIndexByProc: isPlainObject(parsed.stepIndexByProc)
            ? (parsed.stepIndexByProc as Record<string, number>)
            : DEFAULT_STATE.stepIndexByProc,
          checklistByProc: isPlainObject(parsed.checklistByProc)
            ? (parsed.checklistByProc as Record<string, number[]>)
            : DEFAULT_STATE.checklistByProc,
          completedProcs: Array.isArray(parsed.completedProcs)
            ? parsed.completedProcs.filter((id): id is string => typeof id === 'string')
            : DEFAULT_STATE.completedProcs,
        };
        return merged;
      }
    }
  } catch {
    // ignore storage errors
  }
  return { ...DEFAULT_STATE };
}

function loadReports(): FeedbackReport[] {
  try {
    const raw = localStorage.getItem(REPORTS_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

const NAV_TABS: { id: TabId; label: string; shortLabel: string; Icon: typeof BookOpen }[] = [
  { id: 'home', label: 'Guides', shortLabel: 'Guides', Icon: BookOpen },
  { id: 'progress', label: 'My Progress', shortLabel: 'Progress', Icon: CheckSquare },
  { id: 'offices', label: 'Offices', shortLabel: 'Offices', Icon: MapPin },
  { id: 'resources', label: 'Resources', shortLabel: 'Resources', Icon: Globe },
  { id: 'profile', label: 'Profile', shortLabel: 'Profile', Icon: User },
];

export default function App() {
  const [state, setState] = useState<AppState>(loadInitialState);
  const [showWelcome, setShowWelcome] = useState(true);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [procedureSearch, setProcedureSearch] = useState('');
  const [officeSearch, setOfficeSearch] = useState('');
  const [directionsOffice, setDirectionsOffice] = useState<Office | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [reports, setReports] = useState<FeedbackReport[]>(loadReports);
  const mainScrollRef = useRef<HTMLDivElement>(null);

  const updateState = useCallback((updater: (prev: AppState) => AppState) => {
    setState((prev) => {
      const next = updater(prev);
      if (next !== prev) {
        persistState(next);
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    persistState(state);
  }, [state]);

  useEffect(() => {
    try {
      localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(reports));
    } catch {
      // ignore storage errors
    }
  }, [reports]);

  useEffect(() => {
    document.documentElement.setAttribute('data-text-scale', state.textScale);
  }, [state.textScale]);

  const scrollToTop = () => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const activeProc =
    PROCEDURES.find((p) => p.id === state.activeProcedureId) || PROCEDURES[0];
  const dict = I18N[state.language];

  const startedCount = Array.from(
    new Set([
      ...Object.keys(state.stepIndexByProc),
      ...Object.keys(state.checklistByProc),
    ])
  ).filter((id) => PROCEDURES.some((p) => p.id === id)).length;

  const handleEnterApp = () => {
    setShowWelcome(false);
    updateState((prev) => ({
      ...prev,
      started: true,
      activeTab: 'home',
      subView: null,
    }));
    scrollToTop();
  };

  const handleSwitchTab = (tab: TabId) => {
    setState((prev) => ({ ...prev, activeTab: tab, subView: null }));
    scrollToTop();
  };

  const handleOpenGuideDetail = (procId: string) => {
    setState((prev) => ({
      ...prev,
      activeProcedureId: procId,
      activeTab: 'home',
      subView: 'detail',
    }));
    scrollToTop();
  };

  const handleOpenStepGuide = (procId: string) => {
    updateState((prev) => ({
      ...prev,
      activeProcedureId: procId,
      stepIndexByProc: {
        ...prev.stepIndexByProc,
        [procId]: prev.stepIndexByProc[procId] ?? 0,
      },
      activeTab: 'home',
      subView: 'step',
    }));
    scrollToTop();
  };

  const handleOpenChecklist = (procId: string) => {
    updateState((prev) => ({
      ...prev,
      activeProcedureId: procId,
      checklistByProc: {
        ...prev.checklistByProc,
        [procId]: prev.checklistByProc[procId] ?? [],
      },
      activeTab: 'home',
      subView: 'checklist',
    }));
    scrollToTop();
  };

  const handleOpenOfficesForProcedure = (procId: string) => {
    const proc = PROCEDURES.find((p) => p.id === procId);
    setOfficeSearch(proc ? proc.agency.split(' ')[0] : '');
    updateState((prev) => ({
      ...prev,
      activeTab: 'offices',
      subView: null,
      selectedOfficeId: null,
    }));
    scrollToTop();
  };

  const handleGoBack = () => {
    updateState((prev) => ({
      ...prev,
      subView:
        prev.subView === 'step' || prev.subView === 'checklist'
          ? 'detail'
          : null,
    }));
    scrollToTop();
  };

  const handlePrevStep = () => {
    updateState((prev) => {
      const id = prev.activeProcedureId;
      const cur = prev.stepIndexByProc[id] ?? 0;
      if (cur <= 0) return prev;
      return {
        ...prev,
        stepIndexByProc: { ...prev.stepIndexByProc, [id]: cur - 1 },
      };
    });
  };

  const handleNextStep = () => {
    const proc = activeProc;
    const cur = state.stepIndexByProc[proc.id] ?? 0;
    if (cur < proc.steps.length - 1) {
      updateState((prev) => ({
        ...prev,
        stepIndexByProc: { ...prev.stepIndexByProc, [proc.id]: cur + 1 },
      }));
    } else {
      handleOpenChecklist(proc.id);
    }
  };

  const handleJumpToStep = (idx: number) => {
    updateState((prev) => ({
      ...prev,
      stepIndexByProc: {
        ...prev.stepIndexByProc,
        [prev.activeProcedureId]: idx,
      },
    }));
  };

  const handleToggleChecklistItem = (itemIdx: number) => {
    updateState((prev) => {
      const procId = prev.activeProcedureId;
      const proc = PROCEDURES.find((p) => p.id === procId);
      if (!proc) return prev;

      const currentList = prev.checklistByProc[procId] || [];
      const exists = currentList.includes(itemIdx);
      const nextList = exists
        ? currentList.filter((i) => i !== itemIdx)
        : [...currentList, itemIdx];

      const isComplete = nextList.length === proc.checklist.length;
      const nextCompleted = isComplete
        ? prev.completedProcs.includes(procId)
          ? prev.completedProcs
          : [...prev.completedProcs, procId]
        : prev.completedProcs.filter((id) => id !== procId);

      return {
        ...prev,
        checklistByProc: { ...prev.checklistByProc, [procId]: nextList },
        completedProcs: nextCompleted,
      };
    });
  };

  const handleDeleteProgress = (procId: string) => {
    updateState((prev) => {
      const nextStepIndex = { ...prev.stepIndexByProc };
      const nextChecklist = { ...prev.checklistByProc };
      delete nextStepIndex[procId];
      delete nextChecklist[procId];
      const nextCompleted = prev.completedProcs.filter((id) => id !== procId);

      const remainingIds = Array.from(
        new Set([...Object.keys(nextStepIndex), ...Object.keys(nextChecklist)])
      ).filter((id) => PROCEDURES.some((p) => p.id === id));

      const nextActiveProcedureId =
        prev.activeProcedureId === procId
          ? remainingIds[0] || 'philsys'
          : prev.activeProcedureId;

      return {
        ...prev,
        stepIndexByProc: nextStepIndex,
        checklistByProc: nextChecklist,
        completedProcs: nextCompleted,
        activeProcedureId: nextActiveProcedureId,
      };
    });
  };

  const handleClearAllProgress = () => {
    updateState((prev) => ({
      ...prev,
      stepIndexByProc: {},
      checklistByProc: {},
      completedProcs: [],
      activeProcedureId: 'philsys',
    }));
  };

  const handleSubmitReport = (topic: string, notes: string) => {
    const next: FeedbackReport = {
      id: `${Date.now()}`,
      topic,
      notes,
      createdAt: new Date().toISOString(),
    };
    setReports((prev) => [next, ...prev]);
  };

  const handleResetPrototype = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(REPORTS_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setProcedureSearch('');
    setOfficeSearch('');
    setReports([]);
    const resetState = { ...DEFAULT_STATE };
    persistState(resetState);
    setState(resetState);
    setShowWelcome(true);
    scrollToTop();
  };

  const pageTitle =
    state.subView === 'detail'
      ? 'Guide Details'
      : state.subView === 'step'
      ? 'Interactive Step Guide'
      : state.subView === 'checklist'
      ? 'Requirements Checklist'
      : state.activeTab === 'home'
      ? 'Guides'
      : state.activeTab === 'progress'
      ? 'My Progress'
      : state.activeTab === 'offices'
      ? 'Nearby Offices'
      : state.activeTab === 'resources'
      ? 'Official Resources'
      : 'Profile & Settings';

  const quotaBanner = mapsQuotaExceeded ? (
    <div
      role="alert"
      className="fixed top-0 inset-x-0 z-50 bg-amber-50 border-b border-amber-300 text-amber-950 px-4 py-2 text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm"
    >
      <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700" aria-hidden="true" />
      <span>
        Google Maps demo quota exceeded.{' '}
        <a
          href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold hover:text-amber-900"
        >
          Learn how to resolve quota errors
        </a>
        .
      </span>
    </div>
  ) : null;

  if (showWelcome) {
    return (
      <div
        className={`min-h-[100dvh] w-full bg-light-surface flex flex-col ${
          mapsQuotaExceeded ? 'pt-9' : ''
        }`}
      >
        {quotaBanner}
        <WelcomeScreen onEnter={handleEnterApp} />
      </div>
    );
  }

  return (
    <div
      className={`h-[100dvh] w-full overflow-hidden flex bg-light-surface text-light-on-surface ${
        mapsQuotaExceeded ? 'pt-9' : ''
      }`}
    >
      {quotaBanner}
      {/* Desktop Persistent Sidebar (lg+) */}
      <aside
        aria-label="Primary sidebar navigation"
        className="hidden lg:flex lg:flex-col w-64 shrink-0 bg-light-surface-container-lowest border-r border-light-outline-variant/80 select-none"
      >
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => handleSwitchTab('home')}
          className="h-16 px-5 flex items-center gap-3 border-b border-light-outline-variant/60 text-left hover:bg-light-surface-container-low/50 transition-colors cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-headline text-lg font-bold tracking-tight text-light-primary leading-none">
              GabayGo
            </p>
            <p className="text-[11px] font-medium text-light-on-surface-variant mt-1">
              Philippines
            </p>
          </div>
        </button>

        {/* Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1"
        >
          {NAV_TABS.map(({ id, label, Icon }) => {
            const isActive = state.activeTab === id;
            const count =
              id === 'home'
                ? PROCEDURES.length
                : id === 'progress' && startedCount > 0
                ? startedCount
                : null;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSwitchTab(id)}
                aria-current={isActive && !state.subView ? 'page' : undefined}
                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-3 text-sm transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-light-secondary-container text-light-primary font-semibold'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface font-medium'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                  <span className="truncate">{label}</span>
                </span>
                {count !== null && (
                  <span className="text-xs font-medium text-light-on-surface-variant tabular-nums">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Accessibility Controls & Disclaimer */}
        <div className="p-4 border-t border-light-outline-variant/60 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div
              className="flex items-center gap-0.5 bg-light-surface-container-low p-1 rounded-lg"
              role="group"
              aria-label="Guide language"
            >
              {(['en', 'taglish'] as Language[]).map((lang) => {
                const active = state.language === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() =>
                      setState((prev) => ({ ...prev, language: lang }))
                    }
                    className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-surface-container-lowest text-light-primary shadow-xs'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {lang === 'en' ? 'EN' : 'Taglish'}
                  </button>
                );
              })}
            </div>
            <div
              className="flex items-center gap-0.5 bg-light-surface-container-low p-1 rounded-lg"
              role="group"
              aria-label="Text size"
            >
              {(['sm', 'md', 'lg'] as TextScale[]).map((scale) => {
                const active = state.textScale === scale;
                return (
                  <button
                    key={scale}
                    type="button"
                    onClick={() =>
                      setState((prev) => ({ ...prev, textScale: scale }))
                    }
                    className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-surface-container-lowest text-light-primary shadow-xs'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {scale === 'sm' ? 'S' : scale === 'md' ? 'M' : 'L'}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-light-on-surface-variant flex items-start gap-1.5">
            <GraduationCap
              className="w-3.5 h-3.5 shrink-0 mt-0.5 text-light-secondary"
              aria-hidden="true"
            />
            <span>{dict.disclaimerShort}</span>
          </p>
        </div>
      </aside>

      {/* Main Column (Mobile Header / Desktop Top Bar + Scrollable Content + Mobile/Tablet Bottom Bar) */}
      <div className="flex-1 min-w-0 min-h-0 flex flex-col">
        {/* Top App Bar (native navy header on phone/tablet, crisp light bar on desktop lg+) */}
        <header className="shrink-0 h-14 lg:h-16 px-4 md:px-6 flex items-center justify-between gap-4 bg-light-primary text-light-on-primary lg:bg-light-surface-container-lowest lg:text-light-on-surface lg:border-b lg:border-light-outline-variant/80 shadow-xs lg:shadow-none">
          <div className="flex items-center gap-2.5 min-w-0">
            {state.subView ? (
              <button
                type="button"
                onClick={handleGoBack}
                aria-label="Go back"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 text-white hover:bg-white/25 lg:bg-light-surface-container-low lg:text-light-on-surface lg:hover:bg-light-surface-container transition-colors shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            ) : (
              <div className="lg:hidden w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
            )}

            <div className="min-w-0">
              <h1 className="font-headline text-base md:text-lg font-bold truncate whitespace-nowrap leading-tight">
                {state.subView ? pageTitle : (
                  <>
                    <span className="lg:hidden">GabayGo</span>
                    <span className="hidden lg:inline">{pageTitle}</span>
                  </>
                )}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-semibold text-white/90 lg:text-light-on-surface-variant whitespace-nowrap">
              Philippines
            </span>
          </div>
        </header>

        {/* Compact Educational Micro-Banner (Phone & Tablet; desktop displays it inside sidebar footer) */}
        <div className="lg:hidden shrink-0 bg-light-secondary-container text-light-on-secondary-container px-4 md:px-6 py-1.5 border-b border-light-outline-variant/70 flex items-center gap-2">
          <GraduationCap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <p className="text-[11px] sm:text-xs leading-snug truncate">
            {dict.disclaimerShort}
          </p>
        </div>

        {/* Dedicated Scrollable Main Content Canvas */}
        <main
          ref={mainScrollRef}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain bg-light-surface"
        >
          <div className="w-full max-w-6xl mx-auto pb-6 lg:pb-10">
            {state.subView === 'detail' && (
              <GuideDetailView
                procedure={activeProc}
                progressPct={getProcedureProgress(
                  activeProc,
                  state.stepIndexByProc,
                  state.checklistByProc
                )}
                onStartStepGuide={() => handleOpenStepGuide(activeProc.id)}
                onOpenChecklist={() => handleOpenChecklist(activeProc.id)}
                onFindOffices={() =>
                  handleOpenOfficesForProcedure(activeProc.id)
                }
              />
            )}

            {state.subView === 'step' && (
              <StepGuideView
                procedure={activeProc}
                stepIndex={state.stepIndexByProc[activeProc.id] ?? 0}
                onPrevStep={handlePrevStep}
                onNextStep={handleNextStep}
                onJumpToStep={handleJumpToStep}
                onFindOffices={() =>
                  handleOpenOfficesForProcedure(activeProc.id)
                }
              />
            )}

            {state.subView === 'checklist' && (
              <ChecklistView
                procedure={activeProc}
                checkedIndices={state.checklistByProc[activeProc.id] || []}
                onToggleItem={handleToggleChecklistItem}
                onFindOffices={() =>
                  handleOpenOfficesForProcedure(activeProc.id)
                }
              />
            )}

            {!state.subView && state.activeTab === 'home' && (
              <HomeView
                language={state.language}
                activeProcedureId={state.activeProcedureId}
                stepIndexByProc={state.stepIndexByProc}
                checklistByProc={state.checklistByProc}
                selectedCategory={state.selectedCategory}
                searchQuery={procedureSearch}
                onSearchChange={setProcedureSearch}
                onSelectCategory={(cat: CategoryKey) =>
                  setState((prev) => ({ ...prev, selectedCategory: cat }))
                }
                onResetFilters={() => {
                  setProcedureSearch('');
                  setState((prev) => ({ ...prev, selectedCategory: 'All' }));
                }}
                onResumeActive={() =>
                  handleOpenStepGuide(state.activeProcedureId)
                }
                onOpenOfficesForActive={() =>
                  handleOpenOfficesForProcedure(state.activeProcedureId)
                }
                onOpenGuideDetail={handleOpenGuideDetail}
                onOpenOfficesForProcedure={handleOpenOfficesForProcedure}
              />
            )}

            {!state.subView && state.activeTab === 'offices' && (
              <OfficesView
                selectedCity={state.selectedCity}
                officeFilter={state.officeFilter}
                selectedOfficeId={state.selectedOfficeId}
                searchQuery={officeSearch}
                onCityChange={(city) =>
                  setState((prev) => ({
                    ...prev,
                    selectedCity: city,
                    selectedOfficeId: null,
                  }))
                }
                onFilterChange={(filter: OfficeFilter) =>
                  setState((prev) => ({ ...prev, officeFilter: filter }))
                }
                onSelectOffice={(officeId) =>
                  setState((prev) => ({
                    ...prev,
                    selectedOfficeId: officeId,
                  }))
                }
                onSearchChange={setOfficeSearch}
                onOpenDirections={(office) => setDirectionsOffice(office)}
              />
            )}

            {!state.subView && state.activeTab === 'resources' && (
              <ResourcesView />
            )}

            {!state.subView && state.activeTab === 'progress' && (
              <ProgressView
                stepIndexByProc={state.stepIndexByProc}
                checklistByProc={state.checklistByProc}
                completedProcs={state.completedProcs}
                onResumeGuide={handleOpenStepGuide}
                onOpenChecklist={handleOpenChecklist}
                onDeleteProgress={handleDeleteProgress}
                onClearAllProgress={handleClearAllProgress}
                onBrowseGuides={() => handleSwitchTab('home')}
              />
            )}

            {!state.subView && state.activeTab === 'profile' && (
              <ProfileView
                language={state.language}
                textScale={state.textScale}
                reports={reports}
                onLanguageChange={(lang: Language) =>
                  setState((prev) => ({ ...prev, language: lang }))
                }
                onTextScaleChange={(scale: TextScale) =>
                  setState((prev) => ({ ...prev, textScale: scale }))
                }
                onOpenAbout={() => setAboutOpen(true)}
                onSubmitReport={handleSubmitReport}
                onResetPrototype={handleResetPrototype}
              />
            )}
          </div>
        </main>

        {/* Native Bottom Navigation Bar (Phone & Tablet; hidden on desktop lg+ where sidebar is visible) */}
        <nav
          aria-label="Main navigation"
          className="lg:hidden shrink-0 bg-light-surface-container-lowest/95 backdrop-blur-md border-t border-light-outline-variant/80 px-2 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] grid grid-cols-5 gap-1"
        >
          {NAV_TABS.map(({ id, shortLabel, Icon }) => {
            const isActive = state.activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSwitchTab(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 min-h-[50px] rounded-xl transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-light-primary bg-light-secondary-container/75 font-semibold'
                    : 'text-light-on-surface-variant hover:text-light-on-surface font-medium'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[11px] leading-tight whitespace-nowrap truncate max-w-full px-1">
                  {shortLabel}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Modals */}
      <DirectionsModal
        office={directionsOffice}
        city={state.selectedCity}
        onClose={() => setDirectionsOffice(null)}
      />
      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  );
}
