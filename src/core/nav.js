import { FACTION_GUIDES } from '../data/factionGuides';
import * as W40K_SLICER from '../core/prerequisiteSlicer';
import { closeDetailDrawer, openDetailDrawer, renderInspector, resetDrawerKey, scrollToBookInGraph, scrollToFilteredFactionBooks, scrollToOmniInGraph, syncDrawerDom } from '../components/drawer';
import { AUTHOR_LANES, BOOKS, BOOK_MAP, EDGES, ERA_MAP, FACTION_GUIDE_MAP, M42_SPINE_STEP_MAP, MAJOR_SHIFTS_DATA, OMNI_MAP, PARALLEL_ENTRY_MAP, READING_PATHS, STARTER_VIBES, TIER_ENTRIES, TRACK_MAP, bookMatchesFactionGuide, getFactionGuideBooks } from './catalog';
import { escapeHtml, pulseElement } from './dom';
import { TAB_TO_VIEW_PARAM, ensureBookVisibleForJump, ensureOmniVisibleForJump, ensurePathVisibleForJump, getBookLoreCues, is30kPrequelBook, isZh, syncEraSelectOptions, tBookTitle, tLoc, tFactionGuide, tOmniTitle, tPath, tVibe, ui } from './i18n';
import { VALID_TABS, renderFormatPills, renderTrackPills, switchTab, updateAllViews } from './shell';
import { ALL_FORMATS, state } from './state';
import { applyHighlightClasses, scheduleDrawConnections } from '../views/graph';
import { GALAXY_LOC_MAP, MAP_SEGMENTUM_MAP, frameMapLocations, frameMapSegmentum, getBookAllGalaxyLocIds, getBookGalaxyLocId, getLocSegmentumId, getMapFilteredBooks, renderGalaxyMap } from '../views/map';
import { renderReadingPaths, renderTierList, syncTiersUrl } from './lazyViews';
import { renderCuePills, renderPrimerStarters, renderStartHereBanner } from '../views/start';
import { VARIOUS_AUTHORS_BUCKET, parseBookAuthorBuckets, renderTable, syncAuthorsUrl } from '../views/table';

const VIEW_PARAM_TO_TAB = {
      start: 'start',
      home: 'start',
      chronology: 'graph',
      graph: 'graph',
      table: 'table',
      primer: 'primer',
      guide: 'primer',
      tiers: 'tiers',
      map: 'map',
      shifts: 'shifts',
      'major-shifts': 'shifts',
      'ip-direction': 'shifts',
      ip: 'shifts'
    };

const TRACK_TO_GUIDE_TARGET = {
      core: { type: 'path', id: 'abnett-heresy-arc' },
      inquisition: { type: 'faction', id: 'inquisition' },
      military: { type: 'faction', id: 'astra-militarum' },
      chaos: { type: 'path', id: 'night-lords-adb' },
      xenos: { type: 'path', id: 'brooks-non-sanctus' }
    };

function getGuideTargetLabel(target) {
      if (!target) return '';
      if (target.type === 'vibe') {
        const v = STARTER_VIBES.find(x => x.id === target.id);
        return v ? tVibe(v).vibe : '';
      }
      if (target.type === 'path') {
        const p = READING_PATHS.find(x => x.id === target.id);
        return p ? tPath(p).name : '';
      }
      if (target.type === 'faction') {
        const fg = FACTION_GUIDE_MAP[target.id];
        return fg ? tFactionGuide(fg).name : '';
      }
      return '';
    }

function getGuideTargetForBook(b) {
      if (!b) return null;
      const vibe = STARTER_VIBES.find(v => v.id === b.id);
      if (vibe) return { type: 'vibe', id: vibe.id };
      const pathHit = READING_PATHS.find(p => p.books.includes(b.id));
      if (pathHit) return { type: 'path', id: pathHit.id };
      const coreFg = FACTION_GUIDES.find(fg => fg.startId === b.id || fg.coreArc.includes(b.id));
      if (coreFg) return { type: 'faction', id: coreFg.id };
      const anyFg = FACTION_GUIDES.find(fg => bookMatchesFactionGuide(b, fg));
      if (anyFg) return { type: 'faction', id: anyFg.id };
      return TRACK_TO_GUIDE_TARGET[b.track] || null;
    }

function getGuideTargetForOmni(o) {
      if (!o) return null;
      const fg = FACTION_GUIDES.find(f => f.omniIds.includes(o.id));
      if (fg) return { type: 'faction', id: fg.id };
      const firstBook = o.bookIds && o.bookIds.length ? BOOK_MAP[o.bookIds[0]] : null;
      if (firstBook) return getGuideTargetForBook(firstBook);
      return TRACK_TO_GUIDE_TARGET.core;
    }

function getActivePathSlice() {
      if (!state.pathTargetId || !BOOK_MAP[state.pathTargetId] || !W40K_SLICER) return null;
      return W40K_SLICER.slicePrerequisites(state.pathTargetId, BOOKS, EDGES, {
        mode: state.pathDepth === 'direct' ? 'direct' : 'full',
        includeContext: Boolean(state.pathIncludeContext),
        coreOnly: Boolean(state.pathCoreOnly),
        maxDepth: 12
      });
    }

function toHashRoute(urlWithSearchAndHash) {
      const s = String(urlWithSearchAndHash || '');
      const hIdx = s.indexOf('#');
      const searchPart = (hIdx >= 0 ? s.slice(0, hIdx) : s).replace(/^\?/, '').trim();
      const hashPart = (hIdx >= 0 ? s.slice(hIdx + 1) : '').replace(/\?.*$/, '').trim() || 'graph';
      return '#' + hashPart + (searchPart ? '?' + searchPart : '');
    }

function syncPathUrl(replace) {
      if (!W40K_SLICER) return;
      const tab = (state.activeTab === 'table' || state.activeTab === 'graph') ? state.activeTab : 'graph';
      const targetBook = state.pathTargetId ? BOOK_MAP[state.pathTargetId] : null;
      const existingEraSearch = state.eraScope !== '40k' ? ('?era=' + encodeURIComponent(state.eraScope)) : '';
      const rawUrl = W40K_SLICER.serializePathUrlParams({
        view: TAB_TO_VIEW_PARAM[tab] || 'chronology',
        target: targetBook ? (targetBook.slug || targetBook.id) : null,
        depth: state.pathDepth,
        includeContext: state.pathIncludeContext,
        coreOnly: state.pathCoreOnly,
        spoiler: state.spoilerShield ? 'safe' : 'full',
        hash: '#' + tab
      }, existingEraSearch, '#' + tab);
      const nextHash = toHashRoute(rawUrl);
      try {
        if (window.location.hash === nextHash) return;
        if (replace) history.replaceState(null, '', nextHash);
        else history.pushState(null, '', nextHash);
      } catch (e) {
        try { window.location.hash = nextHash; } catch (e2) {}
      }
    }

