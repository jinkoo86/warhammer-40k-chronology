import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'src/data/catalog.json'), 'utf8'));
const shiftsData = JSON.parse(fs.readFileSync(path.join(root, 'src/data/majorShifts.json'), 'utf8'));
const zhPack = JSON.parse(fs.readFileSync(path.join(root, 'public/assets/data/i18n-zh.json'), 'utf8'));
const { FACTION_GUIDES } = await import(new URL('../src/data/factionGuides.js', import.meta.url).href);

const {
  ERAS, TRACKS, BOOKS, EDGES, READING_PATHS, OMNIBUSES,
  AUTHOR_LANES, M42_CORE_SPINE, PARALLEL_TRACKS, TIER_ENTRIES,
  GALAXY_LOCATIONS, BOOK_GALAXY_MAP
} = catalog;

const eMap = Object.fromEntries(ERAS.map(e => [e.id, e]));
const tMap = Object.fromEntries(TRACKS.map(t => [t.id, t]));
const bMap = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const oMap = Object.fromEntries(OMNIBUSES.map(o => [o.id, o]));
const lMap = Object.fromEntries(GALAXY_LOCATIONS.map(l => [l.id, l]));
const pMap = Object.fromEntries(READING_PATHS.map(p => [p.id, p]));
const fMap = Object.fromEntries(FACTION_GUIDES.map(f => [f.id, f]));

// 1. Unique Books + required fields + valid era/track
const bookIds = new Set();
for (const b of BOOKS) {
  assert(!bookIds.has(b.id), `Duplicate book id: ${b.id}`);
  bookIds.add(b.id);
  for (const k of ['id', 'order', 'era', 'track', 'format', 'title', 'series', 'author', 'pubYear', 'inUniverseDate', 'factions', 'keyEvent', 'synopsis', 'loreSignificance']) {
    assert(b[k] !== undefined && b[k] !== null, `Book ${b.id} missing ${k}`);
  }
  assert(eMap[b.era], `Book ${b.id} invalid era: ${b.era}`);
  assert(tMap[b.track], `Book ${b.id} invalid track: ${b.track}`);
  if (b.audiobook !== undefined) {
    assert.strictEqual(typeof b.audiobook, 'boolean', `Book ${b.id} audiobook must be boolean`);
  }
  if (b.audioNarrator !== undefined) {
    assert(typeof b.audioNarrator === 'string' && b.audioNarrator.trim().length > 0, `Book ${b.id} invalid audioNarrator`);
    assert.strictEqual(b.audiobook, true, `Book ${b.id} has audioNarrator without audiobook: true`);
  }
  if (b.preBlackLibrary !== undefined) {
    assert.strictEqual(typeof b.preBlackLibrary, 'boolean', `Book ${b.id} preBlackLibrary must be boolean`);
  }
  const validTaxEras = new Set(['30K-Heresy', '30K-Scouring', 'M41-PreRift', 'M42-Indomitus']);
  if (b.taxonomyEra !== undefined) {
    assert(validTaxEras.has(b.taxonomyEra), `Book ${b.id} invalid taxonomyEra: ${b.taxonomyEra}`);
  }
  const validTiers = new Set(['Essential', 'Evergreen', 'Cult', 'Standard', 'Skip']);
  if (b.tier !== undefined) {
    assert(validTiers.has(b.tier), `Book ${b.id} invalid tier: ${b.tier}`);
  }
  if (b.gateway !== undefined) {
    assert.strictEqual(typeof b.gateway, 'boolean', `Book ${b.id} gateway must be boolean`);
  }
}

