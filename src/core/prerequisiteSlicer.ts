import type { Book, Edge, SlicerOptions, SlicerResult } from '../types/schema';

export function makeNodeResolver(books: Book[]) {
  const byId = new Map<string, Book>();
  const bySlug = new Map<string, Book>();
  for (const b of books || []) {
    if (!b || !b.id) continue;
    byId.set(String(b.id), b);
    if (b.slug) bySlug.set(String(b.slug).toLowerCase(), b);
    bySlug.set(String(b.id).toLowerCase(), b);
  }
  return {
    byId,
    resolve(raw: string | null | undefined): Book | null {
      if (!raw) return null;
      const key = String(raw).trim();
      return byId.get(key) || bySlug.get(key.toLowerCase()) || null;
    }
  };
}

export function resolveTargetBook(books: Book[], raw: string | null | undefined): Book | null {
  return makeNodeResolver(books).resolve(raw);
}

export function isCoreBook(book: Book | undefined): boolean {
  if (!book) return false;
  if (Array.isArray(book.badges) && book.badges.includes('Core Spine')) return true;
  if (Array.isArray(book.loreRole) && book.loreRole.includes('core')) return true;
  return Boolean(book.coreSpine);
}

export function getEdgeWeight(edge: Partial<Edge> | undefined): 'hard_prereq' | 'soft_context' {
  if (!edge) return 'soft_context';
  if (edge.weight === 'hard_prereq' || edge.weight === 'soft_context') return edge.weight;
  if (edge.type === 'sequel') return 'hard_prereq';
  return 'soft_context';
}

export function getEdgeRationale(edge: Partial<Edge> | undefined, spoilerSafe?: boolean): string {
  if (!edge) return '';
  if (spoilerSafe) return edge.spoilerSafeRationale || edge.label || '';
  return edge.spoilerRationale || edge.spoilerSafeRationale || edge.label || '';
}

function getEraRank(book: Book | undefined): number {
  if (!book) return 999999;
  if (typeof book.eraRank === 'number' && !Number.isNaN(book.eraRank)) return book.eraRank;
  const eraNum = parseInt(String(book.era || '').replace(/[^0-9]/g, ''), 10) || 9;
  const ord = typeof book.order === 'number' ? book.order : 999;
  return eraNum * 1000 + ord;
}

function getPubYearNum(book: Book | undefined): number {
  if (!book) return 9999;
  if (typeof book.pubYearNum === 'number') return book.pubYearNum;
  const m = String(book.pubYear || '').match(/(\d{4})/);
  return m ? parseInt(m[1], 10) : 9999;
}

function compareBooks(a: Book, b: Book): number {
  const dr = getEraRank(a) - getEraRank(b);
  if (dr !== 0) return dr;
  const dy = getPubYearNum(a) - getPubYearNum(b);
  if (dy !== 0) return dy;
  return String(a.title || a.id).localeCompare(String(b.title || b.id));
}