function openPathSlicer(bookId, opts) {
      const o = opts || {};
      const resolved = W40K_SLICER.resolveTargetBook(BOOKS, bookId) || BOOK_MAP[bookId];
      if (!resolved) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[W40K] Prerequisite target book not found in catalog:', bookId);
        }
        return;
      }
      const prevTarget = state.pathTargetId;
      state.pathTargetId = resolved.id;
      state.pathNotice = null;
      if (o.depth === 'direct' || o.depth === 'full') state.pathDepth = o.depth;
      if (typeof o.includeContext === 'boolean') state.pathIncludeContext = o.includeContext;
      if (typeof o.coreOnly === 'boolean') state.pathCoreOnly = o.coreOnly;
      state.selectedId = resolved.id;
      state.focusedGraphId = resolved.id;
      state.pinnedOmniId = null;
      state.selectedFactionGuideId = null;
      state.activeFactionGuideId = null;
      state.activePathId = null;
      state.activeVibeGlowId = null;

      // Clear any conflicting filters so the target node & prerequisite chain cannot be occluded
      const targetTab = (o.tab === 'table' || o.tab === 'graph')
        ? o.tab
        : ((state.activeTab === 'table' || state.activeTab === 'graph') ? state.activeTab : 'graph');
      if (targetTab === 'graph' || o.tab === 'graph') {
        state.search = '';
        const si = document.getElementById('search-input');
        if (si) si.value = '';
        state.era = 'all';
        const es = document.getElementById('era-select');
        if (es) es.value = 'all';
        state.track = 'all';
        state.format = 'all';
        state.formats = new Set(ALL_FORMATS);
        state.cueFilter = 'all';
        state.entryOnly = false;
        const et = document.getElementById('entry-only-toggle');
        if (et) et.checked = false;
        state.catalogSort = 'chronological';
        const cs = document.getElementById('catalog-sort-select');
        if (cs) cs.value = 'chronological';
      }

      // Ensure target and all visible sliced path books are not hidden by scopeMode or eraScope
      ensureBookVisibleForJump(resolved.id, { preferAll: true });
      if (!state.pathCoreOnly && state.scopeMode !== 'all') {
        state.scopeMode = 'all';
      }
      const slPre = getActivePathSlice();
      if (slPre) {
        const sliceIds = [slPre.targetId, ...slPre.required, ...(state.pathIncludeContext ? slPre.context : [])];
        const has30 = sliceIds.some(id => is30kPrequelBook(BOOK_MAP[id]));
        const has40 = sliceIds.some(id => BOOK_MAP[id] && !is30kPrequelBook(BOOK_MAP[id]));
        if (has30 && has40 && state.eraScope !== 'all') {
          state.eraScope = 'all';
          state.subEra30k = 'all';
          syncEraSelectOptions();
        }
        sliceIds.forEach(id => ensureBookVisibleForJump(id, { preferAll: true }));
      }

      if (targetTab === 'table') state.tableSubTab = 'books';
      const wasDifferentTab = state.activeTab !== targetTab;
      if (wasDifferentTab) {
        switchTab(targetTab, { fromHash: true });
      }
      resetDrawerKey();
      openDetailDrawer();
      renderStartHereBanner(false);
      renderFormatPills();
      renderCuePills();
      renderTrackPills();
      updateAllViews();
      if (!o.skipUrl) {
        const isFilterOnly = prevTarget === resolved.id && Boolean(o.replace);
        syncPathUrl(isFilterOnly);
      }
      if (state.activeTab === 'graph') {
        scheduleDrawConnections();
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            scrollToBookInGraph(resolved.id, Boolean(o.instant) || wasDifferentTab);
          });
        });
      }
    }

function closePathSlicer(opts) {
      const o = opts || {};
      if (!state.pathTargetId) return;
      state.pathTargetId = null;
      resetDrawerKey();
      if (!o.skipUrl) {
        if (state.activeTab === 'table') {
          syncAuthorsUrl(Boolean(o.replace));
        } else if (state.activeTab === 'tiers') {
          syncTiersUrl(Boolean(o.replace));
        } else {
          pushAppUrl({
            tab: state.activeTab,
            era: state.era !== 'all' ? state.era : undefined,
            faction: state.activeFactionGuideId || undefined,
            path: state.activePathId || undefined,
            scope: (state.scopeMode !== 'core' && (state.activeTab === 'graph' || state.activeTab === 'table')) ? state.scopeMode : undefined
          }, Boolean(o.replace));
        }
      }
      if (o.keepBook && state.selectedId && BOOK_MAP[state.selectedId]) {
        renderInspector();
        applyHighlightClasses();
        renderTable();
      } else {
        closeDetailDrawer();
      }
    }