// 2. Edges valid + spoilerSafeRationale + DAG cycle check
const edgeKeys = new Set();
const adj = new Map(BOOKS.map(b => [b.id, []]));
for (const e of EDGES) {
  assert(bMap[e.from], `Edge missing from: ${e.from}`);
  assert(bMap[e.to], `Edge missing to: ${e.to}`);
  const ek = `${e.from}->${e.to}`;
  assert(!edgeKeys.has(ek), `Duplicate edge: ${ek}`);
  edgeKeys.add(ek);
  assert(typeof e.spoilerSafeRationale === 'string' && e.spoilerSafeRationale.trim().length > 0, `Edge ${ek} missing spoilerSafeRationale`);
  adj.get(e.from).push(e.to);
}
const color = new Map();
function dfs(id) {
  color.set(id, 1);
  for (const nxt of adj.get(id) || []) {
    if (color.get(nxt) === 1) throw new Error(`Cycle detected involving ${id} -> ${nxt}`);
    if (!color.get(nxt)) dfs(nxt);
  }
  color.set(id, 2);
}
for (const b of BOOKS) if (!color.get(b.id)) dfs(b.id);

// 3. Omnibuses, Reading Paths, M42 Core Spine, Parallel Tracks, Tier Entries
for (const o of OMNIBUSES) {
  assert(Array.isArray(o.bookIds) && o.bookIds.length > 0, `Omnibus ${o.id} empty bookIds`);
  for (const bid of o.bookIds) assert(bMap[bid], `Omnibus ${o.id} missing book ${bid}`);
}
for (const p of READING_PATHS) {
  const list = p.books || p.bookIds || [];
  assert(Array.isArray(list) && list.length > 0, `Path ${p.id} empty books`);
  for (const bid of list) assert(bMap[bid], `Path ${p.id} missing book ${bid}`);
}
const anchorSet = new Set(M42_CORE_SPINE.map(s => s.bookId));
assert.strictEqual(M42_CORE_SPINE.length, 8, `Expected 8 M42_CORE_SPINE entries, got ${M42_CORE_SPINE.length}`);
for (const s of M42_CORE_SPINE) assert(bMap[s.bookId], `M42_CORE_SPINE missing book ${s.bookId}`);
for (const pt of PARALLEL_TRACKS) {
  for (const en of pt.entries || []) {
    assert(bMap[en.bookId], `ParallelTrack ${pt.id} missing book ${en.bookId}`);
    assert(anchorSet.has(en.anchorBookId), `ParallelTrack ${pt.id} invalid anchor ${en.anchorBookId}`);
  }
}
for (const te of TIER_ENTRIES) {
  assert(te.kind === 'book' ? bMap[te.id] : oMap[te.id], `Tier entry missing target ${te.kind}:${te.id}`);
}

// 4. Galaxy locations & 100% book map coverage
const validStates = new Set(['intact', 'bombed', 'shattered_asteroids', 'warp_swallowed']);
for (const l of GALAXY_LOCATIONS) {
  for (const vs of l.visualStates || []) {
    assert(validStates.has(vs.state), `Location ${l.id} invalid visual state ${vs.state}`);
    if (vs.fromEra) assert(eMap[vs.fromEra], `Location ${l.id} bad fromEra ${vs.fromEra}`);
    if (vs.upToEra) assert(eMap[vs.upToEra], `Location ${l.id} bad upToEra ${vs.upToEra}`);
  }
}
for (const [bid, loc] of Object.entries(BOOK_GALAXY_MAP)) {
  assert(bMap[bid], `BOOK_GALAXY_MAP dangling book ${bid}`);
  const locs = Array.isArray(loc) ? loc : [loc];
  for (const lid of locs) assert(lMap[lid], `BOOK_GALAXY_MAP dangling world ${lid} on ${bid}`);
}

