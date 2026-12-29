export type ProcedureIconKey =
  | 'badge'
  | 'directions_car'
  | 'autorenew'
  | 'verified_user'
  | 'flight_takeoff'
  | 'local_police'
  | 'description'
  | 'how_to_vote'
  | 'health_and_safety'
  | 'account_balance'
  | 'receipt_long'
  | 'home_work';

export type CategoryKey =
  | 'All'
  | 'Identity & Civil'
  | 'Clearances'
  | 'Taxes & Benefits'
  | 'Driving';

export type TabId = 'home' | 'progress' | 'offices' | 'resources' | 'profile';
export type SubViewId = 'detail' | 'step' | 'checklist' | null;
export type Language = 'en' | 'taglish';
export type TextScale = 'sm' | 'md' | 'lg';
export type OfficeFilter = 'All Branches' | 'Open Now' | '< 3 km' | 'Mall Desks';

export interface StepLink {
  label: string;
  url: string;
}

export interface ProcedureStep {
  phase: string;
  title: string;
  text: string;
  tip: string;
  links?: StepLink[];
}

export interface Procedure {
  id: string;
  title: string;
  agency: string;
  category: Exclude<CategoryKey, 'All'>;
  icon: ProcedureIconKey;
  readTime: string;
  verifiedDate: string;
  summary: string;
  portalUrl: string;
  portalLabel: string;
  steps: ProcedureStep[];
  checklist: string[];
}

export interface Office {
  id: string;
  placeId?: string;
  name: string;
  agency: string;
  distanceKm: number | null;
  address: string;
  hours: string;
  openNow: boolean | null;
  mallDesk: boolean;
  services: string[];
  url: string;
  googleMapsUri?: string;
  lat: number;
  lng: number;
}

export interface ResourceItem {
  name: string;
  url: string;
  desc: string;
  hotline: string;
}

export interface ResourceGroup {
  category: string;
  items: ResourceItem[];
}

export interface FeedbackReport {
  id: string;
  topic: string;
  notes: string;
  createdAt: string;
}

export interface AppState {
  started: boolean;
  activeTab: TabId;
  subView: SubViewId;
  activeProcedureId: string;
  stepIndexByProc: Record<string, number>;
  checklistByProc: Record<string, number[]>;
  completedProcs: string[];
  selectedCategory: CategoryKey;
  selectedCity: string;
  officeFilter: OfficeFilter;
  selectedOfficeId: string | null;
  language: Language;
  textScale: TextScale;
}
