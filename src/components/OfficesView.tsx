import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  AlertCircle,
  Crosshair,
  ExternalLink,
  Loader2,
  MapPin,
  Search,
} from 'lucide-react';
import {
  CITY_CENTERS,
  OFFICE_FILTERS,
  PHILIPPINE_CITIES,
} from '../data/gabaygoData';
import { Office, OfficeFilter } from '../types/gabaygo';

interface OfficesViewProps {
  selectedCity: string;
  officeFilter: OfficeFilter;
  selectedOfficeId: string | null;
  searchQuery: string;
  onCityChange: (city: string) => void;
  onFilterChange: (filter: OfficeFilter) => void;
  onSelectOffice: (officeId: string | null) => void;
  onSearchChange: (q: string) => void;
  onOpenDirections: (office: Office) => void;
}

const AGENCY_QUICK_QUERIES = [
  'All Offices',
  'PSA PhilSys',
  'LTO',
  'NBI',
  'DFA',
  'SSS',
  'BIR',
  'PhilHealth',
  'Pag-IBIG',
  'PNP',
  'COMELEC',
];

function computeDistanceKm(
  aLat: number,
  aLng: number,
  bLat: number,
  bLng: number
): number {
  const R = 6371;
  const dLat = ((bLat - aLat) * Math.PI) / 180;
  const dLng = ((bLng - aLng) * Math.PI) / 180;
  const lat1 = (aLat * Math.PI) / 180;
  const lat2 = (bLat * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLng / 2) * Math.sin(dLng / 2) * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
  return Math.round(R * c * 10) / 10;
}

function isQuotaError(err: unknown): boolean {
  const msg = String(err ?? '').toUpperCase();
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QUOTA') ||
    msg.includes('429')
  );
}

interface OfficeMarkerItemProps {
  office: Office;
  selected: boolean;
  onSelect: () => void;
  onOpenDirections: (office: Office) => void;
}

function OfficeMarkerItem({
  office,
  selected,
  onSelect,
  onOpenDirections,
}: OfficeMarkerItemProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: office.lat, lng: office.lng }}
        title={office.name}
        zIndex={selected ? 50 : 10}
        onClick={onSelect}
      >
        <Pin
          background={selected ? '#1E3A8A' : '#2563EB'}
          borderColor={selected ? '#0F172A' : '#FFFFFF'}
          glyphColor="#FFFFFF"
          scale={selected ? 1.2 : 1.0}
        />
      </AdvancedMarker>
      {selected && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => onSelect()}
        >
          <div className="p-1 text-light-on-surface flex flex-col gap-1.5">
            <p className="text-sm font-bold leading-snug text-light-primary">
              {office.name}
            </p>
            <p className="text-xs text-light-on-surface-variant leading-snug">
              {office.address}
            </p>
            {office.openNow !== null && (
              <p
                className={`text-xs font-semibold ${
                  office.openNow ? 'text-success' : 'text-light-error'
                }`}
              >
                {office.openNow ? 'Open Now' : 'Closed'}
              </p>
            )}
            <button
              type="button"
              onClick={() => onOpenDirections(office)}
              className="mt-1 inline-flex items-center justify-center min-h-[34px] px-3 py-1.5 rounded-lg bg-light-primary-container text-white text-xs font-semibold hover:bg-light-primary transition-colors cursor-pointer"
            >
              Get Directions
            </button>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface PlacesSearchControllerProps {
  queryText: string;
  city: string;
  centerLat: number;
  centerLng: number;
  userLat: number | null;
  userLng: number | null;
  selectedOffice: Office | null;
  onResults: (offices: Office[]) => void;
  onLoading: (loading: boolean) => void;
  onError: (msg: string | null) => void;
}