// 5. Major Shifts jump references
function checkJump(label, j) {
  if (!j) return;
  if (j.book) assert(bMap[j.book], `${label}: invalid book ${j.book}`);
  if (j.omni) assert(oMap[j.omni], `${label}: invalid omni ${j.omni}`);
  if (j.path) assert(pMap[j.path], `${label}: invalid path ${j.path}`);
  if (j.faction) assert(fMap[j.faction], `${label}: invalid faction ${j.faction}`);
  if (j.era) assert(eMap[j.era], `${label}: invalid era ${j.era}`);
  if (j.mapEra) assert(eMap[j.mapEra], `${label}: invalid mapEra ${j.mapEra}`);
  if (j.world) assert(lMap[j.world], `${label}: invalid world ${j.world}`);
}
for (const s of shiftsData.shifts || []) {
  (s.jumps || []).forEach((j, idx) => checkJump(`Shift ${s.id} jump[${idx}]`, j));
  if (s.bridge) {
    checkJump(`Shift ${s.id} bridge.shortcut`, s.bridge.shortcut?.jump);
    checkJump(`Shift ${s.id} bridge.coreArc`, s.bridge.coreArc?.jump);
    checkJump(`Shift ${s.id} bridge.fullEra`, s.bridge.fullEra?.jump);
  }
}

// 6. ZH translation completeness + 30K/40K partition + art files + colophon
for (const b of BOOKS) assert(zhPack.ZH_BOOKS[b.id], `Missing ZH translation for ${b.id}`);
const is30 = b => b.era === 'era1' || b.era === 'era2' || /horus heresy|siege of terra|the scouring/i.test(b.series || '');
const count30 = BOOKS.filter(is30).length;
const count40 = BOOKS.length - count30;
assert.strictEqual(count40, 415, `Expected 415 40K books, got ${count40}`);
assert.strictEqual(count30, 97, `Expected 97 30K books, got ${count30}`);

const artFiles = fs.readdirSync(path.join(root, 'public/assets/art'));
assert(artFiles.length >= 39, `Expected >=39 art SVGs, found ${artFiles.length}`);
assert(artFiles.every(f => /\.svg$/i.test(f)), 'Non-SVG file found in public/assets/art/');
assert(fs.existsSync(path.join(root, 'public/assets/og-card.png')), 'Missing public/assets/og-card.png');

const publicDir = path.join(root, 'public');
const walkPublic = (dir, rel = '') => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const relPath = rel ? `${rel}/${entry.name}` : entry.name;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) walkPublic(fullPath, relPath);
    else {
      assert(!/\.(jpe?g|webp)$/i.test(entry.name), `Unexpected raster asset in public/: ${relPath}`);
      if (/\.png$/i.test(entry.name)) {
        assert.strictEqual(relPath, 'assets/og-card.png', `Unexpected PNG asset in public/: ${relPath}`);
      }
    }
  }
};
walkPublic(publicDir);

const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert(indexHtml.includes('id="colophon"'), 'Missing #colophon footer');
assert(!/cdn\.tailwindcss\.com|antigravity\/web\/dev\/tailwindcss/i.test(indexHtml), 'CDN Tailwind script detected');
assert(!/\bonclick=/i.test(indexHtml), 'Inline onclick= detected in index.html');

console.log('Schema validation PASS:', JSON.stringify({
  books: BOOKS.length,
  era40k: count40,
  era30k: count30,
  omnibuses: OMNIBUSES.length,
  edges: EDGES.length,
  factions: FACTION_GUIDES.length,
  authorLanes: AUTHOR_LANES.length,
  readingPaths: READING_PATHS.length,
  tiers: TIER_ENTRIES.length,
  worlds: GALAXY_LOCATIONS.length,
  zhBooks: Object.keys(zhPack.ZH_BOOKS).length,
  audiobookVerified: BOOKS.filter(b => b.audiobook === true).length,
  preBlackLibrary: BOOKS.filter(b => b.preBlackLibrary === true).length,
  taxonomyEra: BOOKS.reduce((acc, b) => { if (b.taxonomyEra) acc[b.taxonomyEra] = (acc[b.taxonomyEra] || 0) + 1; return acc; }, {}),
  tier: BOOKS.reduce((acc, b) => { if (b.tier) acc[b.tier] = (acc[b.tier] || 0) + 1; return acc; }, {}),
  gateway: BOOKS.filter(b => b.gateway === true).length,
  shifts: (shiftsData.shifts || []).length,
  artSvgs: artFiles.length
}));
