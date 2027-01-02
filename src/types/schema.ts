export type EraId = 'era1' | 'era2' | 'era3' | 'era4' | 'era5' | 'era6' | 'era7';
export type TaxonomyEra = '30K-Heresy' | '30K-Scouring' | 'M41-PreRift' | 'M42-Indomitus';
export type BookTier = 'Essential' | 'Evergreen' | 'Cult' | 'Standard' | 'Skip';
export type EraScope = '40k' | '30k';
export type SubEra30kId = 'crusade' | 'early_heresy' | 'mid_heresy' | 'siege' | 'scouring';
export type TabId = 'start' | 'primer' | 'tiers' | 'map' | 'shifts' | 'graph' | 'table';
export type FormatType = 'Novel' | 'Anthology' | 'Novella' | 'Short Story';
export type TrackId = 'core' | 'inquisition' | 'military' | 'chaos' | 'xenos';
export type GwStatus = 'current' | 'revised' | 'legacy' | 'pre-retcon';
export type LoreRole = 'core' | 'entry' | 'standalone' | 'pre-retcon';
export type ScopeMode = 'essential' | 'core' | 'all';
export type WorldStateType = 'intact' | 'bombed' | 'shattered_asteroids' | 'warp_swallowed';

export interface Era {
  id: EraId;
  short: string;
  name: string;
  range: string;
  subtitle: string;
}

export interface Track {
  id: TrackId;
  name: string;
  shortName?: string;
  color: string;
  description?: string;
}

export interface Book {
  id: string;
  order: number;
  era: EraId;
  track: TrackId;
  format: FormatType;
  title: string;
  series: string;
  author: string;
  pubYear: string;
  pubYearNum?: number;
  editionNote?: string;
  inUniverseDate: string;
  factions: string[];
  keyEvent: string;
  synopsis: string;
  loreSignificance: string;
  entryPoint?: boolean;
  coreSpine?: boolean;
  loreRole?: LoreRole[];
  gwStatus?: GwStatus;
  scope?: string;
  entryStatus?: string;
  availability?: string;
  audiobook?: boolean;
  audioNarrator?: string;
  preBlackLibrary?: boolean;
  /** Orthogonal era taxonomy (non-colliding with Book.era foreign key 'era1'..'era7') */
  taxonomyEra?: TaxonomyEra;
  tier?: BookTier;
  gateway?: boolean;
  povFactions?: string[];
  antagonists?: string[];
  vibeTags?: string[];
  loreImpact?: string;
  hook?: string;
  mapAnchors?: string[];
  locationType?: 'planet' | 'fleet' | 'warp_rift' | 'multi_sector';
  eraRank?: number;
  slug?: string;
  badges?: string[];
  [key: string]: unknown;
}

export interface Edge {
  from: string;
  to: string;
  type: string;
  label?: string;
  weight?: 'hard_prereq' | 'soft_context';
  chronologyConfidence?: 'fixed' | 'overlapping' | 'approximate';
  spoilerSafeRationale: string;
  spoilerRationale?: string;
  [key: string]: unknown;
}

export interface Omnibus {
  id: string;
  title: string;
  subtitle?: string;
  author?: string;
  pubYear?: string;
  pubYearNum?: number;
  editionNote?: string;
  pages?: number;
  isbn?: string;
  status?: string;
  bookIds: string[];
  extraContents?: string;
  era?: EraId;
  preBlackLibrary?: boolean;
  [key: string]: unknown;
}

export interface ReadingPath {
  id: string;
  name: string;
  zhName?: string;
  author?: string;
  ratingSource?: string;
  badge?: string;
  zhBadge?: string;
  desc?: string;
  zhDesc?: string;
  books: string[];
  [key: string]: unknown;
}

export interface AuthorLane {
  id?: string;
  authorName: string;
  laneTitle: string;
  zhLaneTitle: string;
  focusNote: string;
  zhFocusNote: string;
  eraStrength: string;
  zhEraStrength: string;
  status: 'active' | 'legacy';
  tier?: 'core_pillar' | 'modern_regular' | 'specialized_contributor';
  allowZeroIn40kCatalog?: boolean;
  specialties?: string[];
  [key: string]: unknown;
}

export interface M42CoreSpineStep {
  step: number;
  bookId: string;
  roleNote: string;
  zhRoleNote: string;
}

export interface ParallelTrackEntry {
  bookId: string;
  anchorBookId: string;
  timing: string;
  zhTiming: string;
  note: string;
  zhNote: string;
}

export interface ParallelTrack {
  id: string;
  shortLabel: string;
  zhShortLabel: string;
  title: string;
  zhTitle: string;
  accent: string;
  entries: ParallelTrackEntry[];
}

export interface FactionGuide {
  id: string;
  name: string;
  cat?: string;
  [key: string]: unknown;
}

export interface TierEntry {
  id: string;
  kind: 'book' | 'omni';
  tier: 'S' | 'A+' | 'A' | 'B+' | 'B';
  note?: string;
  [key: string]: unknown;
}

export interface GalaxyVisualState {
  fromEra?: EraId;
  upToEra?: EraId;
  state: WorldStateType;
  label: string;
  zhLabel: string;
}

export interface GalaxyLocation {
  id: string;
  name: string;
  short: string;
  x: number;
  y: number;
  segmentum?: string;
  homeOf?: string;
  visualStates?: GalaxyVisualState[];
  [key: string]: unknown;
}

export interface CatalogData {
  ERAS: Era[];
  TRACKS: Track[];
  BOOKS: Book[];
  EDGES: Edge[];
  READING_PATHS: ReadingPath[];
  OMNIBUSES: Omnibus[];
  STARTER_VIBES: Record<string, unknown>[];
  AUTHOR_LANES: AuthorLane[];
  M42_CORE_SPINE: M42CoreSpineStep[];
  PARALLEL_TRACKS: ParallelTrack[];
  FACTION_GUIDES: FactionGuide[];
  TIER_ENTRIES: TierEntry[];
  GALAXY_LOCATIONS: GalaxyLocation[];
  BOOK_GALAXY_MAP: Record<string, string | string[]>;
}

export interface ZhPack {
  ZH_BOOKS: Record<string, Record<string, string>>;
  ZH_EXTRA: Record<string, unknown>;
}

export interface SlicerOptions {
  mode?: 'full' | 'direct';
  includeContext?: boolean;
  coreOnly?: boolean;
}

export interface SlicerResult {
  targetId: string;
  mode: 'full' | 'direct';
  required: string[];
  context: string[];
  edges: Edge[];
  requiredEdgeKeys: string[];
  contextEdgeKeys: string[];
  cycleIds: string[];
  hiddenByCoreFilter: number;
  missingTarget?: boolean;
  [key: string]: unknown;
}

export interface AppState {
  activeTab: TabId;
  lang: 'en' | 'zh';
  theme: 'dark' | 'light';
  eraScope: EraScope;
  subEra30k: 'all' | SubEra30kId;
  scopeMode: ScopeMode;
  era: 'all' | EraId;
  track: 'all' | TrackId;
  formats: Set<FormatType>;
  search: string;
  spoilerShield: boolean;
  showParallelTracks: boolean;
  primerSpineMode: 'setting' | 'phases';
  primer30kMode: 'spine' | 'phases';
  selectedId: string | null;
  pinnedOmniId: string | null;
  drawerOpen: boolean;
  tableSubTab: 'books' | 'authors' | 'author-lanes' | 'author';
  tableSeriesFilter: string | null;
  tableAuthorFilter: string | null;
  [key: string]: unknown;
}
