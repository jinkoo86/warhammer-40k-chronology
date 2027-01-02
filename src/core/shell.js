import { openDetailDrawer, renderInspector, scrollToBookInGraph, syncDrawerDom } from '../components/drawer';
import { BOOKS, BOOK_MAP, EDGES, ERA_MAP, FACTION_GUIDE_MAP, OMNIBUSES, READING_PATHS, TRACKS, TRACK_MAP, bookMatchesActiveFaction, getFactionGuideBooks } from './catalog';
import { escapeHtml } from './dom';
import { bookMatchesCueFilter, bookMatchesEraScope, bookMatchesScope, getBookSearchHaystack, getEraScopePoolBooks, isZh, syncScopeBar, tBookSeries, tBookTitle, tEra, tFactionGuide, tFormat, tPath, tTrack, ui } from './i18n';
import { pushAppUrl, renderCrossViewTrailBar } from './nav';
import { ALL_FORMATS, state } from './state';
import { getBookFormat, getFilteredBooks, normalizeSearchText, renderGraph, scheduleDrawConnections } from '../views/graph';
import { hideMapTooltip, renderGalaxyMap, stopMapTimelinePlayback } from '../views/map';
import { renderReadingPaths } from './lazyViews';
import { renderMajorShifts, syncStartUrl } from '../views/shifts';
import { renderCuePills, renderPrimerStarters, renderStartHereBanner, renderStartHome } from '../views/start';
import { VARIOUS_AUTHORS_BUCKET, parseBookAuthorBuckets, renderTable } from '../views/table';
import { renderTierList } from './lazyViews';

const VALID_TABS = ['start', 'graph', 'table', 'primer', 'tiers', 'map', 'shifts'];

function switchTab(tabId, opts) {
      const nextTab = VALID_TABS.includes(tabId) ? tabId : 'start';
      if (nextTab !== 'map') stopMapTimelinePlayback();
      hideMapTooltip();
      state.activeTab = nextTab;
      const startView = document.getElementById('view-start');
      if (startView) startView.classList.toggle('hidden', nextTab !== 'start');
      document.getElementById('view-graph').classList.toggle('hidden', nextTab !== 'graph');
      document.getElementById('view-table').classList.toggle('hidden', nextTab !== 'table');
      document.getElementById('view-primer').classList.toggle('hidden', nextTab !== 'primer');
      const tiersView = document.getElementById('view-tiers');
      if (tiersView) tiersView.classList.toggle('hidden', nextTab !== 'tiers');
      const mapView = document.getElementById('view-map');
      if (mapView) mapView.classList.toggle('hidden', nextTab !== 'map');
      const shiftsView = document.getElementById('view-shifts');
      if (shiftsView) shiftsView.classList.toggle('hidden', nextTab !== 'shifts');

      document.querySelectorAll('.tab-btn').forEach(btn => {
        const isAct = btn.dataset.tab === nextTab;
        btn.classList.toggle('is-active', isAct);
        btn.setAttribute('aria-selected', String(isAct));
      });
      if (!opts || !opts.fromHash) {
        if (nextTab === 'start') {
          syncStartUrl(false);
        } else {
          pushAppUrl({ tab: nextTab, eraScope: (nextTab === 'graph' || nextTab === 'table' || nextTab === 'primer') ? state.eraScope : '40k', scope: (state.scopeMode !== 'core' && (nextTab === 'graph' || nextTab === 'table')) ? state.scopeMode : undefined });
        }
      }
      syncScopeBar();
      if (nextTab === 'start') { state.drawerOpen = false; renderStartHome(); }
      if (nextTab === 'graph') { renderGraph(); scheduleDrawConnections(); }
      if (nextTab === 'table') renderTable();
      if (nextTab === 'primer') { renderPrimerStarters(); renderReadingPaths(); }
      if (nextTab === 'tiers') renderTierList();
      if (nextTab === 'map') {
        if (!state.selectedId && !state.pinnedOmniId && !state.selectedMapLocId) {
          state.drawerOpen = false;
        }
        renderGalaxyMap();
      }
      if (nextTab === 'shifts') {
        state.drawerOpen = false;
        renderMajorShifts();
      }
      renderInspector();
      syncDrawerDom();
      renderCrossViewTrailBar();
    }