function PlacesSearchController({
  queryText,
  city,
  centerLat,
  centerLng,
  userLat,
  userLng,
  selectedOffice,
  onResults,
  onLoading,
  onError,
}: PlacesSearchControllerProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const coreLib = useMapsLibrary('core');

  const onResultsRef = useRef(onResults);
  const onLoadingRef = useRef(onLoading);
  const onErrorRef = useRef(onError);
  onResultsRef.current = onResults;
  onLoadingRef.current = onLoading;
  onErrorRef.current = onError;

  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);

  const originLat = userLat ?? centerLat;
  const originLng = userLng ?? centerLng;

  const requestKey = `${city}|${queryText}|${centerLat.toFixed(4)},${centerLng.toFixed(4)}`;

  useEffect(() => {
    if (!placesLib || !coreLib || !map) return;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;

    const runSearch = async () => {
      onLoadingRef.current(true);
      onErrorRef.current(null);

      try {
        const searchTerm =
          queryText.trim() && queryText.trim() !== 'All Offices'
            ? `${queryText.trim()} office in ${city}, Philippines`
            : `Philippine government office PSA LTO NBI DFA in ${city}`;

        const request = {
          textQuery: searchTerm,
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'regularOpeningHours',
            'businessStatus',
            'googleMapsURI',
            'websiteURI',
          ],
          locationBias: {
            center: { lat: centerLat, lng: centerLng },
            radius: 12000,
          },
          maxResultCount: 10,
          language: 'en',
          region: 'PH',
        };

        const response = await placesLib.Place.searchByText(request);
        if (cancelled) return;

        lastFetchedKeyRef.current = requestKey;
        const places = response?.places ?? [];
        const mapped: Office[] = [];
        const bounds = new coreLib.LatLngBounds();

        for (const place of places) {
          const loc = place.location;
          if (!loc) continue;
          const lat = typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat);
          const lng = typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng);
          if (Number.isNaN(lat) || Number.isNaN(lng)) continue;

          const name = place.displayName || 'Government Office';
          const address = place.formattedAddress || `${city}, Philippines`;
          const lowerName = name.toLowerCase();
          const mallDesk =
            lowerName.includes('mall') ||
            lowerName.includes('robinsons') ||
            lowerName.includes('sm ') ||
            lowerName.includes('ayala');

          let inferredAgency = 'GOV';
          if (lowerName.includes('psa') || lowerName.includes('philsys') || lowerName.includes('statistics')) {
            inferredAgency = 'PSA';
          } else if (lowerName.includes('lto') || lowerName.includes('transportation')) {
            inferredAgency = 'LTO';
          } else if (lowerName.includes('nbi') || lowerName.includes('investigation')) {
            inferredAgency = 'NBI';
          } else if (lowerName.includes('dfa') || lowerName.includes('foreign affairs') || lowerName.includes('passport')) {
            inferredAgency = 'DFA';
          } else if (lowerName.includes('sss') || lowerName.includes('social security')) {
            inferredAgency = 'SSS';
          } else if (lowerName.includes('bir') || lowerName.includes('internal revenue')) {
            inferredAgency = 'BIR';
          } else if (lowerName.includes('philhealth') || lowerName.includes('health insurance')) {
            inferredAgency = 'PhilHealth';
          } else if (lowerName.includes('pag-ibig') || lowerName.includes('hdmf')) {
            inferredAgency = 'Pag-IBIG';
          } else if (lowerName.includes('pnp') || lowerName.includes('police')) {
            inferredAgency = 'PNP';
          } else if (lowerName.includes('comelec') || lowerName.includes('election')) {
            inferredAgency = 'COMELEC';
          }

          let openNow: boolean | null = null;
          let hours = 'Check official portal or Google Maps for hours';
          if (place.regularOpeningHours) {
            const weekdayDescs = place.regularOpeningHours.weekdayDescriptions;
            if (weekdayDescs && weekdayDescs.length > 0) {
              hours = weekdayDescs[0];
            }
            if (typeof place.isOpen === 'function') {
              try {
                // Note: skip extra call if weekdayDescriptions missing; fallback cleanly
                const openStatus = await place.isOpen();
                if (typeof openStatus === 'boolean') {
                  openNow = openStatus;
                }
              } catch {
                // ignore if isOpen fails
              }
            }
          }

          const distKm = computeDistanceKm(originLat, originLng, lat, lng);
          const mapsUri =
            place.googleMapsURI ||
            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${name} ${address}`
            )}`;

          mapped.push({
            id: place.id || `${lat}-${lng}`,
            placeId: place.id || undefined,
            name,
            agency: inferredAgency,
            distanceKm: distKm,
            address,
            hours,
            openNow,
            mallDesk,
            services: [inferredAgency === 'GOV' ? 'Government Services' : `${inferredAgency} Services`],
            url: place.websiteURI || mapsUri,
            googleMapsUri: mapsUri,
            lat,
            lng,
          });

          bounds.extend({ lat, lng });
        }

        mapped.sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));
        onResultsRef.current(mapped);

        if (mapped.length > 0) {
          map.fitBounds(bounds, 48);
        } else {
          map.panTo({ lat: centerLat, lng: centerLng });
          map.setZoom(13);
        }
      } catch (err) {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          onErrorRef.current(
            'Map search quota reached right now. You can still open locations directly in Google Maps.'
          );
        } else {
          console.error('Places search error:', err);
          onErrorRef.current(
            'Unable to load live office branches. Please try again or check your connection.'
          );
        }
        onResultsRef.current([]);
      } finally {
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        if (!cancelled) {
          onLoadingRef.current(false);
        }
      }
    };

    if (inFlightRef.current?.key !== requestKey) {
      const promise = runSearch();
      inFlightRef.current = { key: requestKey, promise };
    }

    return () => {
      cancelled = true;
    };
  }, [placesLib, coreLib, map, requestKey, city, queryText, centerLat, centerLng, originLat, originLng]);

  // Pan smoothly to selected office when user clicks a card
  useEffect(() => {
    if (!map || !selectedOffice) return;
    map.panTo({ lat: selectedOffice.lat, lng: selectedOffice.lng });
  }, [map, selectedOffice]);

  return null;
}