function buildAppUrl(params) {
      const tab = VALID_TABS.includes(params.tab) ? params.tab : state.activeTab;
      const sp = new URLSearchParams();
      sp.set('view', TAB_TO_VIEW_PARAM[tab] || 'chronology');
      if (tab === 'map') {
        const effMapEra = params.era !== undefined ? params.era : state.mapTimelineEra;
        if (effMapEra && effMapEra !== 'era6' && (effMapEra === 'all' || ERA_MAP[effMapEra])) sp.set('era', effMapEra);
        if (state.mapTimelineMode === 'upto') sp.set('tmode', 'upto');
        if (state.mapSegmentum && state.mapSegmentum !== 'all' && MAP_SEGMENTUM_MAP[state.mapSegmentum]) sp.set('seg', state.mapSegmentum);
        const selLocs = Array.isArray(state.selectedMapLocIds) && state.selectedMapLocIds.length
          ? state.selectedMapLocIds.filter(id => Boolean(GALAXY_LOC_MAP[id]))
          : (state.selectedMapLocId && GALAXY_LOC_MAP[state.selectedMapLocId] ? [state.selectedMapLocId] : []);
        if (params.world && GALAXY_LOC_MAP[params.world]) {
          sp.set('world', params.world);
        } else if (selLocs.length === 1) {
          sp.set('world', selLocs[0]);
        } else if (selLocs.length > 1) {
          sp.set('locs', selLocs.join(','));
        }
      } else {
        if (params.era && ERA_MAP[params.era]) {
          sp.set('era', params.era);
        } else if (tab === 'graph' || tab === 'table' || tab === 'primer') {
          const eScope = params.eraScope !== undefined ? params.eraScope : state.eraScope;
          if (eScope === '30k' || eScope === 'all') sp.set('era', eScope);
        }
        if (params.world && GALAXY_LOC_MAP[params.world]) sp.set('world', params.world);
      }
      if (params.faction && FACTION_GUIDE_MAP[params.faction]) sp.set('faction', params.faction);
      if (params.vibe && BOOK_MAP[params.vibe]) sp.set('vibe', params.vibe);
      if (params.path && (params.path === 'm42-core-spine' || READING_PATHS.some(p => p.id === params.path))) sp.set('path', params.path);
      if (params.book && BOOK_MAP[params.book]) sp.set('book', params.book);
      if (params.omni && OMNI_MAP[params.omni]) sp.set('omni', params.omni);
      if (tab === 'shifts') {
        const sTab = (params.shiftsTab === 'canon' || params.shiftsTab === 'm42' || params.shiftsTab === 'chain' || params.shiftsTab === 'ip')
          ? params.shiftsTab
          : (params.mode === 'state' ? 'm42' : (state.shiftsMode === 'canon' || state.shiftsMode === 'm42' || state.shiftsMode === 'ip' ? state.shiftsMode : 'chain'));
        sp.set('tab', sTab);
      }
      if ((tab === 'graph' || tab === 'table') && (params.scope === 'all' || params.scope === 'essential')) sp.set('scope', params.scope);
      const q = sp.toString();
      const baseHash = (params.preserveHash && window.location.hash)
        ? window.location.hash.split('?')[0]
        : ('#' + tab);
      return baseHash + (q ? '?' + q : '');
    }

function pushAppUrl(params, replace) {
      const nextHash = buildAppUrl(params);
      try {
        if (window.location.hash === nextHash) return;
        if (replace) history.replaceState(null, '', nextHash);
        else history.pushState(null, '', nextHash);
      } catch (e) {
        try { window.location.hash = nextHash; } catch (e2) {}
      }
    }

function syncMapUrl(replace) {
      if (state.activeTab !== 'map') return;
      pushAppUrl({ tab: 'map' }, replace !== false);
    }

function getTabShortLabel(tab) {
      const m = {
        start: ['Start Here', '入坑指引'],
        graph: ['Story Timeline', '故事时间线'],
        table: ['Full Catalog', '全部书目'],
        primer: ['Reading Paths', '阅读路线'],
        tiers: ['Top Books', '高分书单'],
        map: ['Galaxy Map', '银河星图'],
        shifts: ['Lore Changes', '设定变迁']
      };
      const pair = m[tab] || ['View', '视图'];
      return isZh() ? pair[1] : pair[0];
    }

function snapshotNavOrigin(customLabel, customZhLabel) {
      const tab = state.activeTab || 'start';
      let label = customLabel || getTabShortLabel(tab);
      let zhLabel = customZhLabel || getTabShortLabel(tab);
      if (!customLabel) {
        if (state.selectedId && BOOK_MAP[state.selectedId]) {
          const bk = BOOK_MAP[state.selectedId];
          label = `${tBookTitle(bk, true)} (${getTabShortLabel(tab)})`;
          zhLabel = `《${tBookTitle(bk, true)}》（${getTabShortLabel(tab)}）`;
        } else if (state.pinnedOmniId && OMNI_MAP[state.pinnedOmniId]) {
          const om = OMNI_MAP[state.pinnedOmniId];
          label = `${tOmniTitle(om)} (${getTabShortLabel(tab)})`;
          zhLabel = `《${tOmniTitle(om)}》（${getTabShortLabel(tab)}）`;
        } else if (tab === 'map' && state.selectedMapLocId && GALAXY_LOC_MAP[state.selectedMapLocId]) {
          const l = GALAXY_LOC_MAP[state.selectedMapLocId];
          label = `${tLoc(l, 'short')} (Map)`;
          zhLabel = `${tLoc(l, 'short')}（星图）`;
        } else if (tab === 'table' && state.tableSubTab === 'author' && state.tableAuthorName) {
          label = `${state.tableAuthorName} (Authors)`;
          zhLabel = `${state.tableAuthorName}（作者）`;
        } else if (tab === 'table' && state.tableSubTab === 'author-lanes') {
          label = 'Author Roles';
          zhLabel = '作者分工';
        }
      }
      return {
        tab,
        label,
        zhLabel,
        bookId: state.selectedId || null,
        omniId: state.pinnedOmniId || null,
        factionGuideId: state.selectedFactionGuideId || null,
        activeFactionGuideId: state.activeFactionGuideId || null,
        activePathId: state.activePathId || null,
        activeVibeGlowId: state.activeVibeGlowId || null,
        pathTargetId: state.pathTargetId || null,
        pathDepth: state.pathDepth || 'full',
        pathIncludeContext: Boolean(state.pathIncludeContext),
        pathCoreOnly: Boolean(state.pathCoreOnly),
        drawerOpen: Boolean(state.drawerOpen),
        locId: state.selectedMapLocId || null,
        locIds: Array.isArray(state.selectedMapLocIds) ? state.selectedMapLocIds.slice() : [],
        mapEra: state.mapTimelineEra || 'era6',
        mapMode: state.mapTimelineMode || 'only',
        mapSeg: state.mapSegmentum || 'all',
        shiftsMode: state.shiftsMode || 'chain',
        shiftsCategory: state.shiftsCategory || 'all',
        powerGroupFilter: state.powerGroupFilter || 'all',
        powerStatusFilter: state.powerStatusFilter || 'all',
        tableSubTab: state.tableSubTab || 'books',
        authorName: state.tableAuthorName || null,
        tableAuthorFilter: state.tableAuthorFilter || null,
        tableSeriesFilter: state.tableSeriesFilter || null,
        tableParallelFilter: state.tableParallelFilter || 'all',
        tierMode: state.tierMode || 'tiers',
        tierRealm: state.tierRealm || 'all',
        tier40kEras: state.tier40kEras ? Array.from(state.tier40kEras) : null,
        eraScope: state.eraScope || '40k',
        subEra30k: state.subEra30k || 'all',
        era: state.era || 'all',
        track: state.track || 'all',
        formats: state.formats ? Array.from(state.formats) : ALL_FORMATS.slice(),
        cueFilter: state.cueFilter || 'all',
        entryOnly: Boolean(state.entryOnly),
        catalogSort: state.catalogSort || 'chronological',
        layoutMode: state.layoutMode || 'vertical',
        search: state.search || '',
        scopeMode: state.scopeMode || 'core',
        scrollY: window.scrollY || 0
      };
    }

