import { renderFooterCredit } from '../components/colophon';
import { closeCmdPalette, cmdPaletteOpen, initCommandPalette } from '../components/cmdPalette';
import { closeDetailDrawer, renderInspector, resetDrawerKey, syncDrawerDom, syncOverlayDrawerOffset } from '../components/drawer';
import { BOOKS, EDGES, ERAS, ERA_MAP, GALAXY_LOCATIONS, OMNIBUSES, PARALLEL_ENTRY_MAP } from '../core/catalog';
import { escapeHtml } from '../core/dom';
import { applyLanguage, applyStaticI18n, ensureZhLoaded, hasZhData, isZh, renderTrackJumpBar, setEraScope, syncEraSelectOptions, syncScopeBar, tFaction, tLoc, ui } from '../core/i18n';
import { pushAppUrl, syncMapUrl } from '../core/nav';
import { switchTab, updateAllViews, updateStats } from '../core/shell';
import { ALL_FORMATS, state } from '../core/state';
import { applyHighlightClasses, computeGraphLayout, hideEdgeTooltip, normalizeSearchText, renderGraph, scheduleDrawConnections } from '../views/graph';
import { FACTION_TO_HOME_WORLD_RULES, GALAXY_LOC_MAP, animateMapViewportTo, frameMapLocations, getBookGalaxyLocId, getLocSegmentumId, getMapEraIndex, getMapFilteredBooks, hideMapTooltip, renderGalaxyMap, setMapTimelineEra, setMapZoomAt, toggleMapTimelinePlayback } from '../views/map';
import { renderReadingPaths, setShowParallelTracks } from '../core/lazyViews';
import { applyUrlState } from '../views/shifts';
import { openFactionGuide, renderPrimerStarters, renderStartHereBanner } from '../views/start';
import { renderTable, syncAuthorsUrl } from '../views/table';
import { renderTierList, syncTiersUrl } from '../core/lazyViews';

