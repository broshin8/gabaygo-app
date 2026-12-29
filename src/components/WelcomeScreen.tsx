import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  Compass,
  Info,
  ListChecks,
  MapPin,
} from 'lucide-react';

interface WelcomeScreenProps {
  onEnter: () => void;
}

const WELCOME_IMAGE_SRC = '/src/assets/images/gabaygo_welcome_1798464447976.jpg';

const TUTORIAL_STEPS = [
  {
    number: '01',
    title: 'Choose a Guide',
    description:
      'Browse 12 Philippine government guides or search by agency like PSA, LTO, NBI, or DFA to see fees, timelines, and requirements.',
    Icon: BookOpen,
  },
  {
    number: '02',
    title: 'Follow Each Step',
    description:
      'Move through the interactive step-by-step guide and open verified official links whenever you need to register or book an appointment.',
    Icon: ListChecks,
  },
  {
    number: '03',
    title: 'Track Requirements',
    description:
      'Check off documents as you prepare them. Progress saves automatically on this device without logging in, and you can edit or delete it in My Progress.',
    Icon: CheckSquare,
  },
  {
    number: '04',
    title: 'Find Nearby Offices',
    description:
      'Pick a city, search an agency, or tap Use GPS on the interactive map to locate real branches and open directions in Google Maps.',
    Icon: MapPin,
  },
];

export function WelcomeScreen({ onEnter }: WelcomeScreenProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      aria-label="Welcome to GabayGo"
      className="flex-1 flex flex-col min-h-[100dvh] bg-light-surface px-5 py-5 sm:px-8 sm:py-6 lg:px-12 lg:py-8 pb-[max(2rem,env(safe-area-inset-bottom))]"
    >
      {/* Top Brand Header */}
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-light-primary flex items-center justify-center shadow-xs shrink-0">
            <Compass className="w-5 h-5 text-light-on-primary" aria-hidden="true" />
          </div>
          <h1 className="font-headline text-xl sm:text-2xl font-bold tracking-tight text-light-primary">
            GabayGo
          </h1>
        </div>
        <span className="text-xs font-semibold text-light-on-surface-variant whitespace-nowrap shrink-0">
          Philippines
        </span>
      </header>

      {/* Main Content */}
      <div className="w-full max-w-6xl mx-auto flex flex-col gap-10 lg:gap-14 py-8 sm:py-10 lg:py-12 my-auto">
        {/* Hero Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Copy + Actions Column */}
          <div className="md:col-span-6 flex flex-col gap-5">
            <div className="flex flex-col gap-3">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.12] tracking-tight text-light-on-surface text-balance">
                Your Guide to Real-Life Essentials.
              </h2>
              <p className="font-body text-base lg:text-lg text-light-on-surface-variant text-pretty leading-relaxed max-w-lg">
                Learn the steps. Prepare with confidence. Move forward.
              </p>
            </div>

            {/* Educational Disclaimer */}
            <div className="bg-light-secondary-container/70 border border-light-outline-variant rounded-2xl p-4 flex items-start gap-3 max-w-lg">
              <Info
                className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="font-body text-xs leading-relaxed text-light-on-secondary-container text-pretty">
                <strong className="font-semibold">Educational Guide Only:</strong> GabayGo is not
                an official Philippine government agency. It does not process applications, accept
                payments, or issue official documents.
              </p>
            </div>

            {/* Primary Actions (visible right in the hero on all screens) */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <button
                type="button"
                onClick={onEnter}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-xl bg-light-primary-container text-light-on-primary-container text-sm font-semibold shadow-sm hover:bg-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onEnter}
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-xl bg-light-surface-container-lowest text-light-primary border border-light-outline-variant text-sm font-semibold hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 cursor-pointer"
              >
                Continue as Guest
              </button>
            </div>
          </div>

          {/* Illustration Card */}
          <div className="md:col-span-6 w-full bg-light-surface-container-lowest rounded-3xl border border-light-outline-variant p-3 shadow-sm overflow-hidden">
            <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden bg-light-secondary-container/40">
              {imgFailed ? (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center">
                  <Compass className="w-10 h-10 text-light-primary" aria-hidden="true" />
                  <p className="font-title text-sm font-semibold text-light-primary">
                    First-Time Filipino Applicant Guide
                  </p>
                </div>
              ) : (
                <img
                  src={WELCOME_IMAGE_SRC}
                  alt="First-time Filipino applicant preparing civic documents and checklists with GabayGo"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-top"
                />
              )}
            </div>
            <div className="pt-3 pb-1 px-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-light-on-surface min-w-0">
                <CheckSquare
                  className="w-4 h-4 text-light-primary-container shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">12 Verified Guides &amp; Checklists</span>
              </div>
              <span className="text-xs font-semibold text-light-secondary whitespace-nowrap shrink-0">
                Free Guide
              </span>
            </div>
          </div>
        </div>

        {/* How to Use Tutorial */}
        <section
          aria-labelledby="how-to-use-heading"
          className="border-t border-light-outline-variant/80 pt-8 lg:pt-10 flex flex-col gap-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3
                id="how-to-use-heading"
                className="font-headline text-xl sm:text-2xl font-bold tracking-tight text-light-on-surface"
              >
                How to Use GabayGo
              </h3>
              <p className="text-sm text-light-on-surface-variant mt-1">
                Prepare with confidence in four simple steps before your office visit.
              </p>
            </div>
            <span className="text-xs font-medium text-light-on-surface-variant">
              Tip: Switch between English and Taglish anytime in Profile or the sidebar.
            </span>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TUTORIAL_STEPS.map(({ number, title, description, Icon }) => (
              <li
                key={number}
                className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-5 shadow-xs flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-light-secondary tabular-nums">
                    Step {number}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h4 className="font-title text-sm sm:text-base font-bold text-light-on-surface">
                    {title}
                  </h4>
                  <p className="text-xs sm:text-sm text-light-on-surface-variant leading-relaxed">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-light-surface-container-low rounded-2xl border border-light-outline-variant/80 px-5 py-4">
            <p className="text-xs sm:text-sm text-light-on-surface-variant leading-relaxed">
              Ready to begin? No account is required—everything you check off stays saved on this device.
            </p>
            <button
              type="button"
              onClick={onEnter}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-light-primary text-light-on-primary text-xs sm:text-sm font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Open Guides</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </section>
  );
}