export function slicePrerequisites(
  targetIdRaw: string,
  books: Book[],
  edges: Edge[],
  opts?: SlicerOptions
): SlicerResult {
  const options = opts || {};
  const mode = options.mode === 'direct' ? 'direct' : 'full';
  const includeContext = options.includeContext !== false;
  const coreOnly = Boolean(options.coreOnly);

  const resolver = makeNodeResolver(books);
  const targetBook = resolver.resolve(targetIdRaw);
  if (!targetBook) {
    return {
      targetId: String(targetIdRaw || ''),
      mode,
      required: [],
      context: [],
      edges: [],
      requiredEdgeKeys: [],
      contextEdgeKeys: [],
      cycleIds: [],
      hiddenByCoreFilter: 0,
      missingTarget: true
    };
  }
  const targetId = targetBook.id;

  const incoming = new Map<string, Edge[]>();
  const outgoing = new Map<string, Edge[]>();
  for (const e of edges || []) {
    if (!e || !e.from || !e.to) continue;
    if (!resolver.byId.has(e.from) || !resolver.byId.has(e.to)) continue;
    if (!incoming.has(e.to)) incoming.set(e.to, []);
    incoming.get(e.to)!.push(e);
    if (!outgoing.has(e.from)) outgoing.set(e.from, []);
    outgoing.get(e.from)!.push(e);
  }

  // Pass 1: reverse BFS on hard_prereq only
  const requiredSet = new Set<string>();
  const reqEdgeSet = new Set<Edge>();
  const visitedHard = new Set<string>([targetId]);
  const qHard: Array<{ id: string; depth: number }> = [{ id: targetId, depth: 0 }];
  while (qHard.length > 0) {
    const { id, depth } = qHard.shift()!;
    if (mode === 'direct' && depth >= 1) continue;
    for (const e of incoming.get(id) || []) {
      if (getEdgeWeight(e) !== 'hard_prereq') continue;
      reqEdgeSet.add(e);
      if (e.from !== targetId) requiredSet.add(e.from);
      if (!visitedHard.has(e.from)) {
        visitedHard.add(e.from);
        qHard.push({ id: e.from, depth: depth + 1 });
      }
    }
  }

  // Pass 2: reverse BFS for soft_context (never leaks into required!)
  const contextSet = new Set<string>();
  const ctxEdgeSet = new Set<Edge>();
  if (includeContext) {
    const seedNodes = [targetId, ...requiredSet];
    const visitedCtx = new Set<string>([targetId, ...requiredSet]);
    const qCtx: Array<{ id: string; depth: number }> = [];
    for (const sid of seedNodes) {
      for (const e of incoming.get(sid) || []) {
        if (getEdgeWeight(e) !== 'soft_context') continue;
        ctxEdgeSet.add(e);
        if (!requiredSet.has(e.from) && e.from !== targetId) {
          contextSet.add(e.from);
          if (mode !== 'direct' && !visitedCtx.has(e.from)) {
            visitedCtx.add(e.from);
            qCtx.push({ id: e.from, depth: 1 });
          }
        }
      }
    }
    if (mode !== 'direct') {
      while (qCtx.length > 0) {
        const { id } = qCtx.shift()!;
        for (const e of incoming.get(id) || []) {
          ctxEdgeSet.add(e);
          if (requiredSet.has(e.from) || e.from === targetId) continue;
          contextSet.add(e.from);
          if (!visitedCtx.has(e.from)) {
            visitedCtx.add(e.from);
            qCtx.push({ id: e.from, depth: 2 });
          }
        }
      }
    }
  }

  const allSubNodes = new Set<string>([...requiredSet, ...contextSet, targetId]);
  const activeEdges: Edge[] = [...new Set([...reqEdgeSet, ...ctxEdgeSet])];

  // Filter core-only with transitive reachability preservation
  let hiddenByCoreFilter = 0;
  let visibleRequired = new Set(requiredSet);
  let visibleContext = new Set(contextSet);

  if (coreOnly) {
    const hiddenNodes = new Set<string>();
    for (const id of [...requiredSet, ...contextSet]) {
      if (!isCoreBook(resolver.byId.get(id))) hiddenNodes.add(id);
    }
    hiddenByCoreFilter = hiddenNodes.size;
    visibleRequired = new Set([...requiredSet].filter(id => !hiddenNodes.has(id)));
    visibleContext = new Set([...contextSet].filter(id => !hiddenNodes.has(id)));
  }

  // Kahn's topological sort + cycle detection on full subgraph
  function topoSort(nodeIds: Set<string>, subEdges: Edge[]) {
    const inDeg = new Map<string, number>();
    const adj = new Map<string, string[]>();
    for (const id of nodeIds) {
      inDeg.set(id, 0);
      adj.set(id, []);
    }
    for (const e of subEdges) {
      if (!nodeIds.has(e.from) || !nodeIds.has(e.to)) continue;
      if (e.from === e.to) continue;
      adj.get(e.from)!.push(e.to);
      inDeg.set(e.to, (inDeg.get(e.to) || 0) + 1);
    }
    const pickReady = () => {
      const ready: string[] = [];
      for (const [id, d] of inDeg.entries()) {
        if (d === 0) ready.push(id);
      }
      ready.sort((a, b) => compareBooks(resolver.byId.get(a)!, resolver.byId.get(b)!));
      return ready;
    };
    const ordered: string[] = [];
    const seen = new Set<string>();
    let ready = pickReady();
    while (ready.length > 0) {
      const cur = ready.shift()!;
      if (seen.has(cur)) continue;
      seen.add(cur);
      ordered.push(cur);
      for (const nxt of adj.get(cur) || []) {
        if (seen.has(nxt)) continue;
        inDeg.set(nxt, (inDeg.get(nxt) || 1) - 1);
      }
      ready = pickReady().filter(id => !seen.has(id));
    }
    const cycleIds = [...nodeIds].filter(id => !seen.has(id));
    if (cycleIds.length > 0) {
      const remSorted = [...cycleIds].sort((a, b) => compareBooks(resolver.byId.get(a)!, resolver.byId.get(b)!));
      ordered.push(...remSorted);
    }
    return { ordered, cycleIds };
  }

  const reqSort = topoSort(visibleRequired, [...reqEdgeSet]);
  const ctxSort = topoSort(visibleContext, [...ctxEdgeSet]);
  const fullSort = topoSort(allSubNodes, activeEdges);

  // Preserve unused outgoing reference cleanly
  void outgoing;

  const keyOf = (e: Edge) => `${e.from}->${e.to}`;
  return {
    targetId,
    mode,
    required: reqSort.ordered,
    context: ctxSort.ordered,
    edges: activeEdges,
    requiredEdgeKeys: [...reqEdgeSet].map(keyOf),
    contextEdgeKeys: [...ctxEdgeSet].map(keyOf),
    cycleIds: fullSort.cycleIds,
    hiddenByCoreFilter
  };
}