function init() {
      // Populate Era dropdown & load saved onboarding/spoiler preferences
      try {
        const savedShield = localStorage.getItem('w40k_spoiler_shield');
        state.spoilerShield = savedShield === null ? true : (savedShield === '1');
        const savedReg = localStorage.getItem('w40k_store_region');
        if (savedReg === 'us' || savedReg === 'uk' || savedReg === 'au' || savedReg === 'eu' || savedReg === 'jp') state.storeRegion = savedReg;
        const savedStarterMode = localStorage.getItem('w40k_starter_mode');
        if (savedStarterMode === 'vibe' || savedStarterMode === 'faction') state.starterMode = savedStarterMode;
      } catch (e) {}
      renderStartHereBanner(true);

      const eraSelect = document.getElementById('era-select');
      syncEraSelectOptions();

      // Populate vertical Track quick-jump bar (wrapping pills, zero horizontal scroll)
      const jumpOmniBtn = document.getElementById('jump-omni-btn');
      if (jumpOmniBtn) {
        jumpOmniBtn.addEventListener('click', () => {
          if (state.layoutMode === 'horizontal') {
            const hs = document.getElementById('horiz-node-scroll');
            if (hs) hs.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          const shelf = document.getElementById('omnibus-shelf');
          if (shelf) shelf.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
      renderTrackJumpBar();

      // Bind Language switcher (EN / 简体中文, persisted locally)
      let savedLang = null;
      try { savedLang = localStorage.getItem('w40k_lang'); } catch (e) {}
      if (savedLang === 'zh') {
        state.lang = 'zh';
      } else {
        state.lang = 'en';
      }
      document.querySelectorAll('.lang-btn').forEach(btn => {
        const act = btn.dataset.langChoice === state.lang;
        btn.classList.toggle('is-active', act);
        btn.setAttribute('aria-pressed', String(act));
        btn.addEventListener('click', () => applyLanguage(btn.dataset.langChoice, true));
      });
      if (state.lang === 'zh') {
        if (hasZhData()) {
          applyStaticI18n();
          renderStartHereBanner(true);
          renderTrackJumpBar();
        } else {
          ensureZhLoaded().then(ok => {
            if (ok) applyLanguage('zh', false);
            else applyLanguage('en', false);
          });
        }
      }

      // Apply Light / Dark theme (restores saved choice, or highlights detected preference)
      function applyTheme(choice, persist) {
        state.theme = choice;
        if (choice === 'light' || choice === 'dark') {
          document.documentElement.setAttribute('data-theme', choice);
          if (persist) {
            try { localStorage.setItem('w40k_theme', choice); } catch (e) {}
          }
        }
        document.querySelectorAll('.theme-btn').forEach(btn => {
          const active = btn.dataset.themeChoice === choice;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
        scheduleDrawConnections();
      }
      let savedTheme = null;
      try { savedTheme = localStorage.getItem('w40k_theme'); } catch (e) {}
      if (savedTheme === 'light' || savedTheme === 'dark') {
        applyTheme(savedTheme, false);
      } else {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        state.theme = prefersDark ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', state.theme);
        document.querySelectorAll('.theme-btn').forEach(btn => {
          const active = btn.dataset.themeChoice === state.theme;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
      }
      document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', () => applyTheme(btn.dataset.themeChoice, true));
      });

      // Vertical / Horizontal main content layout toggle
      const stageEl = document.getElementById('graph-conn-stage');
      const omniGridEl = document.getElementById('omnibus-grid');
      if (omniGridEl) {
        omniGridEl.addEventListener('scroll', () => {
          if (state.layoutMode === 'horizontal') scheduleDrawConnections();
        }, { passive: true });
      }
      function applyLayoutMode(mode) {
        state.layoutMode = mode === 'horizontal' ? 'horizontal' : (mode === 'table' ? 'table' : 'vertical');
        document.querySelectorAll('.layout-btn').forEach(btn => {
          const active = btn.dataset.layout === state.layoutMode;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
        // Entering Horizontal Mode starts cleanly with right card closed for 100% canvas width
        if (state.layoutMode === 'horizontal' && !state.selectedId && !state.pinnedOmniId) {
          state.drawerOpen = false;
        }
        renderGraph();
        renderInspector();
        syncDrawerDom();
      }
      document.querySelectorAll('.layout-btn').forEach(btn => {
        btn.addEventListener('click', () => applyLayoutMode(btn.dataset.layout));
      });

      // Populate live legend edge counts + clickable toggle buttons
      const seqCnt = EDGES.filter(e => e.type === 'solid').length;
      const loreCnt = EDGES.filter(e => e.type === 'dashed').length;
      const countSeqEl = document.getElementById('count-sequel');
      const countLoreEl = document.getElementById('count-lore');
      const countOmniEl = document.getElementById('count-omni');
      if (countSeqEl) countSeqEl.textContent = String(seqCnt);
      if (countLoreEl) countLoreEl.textContent = String(loreCnt);
      if (countOmniEl) countOmniEl.textContent = String(OMNIBUSES.length);

      const bindLegendToggle = (id, stateKey) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.addEventListener('click', () => {
          state[stateKey] = !state[stateKey];
          btn.classList.toggle('is-off', !state[stateKey]);
          btn.setAttribute('aria-pressed', String(state[stateKey]));
          scheduleDrawConnections();
        });
      };
      bindLegendToggle('toggle-sequel-btn', 'showSequel');
      bindLegendToggle('toggle-lore-btn', 'showLore');
      bindLegendToggle('toggle-omni-link-btn', 'showOmniLinks');
      const countParEl = document.getElementById('count-parallel');
      if (countParEl) countParEl.textContent = String(Object.keys(PARALLEL_ENTRY_MAP).length);
      const toggleParBtn = document.getElementById('toggle-parallel-link-btn');
      if (toggleParBtn) {
        toggleParBtn.addEventListener('click', () => setShowParallelTracks(!state.showParallelTracks));
      }

      // Connections overlay toggle (default ON)
      const toggleLinksBtn = document.getElementById('toggle-links-btn');
      if (toggleLinksBtn) {
        toggleLinksBtn.addEventListener('click', () => {
          state.showConnections = !state.showConnections;
          toggleLinksBtn.classList.toggle('is-active', state.showConnections);
          toggleLinksBtn.setAttribute('aria-pressed', String(state.showConnections));
          scheduleDrawConnections();
        });
      }

      // Redraw connections cleanly on viewport resize
      let resizeTimer = null;
      // Keep floating overlay drawer below header toggles on Galaxy Map & Horizontal mode
      let overlayScrollRaf = null;
      const scheduleOverlayOffset = () => {
        if (overlayScrollRaf) return;
        overlayScrollRaf = requestAnimationFrame(() => {
          overlayScrollRaf = null;
          syncOverlayDrawerOffset();
        });
      };
      window.addEventListener('scroll', scheduleOverlayOffset, { passive: true });
      let resizeClsTimer = null;
      window.addEventListener('resize', () => {
        document.documentElement.classList.add('is-resizing');
        scheduleOverlayOffset();
        syncDrawerDom();
        if (resizeClsTimer) clearTimeout(resizeClsTimer);
        resizeClsTimer = setTimeout(() => document.documentElement.classList.remove('is-resizing'), 180);
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => scheduleDrawConnections(), 100);
      });

      // Legend (Key) toggle
      const toggleLegendBtn = document.getElementById('toggle-legend-btn');
      const legendBar = document.getElementById('graph-legend-bar');
      if (toggleLegendBtn && legendBar) {
        toggleLegendBtn.addEventListener('click', () => {
          const isHidden = legendBar.classList.toggle('hidden');
          toggleLegendBtn.classList.toggle('is-active', !isHidden);
          toggleLegendBtn.setAttribute('aria-expanded', String(!isHidden));
        });
      }

      // Inline search clear button
      const searchClearBtn = document.getElementById('search-clear-btn');
      if (searchClearBtn) {
        searchClearBtn.addEventListener('click', () => {
          state.search = '';
          const si = document.getElementById('search-input');
          si.value = '';
          si.focus();
          updateAllViews();
        });
      }

      // Tab buttons
      document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
      });

      // Data Table Books | Authors | Author Lanes sub-tab buttons + keyboard navigation
      const tableSubBtns = Array.from(document.querySelectorAll('[data-table-sub]'));
      tableSubBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          const raw = btn.dataset.tableSub;
          const next = raw === 'authors' ? 'authors' : (raw === 'author-lanes' ? 'author-lanes' : 'books');
          if (state.tableSubTab === next && !state.tableAuthorName) return;
          state.tableSubTab = next;
          state.tableAuthorName = null;
          syncAuthorsUrl(false);
          renderTable();
        });
        btn.addEventListener('keydown', (ev) => {
          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) return;
          ev.preventDefault();
          let nextIdx = idx;
          if (ev.key === 'ArrowRight') nextIdx = (idx + 1) % tableSubBtns.length;
          else if (ev.key === 'ArrowLeft') nextIdx = (idx - 1 + tableSubBtns.length) % tableSubBtns.length;
          else if (ev.key === 'Home') nextIdx = 0;
          else if (ev.key === 'End') nextIdx = tableSubBtns.length - 1;
          tableSubBtns[nextIdx].focus();
          tableSubBtns[nextIdx].click();
        });
      });

      // Mobile filters toggle
      document.getElementById('toggle-filters-btn').addEventListener('click', () => {
        document.getElementById('filter-bar').classList.toggle('hidden');
      });

      // Global Era Scope Switcher: 40K (M41-M42) | 30K Prequel Era | All Eras
      // Uses getAttribute('data-era-scope') to avoid DOM dataset hyphen-digit edge cases.
      document.querySelectorAll('.era-scope-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextEraScope = btn.getAttribute('data-era-scope');
          if (!['40k', '30k', 'all'].includes(nextEraScope) || state.eraScope === nextEraScope) return;
          setEraScope(nextEraScope);
        });
      });
      const back30kBtn = document.getElementById('era-30k-back-btn');
      if (back30kBtn) {
        back30kBtn.addEventListener('click', () => setEraScope('40k'));
      }

      // 3-Tier Scope Toggle: Essential (29) | Main & Starters (140 in 40K / 177 total) | All Entries
      document.querySelectorAll('.scope-toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextMode = btn.dataset.scopeChoice;
          if (!['essential', 'core', 'all'].includes(nextMode) || state.scopeMode === nextMode) return;
          state.scopeMode = nextMode;
          state.showParallelTracks = (nextMode === 'all');
          state.autoExpandedNotice = null;
          pushAppUrl({
            tab: state.activeTab,
            era: state.era !== 'all' ? state.era : undefined,
            eraScope: state.eraScope,
            faction: state.activeFactionGuideId || undefined,
            scope: state.scopeMode !== 'core' ? state.scopeMode : undefined
          }, true);
          updateAllViews();
        });
      });
      const autoDismissBtn = document.getElementById('scope-auto-dismiss-btn');
      if (autoDismissBtn) {
        autoDismissBtn.addEventListener('click', () => {
          state.autoExpandedNotice = null;
          state.pathNotice = null;
          syncScopeBar();
        });
      }
      const mobileLegendBtn = document.getElementById('mobile-legend-toggle-btn');
      if (mobileLegendBtn) {
        mobileLegendBtn.addEventListener('click', () => {
          const leg = document.getElementById('role-legend');
          if (!leg) return;
          const open = leg.classList.toggle('is-mobile-open');
          mobileLegendBtn.setAttribute('aria-expanded', String(open));
        });
      }

      // Unified Ctrl+K / Cmd+K Quick Jump Command Palette
      initCommandPalette();

      // Search & Filters (debounced 120ms to avoid re-rendering 353+ nodes on every keystroke)
      let searchDebounceTimer = null;
      document.getElementById('search-input').addEventListener('input', (ev) => {
        state.search = ev.target.value;
        if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
        searchDebounceTimer = window.setTimeout(() => {
          updateAllViews();
        }, 120);
      });
      eraSelect.addEventListener('change', (ev) => {
        state.era = ev.target.value;
        updateAllViews();
      });
      const sortSelect = document.getElementById('catalog-sort-select');
      if (sortSelect) {
        sortSelect.addEventListener('change', (ev) => {
          state.catalogSort = ev.target.value;
          updateAllViews();
        });
      }
      document.getElementById('entry-only-toggle').addEventListener('change', (ev) => {
        state.entryOnly = ev.target.checked;
        updateAllViews();
      });
      document.getElementById('reset-filters-btn').addEventListener('click', () => {
        state.eraScope = '40k';
        state.subEra30k = 'all';
        state.search = '';
        state.era = 'all';
        syncEraSelectOptions();
        state.track = 'all';
        state.format = 'all';
        state.formats = new Set(ALL_FORMATS);
        state.scopeMode = 'core';
        state.autoExpandedNotice = null;
        state.cueFilter = 'all';
        state.graphFactionFilter.clear();
        state.catalogSort = 'chronological';
        state.entryOnly = false;
        state.drawerOpen = false;
        state.selectedId = null;
        state.focusedGraphId = null;
        state.activePathId = null;
        state.activeFactionGuideId = null;
        state.selectedFactionGuideId = null;
        state.activeVibeGlowId = null;
        state.tableAuthorFilter = null;
        state.tableAuthorFilterNotice = null;
        state.tableSeriesFilter = null;
        state.tableParallelFilter = 'all';
        state.showParallelTracks = false;
        state.factionBackId = null;
        state.factionShowAllBooks = false;
        state.pinnedOmniId = null;
        state.pathTargetId = null;
        document.getElementById('search-input').value = '';
        renderStartHereBanner(false);
        eraSelect.value = 'all';
        if (sortSelect) sortSelect.value = 'chronological';
        document.getElementById('entry-only-toggle').checked = false;
        if (state.activeTab === 'table') syncAuthorsUrl(true);
        else if (state.activeTab === 'tiers') syncTiersUrl(true);
        else pushAppUrl({ tab: state.activeTab }, true);
        updateAllViews();
      });

      // Focus & Path clear buttons
      document.getElementById('clear-focus-btn').addEventListener('click', () => {
        closeDetailDrawer();
      });
      document.getElementById('clear-path-btn').addEventListener('click', () => {
        state.activePathId = null;
        applyHighlightClasses();
        updateStats();
      });
      const clearFactionBtn = document.getElementById('clear-faction-btn');
      if (clearFactionBtn) {
        clearFactionBtn.addEventListener('click', () => {
          state.activeFactionGuideId = null;
          pushAppUrl({ tab: state.activeTab }, true);
          renderStartHereBanner(false);
          updateAllViews();
        });
      }
      const openFactionGuideBtn = document.getElementById('open-faction-guide-btn');
      if (openFactionGuideBtn) {
        openFactionGuideBtn.addEventListener('click', () => {
          if (state.activeFactionGuideId) openFactionGuide(state.activeFactionGuideId, { toggle: false });
        });
      }

      // Sortable table headers
      document.querySelectorAll('.sort-th').forEach(th => {
        th.addEventListener('click', () => {
          const key = th.dataset.sort;
          if (state.sortKey === key) {
            state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
          } else {
            state.sortKey = key;
            state.sortDir = 'asc';
          }
          renderTable();
        });
      });

      // Dismissal Trigger 1: Explicit Close (X) button
      document.getElementById('close-drawer-btn').addEventListener('click', () => closeDetailDrawer());

      // Dismissal Trigger 2: Clicking backdrop OR empty space outside cards/drawer/controls
      document.getElementById('drawer-backdrop').addEventListener('click', () => closeDetailDrawer());
      document.addEventListener('click', (ev) => {
        // Always close table overflow popovers on outside click
        document.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
        // If user clicked blank space (not inside drawer, cards, rows, or interactive controls), close drawer/highlight
        const clickedInteractive = ev.target.closest('#detail-drawer, #cmd-palette-backdrop, #lore-scope-bar, #map-timeline-bar, #active-faction-banner, #starter-mode-toggle, #graph-fg-toolbar, #primer-fg-toolbar, .faction-card, .mood-card, .book-card, .omni-card, .tier-card, .ranked-row-btn, .map-node-group, .map-book-card, .m42-braid-node, .m42-braid-bridge-btn, .m42-braid-event-btn, .story-web-node, .table-row-item, .path-book-chip, button, a, input, select, label, .row-menu-popover');
        if (!clickedInteractive && (state.drawerOpen || state.focusedGraphId || state.pinnedOmniId || state.selectedFactionGuideId || state.activePathId || (state.activeTab === 'map' && state.selectedMapLocId))) {
          closeDetailDrawer();
        }
      });

      // Accessible roving arrow-key navigation for all role="tablist" controls (primary tabs & faction category tabs)
      document.addEventListener('keydown', (ev) => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) return;
        const active = document.activeElement;
        if (!active || active.getAttribute('role') !== 'tab') return;
        const list = active.closest('[role="tablist"]');
        if (!list) return;
        const tabs = [...list.querySelectorAll('[role="tab"]')].filter(t => !t.disabled);
        if (tabs.length < 2) return;
        const idx = tabs.indexOf(active);
        if (idx === -1) return;
        ev.preventDefault();
        let nextIdx = idx;
        if (ev.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
        else if (ev.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (ev.key === 'Home') nextIdx = 0;
        else if (ev.key === 'End') nextIdx = tabs.length - 1;
        const nextTab = tabs[nextIdx];
        nextTab.focus();
        nextTab.click();
      });

      // Dismissal Trigger 4: Escape key
      document.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape') {
          hideEdgeTooltip();
          hideMapTooltip();
          if (cmdPaletteOpen) { closeCmdPalette(); return; }
          document.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
          if (state.drawerOpen || state.focusedGraphId || state.pinnedOmniId || state.selectedFactionGuideId || state.activePathId || (state.activeTab === 'map' && state.selectedMapLocId)) {
            closeDetailDrawer();
          }
        }
      });

      // Tier List mode & filter controls
      document.querySelectorAll('.tier-mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.tierMode = btn.dataset.tierMode === 'ranked' ? 'ranked' : 'tiers';
          syncTiersUrl(true);
          renderTierList();
        });
      });
      document.querySelectorAll('.tier-type-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.tierType = btn.dataset.tierType;
          renderTierList();
        });
      });
      const tierBegToggle = document.getElementById('tier-beginner-toggle');
      if (tierBegToggle) {
        tierBegToggle.addEventListener('change', (ev) => {
          state.tierBeginnerOnly = ev.target.checked;
          renderTierList();
        });
      }
      const tierAudioToggle = document.getElementById('tier-audio-toggle');
      if (tierAudioToggle) {
        tierAudioToggle.addEventListener('change', (ev) => {
          state.tierAudioOnly = ev.target.checked;
          renderTierList();
        });
      }

      // Galaxy Map controls
      document.querySelectorAll('[data-map-preset]').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetEra = btn.getAttribute('data-map-preset');
          if (targetEra && ERA_MAP[targetEra]) setMapTimelineEra(targetEra);
        });
      });
      const mapTlAllBtn = document.getElementById('map-tl-all');
      if (mapTlAllBtn) {
        mapTlAllBtn.addEventListener('click', () => setMapTimelineEra('all'));
      }
      const mapTlPrevBtn = document.getElementById('map-tl-prev');
      if (mapTlPrevBtn) {
        mapTlPrevBtn.addEventListener('click', () => {
          const curIdx = getMapEraIndex(state.mapTimelineEra);
          if (curIdx > 0) setMapTimelineEra(ERAS[curIdx - 1].id);
        });
      }
      const mapTlNextBtn = document.getElementById('map-tl-next');
      if (mapTlNextBtn) {
        mapTlNextBtn.addEventListener('click', () => {
          const curIdx = getMapEraIndex(state.mapTimelineEra);
          if (curIdx < 0) setMapTimelineEra(ERAS[0].id);
          else if (curIdx < ERAS.length - 1) setMapTimelineEra(ERAS[curIdx + 1].id);
        });
      }
      const mapTlPlayBtn = document.getElementById('map-tl-play');
      if (mapTlPlayBtn) {
        mapTlPlayBtn.addEventListener('click', () => toggleMapTimelinePlayback());
      }
      document.querySelectorAll('.map-tmode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.mapTimelineMode = btn.dataset.mapTmode === 'upto' ? 'upto' : 'only';
          renderGalaxyMap();
          if (state.activeTab === 'map' && state.selectedMapLocId) {
            resetDrawerKey();
            renderInspector();
            syncDrawerDom();
          }
          syncMapUrl(true);
        });
      });
      const mapClearBtn = document.getElementById('map-clear-loc-btn');
      if (mapClearBtn) {
        mapClearBtn.addEventListener('click', () => {
          state.selectedMapLocId = null;
          state.selectedMapLocIds = [];
          state.planetBackId = null;
          state.planetDrawerTab = 'overview';
          state.mapShowAllBooks = false;
          if (state.activeTab === 'map' && !state.selectedId && !state.pinnedOmniId) {
            state.drawerOpen = false;
          }
          renderGalaxyMap();
          renderInspector();
          syncDrawerDom();
          animateMapViewportTo(1, 0, 0);
          syncMapUrl(true);
        });
      }
      const hudZoomIn = document.getElementById('map-hud-zoom-in');
      if (hudZoomIn) hudZoomIn.addEventListener('click', () => setMapZoomAt((state.mapZoom || 1) + 0.25));
      const hudZoomOut = document.getElementById('map-hud-zoom-out');
      if (hudZoomOut) hudZoomOut.addEventListener('click', () => setMapZoomAt((state.mapZoom || 1) - 0.25));
      const hudZoomReset = document.getElementById('map-hud-zoom-reset');
      if (hudZoomReset) hudZoomReset.addEventListener('click', () => animateMapViewportTo(1, 0, 0));
      const hudMultiBtn = document.getElementById('map-hud-multiselect');
      if (hudMultiBtn) {
        hudMultiBtn.addEventListener('click', () => {
          state.mapMultiSelectMode = !state.mapMultiSelectMode;
          hudMultiBtn.classList.toggle('is-active', state.mapMultiSelectMode);
          hudMultiBtn.setAttribute('aria-pressed', String(state.mapMultiSelectMode));
        });
      }
      // World / Faction Jump Search on Galaxy Map
      const mapJumpInput = document.getElementById('map-jump-input');
      const mapJumpClear = document.getElementById('map-jump-clear');
      const mapJumpResults = document.getElementById('map-jump-results');
      if (mapJumpInput && mapJumpResults) {
        const buildMapJumpIndex = () => {
          const worldItems = GALAXY_LOCATIONS.map(l => ({
            kind: 'world',
            id: l.id,
            locIds: [l.id],
            label: tLoc(l, 'short'),
            sub: `${tLoc(l, 'homeShort')} · ${tLoc(l, 'seg')}`,
            color: l.color,
            hay: normalizeSearchText([l.id, l.name, l.short, l.homeOf, l.homeShort, l.seg, l.desc, tLoc(l, 'name'), tLoc(l, 'short'), tLoc(l, 'homeOf')].join(' '))
          }));
          const facMap = new Map();
          BOOKS.forEach(b => {
            const bidLoc = getBookGalaxyLocId(b);
            (b.factions || []).forEach(raw => {
              const fname = String(raw || '').trim();
              if (!fname) return;
              if (!facMap.has(fname)) facMap.set(fname, new Map());
              const lm = facMap.get(fname);
              if (bidLoc && bidLoc !== 'galaxy-wide') lm.set(bidLoc, (lm.get(bidLoc) || 0) + 1);
            });
          });
          const facItems = [];
          facMap.forEach((lm, fname) => {
            let homeWid = null;
            for (let i = 0; i < FACTION_TO_HOME_WORLD_RULES.length; i++) {
              const [rx, wid] = FACTION_TO_HOME_WORLD_RULES[i];
              if (rx.test(fname) && GALAXY_LOC_MAP[wid]) { homeWid = wid; break; }
            }
            const ranked = Array.from(lm.entries()).sort((a, b) => b[1] - a[1]).map(e => e[0]);
            const locIds = [];
            if (homeWid) locIds.push(homeWid);
            ranked.forEach(id => { if (!locIds.includes(id) && locIds.length < 3) locIds.push(id); });
            if (!locIds.length) return;
            const totalCnt = Array.from(lm.values()).reduce((s, n) => s + n, 0);
            const names = locIds.map(id => tLoc(GALAXY_LOC_MAP[id], 'short')).join(', ');
            facItems.push({
              kind: 'faction',
              id: fname,
              locIds,
              label: tFaction(fname),
              sub: `${ui('Faction', '阵营')} · ${names} (${totalCnt})`,
              color: GALAXY_LOC_MAP[locIds[0]].color,
              hay: normalizeSearchText([fname, tFaction(fname), names].join(' '))
            });
          });
          facItems.sort((a, b) => a.label.localeCompare(b.label));
          return worldItems.concat(facItems);
        };
        let jumpMatches = [];
        let jumpActiveIdx = -1;
        const closeJump = () => {
          mapJumpResults.classList.add('hidden');
          mapJumpInput.setAttribute('aria-expanded', 'false');
          jumpActiveIdx = -1;
        };
        const applyJump = (item) => {
          if (!item || !item.locIds || !item.locIds.length) return;
          const validIds = item.locIds.filter(id => Boolean(GALAXY_LOC_MAP[id]));
          if (!validIds.length) return;
          if (state.mapSegmentum !== 'all' && !validIds.some(id => getLocSegmentumId(GALAXY_LOC_MAP[id]) === state.mapSegmentum)) {
            state.mapSegmentum = 'all';
          }
          const curFiltered = getMapFilteredBooks(false);
          const hasInEra = curFiltered.some(b => validIds.includes(getBookGalaxyLocId(b)));
          if (!hasInEra && state.mapTimelineEra !== 'all') state.mapTimelineEra = 'all';
          state.selectedMapLocIds = validIds;
          state.selectedMapLocId = validIds[0];
          state.selectedId = null;
          state.pinnedOmniId = null;
          state.focusedGraphId = null;
          state.planetBackId = null;
          state.planetDrawerTab = item.kind === 'faction' ? 'events' : 'overview';
          state.mapShowAllBooks = false;
          state.drawerOpen = validIds.length === 1;
          resetDrawerKey();
          closeJump();
          renderGalaxyMap();
          renderInspector();
          syncDrawerDom();
          frameMapLocations(validIds, { maxZoom: 1.9, singleZoom: 1.75 });
          syncMapUrl(true);
        };
        const renderJump = () => {
          const q = normalizeSearchText(mapJumpInput.value || '');
          if (mapJumpClear) mapJumpClear.classList.toggle('hidden', !q);
          if (!q) { closeJump(); return; }
          const idx = buildMapJumpIndex();
          jumpMatches = idx.filter(it => it.hay.includes(q)).slice(0, 10);
          jumpActiveIdx = jumpMatches.length ? 0 : -1;
          if (!jumpMatches.length) {
            mapJumpResults.innerHTML = `<div class="px-3 py-2 text-xs text-[var(--muted-foreground)]">${ui('No matching worlds or factions', '无匹配的星球或阵营')}</div>`;
          } else {
            mapJumpResults.innerHTML = jumpMatches.map((it, i) => `
              <button type="button" role="option" data-jump-idx="${i}" aria-selected="${i === jumpActiveIdx}" class="map-search-item ${i === jumpActiveIdx ? 'is-active' : ''}">
                <span class="flex items-center gap-2 min-w-0">
                  <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${it.color};"></span>
                  <span class="min-w-0">
                    <span class="block font-semibold truncate">${escapeHtml(it.label)}</span>
                    <span class="block text-[10.5px] text-[var(--muted-foreground)] truncate">${escapeHtml(it.sub)}</span>
                  </span>
                </span>
                <span class="text-[10px] font-mono uppercase tracking-wider text-[var(--muted-foreground)] shrink-0">${it.kind === 'world' ? ui('World', '星球') : ui('Faction', '阵营')}</span>
              </button>
            `).join('');
            mapJumpResults.querySelectorAll('[data-jump-idx]').forEach(btn => {
              btn.addEventListener('click', () => applyJump(jumpMatches[Number(btn.getAttribute('data-jump-idx'))]));
            });
          }
          mapJumpResults.classList.remove('hidden');
          mapJumpInput.setAttribute('aria-expanded', 'true');
        };
        mapJumpInput.addEventListener('input', renderJump);
        mapJumpInput.addEventListener('focus', () => { if ((mapJumpInput.value || '').trim()) renderJump(); });
        mapJumpInput.addEventListener('keydown', (ev) => {
          if (ev.key === 'Escape') { closeJump(); mapJumpInput.blur(); return; }
          if (!jumpMatches.length) return;
          if (ev.key === 'ArrowDown') { ev.preventDefault(); jumpActiveIdx = (jumpActiveIdx + 1) % jumpMatches.length; }
          else if (ev.key === 'ArrowUp') { ev.preventDefault(); jumpActiveIdx = (jumpActiveIdx - 1 + jumpMatches.length) % jumpMatches.length; }
          else if (ev.key === 'Enter') { ev.preventDefault(); applyJump(jumpMatches[Math.max(0, jumpActiveIdx)]); return; }
          else return;
          mapJumpResults.querySelectorAll('[data-jump-idx]').forEach((el, i) => {
            el.classList.toggle('is-active', i === jumpActiveIdx);
            el.setAttribute('aria-selected', String(i === jumpActiveIdx));
          });
        });
        if (mapJumpClear) {
          mapJumpClear.addEventListener('click', () => { mapJumpInput.value = ''; closeJump(); mapJumpClear.classList.add('hidden'); mapJumpInput.focus(); });
        }
        document.addEventListener('click', (ev) => {
          if (!ev.target.closest('.map-search-wrap')) closeJump();
        });
      }

      const syncFromUrl = () => applyUrlState();
      window.addEventListener('hashchange', syncFromUrl);
      window.addEventListener('popstate', syncFromUrl);

      // Keep layout metadata verified & render initial view (bare / -> Start Here; deep links bypass Start!)
      renderFooterCredit(() => isZh());
      computeGraphLayout();
      renderPrimerStarters();
      applyUrlState();
      if (state.activeTab === 'primer') renderReadingPaths();
      requestAnimationFrame(() => document.documentElement.classList.add('ui-ready'));
    }

export { init };
