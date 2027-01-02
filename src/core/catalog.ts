import CATALOG from '../data/catalog.json';
import { FACTION_GUIDES } from '../data/factionGuides';
import { state } from './state';
import type {
  AuthorLane,
  Book,
  Edge,
  Era,
  FactionGuide,
  GalaxyLocation,
  M42CoreSpineStep,
  Omnibus,
  ParallelTrack,
  ParallelTrackEntry,
  ReadingPath,
  TierEntry,
  Track
} from '../types/schema';

const raw = CATALOG as unknown as {
  ERAS: Era[];
  TRACKS: Track[];
  BOOKS: Book[];
  EDGES: Edge[];
  READING_PATHS: ReadingPath[];
  OMNIBUSES: Omnibus[];
  STARTER_VIBES: Record<string, any>[];
  AUTHOR_LANES: AuthorLane[];
  M42_CORE_SPINE: M42CoreSpineStep[];
  PARALLEL_TRACKS: ParallelTrack[];
  TIER_ENTRIES: TierEntry[];
  GALAXY_LOCATIONS: GalaxyLocation[];
  BOOK_GALAXY_MAP: Record<string, string | string[]>;
};

export const ERAS = raw.ERAS;
export const TRACKS = raw.TRACKS;
export const ERA_MAP: Record<string, Era & { index: number }> = Object.fromEntries(
  ERAS.map((e, i) => [e.id, { ...e, index: i }])
);
export const TRACK_MAP: Record<string, Track & { index: number }> = Object.fromEntries(
  TRACKS.map((t, i) => [t.id, { ...t, index: i }])
);
export const BOOKS: Book[] = raw.BOOKS;
export const BOOK_MAP: Record<string, Book> = Object.fromEntries(BOOKS.map(b => [b.id, b]));
export const EDGES: Edge[] = raw.EDGES;
export const READING_PATHS: ReadingPath[] = raw.READING_PATHS;
export const OMNIBUSES: Omnibus[] = raw.OMNIBUSES;
export const OMNI_MAP: Record<string, Omnibus> = Object.fromEntries(OMNIBUSES.map(o => [o.id, o]));

export const BOOK_TO_OMNIS: Record<string, Omnibus[]> = {};
BOOKS.forEach(b => { BOOK_TO_OMNIS[b.id] = []; });
OMNIBUSES.forEach(o => {
  o.bookIds.forEach(bid => {
    if (BOOK_TO_OMNIS[bid]) BOOK_TO_OMNIS[bid].push(o);
  });
});
BOOKS.forEach(b => {
  (b as any).collectedIn = BOOK_TO_OMNIS[b.id].map(o => o.id);
  (b as any).parentOmnibus = (b as any).collectedIn[0] || null;
});

export const STARTER_VIBES = raw.STARTER_VIBES;
export const AUTHOR_LANES = raw.AUTHOR_LANES;
export const M42_CORE_SPINE = raw.M42_CORE_SPINE;
export const PARALLEL_TRACKS = raw.PARALLEL_TRACKS;

export type RichFactionGuide = FactionGuide & {
  coreArc: string[];
  startId?: string;
  parentLineage?: string;
  regex?: RegExp;
  zhName?: string;
  zhVibe?: string;
  zhTagline?: string;
  zhOverview?: string;
};

export const FACTION_GUIDE_MAP: Record<string, RichFactionGuide> = Object.fromEntries(
  FACTION_GUIDES.map(fg => [fg.id, fg])
);
export const M42_SPINE_STEP_MAP: Record<string, M42CoreSpineStep> = Object.fromEntries(
  M42_CORE_SPINE.filter(s => Boolean(BOOK_MAP[s.bookId])).map(s => [s.bookId, s])
);
export const PARALLEL_TRACK_MAP: Record<string, ParallelTrack> = Object.fromEntries(
  PARALLEL_TRACKS.map(t => [t.id, t])
);
export const PARALLEL_ENTRY_MAP: Record<string, { track: ParallelTrack; entry: ParallelTrackEntry; anchorStep: number }> = {};
export const PARALLEL_BY_ANCHOR: Record<string, Array<{ track: ParallelTrack; entry: ParallelTrackEntry }>> = {};