function updateStats() {
      const filtered = getFilteredBooks();
      const eraPool = getEraScopePoolBooks();
      const sbEl = document.getElementById('stat-books');
      if (sbEl) sbEl.textContent = `${filtered.length} / ${eraPool.length}`;

      const authors = new Set();
      filtered.forEach(b => parseBookAuthorBuckets(b.author).forEach(n => { if (n !== VARIOUS_AUTHORS_BUCKET) authors.add(n); }));
      const saEl = document.getElementById('stat-authors');
      if (saEl) saEl.textContent = String(authors.size);
      const seEl = document.getElementById('stat-entries');
      if (seEl) seEl.textContent = String(filtered.filter(b => b.entryPoint).length);
      const eraEdgeCount = EDGES.filter(e => bookMatchesEraScope(BOOK_MAP[e.from], state.eraScope, true) && bookMatchesEraScope(BOOK_MAP[e.to], state.eraScope, true)).length;
      const statLinksEl = document.getElementById('stat-links');
      if (statLinksEl) statLinksEl.textContent = String(eraEdgeCount);
      const eraOmniCount = OMNIBUSES.filter(o => o.bookIds.some(bid => BOOK_MAP[bid] && bookMatchesEraScope(BOOK_MAP[bid], state.eraScope, true))).length;
      const omniBadge = document.getElementById('omni-count-badge');
      if (omniBadge) omniBadge.textContent = String(eraOmniCount);

      // Search clear button & Entry toggle visual state
      const rawQuery = state.search.trim();
      const searchClearBtn = document.getElementById('search-clear-btn');
      if (searchClearBtn) searchClearBtn.classList.toggle('hidden', !state.search.length);
      const entryLabel = document.getElementById('entry-only-label');
      if (entryLabel) entryLabel.classList.toggle('is-checked', state.entryOnly);

      // Highlight reset button only when filters or focus are active
      const allFormatsSelected = !state.formats || state.formats.size === ALL_FORMATS.length;
      const hasAnyFilter = Boolean(state.eraScope !== '40k' || state.subEra30k !== 'all' || state.scopeMode !== 'core' || rawQuery || state.era !== 'all' || state.track !== 'all' || !allFormatsSelected || state.entryOnly || (state.cueFilter && state.cueFilter !== 'all') || state.graphFactionFilter.size > 0 || (state.catalogSort && state.catalogSort !== 'chronological') || state.activeFactionGuideId || state.selectedFactionGuideId || state.focusedGraphId || state.activePathId || state.pinnedOmniId || state.drawerOpen);
      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.classList.toggle('is-active', hasAnyFilter);
      }

      // Active path banner
      const banner = document.getElementById('active-path-banner');
      if (state.activePathId) {
        const p = READING_PATHS.find(x => x.id === state.activePathId);
        document.getElementById('active-path-name').textContent = p ? tPath(p).name : '';
        banner.classList.remove('hidden');
      } else {
        banner.classList.add('hidden');
      }

      // Active faction deep-dive filter banner
      const fBanner = document.getElementById('active-faction-banner');
      if (fBanner) {
        const fg = state.activeFactionGuideId ? FACTION_GUIDE_MAP[state.activeFactionGuideId] : null;
        if (fg) {
          const tf = tFactionGuide(fg);
          fBanner.setAttribute('data-faction', fg.id);
          fBanner.classList.add('faction-token-card');
          const dot = document.getElementById('active-faction-dot');
          if (dot) dot.style.background = 'var(--f-base)';
          document.getElementById('active-faction-name').textContent = tf.name;
          const totalInFg = getFactionGuideBooks(fg).length;
          document.getElementById('active-faction-count').textContent = isZh()
            ? `· 显示 ${filtered.length} / 阵营共 ${totalInFg} 部`
            : `· ${filtered.length} shown of ${totalInFg} works`;
          fBanner.classList.remove('hidden');
        } else {
          fBanner.removeAttribute('data-faction');
          fBanner.classList.remove('faction-token-card');
          fBanner.classList.add('hidden');
        }
      }

      // Live Search Jump Strip
      const jumpBar = document.getElementById('search-jump-bar');
      const jumpLabel = document.getElementById('search-jump-label');
      const jumpChips = document.getElementById('search-jump-chips');
      if (rawQuery) {
        jumpBar.classList.remove('hidden');
        if (filtered.length === 0) {
          jumpLabel.textContent = isZh()
            ? `未找到 “${rawQuery}” 的相关结果 —— 请尝试重置筛选条件。`
            : `No matches for "${rawQuery}" — try clearing filters.`;
          jumpChips.innerHTML = '';
        } else {
          const ordered = [...filtered].sort((a, b) => a.order - b.order);
          const preview = ordered.slice(0, 6);
          jumpLabel.textContent = isZh()
            ? `找到 ${filtered.length} 条匹配 —— 快速跳转：`
            : `${filtered.length} ${filtered.length === 1 ? 'match' : 'matches'} — jump to:`;
          jumpChips.innerHTML = preview.map(b => {
            const tr = TRACK_MAP[b.track];
            const dispSeries = tBookSeries(b);
            const seriesHint = b.series && /#\d+/.test(b.series) ? ` (${dispSeries})` : '';
            const label = `${tBookTitle(b)}${seriesHint} · ${tEra(ERA_MAP[b.era]).short}`;
            return `<button type="button" data-jump-id="${escapeHtml(b.id)}" class="search-jump-chip inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)] transition-colors cursor-pointer"><span class="w-2 h-2 rounded-full shrink-0" style="background: ${tr.colorVar};"></span>${escapeHtml(label)} →</button>`;
          }).join('') + (ordered.length > 6 ? `<span class="text-xs text-[var(--muted-foreground)]">${isZh() ? `还有 ${ordered.length - 6} 项` : `+${ordered.length - 6} more`}</span>` : '');
          jumpChips.querySelectorAll('.search-jump-chip').forEach(btn => {
            btn.addEventListener('click', () => {
              const bid = btn.dataset.jumpId;
              state.selectedId = bid;
              state.focusedGraphId = bid;
              state.activePathId = null;
              state.pinnedOmniId = null;
              if (state.activeTab !== 'graph') switchTab('graph');
              openDetailDrawer();
              updateAllViews();
              requestAnimationFrame(() => scrollToBookInGraph(bid));
            });
          });
        }
      } else {
        jumpBar.classList.add('hidden');
        jumpChips.innerHTML = '';
      }

      renderFormatPills();
      renderCuePills();
      renderTrackPills();
      syncScopeBar(filtered.length);
    }