function renderCrossViewTrailBar() {
      const bar = document.getElementById('cross-view-trail-bar');
      if (!bar) return;
      const stack = Array.isArray(state.navOriginStack) ? state.navOriginStack : [];
      if (!stack.length) {
        bar.classList.add('hidden');
        bar.innerHTML = '';
        return;
      }
      const prev = stack[stack.length - 1];
      const trailNames = stack.slice(-3).map(s => isZh() ? s.zhLabel : s.label).concat([getTabShortLabel(state.activeTab)]);
      bar.innerHTML = `
        <div class="flex flex-wrap items-center gap-2 min-w-0">
          <button type="button" id="cross-trail-return-btn" class="cross-view-trail-btn">
            <span aria-hidden="true">←</span>
            <span>${ui('Return to ', '返回 ')}${escapeHtml(isZh() ? prev.zhLabel : prev.label)}</span>
          </button>
          <span class="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-[var(--muted-foreground)] truncate max-w-[460px]">
            ${trailNames.map((nm, i) => i === trailNames.length - 1
              ? `<strong class="text-[var(--foreground)]">${escapeHtml(nm)}</strong>`
              : `<span>${escapeHtml(nm)}</span><span aria-hidden="true" opacity="0.5">›</span>`).join('')}
          </span>
        </div>
        <button type="button" id="cross-trail-dismiss-btn" class="text-[11px] font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] px-2 py-0.5 cursor-pointer" aria-label="${ui('Dismiss trail', '关闭返回条')}">×</button>
      `;
      bar.classList.remove('hidden');
      const retBtn = document.getElementById('cross-trail-return-btn');
      if (retBtn) retBtn.addEventListener('click', () => returnToNavOrigin());
      const disBtn = document.getElementById('cross-trail-dismiss-btn');
      if (disBtn) disBtn.addEventListener('click', () => { state.navOriginStack = []; renderCrossViewTrailBar(); });
    }

function recordNavOrigin(customLabel, customZhLabel) {
      if (!Array.isArray(state.navOriginStack)) state.navOriginStack = [];
      const snap = snapshotNavOrigin(customLabel, customZhLabel);
      const top = state.navOriginStack[state.navOriginStack.length - 1];
      if (top && top.tab === snap.tab && top.bookId === snap.bookId && top.omniId === snap.omniId && top.locId === snap.locId && top.authorName === snap.authorName) {
        renderCrossViewTrailBar();
        return;
      }
      state.navOriginStack.push(snap);
      if (state.navOriginStack.length > 5) state.navOriginStack.shift();
      renderCrossViewTrailBar();
    }

function returnToNavOrigin() {
      if (!Array.isArray(state.navOriginStack) || !state.navOriginStack.length) return;
      const snap = state.navOriginStack.pop();
      state.eraScope = snap.eraScope || state.eraScope;
      state.subEra30k = snap.subEra30k || 'all';
      state.era = snap.era || 'all';
      state.track = snap.track || 'all';
      state.formats = Array.isArray(snap.formats) ? new Set(snap.formats) : new Set(ALL_FORMATS);
      state.cueFilter = snap.cueFilter || 'all';
      state.entryOnly = Boolean(snap.entryOnly);
      state.catalogSort = snap.catalogSort || 'chronological';
      state.layoutMode = snap.layoutMode || 'vertical';
      if (typeof snap.search === 'string') {
        state.search = snap.search;
        const si = document.getElementById('search-input');
        if (si) si.value = snap.search;
      }
      const etEl = document.getElementById('entry-only-toggle');
      if (etEl) etEl.checked = state.entryOnly;
      const csEl = document.getElementById('catalog-sort-select');
      if (csEl) csEl.value = state.catalogSort;
      if (snap.scopeMode) state.scopeMode = snap.scopeMode;
      syncEraSelectOptions();
      state.selectedId = snap.bookId && BOOK_MAP[snap.bookId] ? snap.bookId : null;
      state.pinnedOmniId = snap.omniId && OMNI_MAP[snap.omniId] ? snap.omniId : null;
      state.selectedFactionGuideId = snap.factionGuideId && FACTION_GUIDE_MAP[snap.factionGuideId] ? snap.factionGuideId : null;
      state.activeFactionGuideId = snap.activeFactionGuideId && FACTION_GUIDE_MAP[snap.activeFactionGuideId] ? snap.activeFactionGuideId : null;
      state.activePathId = snap.activePathId && READING_PATHS.some(p => p.id === snap.activePathId) ? snap.activePathId : null;
      state.activeVibeGlowId = snap.activeVibeGlowId && BOOK_MAP[snap.activeVibeGlowId] ? snap.activeVibeGlowId : null;
      state.pathTargetId = snap.pathTargetId && BOOK_MAP[snap.pathTargetId] ? snap.pathTargetId : null;
      state.pathDepth = snap.pathDepth === 'direct' ? 'direct' : 'full';
      state.pathIncludeContext = Boolean(snap.pathIncludeContext);
      state.pathCoreOnly = Boolean(snap.pathCoreOnly);
      state.selectedMapLocId = snap.locId && GALAXY_LOC_MAP[snap.locId] ? snap.locId : null;
      state.selectedMapLocIds = Array.isArray(snap.locIds) ? snap.locIds.filter(id => Boolean(GALAXY_LOC_MAP[id])) : [];
      if (snap.tab === 'map') {
        state.mapTimelineEra = snap.mapEra || 'era6';
        state.mapTimelineMode = snap.mapMode || 'only';
        state.mapSegmentum = snap.mapSeg || 'all';
      }
      if (snap.tab === 'shifts') {
        state.shiftsMode = snap.shiftsMode || 'chain';
        state.shiftsCategory = snap.shiftsCategory || 'all';
        state.powerGroupFilter = snap.powerGroupFilter || 'all';
        state.powerStatusFilter = snap.powerStatusFilter || 'all';
      }
      if (snap.tab === 'table') {
        state.tableSubTab = snap.tableSubTab || 'books';
        state.tableAuthorName = snap.authorName || null;
        state.tableAuthorFilter = snap.tableAuthorFilter || null;
        state.tableSeriesFilter = snap.tableSeriesFilter || null;
        state.tableParallelFilter = snap.tableParallelFilter || 'all';
      } else {
        state.tableSeriesFilter = null;
        state.tableAuthorFilter = null;
      }
      if (snap.tab === 'tiers') {
        state.tierMode = snap.tierMode || 'tiers';
        state.tierRealm = snap.tierRealm || 'all';
        if (Array.isArray(snap.tier40kEras)) state.tier40kEras = new Set(snap.tier40kEras);
      }
      const restoreOpen = Boolean(snap.drawerOpen && (state.pathTargetId || state.selectedId || state.pinnedOmniId || state.selectedFactionGuideId || (snap.tab === 'map' && state.selectedMapLocIds.length === 1)));
      resetDrawerKey();
      switchTab(snap.tab, { fromHash: true });
      state.drawerOpen = restoreOpen;
      if (state.pathTargetId && (snap.tab === 'graph' || snap.tab === 'table')) {
        syncPathUrl(true);
      } else if (snap.tab === 'table') {
        syncAuthorsUrl(true);
      } else if (snap.tab === 'tiers') {
        syncTiersUrl(true);
      } else {
        pushAppUrl({
          tab: snap.tab,
          era: (snap.tab === 'graph' && state.era !== 'all') ? state.era : undefined,
          faction: state.activeFactionGuideId || undefined,
          path: state.activePathId || undefined,
          book: state.selectedId || undefined,
          omni: state.pinnedOmniId || undefined,
          world: (snap.tab === 'map' && state.selectedMapLocIds.length === 1) ? state.selectedMapLocIds[0] : undefined,
          shiftsTab: snap.tab === 'shifts' ? state.shiftsMode : undefined,
          scope: (state.scopeMode !== 'core' && snap.tab === 'graph') ? state.scopeMode : undefined
        }, true);
      }
      updateAllViews();
      if (snap.tab === 'map' && state.mapSegmentum !== 'all') frameMapSegmentum(state.mapSegmentum);
      else if (snap.tab === 'map' && state.selectedMapLocIds.length >= 1 && state.selectedMapLocIds[0] !== 'galaxy-wide') frameMapLocations(state.selectedMapLocIds, { maxZoom: 1.9 });
      else if (snap.scrollY) requestAnimationFrame(() => window.scrollTo({ top: snap.scrollY, behavior: 'smooth' }));
      renderCrossViewTrailBar();
    }