export function OfficesView({
  selectedCity,
  officeFilter,
  selectedOfficeId,
  searchQuery,
  onCityChange,
  onFilterChange,
  onSelectOffice,
  onSearchChange,
  onOpenDirections,
}: OfficesViewProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [submittedQuery, setSubmittedQuery] = useState(searchQuery.trim());
  const [offices, setOffices] = useState<Office[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locationStatus, setLocationStatus] = useState(
    `Showing live offices around ${selectedCity}.`
  );

  // Sync submittedQuery when navigated from a procedure card's "Find Offices" button
  useEffect(() => {
    if (searchQuery.trim() && searchQuery.trim() !== submittedQuery) {
      setSubmittedQuery(searchQuery.trim());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const cityCenter =
    CITY_CENTERS[selectedCity] || CITY_CENTERS['Quezon City'];

  const handleCitySelect = (city: string) => {
    setLocationStatus(`Showing live offices around ${city}.`);
    setUserCoords(null);
    onCityChange(city);
  };

  const handleRequestGps = () => {
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      setLocationStatus('Requesting GPS permission...');
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserCoords({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
          setLocationStatus(
            `GPS active — distances measured from your current location near ${selectedCity}.`
          );
        },
        () => {
          setLocationStatus(
            `GPS unavailable or denied — using ${selectedCity} city center.`
          );
        },
        { timeout: 5000 }
      );
    } else {
      setLocationStatus(`Showing live offices around ${selectedCity}.`);
    }
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSelectOffice(null);
    setSubmittedQuery(searchQuery.trim());
  };

  const handleQuickAgencyClick = (agencyLabel: string) => {
    onSelectOffice(null);
    const next = agencyLabel === 'All Offices' ? '' : agencyLabel;
    onSearchChange(next);
    setSubmittedQuery(next);
  };

  const handleResults = useCallback((results: Office[]) => {
    setOffices(results);
  }, []);

  const filteredOffices = useMemo(() => {
    return offices
      .map((o) => {
        if (!userCoords) return o;
        return {
          ...o,
          distanceKm: computeDistanceKm(
            userCoords.lat,
            userCoords.lng,
            o.lat,
            o.lng
          ),
        };
      })
      .filter((o) => {
        if (officeFilter === 'Open Now' && o.openNow !== true) return false;
        if (
          officeFilter === '< 3 km' &&
          (o.distanceKm === null || o.distanceKm >= 3)
        ) {
          return false;
        }
        if (officeFilter === 'Mall Desks' && !o.mallDesk) return false;
        return true;
      });
  }, [offices, officeFilter, userCoords]);

  const selectedOffice = useMemo(
    () => filteredOffices.find((o) => o.id === selectedOfficeId) || null,
    [filteredOffices, selectedOfficeId]
  );

  return (
    <section
      aria-label="Nearby Offices and Locations"
      className="p-4 md:p-6 flex flex-col gap-5 animate-view-enter"
    >
      {/* Controls & Search Row */}
      <div className="bg-light-surface-container-lowest rounded-2xl p-5 border border-light-outline-variant shadow-xs flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-headline text-xl font-bold text-light-on-surface">
              Nearby Offices
            </h2>
            <p className="text-xs sm:text-sm text-light-on-surface-variant mt-0.5">
              {locationStatus}
            </p>
          </div>
          <button
            type="button"
            onClick={handleRequestGps}
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-light-secondary-container text-light-on-secondary-container text-xs font-semibold hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Crosshair className="w-4 h-4" aria-hidden="true" />
            <span>Use GPS</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4 flex flex-col gap-1">
            <label
              htmlFor="city-selector"
              className="text-xs font-semibold text-light-on-surface-variant"
            >
              Philippine City
            </label>
            <select
              id="city-selector"
              value={selectedCity}
              onChange={(e) => handleCitySelect(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-light-outline-variant bg-light-surface text-light-on-surface text-sm px-3.5 focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-container/20 cursor-pointer"
            >
              {PHILIPPINE_CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-8 flex flex-col gap-1">
            <label
              htmlFor="office-search-input"
              className="text-xs font-semibold text-light-on-surface-variant"
            >
              Search Agency or Branch
            </label>
            <form
              role="search"
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2"
            >
              <div className="flex-1 flex items-center bg-light-surface border border-light-outline-variant rounded-xl px-3.5 min-h-[44px] focus-within:border-light-primary-container focus-within:ring-2 focus-within:ring-light-primary-container/15">
                <Search
                  className="w-4 h-4 text-light-outline mr-2 shrink-0"
                  aria-hidden="true"
                />
                <input
                  id="office-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="e.g. PSA, LTO, NBI, DFA, SSS, BIR..."
                  className="w-full border-0 bg-transparent p-0 text-sm text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-0"
                />
              </div>
              <button
                type="submit"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-light-primary-container text-light-on-primary-container text-xs font-semibold hover:bg-light-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Quick Agency Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {AGENCY_QUICK_QUERIES.map((label) => {
            const active =
              (label === 'All Offices' && !submittedQuery) ||
              (label !== 'All Offices' &&
                submittedQuery.toLowerCase() === label.toLowerCase());
            return (
              <button
                key={label}
                type="button"
                onClick={() => handleQuickAgencyClick(label)}
                className={`shrink-0 min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Map + Filter/List Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Live Interactive Google Map */}
        <div className="lg:col-span-7 lg:sticky lg:top-4 bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-xs overflow-hidden">
          <div className="px-4 py-3 border-b border-light-outline-variant flex items-center justify-between gap-2 bg-light-surface-container-low">
            <span className="text-xs sm:text-sm font-semibold text-light-on-surface truncate">
              {selectedCity} Interactive Map
            </span>
            <span className="text-xs font-medium text-light-secondary flex items-center gap-1.5 shrink-0">
              {loading && (
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              )}
              <span>
                {loading
                  ? 'Searching...'
                  : `${filteredOffices.length} ${
                      filteredOffices.length === 1 ? 'branch' : 'branches'
                    }`}
              </span>
            </span>
          </div>

          <div className="relative w-full h-[360px] lg:h-[520px] bg-light-secondary-container/30">
            {apiKey ? (
              <APIProvider
                apiKey={apiKey}
                language="en"
                region="PH"
                libraries={['places', 'marker']}
              >
                <GoogleMap
                  mapId="DEMO_MAP_ID"
                  defaultCenter={userCoords ?? cityCenter}
                  defaultZoom={13}
                  gestureHandling="greedy"
                  mapTypeControl={false}
                  streetViewControl={false}
                  fullscreenControl={true}
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  className="w-full h-full"
                  style={{ width: '100%', height: '100%' }}
                >
                  <PlacesSearchController
                    queryText={submittedQuery}
                    city={selectedCity}
                    centerLat={userCoords?.lat ?? cityCenter.lat}
                    centerLng={userCoords?.lng ?? cityCenter.lng}
                    userLat={userCoords?.lat ?? null}
                    userLng={userCoords?.lng ?? null}
                    selectedOffice={selectedOffice}
                    onResults={handleResults}
                    onLoading={setLoading}
                    onError={setErrorMsg}
                  />

                  {/* User GPS Position */}
                  {userCoords && (
                    <AdvancedMarker position={userCoords} title="Your location" zIndex={100}>
                      <div className="w-4 h-4 rounded-full bg-light-primary border-2 border-white shadow-md ring-4 ring-light-primary-container/30" />
                    </AdvancedMarker>
                  )}

                  {/* Live Office Pins */}
                  {filteredOffices.map((o) => (
                    <OfficeMarkerItem
                      key={o.id}
                      office={o}
                      selected={selectedOfficeId === o.id}
                      onSelect={() =>
                        onSelectOffice(selectedOfficeId === o.id ? null : o.id)
                      }
                      onOpenDirections={onOpenDirections}
                    />
                  ))}
                </GoogleMap>
              </APIProvider>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-3">
                <MapPin
                  className="w-9 h-9 text-light-primary"
                  aria-hidden="true"
                />
                <p className="text-sm font-semibold text-light-on-surface">
                  Google Maps key not configured yet
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${submittedQuery || 'Philippine government office'} ${selectedCity}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-light-primary-container text-white text-xs font-semibold hover:bg-light-primary"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Filters & Office Cards List */}
        <div className="lg:col-span-5 flex flex-col gap-3.5">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {OFFICE_FILTERS.map((f) => {
              const active = officeFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => onFilterChange(f)}
                  className={`shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-light-primary-container text-light-on-primary-container'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>

          {errorMsg && (
            <div className="bg-warning-container text-on-warning-container rounded-2xl p-4 flex items-start gap-2.5 text-xs sm:text-sm">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <p>{errorMsg}</p>
            </div>
          )}

          {loading ? (
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-light-surface-container-lowest rounded-2xl p-5 border border-light-outline-variant animate-pulse flex flex-col gap-2.5"
                >
                  <div className="h-3 w-20 bg-light-surface-container rounded" />
                  <div className="h-5 w-3/4 bg-light-surface-container rounded" />
                  <div className="h-3 w-full bg-light-surface-container-low rounded" />
                </div>
              ))}
            </div>
          ) : filteredOffices.length === 0 ? (
            <div className="bg-light-surface-container-lowest rounded-2xl p-6 border border-light-outline-variant text-center text-sm text-light-on-surface-variant flex flex-col items-center gap-2">
              <p>No branches match your current filter.</p>
              {officeFilter !== 'All Branches' && (
                <button
                  type="button"
                  onClick={() => onFilterChange('All Branches')}
                  className="min-h-[40px] px-4 py-1.5 rounded-xl bg-light-secondary-container text-light-on-secondary-container text-xs font-semibold cursor-pointer"
                >
                  Show All Branches
                </button>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filteredOffices.map((o) => {
                const isSelected = selectedOfficeId === o.id;
                return (
                  <article
                    key={o.id}
                    onClick={() => onSelectOffice(o.id)}
                    className={`bg-light-surface-container-lowest rounded-2xl p-4 sm:p-5 border shadow-xs flex flex-col gap-2.5 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-light-primary-container ring-2 ring-light-primary-container/20'
                        : 'border-light-outline-variant hover:border-light-primary-container/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs mb-1">
                          <span className="font-bold text-light-secondary">
                            {o.agency}
                          </span>
                          {o.openNow !== null && (
                            <>
                              <span
                                aria-hidden="true"
                                className="text-light-outline"
                              >
                                ·
                              </span>
                              <span
                                className={`font-semibold ${
                                  o.openNow ? 'text-success' : 'text-light-error'
                                }`}
                              >
                                {o.openNow ? 'Open Now' : 'Closed'}
                              </span>
                            </>
                          )}
                          {o.mallDesk && (
                            <>
                              <span
                                aria-hidden="true"
                                className="text-light-outline"
                              >
                                ·
                              </span>
                              <span className="text-light-on-surface-variant">
                                Mall Desk
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="font-title text-sm sm:text-base font-semibold text-light-on-surface leading-snug">
                          {o.name}
                        </h3>
                      </div>
                      {o.distanceKm !== null && (
                        <span className="text-xs font-semibold text-light-primary tabular-nums shrink-0 pt-0.5">
                          {o.distanceKm} km
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-0.5 text-xs text-light-on-surface-variant">
                      <p>{o.address}</p>
                      <p>{o.hours}</p>
                    </div>

                    <div
                      className="flex items-center gap-2 pt-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={o.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[42px] px-3.5 py-2 rounded-xl bg-light-surface-container-low text-light-primary text-xs font-semibold hover:bg-light-surface-container inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Details</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onOpenDirections(o)}
                        className="flex-1 min-h-[42px] px-4 py-2 rounded-xl bg-light-primary-container text-light-on-primary-container text-xs font-semibold hover:bg-light-primary transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Get Directions
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
