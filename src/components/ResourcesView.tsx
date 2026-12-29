import { ExternalLink, ShieldCheck } from 'lucide-react';
import { OFFICIAL_RESOURCES } from '../data/gabaygoData';

export function ResourcesView() {
  return (
    <section
      aria-label="Official and Trusted Resources Hub"
      className="p-4 md:p-6 flex flex-col gap-5 animate-view-enter"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Hero Card */}
        <div className="md:col-span-6 bg-light-primary text-light-on-primary rounded-2xl p-6 shadow-sm flex flex-col justify-center gap-2">
          <span className="text-xs font-semibold text-light-on-primary/80">
            Verified .gov.ph Directory
          </span>
          <h2 className="font-headline text-2xl font-bold text-light-on-primary leading-tight">
            Official &amp; Trusted Resources
          </h2>
          <p className="text-sm text-light-on-primary/90 text-pretty leading-relaxed">
            Always transact directly through official Philippine government
            portals and appointment systems.
          </p>
        </div>

        {/* Anti-Fixer Verification Tips */}
        <article className="md:col-span-6 bg-light-surface-container-lowest rounded-2xl p-6 border border-light-outline-variant shadow-xs flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck
              className="w-5 h-5 text-light-primary-container shrink-0"
              aria-hidden="true"
            />
            <h3 className="font-title text-base font-bold text-light-on-surface">
              Anti-Fixer Verification Tips
            </h3>
          </div>
          <ul className="flex flex-col gap-2 text-xs sm:text-sm text-light-on-surface-variant list-disc pl-5 leading-relaxed">
            <li>
              Check that the website ends in{' '}
              <span className="font-mono font-medium text-light-primary">
                .gov.ph
              </span>{' '}
              before entering personal details.
            </li>
            <li>
              Never pay &ldquo;fixers&rdquo; or unauthorized middlemen outside
              official agency cashier windows or authorized payment partners.
            </li>
            <li>
              Official appointments are booked directly by you through agency
              portals—keep your reference number private.
            </li>
          </ul>
        </article>
      </div>

      {/* Categorized Official Portals */}
      <div className="flex flex-col gap-6">
        {OFFICIAL_RESOURCES.map((group) => (
          <div key={group.category} className="flex flex-col gap-3">
            <h3 className="font-title text-base font-bold text-light-primary">
              {group.category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
              {group.items.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-light-surface-container-lowest rounded-2xl p-5 border border-light-outline-variant shadow-xs hover:border-light-primary-container transition-colors duration-150 flex flex-col justify-between gap-2.5"
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-title text-base font-semibold text-light-on-surface">
                        {item.name}
                      </span>
                      <ExternalLink
                        className="w-4 h-4 text-light-primary-container shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs sm:text-sm text-light-on-surface-variant leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs font-mono">
                    <span className="text-light-secondary font-medium">
                      {item.url.replace('https://', '')}
                    </span>
                    <span className="text-light-on-surface-variant tabular-nums">
                      Hotline: {item.hotline}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