function openBookOnGalaxyMap(bookId, focusLocId) {
      const bk = bookId ? BOOK_MAP[bookId] : null;
      const allIds = bk
        ? getBookAllGalaxyLocIds(bk).filter(id => Boolean(GALAXY_LOC_MAP[id]))
        : ((focusLocId && GALAXY_LOC_MAP[focusLocId]) ? [focusLocId] : []);
      const realIds = allIds.filter(id => id !== 'galaxy-wide');
      const finalIds = realIds.length ? realIds : (focusLocId && GALAXY_LOC_MAP[focusLocId] ? [focusLocId] : []);
      if (!finalIds.length) return;
      recordNavOrigin();
      if (state.mapSegmentum !== 'all' && !finalIds.some(id => getLocSegmentumId(GALAXY_LOC_MAP[id]) === state.mapSegmentum)) {
        state.mapSegmentum = 'all';
      }
      if (bk) {
        const curFiltered = getMapFilteredBooks(false);
        const visibleInEra = curFiltered.some(x => x.id === bk.id);
        if (!visibleInEra && state.mapTimelineEra !== 'all') state.mapTimelineEra = 'all';
      } else {
        const curFiltered = getMapFilteredBooks(false);
        const anyAtWorld = curFiltered.some(x => getBookGalaxyLocId(x) === finalIds[0]);
        if (!anyAtWorld && state.mapTimelineEra !== 'all') state.mapTimelineEra = 'all';
      }
      state.selectedMapLocIds = finalIds;
      state.selectedMapLocId = finalIds[0];
      state.planetDrawerTab = 'overview';
      state.planetBackId = null;
      state.selectedId = bk ? bk.id : null;
      state.pinnedOmniId = null;
      state.focusedGraphId = null;
      state.drawerOpen = Boolean(bk) || finalIds.length === 1;
      resetDrawerKey();
      switchTab('map', { fromHash: true });
      syncMapUrl(true);
      renderGalaxyMap();
      renderInspector();
      syncDrawerDom();
      requestAnimationFrame(() => frameMapLocations(finalIds, { maxZoom: 1.9, singleZoom: 1.75 }));
    }

function resolveShiftTabForId(sid) {
      const d = MAJOR_SHIFTS_DATA || {};
      if (!sid) return 'chain';
      if (Array.isArray(d.shifts) && d.shifts.some(s => s.id === sid)) return 'chain';
      if (Array.isArray(d.retcons) && d.retcons.some(r => r.id === sid)) return 'canon';
      if (Array.isArray(d.nonShifts) && d.nonShifts.some(n => n.id === sid)) return 'canon';
      if (Array.isArray(d.mysteries) && d.mysteries.some(m => m.id === sid)) return 'm42';
      if (d.editionPacingGap && Array.isArray(d.editionPacingGap.editions) && d.editionPacingGap.editions.some(e => e.id === sid)) return 'ip';
      return 'chain';
    }

function getBookCrossConnections(b, prevEdges, nextEdges, omniList, validMapAnchors) {
      const paths = READING_PATHS.filter(p => Array.isArray(p.books) && p.books.includes(b.id));
      const spineStep = M42_SPINE_STEP_MAP[b.id] || null;
      const parallelEntry = PARALLEL_ENTRY_MAP[b.id] || null;
      const authorBuckets = parseBookAuthorBuckets(b.author || '');
      const primaryAuthor = authorBuckets.find(n => n !== VARIOUS_AUTHORS_BUCKET) || null;
      const authorLane = primaryAuthor ? (AUTHOR_LANES.find(l => l.authorName === primaryAuthor) || null) : null;
      const authorBookCount = primaryAuthor
        ? BOOKS.filter(x => parseBookAuthorBuckets(x.author || '').includes(primaryAuthor)).length
        : 0;
      const directTier = TIER_ENTRIES.find(te => te.kind === 'book' && te.id === b.id) || null;
      const omniTier = (!directTier && omniList.length)
        ? (TIER_ENTRIES.find(te => te.kind === 'omni' && omniList.some(o => o.id === te.id)) || null)
        : null;
      const tierEntry = directTier || omniTier;
      const cues = getBookLoreCues(b);
      const pacingHit = (MAJOR_SHIFTS_DATA && MAJOR_SHIFTS_DATA.editionPacingGap && Array.isArray(MAJOR_SHIFTS_DATA.editionPacingGap.editions))
        ? (MAJOR_SHIFTS_DATA.editionPacingGap.editions.find(ed => Array.isArray(ed.anchorBooks) && ed.anchorBooks.some(a => a.id === b.id)) || null)
        : null;
      const shiftId = cues.shiftId || null;
      const shiftTab = shiftId ? resolveShiftTabForId(shiftId) : (pacingHit ? 'ip' : 'chain');
      const mapIds = Array.isArray(validMapAnchors) ? validMapAnchors.filter(id => id !== 'galaxy-wide') : [];
      return {
        graphCount: (prevEdges ? prevEdges.length : 0) + (nextEdges ? nextEdges.length : 0),
        omniCount: omniList ? omniList.length : 0,
        paths,
        spineStep,
        parallelEntry,
        pathCount: paths.length + (spineStep ? 1 : 0) + (parallelEntry ? 1 : 0),
        mapCount: mapIds.length,
        mapIds,
        primaryAuthor,
        authorLane,
        authorBookCount,
        tierEntry,
        shiftId,
        shiftTab,
        pacingHit
      };
    }

