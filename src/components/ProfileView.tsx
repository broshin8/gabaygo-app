import { FormEvent, useState } from 'react';
import { ChevronRight, Info, User } from 'lucide-react';
import { FeedbackReport, Language, TextScale } from '../types/gabaygo';

interface ProfileViewProps {
  language: Language;
  textScale: TextScale;
  reports: FeedbackReport[];
  onLanguageChange: (lang: Language) => void;
  onTextScaleChange: (scale: TextScale) => void;
  onOpenAbout: () => void;
  onSubmitReport: (topic: string, notes: string) => void;
  onResetPrototype: () => void;
}

export function ProfileView({
  language,
  textScale,
  reports,
  onLanguageChange,
  onTextScaleChange,
  onOpenAbout,
  onSubmitReport,
  onResetPrototype,
}: ProfileViewProps) {
  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedTopic = topic.trim();
    const trimmedNotes = notes.trim();
    if (!trimmedTopic || !trimmedNotes) return;
    onSubmitReport(trimmedTopic, trimmedNotes);
    setTopic('');
    setNotes('');
    setSubmitted(true);
  };

  return (
    <section
      aria-label="Profile and Settings"
      className="p-4 md:p-6 flex flex-col gap-5 animate-view-enter"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Left Column */}
        <div className="md:col-span-6 flex flex-col gap-5">
          {/* Guest Profile Card */}
          <div className="bg-light-surface-container-lowest rounded-2xl p-5 border border-light-outline-variant shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
              <User className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-title text-lg font-bold text-light-on-surface">
                Guest Applicant
              </h2>
              <p className="text-xs sm:text-sm text-light-on-surface-variant">
                Local device progress saved automatically
              </p>
            </div>
          </div>

          {/* Language & Text Size Settings */}
          <div className="bg-light-surface-container-lowest rounded-2xl p-5 border border-light-outline-variant shadow-xs flex flex-col gap-5">
            <h3 className="font-title text-base font-bold text-light-on-surface">
              Preferences &amp; Accessibility
            </h3>

            {/* Language Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-light-on-surface">
                  Guide Language
                </p>
                <p className="text-xs text-light-on-surface-variant">
                  Switch between English and Taglish
                </p>
              </div>
              <div
                className="flex items-center gap-1 bg-light-surface-container-low p-1 rounded-xl"
                role="group"
                aria-label="Guide language"
              >
                {(['en', 'taglish'] as Language[]).map((lang) => {
                  const active = language === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => onLanguageChange(lang)}
                      className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-light-primary-container text-light-on-primary-container shadow-xs'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {lang === 'en' ? 'English' : 'Taglish'}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Text Size Scaler */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-light-outline-variant pt-4">
              <div>
                <p className="text-sm font-semibold text-light-on-surface">
                  Text Size
                </p>
                <p className="text-xs text-light-on-surface-variant">
                  Adjust reading comfort
                </p>
              </div>
              <div
                className="flex items-center gap-1 bg-light-surface-container-low p-1 rounded-xl"
                role="group"
                aria-label="Text size"
              >
                {(
                  [
                    { key: 'sm', label: 'Small' },
                    { key: 'md', label: 'Medium' },
                    { key: 'lg', label: 'Large' },
                  ] as { key: TextScale; label: string }[]
                ).map(({ key, label }) => {
                  const active = textScale === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => onTextScaleChange(key)}
                      className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-light-primary-container text-light-on-primary-container shadow-xs'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Prototype Reset */}
          <button
            type="button"
            onClick={onResetPrototype}
            className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-light-error-container text-light-on-error-container text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
          >
            Reset Prototype &amp; Progress
          </button>
        </div>

        {/* Right Column */}
        <div className="md:col-span-6 flex flex-col gap-5">
          <div className="bg-light-surface-container-lowest rounded-2xl p-5 border border-light-outline-variant shadow-xs flex flex-col gap-4">
            <button
              type="button"
              onClick={onOpenAbout}
              className="w-full min-h-[44px] flex items-center justify-between text-left py-1 hover:opacity-80 transition-opacity cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Info
                  className="w-5 h-5 text-light-primary-container shrink-0"
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-light-on-surface">
                  About GabayGo
                </span>
              </div>
              <ChevronRight
                className="w-5 h-5 text-light-outline shrink-0"
                aria-hidden="true"
              />
            </button>

            <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-3">
              <div>
                <h3 className="font-title text-base font-bold text-light-on-surface">
                  Report Outdated Info
                </h3>
                <p className="text-xs sm:text-sm text-light-on-surface-variant mt-0.5">
                  Spotted a changed agency link or requirement? Let us know.
                </p>
              </div>
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                  type="text"
                  required
                  value={topic}
                  onChange={(e) => {
                    setTopic(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Procedure or agency (e.g. NBI Clearance)"
                  className="w-full min-h-[44px] rounded-xl border border-light-outline-variant bg-light-surface px-3.5 text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-container/20"
                />
                <textarea
                  rows={3}
                  required
                  value={notes}
                  onChange={(e) => {
                    setNotes(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Describe what changed..."
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface p-3.5 text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-container/20"
                />
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-light-primary-container text-light-on-primary-container text-sm font-semibold hover:bg-light-primary transition-colors cursor-pointer"
                >
                  Submit Feedback
                </button>
              </form>
              {submitted && (
                <p className="text-xs font-semibold text-success">
                  Thank you! Your feedback has been recorded for review.
                </p>
              )}
              {reports.length > 0 && (
                <p className="text-xs text-light-on-surface-variant tabular-nums">
                  {reports.length} local feedback{' '}
                  {reports.length === 1 ? 'note' : 'notes'} saved on this device.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