PARALLEL_TRACKS.forEach(tr => {
  (tr.entries || []).forEach(en => {
    if (!BOOK_MAP[en.bookId] || !M42_SPINE_STEP_MAP[en.anchorBookId]) return;
    const anchorStep = M42_SPINE_STEP_MAP[en.anchorBookId].step;
    PARALLEL_ENTRY_MAP[en.bookId] = { track: tr, entry: en, anchorStep };
    if (!PARALLEL_BY_ANCHOR[en.anchorBookId]) PARALLEL_BY_ANCHOR[en.anchorBookId] = [];
    PARALLEL_BY_ANCHOR[en.anchorBookId].push({ track: tr, entry: en });
  });
});

export let MAJOR_SHIFTS_DATA: Record<string, any> | null = null;
let shiftsLoadPromise: Promise<Record<string, any>> | null = null;

export async function ensureMajorShiftsLoaded(): Promise<Record<string, any>> {
  if (MAJOR_SHIFTS_DATA) return MAJOR_SHIFTS_DATA;
  if (!shiftsLoadPromise) {
    shiftsLoadPromise = import('../data/majorShifts.json')
      .then(m => {
        MAJOR_SHIFTS_DATA = ((m as { default?: Record<string, any> }).default || m) as Record<string, any>;
        return MAJOR_SHIFTS_DATA;
      })
      .catch(err => {
        shiftsLoadPromise = null;
        throw err;
      });
  }
  return shiftsLoadPromise;
}

export function getMajorShiftsData(): Record<string, any> | null {
  return MAJOR_SHIFTS_DATA;
}

export function bookMatchesFactionGuide(
  b: Book | undefined,
  fg: RichFactionGuide | undefined,
  opts?: { includeLineage?: boolean }
): boolean {
  if (!b || !fg) return true;
  if (b.id === fg.startId || fg.coreArc.includes(b.id)) return true;
  if ((b as any).faction === fg.id) return true;
  if (Array.isArray((b as any).secondaryFactions) && (b as any).secondaryFactions.includes(fg.id)) return true;
  if (fg.regex && fg.regex.test((b.factions || []).join(' '))) return true;
  if (opts && opts.includeLineage && fg.parentLineage && FACTION_GUIDE_MAP[fg.parentLineage]) {
    const parentFg = FACTION_GUIDE_MAP[fg.parentLineage];
    if (b.era === 'era1' || b.era === 'era2' || b.era === 'era3') {
      if (bookMatchesFactionGuide(b, parentFg, { includeLineage: false })) return true;
    }
  }
  return false;
}

export function getFactionGuideBooks(
  fg: RichFactionGuide | undefined,
  opts?: { includeLineage?: boolean }
): Book[] {
  if (!fg) return [];
  return BOOKS.filter(b => bookMatchesFactionGuide(b, fg, opts)).sort((a, b) => a.order - b.order);
}

export function bookMatchesActiveFaction(b: Book | undefined): boolean {
  if (!state.activeFactionGuideId) return true;
  const fg = FACTION_GUIDE_MAP[state.activeFactionGuideId];
  return !fg || bookMatchesFactionGuide(b, fg);
}

export const ADJ_OUT: Record<string, Edge[]> = {};
export const ADJ_IN: Record<string, Edge[]> = {};
BOOKS.forEach(b => { ADJ_OUT[b.id] = []; ADJ_IN[b.id] = []; });
EDGES.forEach(e => {
  ADJ_OUT[e.from].push(e);
  ADJ_IN[e.to].push(e);
});

export const TIER_ENTRIES = raw.TIER_ENTRIES;
export const GALAXY_LOCATIONS = raw.GALAXY_LOCATIONS;
export const BOOK_GALAXY_MAP = raw.BOOK_GALAXY_MAP;