function renderFormatPills() {
      const container = document.getElementById('format-pills');
      if (!container) return;
      const q = normalizeSearchText(state.search);
      const baseFiltered = BOOKS.filter(b => {
        if (!bookMatchesEraScope(b)) return false;
        if (!bookMatchesScope(b)) return false;
        if (!bookMatchesActiveFaction(b)) return false;
        if (state.era !== 'all' && b.era !== state.era) return false;
        if (state.track !== 'all') {
          const matchesPrimary = b.track === state.track;
          const matchesSecondary = b.secondaryTracks && b.secondaryTracks.includes(state.track);
          if (!matchesPrimary && !matchesSecondary) return false;
        }
        if (state.entryOnly && !b.entryPoint) return false;
        if (!bookMatchesCueFilter(b)) return false;
        if (q) {
          if (!getBookSearchHaystack(b).includes(q)) return false;
        }
        return true;
      });
      const fmtCounts = {};
      ALL_FORMATS.forEach(f => { fmtCounts[f] = 0; });
      baseFiltered.forEach(b => {
        const f = getBookFormat(b);
        fmtCounts[f] = (fmtCounts[f] || 0) + 1;
      });

      const allSelected = state.formats.size === ALL_FORMATS.length;
      const html = `
        <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-1">${ui('Format:', '体裁：')}</span>
        <button type="button" data-format-toggle="ALL" aria-pressed="${allSelected}"
          class="format-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs cursor-pointer transition-colors ${allSelected ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--card)] text-[var(--foreground)] font-medium border border-[var(--border)] hover:border-[var(--primary)]'}">
          <span>${allSelected ? '☑' : '☐'}</span>
          <span>${ui('Select All', '全选')}</span>
          <span class="font-mono tabular-nums ${allSelected ? 'opacity-90' : 'text-[var(--muted-foreground)]'}">${baseFiltered.length}</span>
        </button>
        ${ALL_FORMATS.map(fmt => {
          const checked = state.formats.has(fmt);
          const colorDot = fmt === 'Anthology' ? 'var(--link)' : (fmt === 'Short Story' ? 'var(--muted-foreground)' : 'var(--primary)');
          return `
            <button type="button" data-format-toggle="${escapeHtml(fmt)}" aria-pressed="${checked}"
              class="format-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs cursor-pointer transition-colors ${checked ? 'bg-[var(--card)] text-[var(--foreground)] font-semibold border border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--muted-foreground)] font-medium border border-transparent opacity-65 hover:opacity-100 hover:border-[var(--border)]'}">
              <span style="color: ${checked ? colorDot : 'var(--muted-foreground)'};">${checked ? '☑' : '☐'}</span>
              <span>${escapeHtml(tFormat(fmt))}</span>
              <span class="font-mono tabular-nums text-[var(--muted-foreground)]">${fmtCounts[fmt] || 0}</span>
            </button>
          `;
        }).join('')}
      `;
      container.innerHTML = html;
      container.querySelectorAll('.format-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.formatToggle;
          if (key === 'ALL') {
            state.formats = state.formats.size === ALL_FORMATS.length ? new Set() : new Set(ALL_FORMATS);
          } else {
            if (state.formats.has(key)) state.formats.delete(key);
            else state.formats.add(key);
          }
          updateAllViews();
        });
      });
    }