function buildBookStoryWebHtml(b, cx) {
      const tr = TRACK_MAP[b.track];
      const centerColor = tr ? tr.colorVar : 'var(--primary)';
      const shortTitle = tBookTitle(b, true);
      const centerLabel = shortTitle.length > 16 ? shortTitle.slice(0, 15) + '…' : shortTitle;
      const nodes = [
        { key: 'graph', x: 52, y: 34, color: 'var(--primary)', label: ui('Graph', '图谱'), sub: cx.graphCount ? `${cx.graphCount} ${ui(cx.graphCount === 1 ? 'link' : 'links', '关联')}` : ui('Standalone', '独立'), active: true },
        { key: 'omni', x: 268, y: 34, color: 'var(--chart-6)', label: ui('Omnibus', '合集'), sub: cx.omniCount ? `${cx.omniCount} ${ui('vol', '卷')}` : ui('Single', '单本'), active: cx.omniCount > 0 },
        { key: 'paths', x: 40, y: 88, color: 'var(--chart-2)', label: ui('Paths', '路线'), sub: cx.spineStep ? `#${cx.spineStep.step}/8 ${ui('Spine', '主线')}` : (cx.pathCount ? `${cx.pathCount} ${ui('route', '路线')}` : ui('None', '暂无')), active: cx.pathCount > 0 },
        { key: 'map', x: 280, y: 88, color: 'var(--chart-3)', label: ui('Map', '星图'), sub: cx.mapCount ? `${cx.mapCount} ${ui(cx.mapCount === 1 ? 'world' : 'worlds', '星区')}` : ui('Void', '跨星区'), active: cx.mapCount > 0 },
        { key: 'author', x: 60, y: 142, color: 'var(--warning)', label: ui('Author', '作者'), sub: cx.authorBookCount ? `${cx.authorBookCount} ${ui('works', '部')}` : ui('Various', '合著'), active: Boolean(cx.primaryAuthor) },
        { key: 'rank', x: 260, y: 142, color: 'var(--chart-4)', label: cx.shiftId ? ui('Shift', '剧变') : ui('Tier', '口碑'), sub: cx.tierEntry ? `${cx.tierEntry.tier}-${ui('Tier', '级')}` : (cx.shiftId ? ui('Major', '重大') : (cx.pacingHit ? cx.pacingHit.edition.split(' ')[0] : ui('Unranked', '未上榜'))), active: Boolean(cx.tierEntry || cx.shiftId || cx.pacingHit) }
      ];
      return `
        <div class="story-web-card space-y-1.5" aria-label="${ui('Interactive Story Web connecting this book across views', '跨视图故事关联星图')}">
          <div class="flex items-center justify-between gap-2 px-1">
            <span class="ui-section-label">${ui('Story Web · Cross-View Map', '故事关联星图 · 跨视图直达')}</span>
            <span class="text-[10.5px] font-medium text-[var(--muted-foreground)]">${ui('Click any node', '点击节点跳转')}</span>
          </div>
          <svg viewBox="0 0 320 176" class="story-web-svg" role="group" aria-label="${ui('Connections for ', '关联视图：')}${escapeHtml(shortTitle)}">
            ${nodes.map(n => {
              const mx = (160 + n.x) / 2;
              const my = (88 + n.y) / 2 + (n.y < 88 ? -8 : (n.y > 88 ? 8 : 0));
              const d = `M 160 88 Q ${mx.toFixed(0)} ${my.toFixed(0)} ${n.x} ${n.y}`;
              return `<path class="story-web-spoke" d="${d}" fill="none" stroke="${n.active ? n.color : 'var(--muted-foreground)'}" stroke-width="${n.active ? '1.7' : '1'}" stroke-opacity="${n.active ? '0.62' : '0.28'}" ${n.active ? '' : 'stroke-dasharray="3 4"'} />`;
            }).join('')}
            ${nodes.map(n => {
              const labelW = 74;
              const rx = Math.max(2, Math.min(320 - labelW - 2, n.x - labelW / 2));
              const ry = n.y - 17;
              return `
                <g class="story-web-node ${n.active ? '' : 'is-inactive'}" ${n.active ? `role="button" tabindex="0" data-storyweb-action="${n.key}" data-book="${escapeHtml(b.id)}" aria-label="${escapeHtml(n.label + ': ' + n.sub)}"` : 'aria-disabled="true"'}>
                  <rect class="story-web-pill" x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${labelW}" height="34" rx="10" fill="var(--background)" stroke="${n.active ? n.color : 'var(--card-border)'}" stroke-opacity="${n.active ? '0.78' : '0.5'}" stroke-width="1.2" />
                  <text x="${(rx + labelW / 2).toFixed(1)}" y="${(n.y - 2).toFixed(1)}" text-anchor="middle" fill="${n.active ? 'var(--foreground)' : 'var(--muted-foreground)'}" font-size="10.5" font-weight="700">${escapeHtml(n.label)}</text>
                  <text x="${(rx + labelW / 2).toFixed(1)}" y="${(n.y + 11).toFixed(1)}" text-anchor="middle" fill="${n.active ? n.color : 'var(--muted-foreground)'}" font-size="9.5" font-weight="700" font-family="ui-monospace, monospace">${escapeHtml(n.sub)}</text>
                </g>
              `;
            }).join('')}
            <circle cx="160" cy="88" r="30" fill="${centerColor}" opacity="0.16" />
            <rect x="112" y="69" width="96" height="38" rx="12" fill="var(--card)" stroke="${centerColor}" stroke-width="2" />
            <text x="160" y="85" text-anchor="middle" fill="var(--foreground)" font-size="9.5" font-weight="800">${escapeHtml(centerLabel)}</text>
            <text x="160" y="98" text-anchor="middle" fill="${centerColor}" font-size="8.5" font-weight="700">${escapeHtml(ui('THIS BOOK', '当前书目'))}</text>
          </svg>
        </div>
      `;
    }

