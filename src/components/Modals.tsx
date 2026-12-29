import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { Office } from '../types/gabaygo';

interface DirectionsModalProps {
  office: Office | null;
  city: string;
  onClose: () => void;
}

export function DirectionsModal({
  office,
  city,
  onClose,
}: DirectionsModalProps) {
  useEffect(() => {
    if (!office) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [office, onClose]);

  if (!office) return null;

  const destinationParam = encodeURIComponent(`${office.name} ${office.address}`);
  const placeIdParam = office.placeId
    ? `&destination_place_id=${encodeURIComponent(office.placeId)}`
    : '';
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destinationParam}${placeIdParam}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-surface/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dir-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-light-surface-container-lowest p-6 border border-light-outline-variant shadow-xl text-light-on-surface animate-view-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-3 mb-4">
          <div className="min-w-0">
            <h2
              id="dir-modal-title"
              className="font-title text-lg font-bold text-light-on-surface leading-snug"
            >
              {office.name}
            </h2>
            <p className="text-xs sm:text-sm text-light-on-surface-variant mt-0.5 tabular-nums">
              {office.address}
              {office.distanceKm !== null ? ` (${office.distanceKm} km away)` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        <div className="bg-light-surface-container-low rounded-xl p-4 flex flex-col gap-2 mb-5">
          <p className="text-xs sm:text-sm font-semibold text-light-on-surface">
            Branch Information
          </p>
          <p className="text-xs sm:text-sm text-light-on-surface-variant leading-relaxed">
            Location in {city}. {office.hours}
          </p>
          {office.openNow !== null && (
            <p
              className={`text-xs font-semibold ${
                office.openNow ? 'text-success' : 'text-light-error'
              }`}
            >
              {office.openNow ? 'Currently Open' : 'Currently Closed'}
            </p>
          )}
        </div>

        <footer className="flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-light-surface-container-low text-light-on-surface text-sm font-semibold hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            Close
          </button>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-light-primary-container text-light-on-primary-container text-sm font-semibold hover:bg-light-primary transition-colors"
          >
            <span>Open Directions</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </div>
  );
}

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
}

export function AboutModal({ open, onClose }: AboutModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-surface/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-light-surface-container-lowest p-6 border border-light-outline-variant shadow-xl text-light-on-surface animate-view-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h2
              id="about-modal-title"
              className="font-title text-lg font-bold text-light-primary"
            >
              About GabayGo
            </h2>
            <p className="text-xs sm:text-sm text-light-on-surface-variant">
              Your Guide to Real-Life Essentials
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        <div className="flex flex-col gap-4 mb-5">
          <p className="text-sm text-light-on-surface text-pretty leading-relaxed">
            GabayGo helps first-time Filipino applicants understand government
            transaction workflows, prepare required documents, and find official{' '}
            <span className="font-mono font-medium">.gov.ph</span> portals
            safely.
          </p>
          <div className="bg-light-secondary-container text-light-on-secondary-container rounded-xl p-4">
            <p className="text-xs sm:text-sm text-pretty leading-relaxed">
              <strong className="font-semibold">Educational Disclaimer:</strong>{' '}
              GabayGo is an independent educational guide, not a Philippine
              government agency. It does not process applications, accept
              payments, or issue official IDs or clearances.
            </p>
          </div>
        </div>

        <footer className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-light-primary-container text-light-on-primary-container text-sm font-semibold hover:bg-light-primary transition-colors cursor-pointer"
          >
            Got It
          </button>
        </footer>
      </div>
    </div>
  );
}
