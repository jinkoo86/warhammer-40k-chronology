import CATALOG from '../data/catalog.json';
import { FACTION_GUIDES } from '../data/factionGuides';
import { state } from './state';

const ERAS = CATALOG.ERAS;

const TRACKS = CATALOG.TRACKS;

const ERA_MAP = Object.fromEntries(ERAS.map((e, i) => [e.id, { ...e, index: i }]));

const TRACK_MAP = Object.fromEntries(TRACKS.map((t, i) => [t.id, { ...t, index: i }]));

const BOOKS = CATALOG.BOOKS;

const BOOK_MAP = Object.fromEntries(BOOKS.map(b => [b.id, b]));

const EDGES = CATALOG.EDGES;

const READING_PATHS = CATALOG.READING_PATHS;

const OMNIBUSES = CATALOG.OMNIBUSES;

const OMNI_MAP = Object.fromEntries(OMNIBUSES.map(o => [o.id, o]));

const BOOK_TO_OMNIS = {};

BOOKS.forEach(b => { BOOK_TO_OMNIS[b.id] = []; });

OMNIBUSES.forEach(o => {
      o.bookIds.forEach(bid => {
        if (BOOK_TO_OMNIS[bid]) BOOK_TO_OMNIS[bid].push(o);
      });
    });

BOOKS.forEach(b => {
      b.collectedIn = BOOK_TO_OMNIS[b.id].map(o => o.id);
      b.parentOmnibus = b.collectedIn[0] || null;
    });

const STARTER_VIBES = CATALOG.STARTER_VIBES;

const AUTHOR_LANES = CATALOG.AUTHOR_LANES;

const M42_CORE_SPINE = CATALOG.M42_CORE_SPINE;

const PARALLEL_TRACKS = CATALOG.PARALLEL_TRACKS;

const FACTION_GUIDE_MAP = Object.fromEntries(FACTION_GUIDES.map(fg => [fg.id, fg]));

const M42_SPINE_STEP_MAP = Object.fromEntries(M42_CORE_SPINE.filter(s => BOOK_MAP[s.bookId]).map(s => [s.bookId, s]));

const PARALLEL_TRACK_MAP = Object.fromEntries(PARALLEL_TRACKS.map(t => [t.id, t]));

const PARALLEL_ENTRY_MAP = {};

const PARALLEL_BY_ANCHOR = {};

PARALLEL_TRACKS.forEach(tr => {
      (tr.entries || []).forEach(en => {
        if (!BOOK_MAP[en.bookId] || !M42_SPINE_STEP_MAP[en.anchorBookId]) return;
        const anchorStep = M42_SPINE_STEP_MAP[en.anchorBookId].step;
        PARALLEL_ENTRY_MAP[en.bookId] = { track: tr, entry: en, anchorStep };
        if (!PARALLEL_BY_ANCHOR[en.anchorBookId]) PARALLEL_BY_ANCHOR[en.anchorBookId] = [];
        PARALLEL_BY_ANCHOR[en.anchorBookId].push({ track: tr, entry: en });
      });
    });

let MAJOR_SHIFTS_DATA = null;

let shiftsLoadPromise = null;

async function ensureMajorShiftsLoaded() {
      if (MAJOR_SHIFTS_DATA) return MAJOR_SHIFTS_DATA;
      if (!shiftsLoadPromise) {
        shiftsLoadPromise = import('../data/majorShifts.json').then(m => {
          MAJOR_SHIFTS_DATA = m.default || m;
          return MAJOR_SHIFTS_DATA;
        });
      }
      return shiftsLoadPromise;
    }

function bookMatchesFactionGuide(b, fg, opts) {
      if (!b || !fg) return true;
      if (b.id === fg.startId || fg.coreArc.includes(b.id)) return true;
      if (b.faction === fg.id) return true;
      if (Array.isArray(b.secondaryFactions) && b.secondaryFactions.includes(fg.id)) return true;
      if (fg.regex && fg.regex.test((b.factions || []).join(' '))) return true;
      if (opts && opts.includeLineage && fg.parentLineage && FACTION_GUIDE_MAP[fg.parentLineage]) {
        const parentFg = FACTION_GUIDE_MAP[fg.parentLineage];
        if (b.era === 'era1' || b.era === 'era2' || b.era === 'era3') {
          if (bookMatchesFactionGuide(b, parentFg, { includeLineage: false })) return true;
        }
      }
      return false;
    }

function getFactionGuideBooks(fg, opts) {
      if (!fg) return [];
      return BOOKS.filter(b => bookMatchesFactionGuide(b, fg, opts)).sort((a, b) => a.order - b.order);
    }

function bookMatchesActiveFaction(b) {
      if (!state.activeFactionGuideId) return true;
      const fg = FACTION_GUIDE_MAP[state.activeFactionGuideId];
      return !fg || bookMatchesFactionGuide(b, fg);
    }

const ADJ_OUT = {};

const ADJ_IN = {};

BOOKS.forEach(b => { ADJ_OUT[b.id] = []; ADJ_IN[b.id] = []; });

EDGES.forEach(e => {
      ADJ_OUT[e.from].push(e);
      ADJ_IN[e.to].push(e);
    });

const TIER_ENTRIES = CATALOG.TIER_ENTRIES;

const GALAXY_LOCATIONS = CATALOG.GALAXY_LOCATIONS;

const BOOK_GALAXY_MAP = CATALOG.BOOK_GALAXY_MAP;

export function getMajorShiftsData() { return MAJOR_SHIFTS_DATA; }

export { ADJ_IN, ADJ_OUT, AUTHOR_LANES, BOOKS, BOOK_GALAXY_MAP, BOOK_MAP, BOOK_TO_OMNIS, EDGES, ERAS, ERA_MAP, FACTION_GUIDE_MAP, GALAXY_LOCATIONS, M42_CORE_SPINE, M42_SPINE_STEP_MAP, MAJOR_SHIFTS_DATA, OMNIBUSES, OMNI_MAP, PARALLEL_BY_ANCHOR, PARALLEL_ENTRY_MAP, PARALLEL_TRACKS, READING_PATHS, STARTER_VIBES, TIER_ENTRIES, TRACKS, TRACK_MAP, bookMatchesActiveFaction, bookMatchesFactionGuide, ensureMajorShiftsLoaded, getFactionGuideBooks };