function navigateToGuideTarget(target) {
      if (!target) {
        switchTab('primer', { fromHash: true });
        pushAppUrl({ tab: 'primer' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      state.selectedId = null;
      state.pinnedOmniId = null;
      state.selectedFactionGuideId = null;
      state.factionBackId = null;
      state.drawerOpen = false;
      syncDrawerDom();
      switchTab('primer', { fromHash: true });
      renderPrimerStarters();
      renderReadingPaths();
      const urlParams = { tab: 'primer' };
      let elId = 'm42-spine-parallel-section';
      if (target.type === 'faction' && FACTION_GUIDE_MAP[target.id]) {
        state.factionGuideCategory = FACTION_GUIDE_MAP[target.id].category || 'all';
        state.factionGuideSearch = '';
        renderPrimerStarters();
        urlParams.faction = target.id;
        elId = 'guide-faction-' + target.id;
      } else if (target.type === 'vibe' && BOOK_MAP[target.id]) {
        urlParams.vibe = target.id;
        elId = 'guide-vibe-' + target.id;
      } else if (target.type === 'path' && READING_PATHS.some(p => p.id === target.id)) {
        urlParams.path = target.id;
        elId = 'guide-path-' + target.id;
      }
      pushAppUrl(urlParams);
      requestAnimationFrame(() => {
        const el = document.getElementById(elId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          pulseElement(el);
        }
      });
    }

function navigateToGraphSelection(opts) {
      const o = opts || {};
      const skipUrl = Boolean(o.skipUrl);
      state.search = '';
      const si = document.getElementById('search-input');
      if (si) si.value = '';
      if (o.eraScope === '30k' || o.eraScope === '40k' || o.eraScope === 'all') {
        state.eraScope = o.eraScope;
      } else if (o.era === 'era1' || o.era === 'era2') {
        state.eraScope = '30k';
      } else if (o.era === 'era3') {
        state.eraScope = '40k';
      } else if (o.era && ERA_MAP[o.era]) {
        state.eraScope = '40k';
      }
      state.subEra30k = 'all';
      state.era = (o.era && ERA_MAP[o.era]) ? o.era : 'all';
      syncEraSelectOptions();
      state.track = 'all';
      state.formats = new Set(ALL_FORMATS);
      state.cueFilter = 'all';
      state.entryOnly = false;
      const et = document.getElementById('entry-only-toggle');
      if (et) et.checked = false;
      state.catalogSort = 'chronological';
      const cs = document.getElementById('catalog-sort-select');
      if (cs) cs.value = 'chronological';
      state.pathTargetId = null;
      state.selectedMapLocId = null;
      state.selectedMapLocIds = [];
      state.planetBackId = null;
      state.factionBackId = null;

      state.activeFactionGuideId = (o.faction && FACTION_GUIDE_MAP[o.faction]) ? o.faction : null;
      state.activePathId = (o.path && (o.path === 'm42-core-spine' || READING_PATHS.some(p => p.id === o.path))) ? o.path : null;
      state.pinnedOmniId = (o.omni && OMNI_MAP[o.omni]) ? o.omni : null;
      state.activeVibeGlowId = (o.vibe && BOOK_MAP[o.vibe]) ? o.vibe : null;

      const targetBookId = (o.book && BOOK_MAP[o.book]) ? o.book : ((o.vibe && BOOK_MAP[o.vibe]) ? o.vibe : null);

      // Deep-link safety: auto-expand scope if target book, omnibus, path, or faction includes hidden items
      if (o.scope === 'all' || o.scope === 'core' || o.scope === 'essential') {
        state.scopeMode = o.scope;
        state.autoExpandedNotice = null;
      }
      if (targetBookId) ensureBookVisibleForJump(targetBookId);
      if (state.pinnedOmniId) ensureOmniVisibleForJump(state.pinnedOmniId);
      if (state.activePathId) {
        const pObj = READING_PATHS.find(p => p.id === state.activePathId);
        if (pObj) ensurePathVisibleForJump(pObj);
        else if (state.activePathId === 'm42-core-spine') {
          state.eraScope = '40k';
          syncEraSelectOptions();
        }
      }
      if (state.activeFactionGuideId) {
        const fgCheck = FACTION_GUIDE_MAP[state.activeFactionGuideId];
        if (fgCheck && !targetBookId) {
          const fgBooks = getFactionGuideBooks(fgCheck);
          const has30 = fgBooks.some(is30kPrequelBook);
          const has40 = fgBooks.some(b => !is30kPrequelBook(b));
          if (!has40 && has30 && state.eraScope === '40k') {
            state.eraScope = '30k';
            syncEraSelectOptions();
          } else if (has30 && fgCheck.startId && is30kPrequelBook(BOOK_MAP[fgCheck.startId]) && state.eraScope === '40k') {
            state.eraScope = 'all';
            syncEraSelectOptions();
          }
        }
        if (state.scopeMode !== 'all') {
          state.scopeMode = 'all';
          state.autoExpandedNotice = { kind: 'faction', id: state.activeFactionGuideId, scope: 'all' };
        }
      }

      if (o.vibe && BOOK_MAP[o.vibe]) {
        state.starterMode = 'vibe';
        try { localStorage.setItem('w40k_starter_mode', 'vibe'); } catch (e) {}
      } else if (o.faction && FACTION_GUIDE_MAP[o.faction]) {
        state.starterMode = 'faction';
        state.factionGuideCategory = FACTION_GUIDE_MAP[o.faction].category || 'all';
        state.factionGuideSearch = '';
        try { localStorage.setItem('w40k_starter_mode', 'faction'); } catch (e) {}
      }

      if (state.pinnedOmniId) {
        state.selectedId = null;
        state.selectedFactionGuideId = null;
        state.focusedGraphId = null;
        state.drawerOpen = true;
      } else if (targetBookId) {
        state.selectedId = targetBookId;
        state.selectedFactionGuideId = null;
        state.focusedGraphId = targetBookId;
        state.drawerOpen = true;
      } else if (state.activeFactionGuideId) {
        state.selectedId = null;
        state.selectedFactionGuideId = state.activeFactionGuideId;
        state.focusedGraphId = null;
        state.drawerOpen = true;
      } else {
        state.selectedId = null;
        state.selectedFactionGuideId = null;
        state.focusedGraphId = null;
        state.drawerOpen = false;
      }

      switchTab('graph', { fromHash: true });
      if (!skipUrl) {
        pushAppUrl({
          tab: 'graph',
          era: state.era !== 'all' ? state.era : undefined,
          faction: state.activeFactionGuideId || undefined,
          vibe: (o.vibe && BOOK_MAP[o.vibe]) ? o.vibe : undefined,
          path: state.activePathId || undefined,
          book: targetBookId || undefined,
          omni: state.pinnedOmniId || undefined,
          scope: state.scopeMode !== 'core' ? state.scopeMode : undefined
        });
      }
      resetDrawerKey();
      renderStartHereBanner(true);
      updateAllViews();

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (state.pinnedOmniId) {
            scrollToOmniInGraph(state.pinnedOmniId, true);
          } else if (targetBookId) {
            scrollToBookInGraph(targetBookId, true);
          } else if (state.activePathId) {
          const pObj = READING_PATHS.find(p => p.id === state.activePathId);
          if (pObj && pObj.books[0]) {
            scrollToBookInGraph(pObj.books[0], true);
            pulseElement(document.querySelector(`[data-book-card="${pObj.books[0]}"]`));
          }
        } else if (state.activeFactionGuideId) {
          const fg = FACTION_GUIDE_MAP[state.activeFactionGuideId];
          scrollToFilteredFactionBooks(state.activeFactionGuideId, { instant: true });
          if (fg) pulseElement(document.querySelector(`[data-faction-guide="${fg.id}"]`));
          } else if (state.era !== 'all') {
            const firstTrack = document.querySelector('#faction-tracks-container > section[id^="track-section-"]');
            if (firstTrack) {
              const rect = firstTrack.getBoundingClientRect();
              window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - 24), behavior: 'auto' });
              pulseElement(firstTrack);
            }
          }
        });
      });
    }

