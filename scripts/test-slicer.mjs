import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slicerTs = fs.readFileSync(path.join(root, 'src/core/prerequisiteSlicer.ts'), 'utf8');
const transpiled = ts.transpileModule(slicerTs, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;

const dataUrl = `data:text/javascript;base64,${Buffer.from(transpiled, 'utf8').toString('base64')}`;
const {
  slicePrerequisites,
  parsePathUrlParams,
  serializePathUrlParams,
  formatPathAsMarkdown,
  resolveTargetBook
} = await import(dataUrl);

// 1. Diamond DAG ordering
{
  const books = [
    { id: 'A', title: 'Book A', eraRank: 100, pubYear: 2010, badges: ['Core Spine'] },
    { id: 'B', title: 'Book B', eraRank: 100, pubYear: 2011, badges: ['Core Spine'] },
    { id: 'T', title: 'Target', eraRank: 100, pubYear: 2012, badges: ['Core Spine'] }
  ];
  const edges = [
    { from: 'A', to: 'T', weight: 'hard_prereq' },
    { from: 'A', to: 'B', weight: 'hard_prereq' },
    { from: 'B', to: 'T', weight: 'hard_prereq' }
  ];
  const res = slicePrerequisites('T', books, edges, { mode: 'full', includeContext: true, coreOnly: false });
  assert.deepStrictEqual(res.required, ['A', 'B']);
  assert.deepStrictEqual(res.context, []);
  assert.deepStrictEqual(res.cycleIds, []);
}

// 2. Soft context isolation + markdown spoiler safety
{
  const books = [
    { id: 'dark-imperium-trilogy', title: 'Dark Imperium Trilogy', eraRank: 4010, pubYear: 2017, badges: ['Core Spine'] },
    { id: 'the-great-work', title: 'The Great Work', eraRank: 4020, pubYear: 2020, badges: ['Core Spine'] },
    { id: 'genefather', title: 'Genefather', eraRank: 4030, pubYear: 2024, badges: ['Core Spine'] },
    { id: 'pre-bile', title: 'Pre-Bile', eraRank: 3940, pubYear: 2016, badges: ['Self-Contained'] },
    { id: 'fabius-bile-trilogy', title: 'Fabius Bile', eraRank: 3950, pubYear: 2022, badges: ['Self-Contained'] },
    { id: 'archmagos', title: 'Archmagos', eraRank: 4040, pubYear: 2025, badges: ['Core Spine'] }
  ];
  const edges = [
    { from: 'dark-imperium-trilogy', to: 'the-great-work', weight: 'hard_prereq', spoilerSafeRationale: 'Safe 1.' },
    { from: 'the-great-work', to: 'genefather', weight: 'hard_prereq', spoilerSafeRationale: 'Safe 2.' },
    { from: 'pre-bile', to: 'fabius-bile-trilogy', weight: 'hard_prereq' },
    { from: 'fabius-bile-trilogy', to: 'genefather', weight: 'soft_context', spoilerSafeRationale: 'Safe ctx.' },
    { from: 'genefather', to: 'archmagos', weight: 'hard_prereq', spoilerSafeRationale: 'Direct sequel.', spoilerRationale: 'Vashtorr twist.' }
  ];
  const res = slicePrerequisites('archmagos', books, edges, { mode: 'full', includeContext: true, coreOnly: false });
  assert.deepStrictEqual(res.required, ['dark-imperium-trilogy', 'the-great-work', 'genefather']);
  assert.deepStrictEqual(res.context, ['pre-bile', 'fabius-bile-trilogy']);
  const mdSafe = formatPathAsMarkdown(res, books, { spoilerSafe: true });
  assert(mdSafe.includes('Direct sequel.') && !mdSafe.includes('Vashtorr twist.'));
  const mdFull = formatPathAsMarkdown(res, books, { spoilerSafe: false });
  assert(mdFull.includes('Vashtorr twist.'));
}

// 3. Cycle detection
{
  const books = [
    { id: 'X', title: 'X', eraRank: 10 },
    { id: 'Y', title: 'Y', eraRank: 20 },
    { id: 'T', title: 'T', eraRank: 30 }
  ];
  const edges = [
    { from: 'X', to: 'Y', weight: 'hard_prereq' },
    { from: 'Y', to: 'X', weight: 'hard_prereq' },
    { from: 'X', to: 'T', weight: 'hard_prereq' }
  ];
  const res = slicePrerequisites('T', books, edges, { mode: 'full' });
  assert(res.cycleIds.includes('X') && res.cycleIds.includes('Y'));
}

// 4. URL round-trip
{
  const books = [{ id: 'cawl-great-work', slug: 'the-great-work', title: 'The Great Work' }];
  assert.strictEqual(resolveTargetBook(books, 'the-great-work')?.id, 'cawl-great-work');
  const qs = serializePathUrlParams({ view: 'table', target: 'the-great-work', depth: 'direct', includeContext: false, coreOnly: false, spoiler: 'safe' }, '', '#table');
  const parsed = parsePathUrlParams(qs.replace('#table', ''), '#table', books);
  assert.strictEqual(parsed.targetId, 'cawl-great-work');
  assert.strictEqual(parsed.depth, 'direct');
  assert.strictEqual(parsed.includeContext, false);
  assert.strictEqual(parsed.coreOnly, false);
  assert.strictEqual(parsed.spoiler, 'safe');
}

// 5. Live catalog smoke test
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'src/data/catalog.json'), 'utf8'));
const live = slicePrerequisites('archmagos', catalog.BOOKS, catalog.EDGES, { mode: 'full', includeContext: true, coreOnly: false });
assert.deepStrictEqual(live.cycleIds, []);
assert.deepStrictEqual(live.required, ['dark-imperium', 'plague-war', 'godblight', 'cawl-great-work', 'genefather']);
assert(live.context.includes('fabius-bile-manflayer') && live.context.includes('fabius-bile-primogenitor'));
const liveCore = slicePrerequisites('archmagos', catalog.BOOKS, catalog.EDGES, { mode: 'full', includeContext: true, coreOnly: true });
assert(liveCore.hiddenByCoreFilter > 0);

console.log('Slicer tests PASS:', {
  books: catalog.BOOKS.length,
  edges: catalog.EDGES.length,
  archmagosRequired: live.required,
  archmagosContextCount: live.context.length,
  hiddenByCoreFilter: liveCore.hiddenByCoreFilter
});