export function parsePathUrlParams(searchStr: string, hashStr: string, books: Book[]) {
  const sp = new URLSearchParams(searchStr || '');
  const view = sp.get('view') || '';
  const rawTarget = (sp.get('target') || '').trim();
  const depthRaw = (sp.get('depth') || 'full').toLowerCase();
  const depth = depthRaw === 'direct' ? 'direct' : 'full';
  const includeContext = sp.get('ctx') !== '0';
  const coreOnly = sp.get('core') !== '0';
  const spoilerRaw = (sp.get('spoiler') || '').toLowerCase();
  const spoiler = spoilerRaw === 'safe' ? 'safe' : (spoilerRaw === 'full' ? 'full' : null);

  let targetId: string | null = null;
  let invalidTarget: string | null = null;
  if (rawTarget) {
    const resolver = makeNodeResolver(books);
    const found = resolver.resolve(rawTarget);
    if (found) targetId = found.id;
    else invalidTarget = rawTarget;
  }

  return {
    view,
    targetId,
    invalidTarget,
    depth,
    includeContext,
    coreOnly,
    spoiler,
    hash: hashStr || ''
  };
}

export function serializePathUrlParams(
  opts: {
    view?: string;
    target?: string;
    depth?: string;
    includeContext?: boolean;
    coreOnly?: boolean;
    spoiler?: string | null;
  },
  existingSearch?: string,
  existingHash?: string
): string {
  const sp = new URLSearchParams(existingSearch || '');
  if (opts.view) sp.set('view', opts.view);
  if (opts.target) {
    sp.set('target', opts.target);
    if (opts.depth === 'direct') sp.set('depth', 'direct');
    else sp.delete('depth');
    if (opts.includeContext === false) sp.set('ctx', '0');
    else sp.delete('ctx');
    if (opts.coreOnly === false) sp.set('core', '0');
    else sp.delete('core');
  } else {
    sp.delete('target');
    sp.delete('depth');
    sp.delete('ctx');
    sp.delete('core');
  }
  if (opts.spoiler === 'safe' || opts.spoiler === 'full') sp.set('spoiler', opts.spoiler);
  else if (opts.spoiler === null) sp.delete('spoiler');
  const qs = sp.toString();
  return (qs ? `?${qs}` : '') + (existingHash || '');
}

export function formatPathAsMarkdown(
  slice: SlicerResult,
  books: Book[],
  opts?: { spoilerSafe?: boolean; url?: string }
): string {
  const o = opts || {};
  const bMap = new Map((books || []).map(b => [b.id, b]));
  const target = bMap.get(slice.targetId);
  const title = target ? target.title : slice.targetId;
  const lines = [`# Reading Path to: ${title}`];
  if (o.url) lines.push('', `Link: ${o.url}`);
  const rationaleByFrom = new Map<string, string>();
  for (const e of slice.edges || []) {
    const r = getEdgeRationale(e, o.spoilerSafe);
    if (r && !rationaleByFrom.has(e.from)) rationaleByFrom.set(e.from, r);
  }
  lines.push('', '## Required Prerequisites');
  if (slice.required.length === 0) lines.push('- *(None — jump straight in!)*');
  else slice.required.forEach((id, i) => {
    const b = bMap.get(id);
    const note = rationaleByFrom.get(id);
    lines.push(`${i + 1}. **${b ? b.title : id}**${b && b.author ? ` — ${b.author}` : ''}${note ? `: ${note}` : ''}`);
  });
  if (slice.context.length > 0) {
    lines.push('', '## Optional Context');
    slice.context.forEach((id) => {
      const b = bMap.get(id);
      const note = rationaleByFrom.get(id);
      lines.push(`- ${b ? b.title : id}${b && b.author ? ` — ${b.author}` : ''}${note ? `: ${note}` : ''}`);
    });
  }
  return lines.join('\n');
}