function navigateFromShiftJump(jump) {
      if (!jump) return;
      if (jump.view === 'table') {
        state.search = '';
        const si = document.getElementById('search-input');
        if (si) si.value = '';
        if (jump.era === 'era1' || jump.era === 'era2') state.eraScope = '30k';
        else if (jump.era === 'era3') state.eraScope = 'all';
        else if (jump.era && ERA_MAP[jump.era]) state.eraScope = '40k';
        state.subEra30k = 'all';
        state.era = (jump.era && ERA_MAP[jump.era]) ? jump.era : 'all';
        syncEraSelectOptions();
        state.track = 'all';
        state.formats = new Set(ALL_FORMATS);
        state.cueFilter = 'all';
        state.entryOnly = false;
        const et = document.getElementById('entry-only-toggle');
        if (et) et.checked = false;
        state.activeFactionGuideId = (jump.faction && FACTION_GUIDE_MAP[jump.faction]) ? jump.faction : null;
        if (jump.scope === 'all' || state.activeFactionGuideId) {
          state.scopeMode = 'all';
          if (state.activeFactionGuideId) state.autoExpandedNotice = { kind: 'faction', id: state.activeFactionGuideId, scope: 'all' };
        }
        if (jump.book && BOOK_MAP[jump.book]) ensureBookVisibleForJump(jump.book);
        state.selectedFactionGuideId = null;
        state.activeVibeGlowId = null;
        state.activePathId = null;
        state.selectedId = (jump.book && BOOK_MAP[jump.book]) ? jump.book : null;
        state.pinnedOmniId = null;
        state.focusedGraphId = null;
        state.drawerOpen = Boolean(state.selectedId);
        switchTab('table', { fromHash: true });
        pushAppUrl({
          tab: 'table',
          era: state.era !== 'all' ? state.era : undefined,
          faction: state.activeFactionGuideId || undefined,
          book: state.selectedId || undefined,
          scope: state.scopeMode !== 'core' ? state.scopeMode : undefined
        });
        updateAllViews();
        const tbl = document.getElementById('view-table');
        if (tbl) tbl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (jump.view === 'map') {
        state.selectedFactionGuideId = null;
        state.activeVibeGlowId = null;
        state.factionBackId = null;
        state.selectedId = null;
        state.pinnedOmniId = null;
        state.focusedGraphId = null;
        state.selectedMapLocId = (jump.world && GALAXY_LOC_MAP[jump.world]) ? jump.world : null;
        state.mapTimelineEra = (jump.mapEra && ERA_MAP[jump.mapEra]) ? jump.mapEra : 'all';
        state.mapTimelineMode = 'only';
        state.planetDrawerTab = 'overview';
        state.planetBackId = null;
        state.drawerOpen = Boolean(state.selectedMapLocId);
        resetDrawerKey();
        switchTab('map', { fromHash: true });
        pushAppUrl({
          tab: 'map',
          world: state.selectedMapLocId || undefined,
          era: state.mapTimelineEra !== 'all' ? state.mapTimelineEra : undefined
        });
        renderGalaxyMap();
        renderInspector();
        syncDrawerDom();
        const mapEl = document.getElementById('view-map');
        if (mapEl) mapEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      navigateToGraphSelection({
        era: jump.era,
        faction: jump.faction,
        path: jump.path,
        book: jump.book,
        omni: jump.omni,
        scope: jump.scope
      });
    }

function getPowerStatusAccent(statusKey) {
      if (statusKey === 'sanctus' || statusKey === 'active') return 'var(--primary)';
      if (statusKey === 'nihilus' || statusKey === 'partial') return 'var(--chart-2)';
      if (statusKey === 'daemon') return 'var(--chart-4)';
      if (statusKey === 'missing') return 'var(--warning)';
      if (statusKey === 'mystery') return 'var(--chart-6)';
      return 'var(--muted-foreground)';
    }

export { TRACK_TO_GUIDE_TARGET, VIEW_PARAM_TO_TAB, buildBookStoryWebHtml, closePathSlicer, getActivePathSlice, getBookCrossConnections, getGuideTargetForBook, getGuideTargetForOmni, getPowerStatusAccent, navigateFromShiftJump, navigateToGraphSelection, navigateToGuideTarget, openBookOnGalaxyMap, openPathSlicer, pushAppUrl, recordNavOrigin, renderCrossViewTrailBar, resolveShiftTabForId, returnToNavOrigin, syncMapUrl, syncPathUrl };