function renderTrackPills() {
      const container = document.getElementById('track-pills');
      const allActive = state.track === 'all';
      const q = normalizeSearchText(state.search);
      const baseFiltered = BOOKS.filter(b => {
        if (!bookMatchesEraScope(b)) return false;
        if (!bookMatchesScope(b)) return false;
        if (!bookMatchesActiveFaction(b)) return false;
        if (state.era !== 'all' && b.era !== state.era) return false;
        if (!state.formats.has(getBookFormat(b))) return false;
        if (state.entryOnly && !b.entryPoint) return false;
        if (!bookMatchesCueFilter(b)) return false;
        if (q) {
          if (!getBookSearchHaystack(b).includes(q)) return false;
        }
        return true;
      });
      const trackCount = {};
      TRACKS.forEach(t => { trackCount[t.id] = 0; });
      baseFiltered.forEach(b => {
        trackCount[b.track] = (trackCount[b.track] || 0) + 1;
        if (b.secondaryTracks) {
          b.secondaryTracks.forEach(st => { trackCount[st] = (trackCount[st] || 0) + 1; });
        }
      });

      let html = `
        <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-1">${ui('Track:', '阵营线：')}</span>
        <button type="button" data-track="all" aria-pressed="${allActive}" class="track-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs cursor-pointer transition-colors ${allActive ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--card)] text-[var(--muted-foreground)] font-medium hover:text-[var(--foreground)]'}">
          <span>${ui('All Tracks', '全部阵营')}</span>
          <span class="font-mono tabular-nums ${allActive ? '' : 'text-[var(--muted-foreground)]'}">${baseFiltered.length}</span>
        </button>
      `;
      TRACKS.forEach(t => {
        const active = state.track === t.id;
        html += `
          <button type="button" data-track="${t.id}" aria-pressed="${active}" class="track-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs cursor-pointer transition-colors ${active ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--card)] text-[var(--foreground)] font-medium hover:bg-[var(--background)]'}">
            <span class="w-2 h-2 rounded-full shrink-0" style="background: ${active ? 'var(--primary-foreground)' : t.colorVar};"></span>
            <span>${escapeHtml(tTrack(t).name)}</span>
            <span class="font-mono tabular-nums ${active ? '' : 'text-[var(--muted-foreground)]'}">${trackCount[t.id] || 0}</span>
          </button>
        `;
      });
      container.innerHTML = html;
      container.querySelectorAll('.track-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          state.track = btn.dataset.track;
          updateAllViews();
        });
      });
    }

function updateAllViews() {
      renderStartHereBanner(false);
      updateStats();
      const tab = state.activeTab || 'graph';
      if (tab === 'start') renderStartHome();
      else if (tab === 'graph') renderGraph();
      else if (tab === 'table') renderTable();
      else if (tab === 'primer') { renderPrimerStarters(); renderReadingPaths(); }
      else if (tab === 'tiers') renderTierList();
      else if (tab === 'map') renderGalaxyMap();
      else if (tab === 'shifts') renderMajorShifts();
      renderInspector();
      syncDrawerDom();
    }

export { VALID_TABS, renderFormatPills, renderTrackPills, switchTab, updateAllViews, updateStats };
