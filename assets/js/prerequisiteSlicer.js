(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.W40K_SLICER = factory();
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const ERA_RANK_FALLBACK = {
    era1: 1000,
    era2: 2000,
    era3: 3000,
    era4: 3500,
    era5: 3800,
    era6: 3900,
    era7: 4000
  };

  const CONFIDENCE_LABELS = {
    fixed: 'Fixed',
    overlapping: 'Overlapping',
    warp_dilated: 'Warp-Dilated'
  };

  function isCoreBook(book) {
    if (!book) return false;
    if (Array.isArray(book.badges)) return book.badges.includes('Core Spine');
    if (Array.isArray(book.loreRole)) return book.loreRole.includes('core');
    return false;
  }

  function getEraRank(book) {
    if (!book) return 99999;
    if (typeof book.eraRank === 'number' && Number.isFinite(book.eraRank)) return book.eraRank;
    if (book.era && Object.prototype.hasOwnProperty.call(ERA_RANK_FALLBACK, book.era)) {
      return ERA_RANK_FALLBACK[book.era];
    }
    return 99999;
  }

  function getNumericPubYear(book) {
    if (!book) return 9999;
    if (typeof book.pubYear === 'number' && Number.isFinite(book.pubYear)) return book.pubYear;
    if (typeof book.pubYearNum === 'number' && Number.isFinite(book.pubYearNum)) return book.pubYearNum;
    const parsed = parseInt(String(book.pubYear || ''), 10);
    return Number.isFinite(parsed) ? parsed : 9999;
  }

  function resolveTargetBook(books, targetSlugOrId) {
    if (!targetSlugOrId || !Array.isArray(books)) return null;
    const raw = String(targetSlugOrId).trim();
    if (!raw) return null;
    const exact = books.find(b => b && (b.id === raw || b.slug === raw));
    if (exact) return exact;
    const lower = raw.toLowerCase();
    return books.find(b => b && (
      (b.id && b.id.toLowerCase() === lower) ||
      (b.slug && b.slug.toLowerCase() === lower)
    )) || null;
  }

  function normalizeEdge(e) {
    const weight = e.weight === 'hard_prereq' ? 'hard_prereq' : 'soft_context';
    const chronologyConfidence =
      (e.chronologyConfidence === 'overlapping' || e.chronologyConfidence === 'warp_dilated')
        ? e.chronologyConfidence
        : 'fixed';
    return {
      from: e.from,
      to: e.to,
      type: e.type || (weight === 'hard_prereq' ? 'solid' : 'dashed'),
      weight,
      chronologyConfidence,
      spoilerSafeRationale: typeof e.spoilerSafeRationale === 'string' && e.spoilerSafeRationale.trim()
        ? e.spoilerSafeRationale.trim()
        : '',
      spoilerRationale: typeof e.spoilerRationale === 'string' && e.spoilerRationale.trim()
        ? e.spoilerRationale.trim()
        : ''
    };
  }

  function slicePrerequisites(targetIdOrSlug, books, edges, opts) {
    const o = Object.assign({
      mode: 'full',
      includeContext: true,
      coreOnly: false,
      maxDepth: 12
    }, opts || {});

    const bookList = Array.isArray(books) ? books : [];
    const edgeList = Array.isArray(edges) ? edges : [];
    const bookMap = new Map(bookList.map(b => [b.id, b]));
    const resolvedBook = resolveTargetBook(bookList, targetIdOrSlug);

    if (!resolvedBook) {
      return {
        targetId: String(targetIdOrSlug || ''),
        targetBook: null,
        required: [],
        context: [],
        hiddenByCoreFilter: 0,
        cycleIds: [],
        activeEdgeKeys: [],
        edgeMeta: {}
      };
    }

    const targetId = resolvedBook.id;
    const maxHops = o.mode === 'direct' ? 1 : (typeof o.maxDepth === 'number' ? o.maxDepth : 12);

    // Build reverse adjacency list: to -> incoming normalized edges
    const revAdj = new Map();
    const normEdges = [];
    for (let i = 0; i < edgeList.length; i++) {
      const raw = edgeList[i];
      if (!raw || !bookMap.has(raw.from) || !bookMap.has(raw.to)) continue;
      const ne = normalizeEdge(raw);
      normEdges.push(ne);
      let list = revAdj.get(ne.to);
      if (!list) {
        list = [];
        revAdj.set(ne.to, list);
      }
      list.push(ne);
    }

    function runReverseBfs(seeds, allowSoft) {
      const dist = new Map();
      const queue = [];
      for (let i = 0; i < seeds.length; i++) {
        const s = seeds[i];
        if (!dist.has(s)) {
          dist.set(s, 0);
          queue.push({ id: s, depth: 0 });
        }
      }
      let head = 0;
      while (head < queue.length) {
        const cur = queue[head++];
        if (cur.depth >= maxHops) continue;
        const incoming = revAdj.get(cur.id) || [];
        for (let i = 0; i < incoming.length; i++) {
          const e = incoming[i];
          if (!allowSoft && e.weight !== 'hard_prereq') continue;
          if (!dist.has(e.from)) {
            dist.set(e.from, cur.depth + 1);
            queue.push({ id: e.from, depth: cur.depth + 1 });
          }
        }
      }
      return dist;
    }

    // Pass 1: hard_prereq closure only (prevents tier leaking from soft_context parents)
    const requiredDist = runReverseBfs([targetId], false);
    const requiredSet = new Set(requiredDist.keys());
    requiredSet.delete(targetId);

    // Pass 2: optional context reachable from target or any required book
    const contextSet = new Set();
    if (o.includeContext) {
      const ctxSeeds = [targetId].concat(Array.from(requiredSet));
      const allDist = runReverseBfs(ctxSeeds, true);
      allDist.forEach((_, id) => {
        if (id !== targetId && !requiredSet.has(id)) {
          contextSet.add(id);
        }
      });
    }

    // Induce forward subgraph over target + required + context
    const subNodes = new Set([targetId].concat(Array.from(requiredSet), Array.from(contextSet)));
    const fwdAdj = new Map();
    const inDegree = new Map();
    const activeEdgeKeys = [];
    const edgeMeta = {};

    subNodes.forEach(id => {
      fwdAdj.set(id, []);
      inDegree.set(id, 0);
    });

    for (let i = 0; i < normEdges.length; i++) {
      const e = normEdges[i];
      if (!subNodes.has(e.from) || !subNodes.has(e.to)) continue;
      if (!o.includeContext && e.weight !== 'hard_prereq') continue;
      fwdAdj.get(e.from).push(e.to);
      inDegree.set(e.to, (inDegree.get(e.to) || 0) + 1);
      activeEdgeKeys.push(e.from + '->' + e.to);

      // Keep best representative outgoing edge metadata per upstream node for UI display
      const existing = edgeMeta[e.from];
      const preferThis = !existing ||
        (e.to === targetId && existing.to !== targetId) ||
        (e.weight === 'hard_prereq' && existing.weight !== 'hard_prereq') ||
        (e.spoilerSafeRationale && !existing.spoilerSafeRationale);
      if (preferThis) {
        edgeMeta[e.from] = {
          from: e.from,
          to: e.to,
          weight: e.weight,
          chronologyConfidence: e.chronologyConfidence,
          spoilerSafeRationale: e.spoilerSafeRationale,
          spoilerRationale: e.spoilerRationale
        };
      }
    }

    function compareIds(a, b) {
      const ba = bookMap.get(a);
      const bb = bookMap.get(b);
      const eraDiff = getEraRank(ba) - getEraRank(bb);
      if (eraDiff !== 0) return eraDiff;
      const pubDiff = getNumericPubYear(ba) - getNumericPubYear(bb);
      if (pubDiff !== 0) return pubDiff;
      return a.localeCompare(b);
    }

    // Kahn's topological sort with deterministic tie-breaking
    const ready = [];
    inDegree.forEach((deg, id) => {
      if (deg === 0) ready.push(id);
    });
    ready.sort(compareIds);

    const ordered = [];
    while (ready.length > 0) {
      const current = ready.shift();
      ordered.push(current);
      const nexts = fwdAdj.get(current) || [];
      for (let i = 0; i < nexts.length; i++) {
        const nxt = nexts[i];
        const nextDeg = (inDegree.get(nxt) || 1) - 1;
        inDegree.set(nxt, nextDeg);
        if (nextDeg === 0) {
          ready.push(nxt);
          ready.sort(compareIds);
        }
      }
    }

    const orderedSet = new Set(ordered);
    const cycleIds = ordered.length < subNodes.size
      ? Array.from(subNodes).filter(id => !orderedSet.has(id)).sort(compareIds)
      : [];

    // Post-traversal Core Spine display filter so transitive Core links never sever
    let hiddenByCoreFilter = 0;
    function keepForDisplay(id) {
      if (!o.coreOnly || isCoreBook(bookMap.get(id))) return true;
      hiddenByCoreFilter++;
      return false;
    }

    const required = ordered.filter(id => requiredSet.has(id) && keepForDisplay(id));
    const context = ordered.filter(id => contextSet.has(id) && keepForDisplay(id));

    return {
      targetId,
      targetBook: resolvedBook,
      required,
      context,
      hiddenByCoreFilter,
      cycleIds,
      activeEdgeKeys,
      edgeMeta
    };
  }

  function parsePathUrlParams(search, hash, books) {
    const sp = new URLSearchParams(search || '');
    const rawTarget = (sp.get('target') || '').trim();
    const view = (sp.get('view') || '').toLowerCase();
    const rawDepth = (sp.get('depth') || '').toLowerCase();
    const rawCtx = sp.get('ctx');
    const rawCore = sp.get('core');
    const rawSpoiler = (sp.get('spoiler') || '').toLowerCase();

    const depth = rawDepth === 'direct' ? 'direct' : 'full';
    const includeContext = rawCtx === '0' ? false : true;
    const coreOnly = rawCore === '0' ? false : true;
    const spoiler = (rawSpoiler === 'safe' || rawSpoiler === 'full') ? rawSpoiler : null;

    let targetId = null;
    let targetBook = null;
    let invalidTarget = null;

    if (rawTarget) {
      const resolved = resolveTargetBook(books, rawTarget);
      if (resolved) {
        targetId = resolved.id;
        targetBook = resolved;
      } else {
        invalidTarget = rawTarget;
      }
    }

    return {
      view,
      targetId,
      targetBook,
      invalidTarget,
      depth,
      includeContext,
      coreOnly,
      spoiler,
      hash: hash || ''
    };
  }

  function serializePathUrlParams(params, existingSearch, existingHash) {
    const p = params || {};
    const sp = new URLSearchParams(existingSearch || '');

    if (p.view) {
      sp.set('view', p.view);
    }

    // Clear target-related params first so defaults are cleanly omitted
    sp.delete('target');
    sp.delete('depth');
    sp.delete('ctx');
    sp.delete('core');
    sp.delete('spoiler');

    if (p.target) {
      sp.set('target', String(p.target));
      if (p.depth === 'direct') sp.set('depth', 'direct');
      if (p.includeContext === false || p.ctx === '0' || p.ctx === 0) sp.set('ctx', '0');
      if (p.coreOnly === false || p.core === '0' || p.core === 0) sp.set('core', '0');
      if (p.spoiler === 'safe') sp.set('spoiler', 'safe');
      else if (p.spoiler === 'full') sp.set('spoiler', 'full');
    } else if (p.spoiler === 'safe') {
      sp.set('spoiler', 'safe');
    } else if (p.spoiler === 'full') {
      sp.set('spoiler', 'full');
    }

    const q = sp.toString();
    const finalHash = p.hash !== undefined ? p.hash : (existingHash || '');
    return (q ? '?' + q : '') + finalHash;
  }

  function formatPathAsMarkdown(sliceResult, books, opts) {
    const o = Object.assign({ spoilerSafe: false, url: '' }, opts || {});
    const bookMap = new Map((Array.isArray(books) ? books : []).map(b => [b.id, b]));
    const target = sliceResult && (sliceResult.targetBook || bookMap.get(sliceResult.targetId));
    if (!target) return '';

    const lines = [];
    lines.push(`# Reading Path to ${target.title}`);
    if (o.url) lines.push(`Link: ${o.url}`);
    lines.push('');

    function formatRow(id, idx) {
      const b = bookMap.get(id);
      if (!b) return null;
      const meta = (sliceResult.edgeMeta && sliceResult.edgeMeta[id]) || {};
      const conf = CONFIDENCE_LABELS[meta.chronologyConfidence] || 'Fixed';
      const yr = b.pubYear || b.pubYearNum || '';
      const author = b.author ? ` by ${b.author}` : '';
      let note = meta.spoilerSafeRationale || '';
      if (!o.spoilerSafe && meta.spoilerRationale) {
        note = note ? `${note} ${meta.spoilerRationale}` : meta.spoilerRationale;
      }
      const suffix = note ? ` — ${note}` : '';
      return `${idx + 1}. **${b.title}**${author}${yr ? ` (${yr})` : ''} [${conf}]${suffix}`;
    }

    lines.push(`## Required (${sliceResult.required.length})`);
    if (sliceResult.required.length) {
      sliceResult.required.forEach((id, i) => {
        const row = formatRow(id, i);
        if (row) lines.push(row);
      });
    } else {
      lines.push('- None — safe to start directly.');
    }
    lines.push('');

    if (sliceResult.context && sliceResult.context.length) {
      lines.push(`## Optional Context (${sliceResult.context.length})`);
      sliceResult.context.forEach((id, i) => {
        const row = formatRow(id, i);
        if (row) lines.push(row);
      });
      lines.push('');
    }

    const tYr = target.pubYear || target.pubYearNum || '';
    const tAuthor = target.author ? ` by ${target.author}` : '';
    lines.push(`## Target Book`);
    lines.push(`- **${target.title}**${tAuthor}${tYr ? ` (${tYr})` : ''}`);

    if (sliceResult.hiddenByCoreFilter > 0) {
      lines.push('');
      lines.push(`> Note: ${sliceResult.hiddenByCoreFilter} non-core book(s) hidden by Core Spine Only filter.`);
    }

    return lines.join('\n');
  }

  return {
    ERA_RANK_FALLBACK,
    CONFIDENCE_LABELS,
    isCoreBook,
    getEraRank,
    getNumericPubYear,
    resolveTargetBook,
    slicePrerequisites,
    parsePathUrlParams,
    serializePathUrlParams,
    formatPathAsMarkdown
  };
}));
