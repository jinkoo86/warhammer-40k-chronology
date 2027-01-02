import { closeDetailDrawer, openDetailDrawer, scrollToBookInGraph, scrollToOmniInGraph, toggleBookSelection, toggleOmniSelection } from '../components/drawer';
import { ADJ_IN, ADJ_OUT, BOOKS, BOOK_MAP, BOOK_TO_OMNIS, EDGES, ERAS, ERA_MAP, FACTION_GUIDE_MAP, M42_CORE_SPINE, OMNIBUSES, OMNI_MAP, PARALLEL_BY_ANCHOR, PARALLEL_ENTRY_MAP, PARALLEL_TRACKS, READING_PATHS, STARTER_VIBES, TRACKS, TRACK_MAP, bookMatchesActiveFaction, getFactionGuideBooks } from '../core/catalog';
import { escapeHtml } from '../core/dom';
import { getBookFactionTokens } from '../core/factionTokens';
import { getOmniArt, getSceneArt } from '../core/art';
import { THIRTY_K_SUB_ERAS, bookMatchesCueFilter, bookMatchesEraScope, bookMatchesScope, ensureBookVisibleForJump, ensureOmniVisibleForJump, get30kSubEra, getBookLoreCues, getBookLoreRoleSortRank, getBookSearchHaystack, getCrossEraEdgesForBook, is30kPrequelBook, isZh, jumpToCrossEraBook, renderAudioBadgeHtml, renderAudioIconOnlyHtml, renderCrossEraLinkPillsHtml, renderEraBadgeHtml, renderGatewayBadgeHtml, renderLoreRoleBadgesHtml, renderPreBlBadgeHtml, renderTaxonomyEraTextHtml, renderTaxonomyTierBadgeHtml, sortBooksByCatalogMode, tBookSeries, tBookTitle, tEra, tFactionGuide, tOmniTitle, tPath, tPubYear, tSubEra30k, tTrack, ui } from '../core/i18n';
import { TRACK_TO_GUIDE_TARGET, getActivePathSlice, navigateToGuideTarget, pushAppUrl } from '../core/nav';
import { updateAllViews, updateStats } from '../core/shell';
import { ALL_FORMATS, state } from '../core/state';
import { getOmnibusPageTotals } from './shifts';
import { FACTION_PILLARS, FACTION_TOKENS, getFactionPillar } from '../core/factionTokens';

function getConnectedSet(startId) {
      const upstream = new Set();
      const downstream = new Set();
      const qUp = [startId];
      while (qUp.length) {
        const cur = qUp.shift();
        for (const e of ADJ_IN[cur]) {
          if (!upstream.has(e.from)) {
            upstream.add(e.from);
            qUp.push(e.from);
          }
        }
      }
      const qDown = [startId];
      while (qDown.length) {
        const cur = qDown.shift();
        for (const e of ADJ_OUT[cur]) {
          if (!downstream.has(e.to)) {
            downstream.add(e.to);
            qDown.push(e.to);
          }
        }
      }
      const all = new Set([startId, ...upstream, ...downstream]);
      return { all, upstream, downstream };
    }

function getBookFormat(b) {
      if (b.format) return b.format;
      if (b.title.includes('(Short Story)')) return 'Short Story';
      if (b.title.includes('(Novella)')) return 'Novella';
      return 'Novel';
    }

function normalizeSearchText(str) {
      return String(str || '')
        .toLowerCase()
        .replace(/\b(?:vol|volume|book|pt|part)\.?\s*#?\s*(\d+)\b/g, '#$1')
        .replace(/\s+/g, ' ')
        .trim();
    }

function getFilteredBooks() {
      const q = normalizeSearchText(state.search);
      return BOOKS.filter(b => {
        if (!bookMatchesEraScope(b)) return false;
        if (!bookMatchesScope(b)) return false;
        if (!bookMatchesActiveFaction(b)) return false;
        if (state.era !== 'all' && b.era !== state.era) return false;
        if (state.track !== 'all') {
          const matchesPrimary = b.track === state.track;
          const matchesSecondary = b.secondaryTracks && b.secondaryTracks.includes(state.track);
          if (!matchesPrimary && !matchesSecondary) return false;
        }
        if (state.formats) {
          if (!state.formats.has(getBookFormat(b))) return false;
        } else if (state.format !== 'all' && getBookFormat(b) !== state.format) {
          return false;
        }
        if (state.entryOnly && !b.entryPoint) return false;
        if (!bookMatchesCueFilter(b)) return false;
        if (q) {
          if (!getBookSearchHaystack(b).includes(q)) return false;
        }
        return true;
      });
    }

let layoutMeta = { eraX: {}, nodePos: {}, omniPos: {}, omniRowY: 0, omniRowH: 0, totalWidth: 0, totalHeight: 0 };

function computeGraphLayout() {
      const LABEL_COL_W = 148;
      const HEADER_H = 74;
      const FORMAT_DIMS = {
        'Novel': { w: 256, h: 86, stripe: 7, imgW: 62, imgH: 72 },
        'Anthology': { w: 244, h: 78, stripe: 6, imgW: 56, imgH: 64 },
        'Novella': { w: 224, h: 70, stripe: 5, imgW: 50, imgH: 56 },
        'Short Story': { w: 194, h: 54, stripe: 4, imgW: 38, imgH: 40 }
      };
      const SLOT_W = 256;
      const SLOT_H = 86;
      const OMNI_W = 256;
      const OMNI_H = 82;
      const CELL_PAD_X = 18;
      const CELL_PAD_Y = 14;
      const GAP_X = 22;
      const GAP_Y = 12;
      const MAX_ROWS_PER_CELL = 7;
      const OMNI_MAX_ROWS = 2;

      // Group books by era -> track
      const grid = {};
      const omniGrid = {};
      ERAS.forEach(e => {
        grid[e.id] = {};
        omniGrid[e.id] = [];
        TRACKS.forEach(t => { grid[e.id][t.id] = []; });
      });
      BOOKS.forEach(b => { grid[b.era][b.track].push(b); });
      OMNIBUSES.forEach(o => { omniGrid[o.era].push(o); });

      // Sub-columns per era (accounting for both books and omnibuses)
      const eraSubCols = {};
      const eraWidths = {};
      ERAS.forEach(e => {
        let maxBookInEra = 1;
        TRACKS.forEach(t => {
          const cnt = grid[e.id][t.id].length;
          if (cnt > maxBookInEra) maxBookInEra = cnt;
        });
        const bookSubCols = Math.ceil(maxBookInEra / MAX_ROWS_PER_CELL);
        const omniSubCols = Math.ceil(omniGrid[e.id].length / OMNI_MAX_ROWS);
        const subCols = Math.max(1, bookSubCols, omniSubCols);
        eraSubCols[e.id] = subCols;
        eraWidths[e.id] = CELL_PAD_X * 2 + subCols * SLOT_W + (subCols - 1) * GAP_X;
      });

      // Row heights per track (compact: only as many rows as needed)
      const trackRows = {};
      const trackHeights = {};
      TRACKS.forEach(t => {
        let maxRows = 1;
        ERAS.forEach(e => {
          const cnt = grid[e.id][t.id].length;
          const sc = eraSubCols[e.id];
          const needed = cnt > 0 ? Math.min(MAX_ROWS_PER_CELL, Math.ceil(cnt / sc)) : 1;
          if (needed > maxRows) maxRows = needed;
        });
        trackRows[t.id] = maxRows;
        trackHeights[t.id] = CELL_PAD_Y * 2 + maxRows * SLOT_H + (maxRows - 1) * GAP_Y;
      });

      // Compute era X offsets
      const eraX = {};
      let curX = LABEL_COL_W;
      ERAS.forEach(e => {
        eraX[e.id] = { x: curX, w: eraWidths[e.id], subCols: eraSubCols[e.id] };
        curX += eraWidths[e.id];
      });
      const totalWidth = curX + 20;

      // Compute track Y offsets
      const trackY = {};
      let curY = HEADER_H;
      TRACKS.forEach(t => {
        trackY[t.id] = { y: curY, h: trackHeights[t.id], rows: trackRows[t.id] };
        curY += trackHeights[t.id];
      });

      // Compute separate Omnibus row geometry
      let omniMaxRows = 1;
      ERAS.forEach(e => {
        const cnt = omniGrid[e.id].length;
        const sc = eraSubCols[e.id];
        const needed = cnt > sc ? Math.ceil(cnt / sc) : 1;
        if (needed > omniMaxRows) omniMaxRows = needed;
      });
      const omniRowY = curY + 8;
      const omniRowH = CELL_PAD_Y * 2 + omniMaxRows * OMNI_H + (omniMaxRows - 1) * GAP_Y;
      const totalHeight = omniRowY + omniRowH + 18;

      // Place each book node with format-proportional dimensions (zero overlap)
      const nodePos = {};
      ERAS.forEach(e => {
        const ex = eraX[e.id];
        TRACKS.forEach(t => {
          const ty = trackY[t.id];
          const list = grid[e.id][t.id];
          if (!list.length) return;
          const sc = ex.subCols;
          const rowsInCell = Math.max(1, Math.min(MAX_ROWS_PER_CELL, Math.ceil(list.length / sc)));
          const blockH = rowsInCell * SLOT_H + (rowsInCell - 1) * GAP_Y;
          const topPad = (ty.h - blockH) / 2;
          list.forEach((b, idx) => {
            const fmt = getBookFormat(b);
            const dim = FORMAT_DIMS[fmt] || FORMAT_DIMS['Novel'];
            const colIdx = rowsInCell === 1 ? idx : Math.floor(idx / rowsInCell);
            const rowIdx = rowsInCell === 1 ? 0 : (idx % rowsInCell);
            const nx = ex.x + CELL_PAD_X + colIdx * (SLOT_W + GAP_X);
            const ny = ty.y + topPad + rowIdx * (SLOT_H + GAP_Y) + (SLOT_H - dim.h) / 2;
            nodePos[b.id] = { x: nx, y: ny, w: dim.w, h: dim.h, fmt, stripe: dim.stripe, imgW: dim.imgW, imgH: dim.imgH };
          });
        });
      });

      // Place each Omnibus node cleanly in the separate Omnibus row
      const omniPos = {};
      ERAS.forEach(e => {
        const ex = eraX[e.id];
        const list = omniGrid[e.id];
        if (!list.length) return;
        const sc = ex.subCols;
        const rowsInCell = Math.max(1, Math.min(OMNI_MAX_ROWS, Math.ceil(list.length / sc)));
        const blockH = rowsInCell * OMNI_H + (rowsInCell - 1) * GAP_Y;
        const topPad = (omniRowH - blockH) / 2;
        list.forEach((o, idx) => {
          const colIdx = rowsInCell === 1 ? idx : Math.floor(idx / rowsInCell);
          const rowIdx = rowsInCell === 1 ? 0 : (idx % rowsInCell);
          const ox = ex.x + CELL_PAD_X + colIdx * (SLOT_W + GAP_X);
          const oy = omniRowY + topPad + rowIdx * (OMNI_H + GAP_Y);
          omniPos[o.id] = { x: ox, y: oy, w: OMNI_W, h: OMNI_H };
        });
      });

      layoutMeta = { LABEL_COL_W, HEADER_H, eraX, trackY, nodePos, omniPos, omniRowY, omniRowH, totalWidth, totalHeight };
    }

function wrapTextLines(str, maxChars, maxLines) {
      const words = str.split(' ');
      const lines = [];
      let current = '';
      for (const w of words) {
        const test = current ? current + ' ' + w : w;
        if (test.length <= maxChars) {
          current = test;
        } else {
          if (current) lines.push(current);
          current = w;
          if (lines.length === maxLines - 1) break;
        }
      }
      if (current && lines.length < maxLines) lines.push(current);
      if (lines.length === maxLines) {
        const joined = lines.join(' ');
        if (joined.length < str.length) {
          let last = lines[maxLines - 1];
          if (last.length > maxChars - 1) last = last.slice(0, maxChars - 2);
          lines[maxLines - 1] = last.replace(/[.,;:\s]+$/, '') + '…';
        }
      }
      return lines;
    }

function buildOfficialLinksHtml(title, author) {
      const qTitle = encodeURIComponent(title.replace(/\s*\((Short Story|Novella)\)\s*$/i, ''));
      const qFull = encodeURIComponent(title.replace(/\s*\((Short Story|Novella)\)\s*$/i, '') + (author && !author.includes('Various') ? ' ' + author.split(',')[0].trim() : ''));
      return `
        <div class="flex flex-wrap items-center gap-1.5 pt-1">
          <a href="https://www.warhammer.com/en-WW/shop?query=${qTitle}" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--link)] transition-colors">
            Warhammer.com ↗
          </a>
          <a href="https://wh40k.lexicanum.com/wiki/Special:Search?search=${qTitle}" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--link)] transition-colors">
            Lexicanum Cover ↗
          </a>
          <a href="https://warhammer40k.fandom.com/wiki/Special:Search?query=${qTitle}" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--link)] transition-colors">
            Fandom Wiki ↗
          </a>
          <a href="https://www.goodreads.com/search?q=${qFull}" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--link)] transition-colors">
            Goodreads ↗
          </a>
        </div>
      `;
    }

function getLatestEditionYear(obj) {
      const text = String((obj && obj.pubYear) || '') + ' ' + String((obj && obj.editionNote) || '');
      const yrs = [...text.matchAll(/\b(19\d{2}|20\d{2})\b/g)].map(m => parseInt(m[1], 10));
      if (obj && Number.isFinite(obj.pubYearNum)) yrs.push(obj.pubYearNum);
      return yrs.length ? Math.max(...yrs) : 0;
    }

function getBookGwStatus(b) {
      if (!b) return 'classic';
      if (b.gwStatus === 'pre-retcon' || b.gwStatus === 'outdated') return 'pre-retcon';
      if (b.gwStatus === 'current' || b.gwStatus === 'classic') return b.gwStatus;
      if ((b.loreRole || []).includes('pre-retcon')) return 'pre-retcon';
      if (b.era === 'era1' || b.era === 'era2' || b.era === 'era3' || b.era === 'era6' || b.era === 'era7') return 'current';
      if (getLatestEditionYear(b) >= 2017) return 'current';
      return 'classic';
    }

function getOmniGwStatus(o) {
      if (!o) return 'classic';
      if (o.gwStatus === 'pre-retcon' || o.gwStatus === 'outdated') return 'pre-retcon';
      if (o.gwStatus === 'current' || o.gwStatus === 'classic') return o.gwStatus;
      if (o.era === 'era1' || o.era === 'era2' || o.era === 'era3' || o.era === 'era6' || o.era === 'era7') return 'current';
      if (getLatestEditionYear(o) >= 2017) return 'current';
      return 'classic';
    }

function renderGwBadgeHtml(status, showCurrent) {
      if (status === 'current') {
        if (!showCurrent) return '';
        return `<span class="gw-badge gw-badge--current" title="${escapeHtml(ui('Post-2017 M42/30K era or recently reprinted edition (editorial classification, not live store stock)', '2017年后现行纪元或近年再版作品（编辑分类，非实时官网库存）'))}">${ui('Current Era (Post-2017)', '现行纪元 (2017+)')}</span>`;
      }
      if (status === 'pre-retcon') return `<span class="gw-badge gw-badge--pre-retcon" title="${escapeHtml(ui('Contains classic lore superseded by later editions (may still be reprinted as a collector edition)', '含已被新版设定覆盖的早期旧设定（仍可能推出纪念再版）'))}">${ui('Pre-Retcon', '旧设定')}</span>`;
      if (status === 'oop') return '';
      return `<span class="gw-badge gw-badge--classic" title="${escapeHtml(ui('Classic pre-Rift M41 heritage fiction (valid background, optional for M42)', '大裂隙前经典 M41 作品（背景有效，非 M42 主线前置）'))}">${ui('Classic', '经典')}</span>`;
    }

function renderGwFilterBarHtml(counts, activeFilter, dataAttr, labelEn, labelZh) {
      const disclaimer = ui(
        'Editorial classification based on edition era, original/reprint year & retcon history — not live Warhammer.com store stock.',
        '分类依据版本纪元、首版/再版年份与吃书历史，非官网实时库存状态。'
      );
      const pill = (key, en, zh) => {
        if (key !== 'all' && !counts[key]) return '';
        const act = activeFilter === key;
        const cls = act
          ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold'
          : 'bg-[var(--content)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]';
        return `<button type="button" data-${dataAttr}="${key}" aria-pressed="${act}" class="filter-pill text-xs ${cls}">${ui(en, zh)} <span class="font-mono tabular-nums opacity-80">${counts[key]}</span></button>`;
      };
      return `
        <span class="inline-flex items-center gap-1 text-xs font-semibold text-[var(--muted-foreground)] mr-0.5">${ui(labelEn, labelZh)}<button type="button" class="inline-flex items-center justify-center w-4 h-4 rounded-full text-[10px] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-help" title="${escapeHtml(disclaimer)}" aria-label="${escapeHtml(disclaimer)}">?</button></span>
        ${pill('all', 'All', '全部')}
        ${pill('current', 'Current Era (Post-2017)', '现行纪元 (2017+)')}
        ${pill('classic', 'Classic (Pre-Rift)', '经典（裂隙前）')}
        ${pill('pre-retcon', 'Pre-Retcon', '旧设定')}
      `;
    }

function renderOmnibusShelf() {
      const grid = document.getElementById('omnibus-grid');
      const countBadge = document.getElementById('omni-count-badge');
      if (!grid) return;

      const omniMatchesEraScope = (o) => o.bookIds.some(bid => BOOK_MAP[bid] && bookMatchesEraScope(BOOK_MAP[bid]));
      const eraScopeOmnis = OMNIBUSES.filter(o => (state.pinnedOmniId && o.id === state.pinnedOmniId) || omniMatchesEraScope(o));
      const baseOmnis = eraScopeOmnis.filter(o => {
        if (state.pinnedOmniId && o.id === state.pinnedOmniId) return true;
        if (state.era !== 'all' && !(o.era === state.era || o.bookIds.some(bid => BOOK_MAP[bid] && BOOK_MAP[bid].era === state.era))) return false;
        if (state.scopeMode !== 'all' && !o.bookIds.some(bid => BOOK_MAP[bid] && bookMatchesScope(BOOK_MAP[bid]))) return false;
        return true;
      });
      const oGwCounts = { all: baseOmnis.length, current: 0, classic: 0, 'pre-retcon': 0, oop: 0 };
      baseOmnis.forEach(o => { oGwCounts[getOmniGwStatus(o)]++; });
      const ogBar = document.getElementById('omni-gw-bar');
      if (ogBar) {
        ogBar.innerHTML = renderGwFilterBarHtml(oGwCounts, state.omniGwFilter || 'all', 'omni-gw', 'Era & Print Status:', '纪元与再版：');
        ogBar.querySelectorAll('[data-omni-gw]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.omniGwFilter = btn.dataset.omniGw;
            renderOmnibusShelf();
          });
        });
      }
      const eraOmnis = eraScopeOmnis.filter(o => state.era === 'all' || o.era === state.era || o.bookIds.some(bid => BOOK_MAP[bid] && BOOK_MAP[bid].era === state.era));
      const hiddenByScopeCount = Math.max(0, eraOmnis.length - baseOmnis.length);
      if (ogBar && hiddenByScopeCount > 0) {
        const showBtn = document.createElement('button');
        showBtn.type = 'button';
        showBtn.className = 'filter-pill text-xs font-semibold border border-[var(--primary)] text-[var(--link)] bg-[var(--card)] hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] transition-colors';
        showBtn.textContent = ui(`+${hiddenByScopeCount} hidden by scope (Show all)`, `有 ${hiddenByScopeCount} 部因精简模式隐藏（显示全部）`);
        showBtn.addEventListener('click', () => {
          state.scopeMode = 'all';
          state.autoExpandedNotice = null;
          pushAppUrl({ scope: 'all', tab: state.activeTab });
          updateAllViews();
        });
        ogBar.appendChild(showBtn);
      }
      const visibleOmnis = state.omniGwFilter && state.omniGwFilter !== 'all'
        ? baseOmnis.filter(o => (state.pinnedOmniId && o.id === state.pinnedOmniId) || getOmniGwStatus(o) === state.omniGwFilter)
        : baseOmnis;

      if (countBadge) {
        delete countBadge.dataset.isFiltered;
        const baseText = visibleOmnis.length === eraScopeOmnis.length
          ? ui(`${eraScopeOmnis.length} editions`, `${eraScopeOmnis.length} 部合集`)
          : ui(`${visibleOmnis.length} of ${eraScopeOmnis.length}`, `${visibleOmnis.length} / ${eraScopeOmnis.length}`);
        countBadge.textContent = baseText;
        countBadge.dataset.baseCount = baseText;
      }

      if (!visibleOmnis.length) {
        grid.innerHTML = `<div class="col-span-full text-xs text-[var(--muted-foreground)] py-4">${ui('No omnibus editions match the current scope and era.', '当前筛选范围内暂无合集版本。')}</div>`;
        return;
      }

      grid.innerHTML = visibleOmnis.map(o => {
        const isNew = o.status === 'New / Announced';
        const era = tEra(ERA_MAP[o.era]);
        const accent = isNew ? 'var(--warning)' : 'var(--chart-6)';
        const cntLabel = isZh() ? `${o.bookIds.length} 部` : (o.bookIds.length === 1 ? '1 work' : `${o.bookIds.length} works`);
        const omniPages = getOmnibusPageTotals(o);
        const yearLabel = tPubYear(o.pubYear.split('(')[0].trim());
        const omniAuthor = o.author.includes(',') ? o.author.split(',')[0].trim() + '+' : o.author;
        const relBg = isNew ? 'color-mix(in srgb, var(--warning) 24%, transparent)' : 'color-mix(in srgb, var(--primary) 22%, transparent)';
        const relFg = isNew ? 'var(--warning)' : 'var(--primary)';
        const oArt = getOmniArt(o);
        const omniFactions = o.bookIds.flatMap(bid => BOOK_MAP[bid]?.factions || []);
        return `
          <article role="button" tabindex="0" data-omni-card="${escapeHtml(o.id)}" class="omni-card tcg-card" style="--tcg-accent: ${accent};" aria-pressed="${state.drawerOpen && state.pinnedOmniId === o.id ? 'true' : 'false'}">
            <div class="card-cover-stage tcg-art-window">
              ${oArt.src ? `<img src="${oArt.src}" alt="" loading="lazy" decoding="async" class="w-full h-full object-cover rounded-[10px]" />` : ''}
            </div>
            <div class="card-details-below tcg-meta-box">
              <div class="tcg-top-row">
                <span class="tcg-kind-tag" style="color: ${accent};" title="${isNew ? ui('New or recently announced omnibus edition', '新作或近期公布的合集版本') : ui('Boxed omnibus collection — bundles multiple works (best value)', '系列合集版本 —— 打包收录多部作品（高性价比）')}">
                  <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${accent};"></span>
                  ${isNew ? ui('NEW', '新作') : ui('OMNI', '合集')}
                </span>
                <span class="tcg-year-pill" style="background: ${relBg}; color: ${relFg};" title="${ui('Release date', '出版年份')}">${escapeHtml(yearLabel)}</span>
              </div>
              <div class="tcg-title line-clamp-2">${escapeHtml(tOmniTitle(o))}</div>
              <div class="tcg-author line-clamp-1">${escapeHtml(omniAuthor)}</div>
              ${renderFactionChipsHtml(omniFactions, 3)}
              <div class="tcg-badges">${renderPreBlBadgeHtml(o)}${renderGwBadgeHtml(getOmniGwStatus(o))}</div>
              <div class="tcg-footer tcg-footer--omni">
                <div class="flex items-center justify-between gap-2 w-full">
                  <span class="truncate">${escapeHtml(era ? era.short : '')}</span>
                  <span class="font-mono font-extrabold tabular-nums shrink-0 text-[var(--foreground)]">${cntLabel}</span>
                </div>
                ${omniPages ? `<div class="flex items-center justify-between gap-2 w-full font-mono tabular-nums text-[var(--muted-foreground)]" title="${escapeHtml(ui(omniPages.noteEn, omniPages.noteZh))}"><span>${omniPages.verified ? ui('Pages', '页数') : ui('Pages (sum)', '页数合计')}</span><span class="font-extrabold text-[var(--foreground)]">${escapeHtml(omniPages.label)}</span></div>` : ''}
              </div>
            </div>
          </article>
        `;
      }).join('');

      grid.querySelectorAll('[data-omni-card]').forEach(card => {
        const oid = card.dataset.omniCard;
        card.addEventListener('mouseenter', () => {
          state.hoveredOmniId = oid;
          applyHighlightClasses();
        });
        card.addEventListener('mouseleave', () => {
          state.hoveredOmniId = null;
          applyHighlightClasses();
        });
        card.addEventListener('click', (ev) => {
          if (ev.target.closest('a, button')) return;
          ev.stopPropagation();
          toggleOmniSelection(oid);
        });
        card.addEventListener('keydown', (ev) => {
          if (ev.target !== card) return;
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            toggleOmniSelection(oid);
          }
        });
      });
    }

function renderFactionTracks() {
      const container = document.getElementById('faction-tracks-container');
      if (!container) return;

      const activeOmniFilter = state.pinnedOmniId && OMNI_MAP[state.pinnedOmniId] ? OMNI_MAP[state.pinnedOmniId] : null;
      const filtered = activeOmniFilter
        ? BOOKS.filter(b => activeOmniFilter.bookIds.includes(b.id) && (state.era === 'all' || b.era === state.era))
        : getFilteredBooks();

      if (!filtered.length) {
        const noFormats = state.formats && state.formats.size === 0;
        container.innerHTML = `
          <div class="ui-panel p-8 text-center space-y-3">
            <div class="text-sm font-semibold text-[var(--foreground)]">${noFormats ? ui('No formats selected.', '未选择任何体裁格式。') : ui('No books match your current filters.', '当前筛选条件下暂无匹配书目。')}</div>
            <p class="text-xs text-[var(--muted-foreground)]">${noFormats ? ui('Select at least one format (Novel, Anthology, Novella, or Short Story) to view works.', '请至少勾选一种体裁（长篇、故事集、中篇或短篇）以显示作品。') : ui('Try broadening your search query, era, format, or faction track.', '请尝试放宽搜索关键词、纪元、体裁或阵营筛选。')}</p>
            <button type="button" id="empty-reset-btn" class="ui-btn-secondary">${noFormats ? ui('Select all formats', '全选所有体裁') : ui('Reset all filters', '重置全部筛选')}</button>
          </div>
        `;
        const btn = document.getElementById('empty-reset-btn');
        if (btn) {
          btn.addEventListener('click', () => {
            if (noFormats) {
              state.formats = new Set(ALL_FORMATS);
              updateAllViews();
            } else {
              document.getElementById('reset-filters-btn').click();
            }
          });
        }
        return;
      }

      const activePathObj = state.activePathId ? READING_PATHS.find(p => p.id === state.activePathId) : null;
      const sortMode = state.catalogSort || 'chronological';

      // Bookstore-style flat sorted grid when sorting by Release Date or Title
      if (sortMode !== 'chronological') {
        const sortedBooks = sortBooksByCatalogMode(filtered);
        const sortLabels = isZh()
          ? { newest: '最新出版优先 (2026 → 1990)', oldest: '最早出版优先 (1990 → 2026)', title: '按书名排序' }
          : { newest: 'Newest Released (2026 → 1990)', oldest: 'Oldest Released (1990 → 2026)', title: 'Title A–Z' };
        const omniNote = activeOmniFilter ? ` · ${ui('Filtered to ', '仅显示合集：')}${escapeHtml(tOmniTitle(activeOmniFilter))}` : '';
        container.innerHTML = `
          <section id="sorted-catalog-section" class="ui-panel p-4 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--card-border)]">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <h2 class="text-base sm:text-lg font-bold text-[var(--foreground)]">${ui('Sorted Catalog', '排序书目视图')} · ${escapeHtml(sortLabels[sortMode] || sortMode)}</h2>
                  <span class="px-2 py-0.5 rounded-full text-xs font-mono tabular-nums bg-[var(--content)] text-[var(--muted-foreground)]">${sortedBooks.length}</span>
                </div>
                <p class="text-xs text-[var(--muted-foreground)]">
                  ${ui(`Browsing flat bookstore order${omniNote}. Connection lines are paused in non-chronological view.`, `当前为书店平铺排序视图${omniNote}。非编年排序模式下关联连线将暂停显示。`)}
                </p>
              </div>
              <button type="button" id="restore-chrono-sort-btn" class="ui-btn-secondary">
                ${ui('Back to In-Universe Timeline', '返回故事内编年时间线')}
              </button>
            </div>
            <div class="track-books-grid">
              ${sortedBooks.map(b => buildBookCardHtml(b, TRACK_MAP[b.track], activePathObj)).join('')}
            </div>
          </section>
        `;
        const restoreBtn = document.getElementById('restore-chrono-sort-btn');
        if (restoreBtn) {
          restoreBtn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            state.catalogSort = 'chronological';
            const sel = document.getElementById('catalog-sort-select');
            if (sel) sel.value = 'chronological';
            updateAllViews();
          });
        }
        container.querySelectorAll('[data-book-card]').forEach(card => {
          card.addEventListener('click', (ev) => {
            if (ev.target.closest('[data-open-pdf], [data-copy-pdf-path], [data-cover-zoom], a, button')) return;
            ev.stopPropagation();
            toggleBookSelection(card.dataset.bookCard);
          });
          card.addEventListener('keydown', (ev) => {
            if (ev.target !== card) return;
            if (ev.key === 'Enter' || ev.key === ' ') {
              ev.preventDefault();
              toggleBookSelection(card.dataset.bookCard);
            }
          });
        });
        return;
      }

      const tracksToShow = activeOmniFilter
        ? TRACKS
        : (state.track === 'all' ? TRACKS : TRACKS.filter(t => t.id === state.track));
      const erasToShow = state.era === 'all' ? ERAS : ERAS.filter(e => e.id === state.era);

      const omniBannerHtml = activeOmniFilter ? `
        <div class="ui-panel px-4 py-3 flex flex-wrap items-center justify-between gap-2" style="border-color: var(--chart-6);">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${activeOmniFilter.status === 'New / Announced' ? 'var(--warning)' : 'var(--chart-6)'};"></span>
            <span class="font-semibold text-[var(--foreground)]">${ui('Omnibus Filter Active:', '当前合集筛选：')}</span>
            <span class="text-[var(--foreground)]">${escapeHtml(tOmniTitle(activeOmniFilter))}</span>
            <span class="text-[var(--muted-foreground)]">${isZh() ? `· 显示 ${filtered.length} 部收录作品（已隐藏非关联书目；保留纪元标题）` : `· Showing ${filtered.length} collected ${filtered.length === 1 ? 'work' : 'works'} (unrelated books hidden; Era sections kept)`}</span>
          </div>
          <button type="button" id="omni-show-all-btn" class="ui-btn-secondary">
            ${ui('Show all books', '显示全部书目')}
          </button>
        </div>
      ` : '';

      const sectionsHtml = tracksToShow.map(track => {
        const lTrack = tTrack(track);
        const trackBooks = filtered
          .filter(b => b.track === track.id || (!activeOmniFilter && state.track === track.id && b.secondaryTracks && b.secondaryTracks.includes(track.id)))
          .sort((a, b) => a.order - b.order);
        if (!trackBooks.length) return '';

        // Group chronologically by 30K Sub-Era when in 30K Prequel Era, otherwise by Era
        const eraGroups = (state.eraScope === '30k'
          ? (state.subEra30k && state.subEra30k !== 'all' ? THIRTY_K_SUB_ERAS.filter(s => s.id === state.subEra30k) : THIRTY_K_SUB_ERAS).map(se => {
              const booksInSub = trackBooks.filter(b => get30kSubEra(b) === se.id);
              if (!booksInSub.length) return '';
              const ts = tSubEra30k(se);
              return `
                <div class="era-milestone space-y-3" data-track-subera="${track.id}-${se.id}">
                  <span class="era-milestone-dot" style="background: var(--warning);"></span>
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap items-baseline gap-2.5">
                      <span class="text-[15px] font-mono font-bold" style="color: var(--warning);">${escapeHtml(ts.range)}</span>
                      <h3 class="text-[20px] font-extrabold text-[var(--foreground)]">${escapeHtml(ts.label)}</h3>
                      <span class="text-[14px] font-medium text-[var(--secondary-foreground)] hidden sm:inline">${escapeHtml(ts.desc)}</span>
                    </div>
                    <div class="flex items-center gap-2.5 shrink-0">
                      <span class="text-[15px] font-mono font-bold tabular-nums text-[var(--secondary-foreground)]">${isZh() ? `${booksInSub.length} 部` : `${booksInSub.length} ${booksInSub.length === 1 ? 'work' : 'works'}`}</span>
                      <button type="button" class="back-to-top-btn inline-flex items-center gap-1 px-3 py-1 rounded-full text-[14px] font-bold bg-[var(--content)] text-[var(--foreground)] hover:text-[var(--link)] border border-transparent hover:border-[var(--border)] cursor-pointer transition-colors">
                        ${ui('↑ Back to top', '↑ 返回顶部')}
                      </button>
                    </div>
                  </div>
                  <div class="track-books-grid">
                    ${booksInSub.map(b => buildBookCardHtml(b, track, activePathObj)).join('')}
                  </div>
                </div>
              `;
            }).filter(Boolean).join('')
          : erasToShow.map(era => {
          const lEra = tEra(era);
          const booksInEra = trackBooks.filter(b => b.era === era.id);
          if (!booksInEra.length) {
            if (!activeOmniFilter) return '';
            return `
              <div class="era-milestone py-1" data-track-era="${track.id}-${era.id}">
                <span class="era-milestone-dot" style="background: var(--card); border-color: var(--border);"></span>
                <div class="flex flex-wrap items-baseline justify-between gap-2 opacity-60">
                  <div class="flex flex-wrap items-baseline gap-2">
                    <span class="text-xs font-mono text-[var(--muted-foreground)]">${escapeHtml(lEra.range)}</span>
                    <h3 class="text-xs sm:text-sm font-medium text-[var(--muted-foreground)]">${escapeHtml(lEra.name)}</h3>
                  </div>
                  <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${ui('0 works', '0 部作品')}</span>
                </div>
              </div>
            `;
          }
          return `
            <div class="era-milestone space-y-3" data-track-era="${track.id}-${era.id}">
              <span class="era-milestone-dot" style="background: ${track.colorVar};"></span>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-baseline gap-2.5">
                  <span class="text-[16px] font-mono font-bold text-[var(--link)]">${escapeHtml(lEra.range)}</span>
                  <h3 class="text-[20px] font-extrabold text-[var(--foreground)]">${escapeHtml(lEra.name)}</h3>
                  <span class="text-[15px] font-medium text-[var(--secondary-foreground)] hidden sm:inline">${escapeHtml(lEra.subtitle)}</span>
                </div>
                <div class="flex items-center gap-2.5 shrink-0">
                  <span class="text-[15px] font-mono font-bold tabular-nums text-[var(--secondary-foreground)]">${isZh() ? `${booksInEra.length} 部` : `${booksInEra.length} ${booksInEra.length === 1 ? 'work' : 'works'}`}</span>
                  <button type="button" class="back-to-top-btn inline-flex items-center gap-1 px-3 py-1 rounded-full text-[14px] font-bold bg-[var(--content)] text-[var(--foreground)] hover:text-[var(--link)] border border-transparent hover:border-[var(--border)] cursor-pointer transition-colors">
                    ${ui('↑ Back to top', '↑ 返回顶部')}
                  </button>
                </div>
              </div>
              <div class="track-books-grid">
                ${booksInEra.map(b => buildBookCardHtml(b, track, activePathObj)).join('')}
              </div>
            </div>
          `;
        }).filter(Boolean).join(''));

        return `
          <section id="track-section-${track.id}" class="ui-panel p-4 sm:p-6 space-y-5" style="border-top: 4px solid ${track.colorVar};">
            <div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--card-border)]">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2.5">
                  <span class="w-3.5 h-3.5 rounded-full shrink-0" style="background: ${track.colorVar};"></span>
                  <h2 class="text-[24px] font-extrabold tracking-tight text-[var(--foreground)]">${escapeHtml(lTrack.name)}</h2>
                  <span class="px-2.5 py-0.5 rounded-full text-[16px] font-mono font-bold tabular-nums bg-[var(--content)] text-[var(--foreground)]">${trackBooks.length}</span>
                </div>
                <p class="text-[16px] font-medium text-[var(--secondary-foreground)] prose-measure">${escapeHtml(lTrack.desc)}</p>
              </div>
              <div class="flex flex-wrap items-center gap-2.5 shrink-0">
                <button type="button" data-track-guide="${escapeHtml(track.id)}" class="guide-link-btn">
                  ${ui('View in Reading Guide →', '查看阅读导览 →')}
                </button>
                <span class="text-[15px] text-[var(--secondary-foreground)] font-semibold">${ui('Chronological order ↓', '按时间先后排列 ↓')}</span>
              </div>
            </div>
            <div class="track-timeline ${activeOmniFilter ? 'space-y-4' : 'space-y-6'}">
              ${eraGroups}
            </div>
          </section>
        `;
      }).filter(Boolean).join('');

      container.innerHTML = omniBannerHtml + sectionsHtml;

      const showAllBtn = document.getElementById('omni-show-all-btn');
      if (showAllBtn) {
        showAllBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          closeDetailDrawer();
        });
      }

      container.querySelectorAll('.back-to-top-btn').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });

      container.querySelectorAll('[data-track-guide]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          navigateToGuideTarget(TRACK_TO_GUIDE_TARGET[btn.dataset.trackGuide]);
        });
      });

      container.querySelectorAll('[data-book-card]').forEach(card => {
        const bid = card.dataset.bookCard;
        card.addEventListener('mouseenter', () => {
          state.hoveredBookId = bid;
          applyHighlightClasses();
        });
        card.addEventListener('mouseleave', () => {
          if (state.hoveredBookId === bid) {
            state.hoveredBookId = null;
            applyHighlightClasses();
          }
        });
        card.addEventListener('click', (ev) => {
          if (ev.target.closest('[data-open-pdf], [data-copy-pdf-path], [data-cover-zoom], a, button')) return;
          ev.stopPropagation();
          toggleBookSelection(bid);
        });
        card.addEventListener('keydown', (ev) => {
          if (ev.target !== card) return;
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            toggleBookSelection(bid);
          }
        });
      });

      // Keep SVG connectors aligned when scrolling horizontal shelves
      container.querySelectorAll('.track-books-grid').forEach(row => {
        row.addEventListener('scroll', () => {
          if (state.layoutMode === 'horizontal') scheduleDrawConnections();
        }, { passive: true });
      });
    }

const factionSlugCache = new Map();

function getCardFactionSlugs(kind, id) {
      const key = `${kind}:${id}`;
      let set = factionSlugCache.get(key);
      if (set) return set;
      set = new Set();
      const addFrom = (factions) => getBookFactionTokens(factions, 99).tokens.forEach(t => { if (t.slug !== 'default') set.add(t.slug); });
      if (kind === 'omni') {
        const o = OMNI_MAP[id];
        if (o) o.bookIds.forEach(bid => addFrom(BOOK_MAP[bid]?.factions));
      } else {
        addFrom(BOOK_MAP[id]?.factions);
      }
      factionSlugCache.set(key, set);
      return set;
    }

function isGraphFactionFilterActive() {
      return Boolean(state.graphFactionFilter && state.graphFactionFilter.size > 0);
    }

function cardMatchesGraphFactionFilter(kind, id) {
      if (!isGraphFactionFilterActive()) return true;
      const slugs = getCardFactionSlugs(kind, id);
      for (const s of state.graphFactionFilter) if (slugs.has(s)) return true;
      return false;
    }

let expandedGffPillar = null;

function renderGraphFactionFilter() {
      const host = document.getElementById('graph-faction-filter');
      if (!host) return;
      const counts = new Map();
      const meta = new Map();
      const pillarBookCounts = { imperium: 0, chaos: 0, xenos: 0 };
      getFilteredBooks().forEach(b => {
        const seenPillars = new Set();
        getBookFactionTokens(b.factions, 99).tokens.forEach(t => {
          if (t.slug === 'default') return;
          counts.set(t.slug, (counts.get(t.slug) || 0) + 1);
          meta.set(t.slug, t);
          seenPillars.add(getFactionPillar(t));
        });
        seenPillars.forEach(p => { pillarBookCounts[p]++; });
      });
      // Keep any selected faction visible even if the current scope hides all its books
      state.graphFactionFilter.forEach(s => { if (!meta.has(s) && FACTION_TOKENS[s]) { meta.set(s, FACTION_TOKENS[s]); counts.set(s, 0); } });
      const sorted = [...counts.keys()].sort((a, b) => (counts.get(b) - counts.get(a)) || a.localeCompare(b));
      const PILLAR_META = {
        imperium: { camp: 'camp-imperium', en: 'Imperium', zh: '帝国' },
        chaos: { camp: 'camp-chaos', en: 'Chaos', zh: '混沌' },
        xenos: { camp: 'camp-xenos', en: 'Xenos', zh: '异形' }
      };
      const byPillar = { imperium: [], chaos: [], xenos: [] };
      sorted.forEach(s => byPillar[getFactionPillar(meta.get(s))].push(s));
      const visiblePillars = FACTION_PILLARS.filter(p => byPillar[p].length);
      if (expandedGffPillar && !visiblePillars.includes(expandedGffPillar)) expandedGffPillar = null;
      const chipHtml = (s) => {
        const t = meta.get(s);
        const name = (isZh() ? t.zhLabel : t.label) + (s.startsWith('camp-') ? ui(' (general)', '（泛指）') : '');
        return `<button type="button" class="gff-chip" data-faction="${escapeHtml(s)}" data-gff="${escapeHtml(s)}" aria-pressed="false" title="${escapeHtml(name)}"><span class="faction-glyph-dot" aria-hidden="true">${t.glyph}</span><span>${escapeHtml(name)}</span><span class="gff-count">${counts.get(s)}</span></button>`;
      };
      host.innerHTML = `<div class="gff-pillars-bar">
          <span class="gff-label">${ui('Faction filter:', '阵营筛选：')}</span>
          ${visiblePillars.map(p => {
            const pm = PILLAR_META[p];
            const ct = FACTION_TOKENS[pm.camp];
            const isOpen = expandedGffPillar === p;
            const pLabel = isZh() ? pm.zh : pm.en;
            return `<div class="gff-pillar-group" data-faction="${pm.camp}" data-gff-pillar-group="${p}" data-expanded="${isOpen ? 'true' : 'false'}">
              <button type="button" class="gff-pillar" data-faction="${pm.camp}" data-gff-pillar="${p}" aria-pressed="false" title="${escapeHtml(ui(`Toggle all ${pLabel} (${byPillar[p].length} factions)`, `切换全部${pLabel}（${byPillar[p].length} 个子阵营）`))}"><span class="faction-glyph-dot" aria-hidden="true">${ct.glyph}</span><span>${escapeHtml(pLabel)}</span><span class="gff-count">${pillarBookCounts[p]}</span><span class="gff-partial" data-gff-partial="${p}" hidden></span></button>
              <button type="button" class="gff-expand" data-gff-expand="${p}" aria-expanded="${isOpen ? 'true' : 'false'}" aria-controls="gff-drawer-${p}" title="${escapeHtml(ui(`Show ${pLabel} factions (${byPillar[p].length})`, `展开${pLabel}子阵营（${byPillar[p].length}）`))}"><span aria-hidden="true">${isOpen ? '▴' : '▾'}</span></button>
            </div>`;
          }).join('')}
          <button type="button" class="gff-clear" data-gff-clear hidden>${ui('Clear', '清除')}</button>
        </div>
        ${visiblePillars.map(p => {
          const pm = PILLAR_META[p];
          const pLabel = isZh() ? pm.zh : pm.en;
          const isOpen = expandedGffPillar === p;
          return `<div id="gff-drawer-${p}" class="gff-drawer" data-gff-pillar-row="${p}" ${isOpen ? '' : 'hidden'}>
            <div class="gff-drawer-head">
              <span class="gff-drawer-title">${escapeHtml(pLabel)} · ${byPillar[p].length} ${ui('factions', '个阵营')}</span>
              <button type="button" class="gff-drawer-close" data-gff-close="${p}">${ui('Collapse ▴', '收起 ▴')}</button>
            </div>
            <div class="gff-row">${byPillar[p].map(chipHtml).join('')}</div>
          </div>`;
        }).join('')}`;

      const syncDrawerOpen = () => {
        visiblePillars.forEach(p => {
          const isOpen = expandedGffPillar === p;
          const grp = host.querySelector(`[data-gff-pillar-group="${p}"]`);
          const exp = host.querySelector(`[data-gff-expand="${p}"]`);
          const drw = host.querySelector(`[data-gff-pillar-row="${p}"]`);
          if (grp) grp.setAttribute('data-expanded', isOpen ? 'true' : 'false');
          if (exp) {
            exp.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            const ic = exp.querySelector('span');
            if (ic) ic.textContent = isOpen ? '▴' : '▾';
          }
          if (drw) drw.hidden = !isOpen;
        });
      };

      host.querySelectorAll('[data-gff]').forEach(btn => {
        btn.addEventListener('click', () => {
          const s = btn.dataset.gff;
          if (state.graphFactionFilter.has(s)) state.graphFactionFilter.delete(s);
          else state.graphFactionFilter.add(s);
          applyHighlightClasses();
        });
      });
      host.querySelectorAll('[data-gff-pillar]').forEach(btn => {
        btn.addEventListener('click', () => {
          const members = byPillar[btn.dataset.gffPillar];
          const allOn = members.every(s => state.graphFactionFilter.has(s));
          members.forEach(s => { if (allOn) state.graphFactionFilter.delete(s); else state.graphFactionFilter.add(s); });
          applyHighlightClasses();
        });
      });
      host.querySelectorAll('[data-gff-expand]').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = btn.dataset.gffExpand;
          expandedGffPillar = expandedGffPillar === p ? null : p;
          syncDrawerOpen();
        });
      });
      host.querySelectorAll('[data-gff-close]').forEach(btn => {
        btn.addEventListener('click', () => {
          expandedGffPillar = null;
          syncDrawerOpen();
        });
      });
      const clr = host.querySelector('[data-gff-clear]');
      if (clr) clr.addEventListener('click', () => { state.graphFactionFilter.clear(); applyHighlightClasses(); });
    }

function applyGraphFactionFilter() {
      const active = isGraphFactionFilterActive();
      const host = document.getElementById('graph-faction-filter');
      if (host) {
        host.querySelectorAll('[data-gff]').forEach(btn => {
          const on = state.graphFactionFilter.has(btn.dataset.gff);
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
          btn.classList.toggle('is-off', active && !on);
        });
        host.querySelectorAll('[data-gff-pillar-row]').forEach(row => {
          const p = row.dataset.gffPillarRow;
          const chips = [...row.querySelectorAll('[data-gff]')];
          const onCount = chips.filter(c => state.graphFactionFilter.has(c.dataset.gff)).length;
          const pbtn = host.querySelector(`[data-gff-pillar="${p}"]`);
          const grp = host.querySelector(`[data-gff-pillar-group="${p}"]`);
          const partial = host.querySelector(`[data-gff-partial="${p}"]`);
          const mode = chips.length && onCount === chips.length ? 'true' : (onCount ? 'mixed' : 'false');
          if (pbtn) pbtn.setAttribute('aria-pressed', mode);
          if (grp) grp.setAttribute('data-state', mode);
          if (partial) {
            partial.hidden = mode !== 'mixed';
            if (mode === 'mixed') partial.textContent = `${onCount}/${chips.length}`;
          }
        });
        const clr = host.querySelector('[data-gff-clear]');
        if (clr) clr.hidden = !active;
      }
      document.querySelectorAll('[data-omni-card], [data-book-card]').forEach(el => {
        const isOmni = el.hasAttribute('data-omni-card');
        const id = isOmni ? el.dataset.omniCard : el.dataset.bookCard;
        const blur = active && !cardMatchesGraphFactionFilter(isOmni ? 'omni' : 'book', id);
        el.classList.toggle('is-faction-blurred', blur);
        if (active) {
          // Spotlight mode: drop relationship tints/badges so the filtered view stays calm
          el.classList.remove('is-dimmed', 'is-related-omni', 'is-related-trace', 'is-related-upstream', 'is-related-parallel', 'is-edge-hover', 'is-path-required', 'is-path-context');
          el.removeAttribute('data-rel-badge');
        }
      });
    }

function renderFactionChipsHtml(factions, max = 3) {
      const fc = getBookFactionTokens(factions, max);
      const allFc = fc.extra ? getBookFactionTokens(factions, 99) : fc;
      const allNames = allFc.tokens.map(t => (isZh() ? t.zhLabel : t.label)).join(' · ');
      return `<div class="tcg-factions" title="${escapeHtml(allNames)}">${fc.tokens.map(t => `<span class="tcg-faction-chip" data-faction="${escapeHtml(t.slug)}"><span class="faction-glyph-dot" aria-hidden="true">${t.glyph}</span><span class="tcg-faction-name">${escapeHtml(isZh() ? t.zhLabel : t.label)}</span></span>`).join('')}${fc.extra ? `<span class="tcg-faction-more">+${fc.extra}</span>` : ''}</div>`;
    }

function buildBookCardHtml(b, currentTrack, activePathObj) {
      const fmt = getBookFormat(b);
      const isShort = fmt === 'Short Story';
      const isNovella = fmt === 'Novella';
      const isAnthology = fmt === 'Anthology';
      const modClass = isShort
        ? 'book-card--short'
        : (isNovella ? 'book-card--novella' : (isAnthology ? 'book-card--anthology' : 'book-card--novel'));
      const leftColor = isAnthology ? 'var(--link)' : currentTrack.colorVar;
      const cleanTitle = tBookTitle(b, true);
      const dispSeries = tBookSeries(b);
      const stepIdx = activePathObj ? activePathObj.books.indexOf(b.id) : -1;
      const isNumberedSeries = Boolean(b.series && /#\d+/.test(b.series));
      const omniCount = (BOOK_TO_OMNIS[b.id] || []).length;

      const badgeColor = isAnthology ? 'var(--link)' : currentTrack.colorVar;
      const badgeLabel = isShort ? ui('SHORT', '短篇') : (isNovella ? ui('NOV', '中篇') : (isAnthology ? ui('ANTH', '故事集') : `#${b.order}`));
      const writerLabel = b.author.includes(',') ? b.author.split(',')[0].trim() + '+' : b.author;
      const metaLeft = (!isShort && b.series && isNumberedSeries)
        ? `<span class="font-bold text-[var(--link)] truncate">${escapeHtml(dispSeries)}</span>`
        : `<span class="inline-flex items-center gap-1.5 font-mono font-bold tabular-nums shrink-0 text-[var(--foreground)]"><span class="w-2 h-2 rounded-full shrink-0" style="background: ${badgeColor};"></span>${escapeHtml(badgeLabel)}</span>`;

      const cardCues = getBookLoreCues(b);
      const topRightCue = stepIdx !== -1
        ? `<span class="inline-flex items-center justify-center min-w-[24px] h-6 px-2 rounded-full text-[14px] font-extrabold leading-none bg-[var(--primary)] text-[var(--primary-foreground)]">${stepIdx + 1}</span>`
        : (cardCues.isMajorShift
          ? `<span class="text-[14px] font-extrabold leading-none whitespace-nowrap" title="${ui('Tied to a Major Structural Shift', '关联重大宇宙剧变')}" style="color: var(--chart-6);">✦</span>`
          : (cardCues.isCrossFaction
            ? `<span class="text-[14px] font-extrabold leading-none whitespace-nowrap" title="${ui('Cross-Faction Link', '跨阵营联动')}" style="color: var(--chart-3);">⇄</span>`
            : (omniCount ? `<span class="w-2.5 h-2.5 rounded-full shrink-0" title="${ui('Collected in omnibus edition', '已收录于合集版本')}" style="background: var(--chart-6);"></span>` : '')));

      const bArt = getSceneArt(b);
      return `
        <article role="button" tabindex="0" data-book-card="${escapeHtml(b.id)}" class="book-card tcg-card ${modClass}" style="--tcg-accent: ${leftColor};" aria-pressed="${state.drawerOpen && !state.pinnedOmniId && state.selectedId === b.id ? 'true' : 'false'}">
          <div class="card-cover-stage tcg-art-window">
            ${bArt.src ? `<img src="${bArt.src}" alt="" loading="lazy" decoding="async" class="w-full h-full object-cover rounded-[10px]" />` : ''}
          </div>
          <div class="card-details-below tcg-meta-box">
            <div class="tcg-top-row">
              <div class="flex items-center gap-1.5 min-w-0">
                <span class="tcg-year-pill" style="background: color-mix(in srgb, var(--primary) 22%, transparent); color: var(--link);" title="${ui('Release date', '出版年份')}">${escapeHtml(tPubYear(b.pubYear))}</span>
                ${renderEraBadgeHtml(b)}
              </div>
              <div class="flex items-center gap-1 shrink-0">${topRightCue}</div>
            </div>
            <div class="tcg-title ${isShort ? 'is-short' : ''} line-clamp-2">${escapeHtml(cleanTitle)}</div>
            <div class="tcg-author line-clamp-1">${escapeHtml(writerLabel)}</div>
            ${renderFactionChipsHtml(b.factions, 3)}
            <div class="tcg-badges">
              ${renderPreBlBadgeHtml(b)}${renderTaxonomyTierBadgeHtml(b, { compact: true, hideStandard: true })}${renderTaxonomyEraTextHtml(b, { compact: true })}${renderLoreRoleBadgesHtml(b, { compact: true, max: 2 })}${renderGwBadgeHtml(getBookGwStatus(b))}${renderAudioBadgeHtml(b, { compact: true })}
            </div>
            <div class="tcg-footer">
              ${metaLeft}
              <span class="font-mono font-extrabold tabular-nums truncate">${escapeHtml(b.inUniverseDate)}</span>
            </div>
          </div>
        </article>
      `;
    }

function applyHighlightClasses() {
      const statusPill = document.getElementById('omni-hover-status');
      const statusDot = document.getElementById('omni-status-dot');
      const clearBtn = document.getElementById('clear-focus-btn');
      const setStatusBar = (text, color, isActive) => {
        if (statusPill) {
          statusPill.textContent = text;
          statusPill.classList.toggle('text-[var(--foreground)]', isActive);
          statusPill.classList.toggle('font-semibold', isActive);
          statusPill.classList.toggle('text-[var(--muted-foreground)]', !isActive);
          statusPill.classList.toggle('font-medium', !isActive);
        }
        if (statusDot) statusDot.style.background = color;
      };
      const activeOmniId = state.hoveredOmniId || (!state.hoveredBookId ? state.pinnedOmniId : null);
      const activeBookId = !activeOmniId ? (state.hoveredBookId || (!state.activePathId ? state.focusedGraphId : null)) : null;
      const activeFactionGlowId = (!activeOmniId && !state.hoveredBookId && !state.activePathId && !state.focusedGraphId)
        ? ((state.drawerOpen && state.selectedFactionGuideId && FACTION_GUIDE_MAP[state.selectedFactionGuideId])
          ? state.selectedFactionGuideId
          : (state.activeFactionGuideId && FACTION_GUIDE_MAP[state.activeFactionGuideId] ? state.activeFactionGuideId : null))
        : null;

      const omniCards = document.querySelectorAll('[data-omni-card]');
      const bookCards = document.querySelectorAll('[data-book-card]');
      const omniShelf = document.getElementById('omnibus-shelf');
      const omniCountBadge = document.getElementById('omni-count-badge');

      // Visually remove non-matching omnibus cards when a book or omnibus is clicked/selected
      // (hover alone never collapses the shelf so mouseover stays rock-steady).
      const selectedBookFocusId = (!state.pinnedOmniId && state.focusedGraphId && BOOK_MAP[state.focusedGraphId])
        ? state.focusedGraphId
        : null;
      const selectedOmniFocusId = (state.pinnedOmniId && OMNI_MAP[state.pinnedOmniId])
        ? state.pinnedOmniId
        : null;
      const keepOmniIds = selectedBookFocusId
        ? new Set((BOOK_TO_OMNIS[selectedBookFocusId] || []).map(o => o.id))
        : (selectedOmniFocusId ? new Set([selectedOmniFocusId]) : null);

      const anchorEl = selectedBookFocusId
        ? document.querySelector(`[data-book-card="${selectedBookFocusId}"]`)
        : (selectedOmniFocusId ? document.querySelector(`[data-omni-card="${selectedOmniFocusId}"]`) : null);
      const anchorTopBefore = anchorEl ? anchorEl.getBoundingClientRect().top : null;

      let shownOmniCount = 0;
      omniCards.forEach(el => {
        el.classList.remove('is-selected', 'is-dimmed', 'is-hidden-by-selection');
        el.setAttribute('aria-pressed', 'false');
        const oid = el.dataset.omniCard;
        if (keepOmniIds && !keepOmniIds.has(oid)) {
          el.classList.add('is-hidden-by-selection');
        } else {
          shownOmniCount++;
        }
      });
      if (omniShelf) {
        if (keepOmniIds) {
          omniShelf.classList.add('is-omni-filtered');
          omniShelf.classList.toggle('is-omni-filtered-empty', shownOmniCount === 0);
        } else {
          omniShelf.classList.remove('is-omni-filtered', 'is-omni-filtered-empty');
        }
      }
      if (omniCountBadge) {
        if (keepOmniIds) {
          if (!omniCountBadge.dataset.isFiltered) {
            omniCountBadge.dataset.baseCount = omniCountBadge.textContent || '';
            omniCountBadge.dataset.isFiltered = '1';
          }
          omniCountBadge.textContent = ui(`${shownOmniCount} selected`, `已筛选 ${shownOmniCount} 部`);
        } else if (omniCountBadge.dataset.isFiltered) {
          delete omniCountBadge.dataset.isFiltered;
          if (omniCountBadge.dataset.baseCount) omniCountBadge.textContent = omniCountBadge.dataset.baseCount;
        }
      }
      // Keep the clicked card anchored in the viewport when collapsing/expanding the Omnibus shelf above it
      if (anchorEl && anchorTopBefore !== null && state.activeTab === 'graph' && state.layoutMode !== 'horizontal') {
        const anchorTopAfter = anchorEl.getBoundingClientRect().top;
        const deltaY = anchorTopAfter - anchorTopBefore;
        if (Math.abs(deltaY) > 1) {
          window.scrollBy({ top: deltaY, behavior: 'instant' });
        }
      }
      bookCards.forEach(el => {
        el.classList.remove('is-selected', 'is-related-omni', 'is-related-trace', 'is-related-upstream', 'is-related-parallel', 'is-edge-hover', 'is-dimmed', 'is-starter-glow', 'is-starter-glow-primary', 'is-path-required', 'is-path-context');
        el.style.removeProperty('--glow-color');
        el.style.removeProperty('--parallel-accent');
        el.removeAttribute('data-rel-badge');
        el.setAttribute('aria-pressed', 'false');
      });
      hideEdgeTooltip();

      const jumpStrip = document.getElementById('conn-jump-strip');
      const stickyBookId = (state.focusedGraphId && BOOK_MAP[state.focusedGraphId])
        ? state.focusedGraphId
        : (state.drawerOpen && !state.pinnedOmniId && state.selectedId && BOOK_MAP[state.selectedId] ? state.selectedId : null);
      if (jumpStrip) {
        if (stickyBookId) {
          const inSplit = getCrossEraEdgesForBook(stickyBookId, 'in');
          const outSplit = getCrossEraEdgesForBook(stickyBookId, 'out');
          const sIn = inSplit.visible;
          const sOut = outSplit.visible;
          const hIn = inSplit.hidden;
          const hOut = outSplit.hidden;
          const sOmnis = (BOOK_TO_OMNIS[stickyBookId] || []).filter(o => o.bookIds.some(bid => BOOK_MAP[bid] && bookMatchesEraScope(BOOK_MAP[bid], state.eraScope, true)));
          if (sIn.length || sOut.length || hIn.length || hOut.length || sOmnis.length) {
            const beforeChips = sIn.map(e => {
              const bk = BOOK_MAP[e.from];
              return bk ? `<button type="button" data-conn-jump="${escapeHtml(bk.id)}" class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--card)] text-[var(--foreground)] border cursor-pointer transition-colors" style="border-color: var(--warning);" title="${e.type === 'solid' ? ui('Direct prequel', '直接前作') : ui('Lore context', '背景铺垫')}"><span style="color: var(--warning);">←</span>${escapeHtml(tBookTitle(bk))}</button>` : '';
            }).join('') + renderCrossEraLinkPillsHtml(hIn, 'in');
            const nextChips = sOut.map(e => {
              const bk = BOOK_MAP[e.to];
              return bk ? `<button type="button" data-conn-jump="${escapeHtml(bk.id)}" class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--card)] text-[var(--foreground)] border border-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] cursor-pointer transition-colors" title="${e.type === 'solid' ? ui('Direct sequel', '直接续作') : ui('Lore consequence', '后续影响')}">${escapeHtml(tBookTitle(bk))} →</button>` : '';
            }).join('') + renderCrossEraLinkPillsHtml(hOut, 'out');
            const omniChips = sOmnis.map(o =>
              `<button type="button" data-conn-omni="${escapeHtml(o.id)}" class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--card)] text-[var(--foreground)] border cursor-pointer transition-colors" style="border-color: var(--chart-6);">${escapeHtml(tOmniTitle(o))}</button>`
            ).join('');
            const hasBefore = Boolean(sIn.length || hIn.length);
            const hasNext = Boolean(sOut.length || hOut.length);
            const nextKey = `${stickyBookId}:${state.lang}:${state.eraScope}`;
            jumpStrip.classList.remove('hidden');
            if (jumpStrip.dataset.bookKey !== nextKey) {
              jumpStrip.dataset.bookKey = nextKey;
              jumpStrip.innerHTML = `
                ${hasBefore ? `<span class="text-xs font-semibold shrink-0" style="color: var(--warning);">${ui('Before:', '前置：')}</span>${beforeChips}` : ''}
                ${hasBefore && (hasNext || omniChips) ? `<span class="ui-divider-v mx-1 shrink-0"></span>` : ''}
                ${hasNext ? `<span class="text-xs font-semibold text-[var(--link)] shrink-0">${ui('Up next:', '后续：')}</span>${nextChips}` : ''}
                ${hasNext && omniChips ? `<span class="ui-divider-v mx-1 shrink-0"></span>` : ''}
                ${omniChips ? `<span class="text-xs font-semibold shrink-0" style="color: var(--chart-6);">${ui('Omnibus:', '合集：')}</span>${omniChips}` : ''}
              `;
              jumpStrip.querySelectorAll('[data-cross-era-jump-book]').forEach(btn => {
                btn.addEventListener('click', (ev) => {
                  ev.stopPropagation();
                  jumpToCrossEraBook(btn.getAttribute('data-cross-era-jump-book'), btn.getAttribute('data-cross-era-jump-scope'));
                });
              });
              jumpStrip.querySelectorAll('[data-conn-jump]').forEach(btn => {
                btn.addEventListener('click', (ev) => {
                  ev.stopPropagation();
                  const bid = btn.dataset.connJump;
                  const expanded = ensureBookVisibleForJump(bid);
                  if (expanded) {
                    updateAllViews();
                    pushAppUrl({ tab: state.activeTab, book: bid, scope: 'all' });
                  }
                  toggleBookSelection(bid);
                  requestAnimationFrame(() => scrollToBookInGraph(bid));
                });
              });
              jumpStrip.querySelectorAll('[data-conn-omni]').forEach(btn => {
                btn.addEventListener('click', (ev) => {
                  ev.stopPropagation();
                  const oid = btn.dataset.connOmni;
                  ensureOmniVisibleForJump(oid);
                  toggleOmniSelection(oid);
                  updateStats();
                  requestAnimationFrame(() => scrollToOmniInGraph(oid));
                });
              });
            }
          } else {
            jumpStrip.classList.add('hidden');
            jumpStrip.innerHTML = '';
            delete jumpStrip.dataset.bookKey;
          }
        } else {
          jumpStrip.classList.add('hidden');
          jumpStrip.innerHTML = '';
          delete jumpStrip.dataset.bookKey;
        }
      }

      const activeSlice = (!state.hoveredOmniId && !state.hoveredBookId) ? getActivePathSlice() : null;
      if (activeSlice && activeSlice.targetBook) {
        const reqSet = new Set(activeSlice.required);
        const ctxSet = new Set(activeSlice.context);
        omniCards.forEach(el => el.classList.add('is-dimmed'));
        bookCards.forEach(el => {
          const bid = el.dataset.bookCard;
          if (bid === activeSlice.targetId) {
            el.classList.add('is-selected');
            el.setAttribute('aria-pressed', 'true');
          } else if (reqSet.has(bid)) {
            el.classList.add('is-path-required');
          } else if (ctxSet.has(bid)) {
            el.classList.add('is-path-context');
          } else {
            el.classList.add('is-dimmed');
          }
        });
        setStatusBar(
          isZh()
            ? `前置路线：${tBookTitle(activeSlice.targetBook)} · 必读 ${activeSlice.required.length} · 选读背景 ${activeSlice.context.length}`
            : `Path to ${tBookTitle(activeSlice.targetBook)} · ${activeSlice.required.length} required · ${activeSlice.context.length} context`,
          'var(--primary)',
          true
        );
      } else if (activeOmniId && OMNI_MAP[activeOmniId]) {
        const omni = OMNI_MAP[activeOmniId];
        const related = new Set(omni.bookIds);
        omniCards.forEach(el => {
          const id = el.dataset.omniCard;
          if (id === activeOmniId) {
            el.classList.add('is-selected');
            if (state.drawerOpen && state.pinnedOmniId === id) el.setAttribute('aria-pressed', 'true');
          } else {
            el.classList.add('is-dimmed');
          }
        });
        bookCards.forEach(el => {
          if (related.has(el.dataset.bookCard)) el.classList.add('is-related-omni');
          else el.classList.add('is-dimmed');
        });
        setStatusBar(
          `${state.hoveredOmniId ? ui('Previewing', '预览合集') : ui('Selected', '已选中')}: ${tOmniTitle(omni)} (${isZh() ? `${omni.bookIds.length} 部` : `${omni.bookIds.length} ${omni.bookIds.length === 1 ? 'work' : 'works'}`})`,
          omni.status === 'New / Announced' ? 'var(--warning)' : 'var(--chart-6)',
          true
        );
      } else if (activeFactionGlowId) {
        const fg = FACTION_GUIDE_MAP[activeFactionGlowId];
        const fgBooks = getFactionGuideBooks(fg);
        const allSet = new Set(fgBooks.map(b => b.id));
        const coreSet = new Set([fg.startId, ...(fg.coreArc || [])].filter(Boolean));
        const omniSet = new Set(fg.omniIds || []);
        const glowColor = fg.color || 'var(--primary)';

        omniCards.forEach(el => {
          const oid = el.dataset.omniCard;
          if (state.showOmniLinks && omniSet.has(oid)) el.classList.add('is-selected');
          else el.classList.add('is-dimmed');
        });
        bookCards.forEach(el => {
          const bid = el.dataset.bookCard;
          if (allSet.has(bid)) {
            el.style.setProperty('--glow-color', glowColor);
            el.classList.add('is-starter-glow');
            if (coreSet.has(bid)) el.classList.add('is-starter-glow-primary');
            if (bid === fg.startId) el.setAttribute('aria-pressed', 'true');
          } else {
            el.classList.add('is-dimmed');
          }
        });
        const tf = tFactionGuide(fg);
        setStatusBar(
          isZh()
            ? `高亮：${tf.name} · 核心 ${coreSet.size} / 共 ${allSet.size} 部`
            : `Glowing: ${tf.name} · ${coreSet.size} core · ${allSet.size} ${allSet.size === 1 ? 'work' : 'works'}`,
          glowColor,
          true
        );
      } else if (state.activePathId === 'm42-core-spine' && !state.hoveredBookId) {
        const spineSet = new Set(M42_CORE_SPINE.map(s => s.bookId));
        const showPar = Boolean(state.showParallelTracks);
        bookCards.forEach(el => {
          const bid = el.dataset.bookCard;
          const pInfo = PARALLEL_ENTRY_MAP[bid];
          if (state.drawerOpen && state.selectedId === bid) {
            el.classList.add('is-selected');
            el.setAttribute('aria-pressed', 'true');
          } else if (spineSet.has(bid)) {
            el.classList.add('is-related-trace');
          } else if (showPar && pInfo) {
            el.style.setProperty('--parallel-accent', pInfo.track.accent);
            el.classList.add('is-related-parallel');
          } else {
            el.classList.add('is-dimmed');
          }
        });
        setStatusBar(
          showPar
            ? ui('M42 Core Spine (8 books) + Parallel Tracks (16 side-reads)', 'M42 核心主线（8 部）+ 并行支线（16 部）')
            : ui('M42 Core Spine (8 books · Core Spine Only)', 'M42 核心主线（8 部 · 仅核心主线）'),
          'var(--primary)',
          true
        );
      } else if (state.activePathId && !state.hoveredBookId) {
        const pathObj = READING_PATHS.find(p => p.id === state.activePathId);
        const pathSet = new Set(pathObj ? pathObj.books : []);
        bookCards.forEach(el => {
          const bid = el.dataset.bookCard;
          if (state.drawerOpen && state.selectedId === bid) {
            el.classList.add('is-selected');
            el.setAttribute('aria-pressed', 'true');
          } else if (pathSet.has(bid)) {
            el.classList.add('is-related-trace');
          } else {
            el.classList.add('is-dimmed');
          }
        });
        setStatusBar(
          `${ui('Reading Path', '当前阅读路线')}: ${pathObj ? tPath(pathObj).name : ui('Active', '已启用')}`,
          'var(--primary)',
          true
        );
      } else if (activeBookId && BOOK_MAP[activeBookId]) {
        const directIn = (ADJ_IN[activeBookId] || []).filter(e => bookMatchesEraScope(BOOK_MAP[e.from], state.eraScope, true));
        const directOut = (ADJ_OUT[activeBookId] || []).filter(e => bookMatchesEraScope(BOOK_MAP[e.to], state.eraScope, true));
        const upstreamIds = new Set(directIn.map(e => e.from));
        const downstreamIds = new Set(directOut.map(e => e.to));
        const parentOmniIds = new Set((BOOK_TO_OMNIS[activeBookId] || []).map(o => o.id));
        const isSelectedFocus = Boolean(state.drawerOpen && !state.pinnedOmniId && state.selectedId === activeBookId);

        omniCards.forEach(el => {
          const oid = el.dataset.omniCard;
          if (state.showOmniLinks && parentOmniIds.has(oid)) el.classList.add('is-selected');
          else el.classList.add('is-dimmed');
        });
        bookCards.forEach(el => {
          const bid = el.dataset.bookCard;
          if (bid === activeBookId) {
            el.classList.add(isSelectedFocus ? 'is-selected' : 'is-edge-hover');
            if (isSelectedFocus) el.setAttribute('aria-pressed', 'true');
            if (isSelectedFocus && state.activeVibeGlowId === bid) {
              const vibeObj = STARTER_VIBES.find(v => v.id === bid);
              el.style.setProperty('--glow-color', (vibeObj && vibeObj.color) || 'var(--primary)');
              el.classList.add('is-starter-glow', 'is-starter-glow-primary');
            }
          } else if (upstreamIds.has(bid)) {
            el.classList.add('is-related-upstream');
            el.setAttribute('data-rel-badge', ui('← BEFORE', '← 前置'));
          } else if (downstreamIds.has(bid)) {
            el.classList.add('is-related-trace');
            el.setAttribute('data-rel-badge', ui('NEXT →', '后续 →'));
          } else if (PARALLEL_ENTRY_MAP[activeBookId] && PARALLEL_ENTRY_MAP[activeBookId].entry.anchorBookId === bid) {
            el.style.setProperty('--parallel-accent', PARALLEL_ENTRY_MAP[activeBookId].track.accent);
            el.classList.add('is-related-parallel');
          } else if (state.showParallelTracks && PARALLEL_BY_ANCHOR[activeBookId] && PARALLEL_BY_ANCHOR[activeBookId].some(x => x.entry.bookId === bid)) {
            const mp = PARALLEL_ENTRY_MAP[bid];
            if (mp) el.style.setProperty('--parallel-accent', mp.track.accent);
            el.classList.add('is-related-parallel');
          } else {
            el.classList.add('is-dimmed');
          }
        });

        const selBook = BOOK_MAP[activeBookId];
        const omniCnt = parentOmniIds.size;
        const isPreview = Boolean(state.hoveredBookId && state.hoveredBookId !== state.selectedId);
        setStatusBar(
          `${isPreview ? ui('Previewing', '预览') : ui('Selected', '已选中')}: ${tBookTitle(selBook)} · ${directIn.length} ${ui('before', '前置')} · ${directOut.length} ${ui('next', '后续')}${omniCnt ? ` · ${omniCnt} ${ui('omni', '合集')}` : ''}`,
          isPreview ? 'var(--warning)' : 'var(--primary)',
          true
        );
      } else {
        if (state.drawerOpen && state.selectedId) {
          bookCards.forEach(el => {
            if (el.dataset.bookCard === state.selectedId) {
              el.classList.add('is-selected');
              el.setAttribute('aria-pressed', 'true');
            }
          });
        }
        setStatusBar(
          ui('Ready · Hover or click any card to preview Sequel, Lore & Omnibus links', '就绪 · 悬停或点击任意卡片即可预览续作、背景及合集关联'),
          'var(--muted-foreground)',
          false
        );
      }

      if (clearBtn) {
        const canClear = Boolean(state.focusedGraphId || state.pinnedOmniId || state.activePathId || activeFactionGlowId || state.activeVibeGlowId);
        clearBtn.classList.toggle('invisible', !canClear);
        clearBtn.classList.toggle('pointer-events-none', !canClear);
        clearBtn.setAttribute('aria-hidden', String(!canClear));
      }

      applyGraphFactionFilter();
      scheduleDrawConnections();
    }

let connRafId = null;

function scheduleDrawConnections() {
      if (connRafId) cancelAnimationFrame(connRafId);
      connRafId = requestAnimationFrame(() => {
        connRafId = null;
        drawConnections();
      });
    }

function connSvgEl(tag, attrs = {}) {
      const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      return el;
    }

function buildCurvePath(r1, r2, sameTrack, fanIdx, fanTotal) {
      const idx = typeof fanIdx === 'number' ? fanIdx : 0;
      const total = typeof fanTotal === 'number' ? fanTotal : 1;
      const spread = total > 1 ? (idx - (total - 1) / 2) : 0;
      const maxX1 = Math.max(0, (r1.right - r1.left) * 0.34);
      const maxX2 = Math.max(0, (r2.right - r2.left) * 0.34);
      const offX1 = Math.max(-maxX1, Math.min(maxX1, spread * 26));
      const offX2 = Math.max(-maxX2, Math.min(maxX2, spread * 20));
      const lane = idx * 18;

      const cx1 = (r1.left + r1.right) / 2 + offX1;
      const cy1 = (r1.top + r1.bottom) / 2 + Math.max(-20, Math.min(20, spread * 14));
      const cx2 = (r2.left + r2.right) / 2 + offX2;
      const cy2 = (r2.top + r2.bottom) / 2 + Math.max(-20, Math.min(20, spread * 14));

      // Same horizontal row
      if (Math.abs(((r1.top + r1.bottom) / 2) - ((r2.top + r2.bottom) / 2)) < 48) {
        if (r2.left >= r1.right - 2 && r2.left - r1.right < 90) {
          return `M ${r1.right} ${cy1} L ${r2.left} ${cy2}`;
        }
        if (r1.left >= r2.right - 2 && r1.left - r2.right < 90) {
          return `M ${r1.left} ${cy1} L ${r2.right} ${cy2}`;
        }
        // Gentle elevated arc above the row with distinct lane height so parallel links never collide
        const archY = Math.min(r1.top, r2.top) - (sameTrack ? 26 : 36) - lane;
        return `M ${cx1} ${r1.top} C ${cx1} ${archY}, ${cx2} ${archY}, ${cx2} ${r2.top}`;
      }

      // Forward / downward vertical flow (fanned anchors + staggered Bézier bulge)
      if (r2.top >= r1.bottom - 4) {
        const dy = Math.max(32, Math.min(165, (r2.top - r1.bottom) * 0.5)) + lane * 0.7;
        return `M ${cx1} ${r1.bottom} C ${cx1} ${r1.bottom + dy}, ${cx2} ${r2.top - dy}, ${cx2} ${r2.top}`;
      }

      // Reverse / upward flow
      const dy = Math.max(32, Math.min(165, (r1.top - r2.bottom) * 0.5)) + lane * 0.7;
      return `M ${cx1} ${r1.top} C ${cx1} ${r1.top - dy}, ${cx2} ${r2.bottom + dy}, ${cx2} ${r2.bottom}`;
    }

function appendAnimatedEdge(group, d, color, sw, markerId, delayMs) {
      const halo = connSvgEl('path', {
        d, stroke: color, 'stroke-width': String(sw + 5.5),
        class: 'conn-halo', style: `animation-delay: ${delayMs}ms;`
      });
      const line = connSvgEl('path', {
        d, stroke: color, 'stroke-width': String(sw),
        class: 'conn-flow', 'marker-end': markerId,
        style: `animation-delay: ${delayMs}ms, ${delayMs}ms;`
      });
      group.appendChild(halo);
      group.appendChild(line);
      return line;
    }

function showEdgeTooltip(kindLabel, kindColor, text, hint, ev) {
      const tt = document.getElementById('edge-tooltip');
      if (!tt) return;
      const kindEl = document.getElementById('edge-tt-kind');
      const labelEl = document.getElementById('edge-tt-label');
      const hintEl = document.getElementById('edge-tt-hint');
      if (kindEl) {
        kindEl.textContent = kindLabel;
        kindEl.style.color = kindColor;
      }
      if (labelEl) labelEl.textContent = text;
      if (hintEl) hintEl.textContent = hint || ui('Click line to jump', '点击连线即可跳转');
      tt.classList.remove('hidden');
      moveEdgeTooltip(ev);
    }

function moveEdgeTooltip(ev) {
      const tt = document.getElementById('edge-tooltip');
      if (!tt || tt.classList.contains('hidden')) return;
      const pad = 14;
      let left = ev.clientX + pad;
      let top = ev.clientY - 16;
      if (left + 310 > window.innerWidth) left = ev.clientX - 310;
      if (top + 88 > window.innerHeight) top = ev.clientY - 92;
      tt.style.left = Math.max(8, left) + 'px';
      tt.style.top = Math.max(8, top) + 'px';
    }

function hideEdgeTooltip() {
      const tt = document.getElementById('edge-tooltip');
      if (tt) tt.classList.add('hidden');
    }

function attachEdgeInteractions(group, d, visPath, baseSw, baseOpacity, fromId, toId, kindLabel, kindColor, isOmniArc) {
      const hit = connSvgEl('path', { d, class: 'conn-hit-path' });
      const bFrom = isOmniArc ? OMNI_MAP[fromId] : BOOK_MAP[fromId];
      const bTo = BOOK_MAP[toId];
      if (!bFrom || !bTo) return;
      const label = `${isOmniArc ? tOmniTitle(bFrom) : tBookTitle(bFrom)} → ${tBookTitle(bTo)}`;
      const jumpTarget = isOmniArc
        ? toId
        : (state.focusedGraphId === fromId ? toId : (state.focusedGraphId === toId ? fromId : toId));

      hit.addEventListener('mouseenter', (ev) => {
        visPath.setAttribute('stroke-width', String(baseSw + 2.4));
        visPath.setAttribute('opacity', '1');
        if (!isOmniArc) {
          const el1 = document.querySelector(`[data-book-card="${fromId}"]`);
          const el2 = document.querySelector(`[data-book-card="${toId}"]`);
          if (el1) el1.classList.add('is-edge-hover');
          if (el2) el2.classList.add('is-edge-hover');
        } else {
          const el2 = document.querySelector(`[data-book-card="${toId}"]`);
          if (el2) el2.classList.add('is-edge-hover');
        }
        const targetBook = BOOK_MAP[jumpTarget];
        showEdgeTooltip(kindLabel, kindColor, label, targetBook ? ui(`Click to jump to ${targetBook.title}`, `点击跳转至《${tBookTitle(targetBook)}》`) : ui('Click to jump', '点击跳转'), ev);
      });
      hit.addEventListener('mousemove', (ev) => moveEdgeTooltip(ev));
      hit.addEventListener('mouseleave', () => {
        visPath.setAttribute('stroke-width', String(baseSw));
        visPath.setAttribute('opacity', String(baseOpacity));
        document.querySelectorAll('.is-edge-hover').forEach(el => el.classList.remove('is-edge-hover'));
        hideEdgeTooltip();
      });
      hit.addEventListener('click', (ev) => {
        ev.stopPropagation();
        hideEdgeTooltip();
        document.querySelectorAll('.is-edge-hover').forEach(el => el.classList.remove('is-edge-hover'));
        if (isOmniArc) {
          scrollToBookInGraph(jumpTarget);
        } else {
          ensureBookVisibleForJump(jumpTarget);
          state.selectedId = jumpTarget;
          state.focusedGraphId = jumpTarget;
          state.pinnedOmniId = null;
          state.activePathId = null;
          openDetailDrawer();
          updateAllViews();
          requestAnimationFrame(() => scrollToBookInGraph(jumpTarget));
        }
      });
      group.appendChild(hit);
    }

function drawConnections() {
      if (isGraphFactionFilterActive()) {
        // Faction spotlight mode: no animated links (too noisy across many cards)
        const s = document.getElementById('connections-svg');
        if (s) s.innerHTML = '';
        const h = document.getElementById('horiz-edges-svg');
        if (h) h.innerHTML = '';
        hideEdgeTooltip();
        return;
      }
      if (state.layoutMode === 'horizontal') {
        drawHorizontalEdges();
        return;
      }
      const svg = document.getElementById('connections-svg');
      const stage = document.getElementById('graph-conn-stage');
      if (!svg || !stage || state.activeTab !== 'graph') return;

      svg.innerHTML = '';
      if (!state.showConnections) return;
      if (state.catalogSort && state.catalogSort !== 'chronological') return;

      const stageRect = stage.getBoundingClientRect();
      const w = stage.clientWidth;
      const h = stage.scrollHeight;
      if (!w || !h) return;
      const scale = stage.offsetWidth ? (stageRect.width / stage.offsetWidth) : 1;

      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.setAttribute('width', String(w));
      svg.setAttribute('height', String(h));

      // Arrowhead markers
      const defs = connSvgEl('defs');
      const addMarker = (id, color) => {
        const m = connSvgEl('marker', {
          id, viewBox: '0 0 18 18', refX: '14', refY: '9',
          markerUnits: 'userSpaceOnUse',
          markerWidth: '18', markerHeight: '18', orient: 'auto-start-reverse'
        });
        m.appendChild(connSvgEl('path', { d: 'M 1 2 L 16 9 L 1 16 z', fill: color }));
        defs.appendChild(m);
      };
      addMarker('conn-solid', 'var(--foreground)');
      addMarker('conn-dashed', 'var(--muted-foreground)');
      addMarker('conn-active', 'var(--primary)');
      addMarker('conn-upstream', 'var(--warning)');
      addMarker('conn-omni', 'var(--chart-6)');
      addMarker('conn-parallel', 'var(--muted-foreground)');
      svg.appendChild(defs);

      const relRect = (el) => {
        const r = el.getBoundingClientRect();
        return {
          left: (r.left - stageRect.left) / scale,
          right: (r.right - stageRect.left) / scale,
          top: (r.top - stageRect.top) / scale,
          bottom: (r.bottom - stageRect.top) / scale
        };
      };

      // Cache visible book card rects (prefer primary track card; skip cards scrolled out of view in horizontal shelves)
      const isHoriz = state.activeTab === 'graph' && state.layoutMode === 'horizontal';
      const bookRects = {};
      stage.querySelectorAll('[data-book-card]').forEach(el => {
        const id = el.dataset.bookCard;
        if (bookRects[id]) return;
        const r = el.getBoundingClientRect();
        if (isHoriz) {
          const row = el.closest('.track-books-grid');
          if (row) {
            const rr = row.getBoundingClientRect();
            if (r.right < rr.left + 8 || r.left > rr.right - 8) return;
          }
        }
        bookRects[id] = {
          left: (r.left - stageRect.left) / scale,
          right: (r.right - stageRect.left) / scale,
          top: (r.top - stageRect.top) / scale,
          bottom: (r.bottom - stageRect.top) / scale
        };
      });

      const activeOmniId = state.hoveredOmniId || (!state.hoveredBookId ? state.pinnedOmniId : null);
      const activeBookId = !activeOmniId ? (state.hoveredBookId || (!state.activePathId ? state.focusedGraphId : null)) : null;
      const activeSlice = (!state.hoveredOmniId && !state.hoveredBookId) ? getActivePathSlice() : null;

      // Only draw links when hovering or selecting a card (or viewing an active Reading Path / Prerequisite Slice)
      if (!activeSlice && !activeOmniId && !activeBookId && !state.activePathId) return;

      const activeGroup = connSvgEl('g');
      let staggerIdx = 0;

      if (activeSlice && activeSlice.targetBook) {
        const edgeKeySet = new Set(activeSlice.activeEdgeKeys || []);
        const sliceEdges = EDGES.filter(e => edgeKeySet.has(e.from + '->' + e.to) && bookRects[e.from] && bookRects[e.to]);
        sliceEdges.forEach((e, idx) => {
          const r1 = bookRects[e.from];
          const r2 = bookRects[e.to];
          const b1 = BOOK_MAP[e.from];
          const b2 = BOOK_MAP[e.to];
          const isHard = e.weight === 'hard_prereq';
          const color = isHard ? 'var(--primary)' : 'var(--warning)';
          const marker = isHard ? 'url(#conn-active)' : 'url(#conn-upstream)';
          const sw = isHard ? 5.6 : 4.2;
          const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, sliceEdges.length);
          const p = appendAnimatedEdge(activeGroup, d, color, sw, marker, staggerIdx++ * 45);
          if (!isHard) p.setAttribute('stroke-dasharray', '12 8');
          attachEdgeInteractions(activeGroup, d, p, sw, 1, e.from, e.to, isHard ? ui('Required prerequisite', '必读前置') : ui('Optional context', '选读背景'), color, false);
        });
      } else if (activeOmniId && OMNI_MAP[activeOmniId]) {
        const omniObj = OMNI_MAP[activeOmniId];
        const oSet = new Set(omniObj.bookIds);

        // Internal sequel & lore links among the omnibus's collected works
        const intraEdges = EDGES.filter(e =>
          oSet.has(e.from) && oSet.has(e.to) && bookRects[e.from] && bookRects[e.to] &&
          !(e.type === 'solid' && !state.showSequel) && !(e.type === 'dashed' && !state.showLore)
        );
        intraEdges.forEach((e, idx) => {
          const r1 = bookRects[e.from];
          const r2 = bookRects[e.to];
          const b1 = BOOK_MAP[e.from];
          const b2 = BOOK_MAP[e.to];
          const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, intraEdges.length);
          const p = appendAnimatedEdge(activeGroup, d, 'var(--chart-6)', 4.6, 'url(#conn-omni)', staggerIdx++ * 45);
          attachEdgeInteractions(activeGroup, d, p, 4.6, 1, e.from, e.to, e.type === 'solid' ? ui('Omnibus · Sequel', '合集 · 正传续作') : ui('Omnibus · Lore link', '合集 · 背景关联'), 'var(--chart-6)', false);
        });

        // Fanned violet arcs from the omnibus card to each collected book
        if (state.showOmniLinks) {
          const oCard = stage.querySelector(`[data-omni-card="${activeOmniId}"]`);
          if (oCard) {
            const ro = relRect(oCard);
            const targets = omniObj.bookIds.filter(bid => bookRects[bid]);
            const omniW = ro.right - ro.left;
            const spreadStep = targets.length > 1 ? Math.min(28, Math.max(12, (omniW - 44) / (targets.length - 1))) : 0;
            targets.forEach((bid, idx) => {
              const rb = bookRects[bid];
              const ox = (ro.left + ro.right) / 2 + (idx - (targets.length - 1) / 2) * spreadStep;
              const oy = ro.bottom;
              const bx = (rb.left + rb.right) / 2;
              const by = rb.top;
              const dy = Math.max(44, Math.min(220, (by - oy) * 0.42)) + idx * 18;
              const d = `M ${ox} ${oy} C ${ox} ${oy + dy}, ${bx} ${by - dy}, ${bx} ${by}`;
              const p = appendAnimatedEdge(activeGroup, d, 'var(--chart-6)', 4.6, 'url(#conn-omni)', staggerIdx++ * 45);
              attachEdgeInteractions(activeGroup, d, p, 4.6, 1, activeOmniId, bid, ui(`Included in ${omniObj.title}`, `收录于合集《${tOmniTitle(omniObj)}》`), 'var(--chart-6)', true);
            });
          }
        }
      } else if (state.activePathId === 'm42-core-spine' && !activeBookId) {
        const spineSteps = [];
        for (let i = 0; i < M42_CORE_SPINE.length - 1; i++) {
          const f = M42_CORE_SPINE[i].bookId;
          const t = M42_CORE_SPINE[i + 1].bookId;
          if (bookRects[f] && bookRects[t]) spineSteps.push({ from: f, to: t });
        }
        spineSteps.forEach((e, idx) => {
          const r1 = bookRects[e.from], r2 = bookRects[e.to];
          const b1 = BOOK_MAP[e.from], b2 = BOOK_MAP[e.to];
          const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, spineSteps.length);
          const p = appendAnimatedEdge(activeGroup, d, 'var(--primary)', 5.8, 'url(#conn-active)', staggerIdx++ * 45);
          attachEdgeInteractions(activeGroup, d, p, 5.8, 1, e.from, e.to, ui('M42 Core Spine', 'M42 核心主线'), 'var(--primary)', false);
        });
        if (state.showParallelTracks) {
          const parEdges = [];
          PARALLEL_TRACKS.forEach(tr => {
            tr.entries.forEach(en => {
              if (bookRects[en.anchorBookId] && bookRects[en.bookId]) parEdges.push({ tr, en });
            });
          });
          parEdges.forEach(({ tr, en }, idx) => {
            const r1 = bookRects[en.anchorBookId], r2 = bookRects[en.bookId];
            const b1 = BOOK_MAP[en.anchorBookId], b2 = BOOK_MAP[en.bookId];
            const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, parEdges.length);
            const p = appendAnimatedEdge(activeGroup, d, tr.accent, 3.6, 'url(#conn-parallel)', staggerIdx++ * 28);
            p.setAttribute('stroke-dasharray', '10 7');
            p.setAttribute('opacity', '0.9');
            attachEdgeInteractions(activeGroup, d, p, 3.6, 0.9, en.anchorBookId, en.bookId, `${ui('Parallel Track', '并行支线')} · ${isZh() ? tr.zhShortLabel : tr.shortLabel}`, tr.accent, false);
          });
        }
      } else if (state.activePathId && !activeBookId) {
        const pObj = READING_PATHS.find(p => p.id === state.activePathId);
        if (pObj) {
          const steps = [];
          for (let i = 0; i < pObj.books.length - 1; i++) {
            const f = pObj.books[i];
            const t = pObj.books[i + 1];
            if (bookRects[f] && bookRects[t]) steps.push({ from: f, to: t });
          }
          steps.forEach((e, idx) => {
            const r1 = bookRects[e.from];
            const r2 = bookRects[e.to];
            const b1 = BOOK_MAP[e.from];
            const b2 = BOOK_MAP[e.to];
            const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, steps.length);
            const p = appendAnimatedEdge(activeGroup, d, 'var(--primary)', 5.4, 'url(#conn-active)', staggerIdx++ * 55);
            attachEdgeInteractions(activeGroup, d, p, 5.4, 1, e.from, e.to, ui('Reading Path Step', '阅读路线指引'), 'var(--primary)', false);
          });
        }
      } else if (activeBookId && BOOK_MAP[activeBookId]) {
        // Direct 1-hop incoming (amber) & outgoing (blue) links + parent Omnibus link(s) (violet)
        const inEdges = (ADJ_IN[activeBookId] || []).filter(e =>
          bookRects[e.from] && bookRects[e.to] &&
          !(e.type === 'solid' && !state.showSequel) && !(e.type === 'dashed' && !state.showLore)
        );
        const outEdges = (ADJ_OUT[activeBookId] || []).filter(e =>
          bookRects[e.from] && bookRects[e.to] &&
          !(e.type === 'solid' && !state.showSequel) && !(e.type === 'dashed' && !state.showLore)
        );
        const drawnPairs = new Set();

        inEdges.forEach((e, idx) => {
          drawnPairs.add(e.from + '->' + e.to);
          const r1 = bookRects[e.from];
          const r2 = bookRects[e.to];
          const b1 = BOOK_MAP[e.from];
          const b2 = BOOK_MAP[e.to];
          const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, inEdges.length);
          const sw = e.type === 'solid' ? 5.6 : 4.2;
          const lbl = e.type === 'solid' ? ui('Before · Direct prequel', '前置 · 直接前作') : ui('Before · Lore context', '前置 · 背景铺垫');
          const p = appendAnimatedEdge(activeGroup, d, 'var(--warning)', sw, 'url(#conn-upstream)', staggerIdx++ * 50);
          if (e.type !== 'solid') { p.setAttribute('stroke-dasharray', '12 8'); p.setAttribute('opacity', '0.92'); }
          attachEdgeInteractions(activeGroup, d, p, sw, e.type === 'solid' ? 1 : 0.92, e.from, e.to, lbl, 'var(--warning)', false);
        });

        outEdges.forEach((e, idx) => {
          drawnPairs.add(e.from + '->' + e.to);
          const r1 = bookRects[e.from];
          const r2 = bookRects[e.to];
          const b1 = BOOK_MAP[e.from];
          const b2 = BOOK_MAP[e.to];
          const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, outEdges.length);
          const sw = e.type === 'solid' ? 5.6 : 4.2;
          const lbl = e.type === 'solid' ? ui('Next · Direct sequel', '后续 · 直接续作') : ui('Next · Lore consequence', '后续 · 背景延展');
          const p = appendAnimatedEdge(activeGroup, d, 'var(--primary)', sw, 'url(#conn-active)', staggerIdx++ * 50);
          if (e.type !== 'solid') { p.setAttribute('stroke-dasharray', '12 8'); p.setAttribute('opacity', '0.92'); }
          attachEdgeInteractions(activeGroup, d, p, sw, e.type === 'solid' ? 1 : 0.92, e.from, e.to, lbl, 'var(--primary)', false);
        });

        const parInfo = PARALLEL_ENTRY_MAP[activeBookId];
        if (parInfo && bookRects[parInfo.entry.anchorBookId] && bookRects[activeBookId] && !drawnPairs.has(parInfo.entry.anchorBookId + '->' + activeBookId)) {
          const r1 = bookRects[parInfo.entry.anchorBookId], r2 = bookRects[activeBookId];
          const b1 = BOOK_MAP[parInfo.entry.anchorBookId], b2 = BOOK_MAP[activeBookId];
          const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), 0, 1);
          const p = appendAnimatedEdge(activeGroup, d, parInfo.track.accent, 3.8, 'url(#conn-parallel)', staggerIdx++ * 40);
          p.setAttribute('stroke-dasharray', '10 7');
          p.setAttribute('opacity', '0.92');
          attachEdgeInteractions(activeGroup, d, p, 3.8, 0.92, parInfo.entry.anchorBookId, activeBookId, `${ui('Parallel Anchor', '并行主线锚点')} · #${parInfo.anchorStep}`, parInfo.track.accent, false);
        }
        if (state.showParallelTracks && PARALLEL_BY_ANCHOR[activeBookId]) {
          const branches = PARALLEL_BY_ANCHOR[activeBookId].filter(x => bookRects[x.entry.bookId] && !drawnPairs.has(activeBookId + '->' + x.entry.bookId));
          branches.forEach(({ track: tr, entry: en }, idx) => {
            const r1 = bookRects[activeBookId], r2 = bookRects[en.bookId];
            const b1 = BOOK_MAP[activeBookId], b2 = BOOK_MAP[en.bookId];
            const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, branches.length);
            const p = appendAnimatedEdge(activeGroup, d, tr.accent, 3.6, 'url(#conn-parallel)', staggerIdx++ * 35);
            p.setAttribute('stroke-dasharray', '10 7');
            p.setAttribute('opacity', '0.9');
            attachEdgeInteractions(activeGroup, d, p, 3.6, 0.9, activeBookId, en.bookId, `${ui('Parallel Track', '并行支线')} · ${isZh() ? tr.zhShortLabel : tr.shortLabel}`, tr.accent, false);
          });
        }

        if (state.showOmniLinks && bookRects[activeBookId]) {
          const parentOmnis = BOOK_TO_OMNIS[activeBookId] || [];
          const rb = bookRects[activeBookId];
          parentOmnis.forEach((o, idx) => {
            const oCard = stage.querySelector(`[data-omni-card="${o.id}"]`);
            if (!oCard) return;
            const ro = relRect(oCard);
            const spread = parentOmnis.length > 1 ? (idx - (parentOmnis.length - 1) / 2) * 28 : 0;
            const ox = (ro.left + ro.right) / 2;
            const oy = ro.bottom;
            const bx = (rb.left + rb.right) / 2 + spread;
            const by = rb.top;
            const dy = Math.max(44, Math.min(200, (by - oy) * 0.42)) + idx * 18;
            const d = `M ${ox} ${oy} C ${ox} ${oy + dy}, ${bx} ${by - dy}, ${bx} ${by}`;
            const p = appendAnimatedEdge(activeGroup, d, 'var(--chart-6)', 4.8, 'url(#conn-omni)', staggerIdx++ * 50);
            attachEdgeInteractions(activeGroup, d, p, 4.8, 1, o.id, activeBookId, escapeHtml(ui(`Included in ${o.title}`, `收录于合集《${tOmniTitle(o)}》`)), 'var(--chart-6)', true);
          });
        }
      }

      svg.appendChild(activeGroup);
    }

function renderStoryTimelineTable() {
      const wrap = document.getElementById('story-timeline-table-wrap');
      if (!wrap) return;
      const filtered = getFilteredBooks().slice();
      const sortKey = state.graphTableSortKey || 'order';
      const sortDir = state.graphTableSortDir === 'desc' ? -1 : 1;
      filtered.sort((a, b) => {
        if (sortKey === 'title') return sortDir * tBookTitle(a, true).localeCompare(tBookTitle(b, true));
        if (sortKey === 'author') return sortDir * String(a.author || '').localeCompare(String(b.author || ''));
        if (sortKey === 'pubYearNum') return sortDir * ((a.pubYearNum || 0) - (b.pubYearNum || 0)) || (a.order - b.order);
        if (sortKey === 'era') return sortDir * (ERA_MAP[a.era].index - ERA_MAP[b.era].index) || (a.order - b.order);
        if (sortKey === 'track') return sortDir * String(a.track || '').localeCompare(String(b.track || '')) || (a.order - b.order);
        if (sortKey === 'role') {
          return sortDir * (getBookLoreRoleSortRank(a) - getBookLoreRoleSortRank(b)) || (a.order - b.order);
        }
        return sortDir * (a.order - b.order);
      });
      const arrow = (k) => sortKey === k ? (sortDir === 1 ? ' ▲' : ' ▼') : '';
      const rowsHtml = filtered.length ? filtered.map(b => {
        const bArt = getSceneArt(b);
        const era = tEra(ERA_MAP[b.era]);
        const track = tTrack(TRACK_MAP[b.track]);
        const dispTitle = tBookTitle(b, true);
        const seriesLine = tBookSeries(b);
        const isSel = state.drawerOpen && !state.pinnedOmniId && state.selectedId === b.id;
        return `
          <tr data-st-row="${escapeHtml(b.id)}" class="table-row-item cursor-pointer transition-colors hover:bg-[var(--content)] ${isSel ? 'table-row-selected' : ''}">
            <td class="col-num text-right font-mono tabular-nums text-xs text-[var(--muted-foreground)]">${b.order}</td>
            <td class="col-title text-left">
              <div class="flex items-center gap-2.5 min-w-0">
                ${bArt.src ? `<img src="${bArt.src}" alt="" width="44" height="32" loading="lazy" decoding="async" class="w-11 h-8 rounded-md object-cover shrink-0 border border-[var(--card-border)]" />` : ''}
                <div class="table-title-cell">
                  <div class="table-book-title">${escapeHtml(dispTitle)}</div>
                  <div class="table-book-series" title="${escapeHtml(seriesLine)}">${escapeHtml(seriesLine)} · ${escapeHtml(getBookFormat(b))}</div>
                </div>
              </div>
            </td>
            <td class="col-author text-left text-xs sm:text-sm text-[var(--foreground)] break-words" title="${escapeHtml(b.author)}">${escapeHtml(b.author)}</td>
            <td class="col-role text-left">
              <div class="flex flex-col items-start gap-1">
                <div class="flex flex-wrap gap-1">${renderPreBlBadgeHtml(b)}${renderTaxonomyTierBadgeHtml(b, { compact: true })}${renderGatewayBadgeHtml(b, { compact: true, short: true })}${renderAudioBadgeHtml(b, { compact: true })}</div>
                ${renderLoreRoleBadgesHtml(b, { compact: true, max: 1 })}
              </div>
            </td>
            <td class="col-pub text-right font-mono tabular-nums text-xs text-[var(--muted-foreground)]">${escapeHtml(tPubYear(b.pubYear))}</td>
            <td class="col-era text-left text-xs text-[var(--muted-foreground)]">
              <div class="flex flex-col items-start gap-0.5">
                <div class="flex items-center gap-1">${renderEraBadgeHtml(b)}<span class="font-medium text-[var(--foreground)]">${escapeHtml(era.short)}</span></div>
                ${renderTaxonomyEraTextHtml(b, { compact: true })}
                <span class="font-mono text-[11px]">${escapeHtml(b.inUniverseDate)}</span>
              </div>
            </td>
            <td class="col-track text-left text-xs">
              <span class="inline-flex items-center gap-1.5 text-[var(--foreground)]"><span class="w-2 h-2 rounded-full shrink-0" style="background:${track.colorVar};"></span><span>${escapeHtml(track.name)}</span></span>
            </td>
            <td class="col-actions text-right whitespace-nowrap">
              <button type="button" data-st-inspect="${escapeHtml(b.id)}" class="px-2 h-7 rounded-md text-[11px] font-semibold bg-[var(--content)] text-[var(--link)] border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer transition-colors">${ui('Inspect', '详情')}</button>
            </td>
          </tr>
        `;
      }).join('') : `<tr><td colspan="8" class="px-4 py-8 text-center text-sm text-[var(--muted-foreground)]">${ui('No books match your current filters.', '当前筛选条件下暂无匹配书目。')}</td></tr>`;

      wrap.innerHTML = `
        <div class="px-4 py-3 border-b border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2 bg-[var(--content)]">
          <div class="space-y-0.5">
            <h2 class="text-sm font-bold text-[var(--foreground)]">${ui('Story Timeline — Compact Book Table', '故事时间线 — 紧凑书目表')}</h2>
            <p class="text-[11.5px] text-[var(--muted-foreground)]">${ui('Click any row to open full lore details and story connections.', '点击任意行查看完整设定详情与故事关联。')}</p>
          </div>
          <div class="flex flex-wrap items-center gap-1.5 text-xs font-mono tabular-nums">
            <span class="px-2 py-0.5 rounded-full bg-[var(--card)] text-[var(--muted-foreground)] border border-[var(--card-border)]">${filtered.length} ${ui('rows', '行')}</span>
          </div>
        </div>
        <div class="w-full table-scroll-wrap custom-scroll">
          <table class="books-data-table timeline-cover-table w-full text-left border-collapse">
            <thead>
              <tr class="text-xs uppercase tracking-wider text-[var(--muted-foreground)]">
                <th data-st-sort="order" class="col-num text-right cursor-pointer select-none whitespace-nowrap">#${arrow('order')}</th>
                <th data-st-sort="title" class="col-title text-left cursor-pointer select-none">${ui('Title & Series', '书名与系列')}${arrow('title')}</th>
                <th data-st-sort="author" class="col-author text-left cursor-pointer select-none">${ui('Author', '作者')}${arrow('author')}</th>
                <th data-st-sort="role" class="col-role text-left cursor-pointer select-none whitespace-nowrap">${ui('Role & Taxonomy', '地位与分类')}${arrow('role')}</th>
                <th data-st-sort="pubYearNum" class="col-pub text-right cursor-pointer select-none whitespace-nowrap">${ui('Pub', '出版')}${arrow('pubYearNum')}</th>
                <th data-st-sort="era" class="col-era text-left cursor-pointer select-none">${ui('Era', '纪元')}${arrow('era')}</th>
                <th data-st-sort="track" class="col-track text-left cursor-pointer select-none">${ui('Track', '阵营线')}${arrow('track')}</th>
                <th class="col-actions text-right whitespace-nowrap">${ui('View', '操作')}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--card-border)] text-xs sm:text-sm">${rowsHtml}</tbody>
          </table>
        </div>
      `;

      wrap.querySelectorAll('[data-st-sort]').forEach(th => {
        th.addEventListener('click', () => {
          const k = th.dataset.stSort;
          if (state.graphTableSortKey === k) state.graphTableSortDir = state.graphTableSortDir === 'asc' ? 'desc' : 'asc';
          else { state.graphTableSortKey = k; state.graphTableSortDir = 'asc'; }
          renderStoryTimelineTable();
        });
      });
      wrap.querySelectorAll('[data-st-row]').forEach(tr => {
        tr.addEventListener('click', () => toggleBookSelection(tr.dataset.stRow));
      });
      wrap.querySelectorAll('[data-st-inspect]').forEach(btn => {
        btn.addEventListener('click', (ev) => { ev.stopPropagation(); toggleBookSelection(btn.dataset.stInspect); });
      });
    }

function renderGraph() {
      const vertStage = document.getElementById('graph-conn-stage');
      const horizScroll = document.getElementById('horiz-node-scroll');
      const stTable = document.getElementById('story-timeline-table-wrap');
      const stickyHud = document.getElementById('graph-sticky-hud');
      const jumpBar = document.getElementById('track-jump-bar');
      const linksBtn = document.getElementById('toggle-links-btn');
      const legendBtn = document.getElementById('toggle-legend-btn');
      const startBanner = document.getElementById('start-here-banner');
      if (state.layoutMode === 'horizontal') {
        if (vertStage) vertStage.classList.add('hidden');
        if (stTable) stTable.classList.add('hidden');
        if (horizScroll) horizScroll.classList.remove('hidden');
        if (stickyHud) stickyHud.classList.remove('hidden');
        if (jumpBar) jumpBar.classList.remove('hidden');
        if (linksBtn) linksBtn.classList.remove('hidden');
        if (legendBtn) legendBtn.classList.remove('hidden');
        if (startBanner) startBanner.classList.remove('hidden');
        renderHorizontalNodeGraph();
      } else if (state.layoutMode === 'table') {
        if (vertStage) vertStage.classList.add('hidden');
        if (horizScroll) horizScroll.classList.add('hidden');
        if (stTable) stTable.classList.remove('hidden');
        if (stickyHud) stickyHud.classList.add('hidden');
        if (jumpBar) jumpBar.classList.add('hidden');
        if (linksBtn) linksBtn.classList.add('hidden');
        if (legendBtn) legendBtn.classList.add('hidden');
        if (startBanner) startBanner.classList.add('hidden');
        renderStoryTimelineTable();
      } else {
        if (vertStage) vertStage.classList.remove('hidden');
        if (horizScroll) horizScroll.classList.add('hidden');
        if (stTable) stTable.classList.add('hidden');
        if (stickyHud) stickyHud.classList.remove('hidden');
        if (jumpBar) jumpBar.classList.remove('hidden');
        if (linksBtn) linksBtn.classList.remove('hidden');
        if (legendBtn) legendBtn.classList.remove('hidden');
        if (startBanner) startBanner.classList.remove('hidden');
        renderOmnibusShelf();
        renderFactionTracks();
      }
      renderGraphFactionFilter();
      const gffHost = document.getElementById('graph-faction-filter');
      if (gffHost) gffHost.classList.toggle('hidden', state.layoutMode === 'table');
      applyHighlightClasses();
    }

let horizLayout = { nodePos: {}, omniPos: {}, eraX: {}, trackY: {}, totalW: 0, totalH: 0 };

function renderHorizontalNodeGraph() {
      const canvas = document.getElementById('horiz-canvas');
      if (!canvas) return;

      const LABEL_W = 164;
      const HEADER_H = 68;
      const PAD_X = 20;
      const PAD_Y = 16;
      const GAP_X = 36;
      const GAP_Y = 14;
      const SLOT_W = 248;
      const SLOT_H = 132;
      const MAX_ROWS = 6;
      const OMNI_MAX_ROWS = 2;

      const activeOmniFilter = state.pinnedOmniId && OMNI_MAP[state.pinnedOmniId] ? OMNI_MAP[state.pinnedOmniId] : null;
      const filteredBooks = getFilteredBooks();
      const filteredSet = new Set(filteredBooks.map(b => b.id));

      // Collapse deep cuts cleanly in Horizontal mode so remaining nodes stay tight & balanced
      const booksForLayout = activeOmniFilter
        ? BOOKS.filter(b => activeOmniFilter.bookIds.includes(b.id))
        : filteredBooks;

      const omnisForLayout = activeOmniFilter
        ? [activeOmniFilter]
        : OMNIBUSES.filter(o => {
            if (!o.bookIds.some(bid => BOOK_MAP[bid] && bookMatchesEraScope(BOOK_MAP[bid]))) return false;
            if (state.era !== 'all' && !(o.era === state.era || o.bookIds.some(bid => BOOK_MAP[bid] && BOOK_MAP[bid].era === state.era))) return false;
            if (state.scopeMode !== 'all' && !o.bookIds.some(bid => BOOK_MAP[bid] && bookMatchesScope(BOOK_MAP[bid]))) return false;
            return o.bookIds.some(bid => filteredSet.has(bid));
          });

      if (!booksForLayout.length && !omnisForLayout.length) {
        canvas.style.width = '100%';
        canvas.style.height = '260px';
        canvas.innerHTML = `<div style="padding:48px 24px;text-align:center;color:var(--muted-foreground);font-size:20px;">${ui('No books match your current filters.', '当前筛选条件下暂无匹配书目。')}</div>`;
        horizLayout = { nodePos: {}, omniPos: {}, eraX: {}, trackY: {}, totalW: 0, totalH: 0 };
        return;
      }

      const use30kCols = state.eraScope === '30k';
      const colDefs = use30kCols
        ? THIRTY_K_SUB_ERAS.map(se => {
            const ts = tSubEra30k(se);
            return { id: se.id, range: ts.range, name: ts.label, subtitle: ts.desc };
          })
        : ERAS.map(e => {
            const le = tEra(e);
            return { id: e.id, range: le.range, name: le.name, subtitle: le.subtitle };
          });
      const getBookCol = (b) => use30kCols ? get30kSubEra(b) : b.era;
      const getOmniCol = (o) => {
        if (!use30kCols) return o.era;
        const first = o.bookIds.map(bid => BOOK_MAP[bid]).find(bk => bk && is30kPrequelBook(bk));
        return first ? get30kSubEra(first) : 'early_heresy';
      };

      const grid = {};
      const omniGrid = {};
      colDefs.forEach(e => {
        grid[e.id] = {};
        omniGrid[e.id] = [];
        TRACKS.forEach(t => { grid[e.id][t.id] = []; });
      });
      booksForLayout.forEach(b => {
        const cid = getBookCol(b);
        if (grid[cid] && grid[cid][b.track]) grid[cid][b.track].push(b);
      });
      omnisForLayout.forEach(o => {
        const cid = getOmniCol(o);
        if (omniGrid[cid]) omniGrid[cid].push(o);
      });

      // Collapse empty Eras/Sub-Eras & Tracks cleanly
      const visibleEras = colDefs.filter(e =>
        omniGrid[e.id].length > 0 || TRACKS.some(t => grid[e.id][t.id].length > 0)
      );
      const visibleTracks = TRACKS.filter(t =>
        visibleEras.some(e => grid[e.id][t.id].length > 0)
      );

      // Column widths per visible Era
      const eraX = {};
      const eraSubCols = {};
      let curX = LABEL_W;
      visibleEras.forEach(e => {
        let maxCnt = 1;
        visibleTracks.forEach(t => { maxCnt = Math.max(maxCnt, grid[e.id][t.id].length); });
        const bookCols = Math.ceil(maxCnt / MAX_ROWS);
        const omniCols = Math.ceil(omniGrid[e.id].length / OMNI_MAX_ROWS);
        const subCols = Math.max(1, bookCols, omniCols);
        eraSubCols[e.id] = subCols;
        const w = PAD_X * 2 + subCols * SLOT_W + (subCols - 1) * GAP_X;
        eraX[e.id] = { x: curX, w };
        curX += w;
      });
      const totalW = curX;

      // Omnibus swimlane at the top (collapses when zero omnibuses match)
      const hasOmniLane = omnisForLayout.length > 0;
      let maxOmniRows = 0;
      if (hasOmniLane) {
        maxOmniRows = 1;
        visibleEras.forEach(e => {
          const rows = Math.min(OMNI_MAX_ROWS, omniGrid[e.id].length);
          if (rows > maxOmniRows) maxOmniRows = rows;
        });
      }
      const omniRowY = HEADER_H;
      const omniRowH = hasOmniLane ? (PAD_Y * 2 + maxOmniRows * SLOT_H + (maxOmniRows - 1) * GAP_Y) : 0;
      let curY = omniRowY + omniRowH;

      // Visible Faction Track swimlanes stacked vertically (empty tracks collapsed!)
      const trackY = {};
      visibleTracks.forEach(t => {
        let maxRows = 1;
        visibleEras.forEach(e => {
          const rows = Math.min(MAX_ROWS, grid[e.id][t.id].length);
          if (rows > maxRows) maxRows = rows;
        });
        const h = PAD_Y * 2 + maxRows * SLOT_H + (maxRows - 1) * GAP_Y;
        trackY[t.id] = { y: curY, h };
        curY += h;
      });
      const totalH = curY;

      // Compute exact node coordinates
      const nodePos = {};
      const omniPos = {};
      visibleEras.forEach(e => {
        const ex = eraX[e.id];
        omniGrid[e.id].forEach((o, i) => {
          const col = Math.floor(i / OMNI_MAX_ROWS);
          const row = i % OMNI_MAX_ROWS;
          omniPos[o.id] = {
            x: ex.x + PAD_X + col * (SLOT_W + GAP_X),
            y: omniRowY + PAD_Y + row * (SLOT_H + GAP_Y),
            w: SLOT_W,
            h: SLOT_H
          };
        });
        visibleTracks.forEach(t => {
          const ty = trackY[t.id];
          const list = grid[e.id][t.id].slice().sort((a, b) => a.order - b.order);
          list.forEach((b, i) => {
            const fmt = getBookFormat(b);
            const nw = fmt === 'Short Story' ? 220 : (fmt === 'Novella' ? 234 : (fmt === 'Anthology' ? 240 : SLOT_W));
            const nh = fmt === 'Short Story' ? 116 : (fmt === 'Novella' ? 122 : (fmt === 'Anthology' ? 126 : SLOT_H));
            const col = Math.floor(i / MAX_ROWS);
            const row = i % MAX_ROWS;
            nodePos[b.id] = {
              x: ex.x + PAD_X + col * (SLOT_W + GAP_X) + (SLOT_W - nw) / 2,
              y: ty.y + PAD_Y + row * (SLOT_H + GAP_Y) + (SLOT_H - nh) / 2,
              w: nw,
              h: nh,
              fmt
            };
          });
        });
      });

      horizLayout = { nodePos, omniPos, eraX, trackY, totalW, totalH };
      canvas.style.width = totalW + 'px';
      canvas.style.height = totalH + 'px';

      let html = '';
      visibleEras.forEach((e, idx) => {
        const ex = eraX[e.id];
        html += `<div style="position:absolute;left:${ex.x}px;top:0;width:${ex.w}px;height:${totalH}px;background:${idx % 2 === 0 ? 'color-mix(in srgb, var(--content) 42%, transparent)' : 'transparent'};border-right:1px solid color-mix(in srgb, var(--foreground) 9%, transparent);pointer-events:none;z-index:1;"></div>`;
      });
      if (hasOmniLane) {
        html += `<div style="position:absolute;left:0;top:${omniRowY}px;width:${totalW}px;height:${omniRowH}px;border-bottom:1px solid color-mix(in srgb, var(--foreground) 12%, transparent);pointer-events:none;z-index:2;"></div>`;
      }
      visibleTracks.forEach(t => {
        const ty = trackY[t.id];
        html += `<div style="position:absolute;left:0;top:${ty.y}px;width:${totalW}px;height:${ty.h}px;border-bottom:1px solid color-mix(in srgb, var(--foreground) 10%, transparent);pointer-events:none;z-index:2;"></div>`;
      });
      html += `<svg id="horiz-edges-svg" aria-hidden="true" style="position:absolute;left:0;top:0;width:${totalW}px;height:${totalH}px;pointer-events:none;z-index:6;overflow:visible;"></svg>`;

      // Top Era headers bar (sticky top)
      html += `<div style="position:sticky;top:0;left:0;width:${totalW}px;height:${HEADER_H}px;z-index:26;pointer-events:none;">`;
      html += `<div class="horiz-corner" style="position:sticky;left:0;width:${LABEL_W}px;height:${HEADER_H}px;pointer-events:auto;"><span class="ui-section-label">${ui('Tracks → Eras', '阵营线 → 纪元')}</span></div>`;
      visibleEras.forEach(e => {
        const ex = eraX[e.id];
        const topColor = use30kCols ? 'var(--warning)' : 'var(--primary)';
        html += `
          <div class="horiz-era-hdr" style="position:absolute;left:${ex.x}px;top:0;width:${ex.w}px;height:${HEADER_H}px;border-top:3px solid ${topColor};pointer-events:auto;">
            <span class="text-xs font-mono font-semibold leading-tight" style="color:${use30kCols ? 'var(--warning)' : 'var(--link)'};">${escapeHtml(e.range)}</span>
            <span class="text-xs font-bold text-[var(--foreground)] truncate">${escapeHtml(e.name)}</span>
            <span class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(e.subtitle)}</span>
          </div>
        `;
      });
      html += `</div>`;

      // Sticky left swimlane labels column (one wrapper at left:0 covering full vertical height)
      html += `<div style="position:sticky;left:0;top:0;width:${LABEL_W}px;height:${totalH - HEADER_H}px;z-index:22;pointer-events:none;">`;
      if (hasOmniLane) {
        html += `
          <div class="horiz-track-label" style="position:absolute;left:0;top:0;width:${LABEL_W}px;height:${omniRowH}px;border-left:4px solid var(--chart-6);pointer-events:auto;">
            <span class="text-xs font-bold text-[var(--foreground)]">${ui('Omnibus Editions', '合集版本')}</span>
            <span class="text-xs text-[var(--muted-foreground)]">${isZh() ? `${omnisForLayout.length} 部合集` : `${omnisForLayout.length} collections`}</span>
          </div>
        `;
      }
      visibleTracks.forEach(t => {
        const lt = tTrack(t);
        const ty = trackY[t.id];
        const totalInTrack = booksForLayout.filter(b => b.track === t.id).length;
        html += `
          <div class="horiz-track-label" style="position:absolute;left:0;top:${ty.y - HEADER_H}px;width:${LABEL_W}px;height:${ty.h}px;border-left:4px solid ${t.colorVar};pointer-events:auto;">
            <span class="text-xs font-bold text-[var(--foreground)] leading-snug">${escapeHtml(lt.name)}</span>
            <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${isZh() ? `${totalInTrack} 部作品` : `${totalInTrack} works`}</span>
          </div>
        `;
      });
      html += `</div>`;

      // Omnibus Node Cards (text-only high-contrast nodes for 60% zoomed overview)
      omnisForLayout.forEach(o => {
        const p = omniPos[o.id];
        if (!p) return;
        const isNew = o.status === 'New / Announced';
        const accent = isNew ? 'var(--warning)' : 'var(--chart-6)';
        const yearLabel = tPubYear(o.pubYear.split('(')[0].trim());
        const omniPages = getOmnibusPageTotals(o);
        const omniAuthor = o.author.includes(',') ? o.author.split(',')[0].trim() + '+' : o.author;
        const relBg = isNew ? 'color-mix(in srgb, var(--warning) 24%, transparent)' : 'color-mix(in srgb, var(--primary) 22%, transparent)';
        const relFg = isNew ? 'var(--warning)' : 'var(--primary)';
        html += `
          <button type="button" data-omni-card="${escapeHtml(o.id)}" class="horiz-node omni-node-card"
            style="left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px;border-left:5px solid ${accent};">
            <div class="flex items-center justify-between gap-2 w-full">
              <span class="text-[13px] font-extrabold tracking-wide leading-none" style="color:${accent};">${isNew ? ui('NEW', '新作') : ui('OMNI', '合集')}</span>
              <span class="px-2 py-0.5 rounded-full text-[13px] font-mono tabular-nums font-extrabold leading-tight" style="background:${relBg};color:${relFg};">${escapeHtml(yearLabel)}</span>
            </div>
            <div class="min-w-0 w-full space-y-1">
              <div class="text-[17px] font-extrabold text-[var(--foreground)] leading-tight line-clamp-2">${escapeHtml(tOmniTitle(o))}</div>
              <div class="flex items-center justify-between gap-1.5 text-[13px] font-bold text-[var(--secondary-foreground)]">
                <span class="truncate">${escapeHtml(omniAuthor)}</span>
                <span class="font-mono font-extrabold shrink-0 whitespace-nowrap" style="color:${accent};" title="${omniPages ? escapeHtml(ui(omniPages.noteEn, omniPages.noteZh)) : ''}">${o.bookIds.length}${ui('w', '部')}${omniPages ? ` · ${escapeHtml(omniPages.label)}` : ''}</span>
              </div>
            </div>
          </button>
        `;
      });

      // All Book Node Cards (296 total, text-only high-contrast nodes for 60% zoomed overview)
      booksForLayout.forEach(b => {
        const p = nodePos[b.id];
        if (!p) return;
        const tr = TRACK_MAP[b.track];
        const isShort = p.fmt === 'Short Story';
        const isNovella = p.fmt === 'Novella';
        const isAnthology = p.fmt === 'Anthology';
        const modCls = isShort ? 'is-short' : (isAnthology ? 'is-anthology' : '');
        const cleanTitle = tBookTitle(b, true);
        const writerLabel = b.author.includes(',') ? b.author.split(',')[0].trim() + '+' : b.author;
        const filterDim = '';
        const borderLeftColor = isAnthology ? 'var(--link)' : tr.colorVar;
        const fmtChip = isShort ? ui('SHORT', '短篇') : (isNovella ? ui('NOV', '中篇') : (isAnthology ? ui('ANTH', '故事集') : '#' + b.order));
        const cues = getBookLoreCues(b);
        const cueDot = cues.isMajorShift
          ? `<span class="text-[13px] font-extrabold leading-none" style="color:var(--chart-6);" title="${ui('Major Structural Shift', '重大剧变')}">✦</span>`
          : (cues.isCrossFaction
            ? `<span class="text-[12px] font-extrabold leading-none" style="color:var(--chart-3);" title="${ui('Cross-Faction Link', '跨阵营联动')}">⇄</span>`
            : '');
        html += `
          <button type="button" data-book-card="${escapeHtml(b.id)}" class="horiz-node ${modCls}"
            style="left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px;border-left:5px solid ${borderLeftColor};${filterDim}">
            <div class="flex items-center justify-between gap-2 w-full">
              <div class="flex items-center gap-1.5 min-w-0">
                <span class="text-[13px] font-mono font-extrabold text-[var(--secondary-foreground)] leading-none">${escapeHtml(fmtChip)}</span>
                ${cueDot}
              </div>
              <span class="px-2 py-0.5 rounded-full text-[13px] font-mono tabular-nums font-extrabold leading-tight" style="background:color-mix(in srgb, var(--primary) 22%, transparent);color: var(--link);">${escapeHtml(tPubYear(b.pubYear))}</span>
            </div>
            <div class="min-w-0 w-full space-y-0.5">
              <div class="${isShort ? 'text-[14px]' : 'text-[16px]'} font-extrabold text-[var(--foreground)] leading-tight line-clamp-2">${escapeHtml(cleanTitle)}</div>
              <div class="text-[13px] font-bold text-[var(--secondary-foreground)] truncate leading-snug">${escapeHtml(writerLabel)}</div>
            </div>
            <div class="flex items-center gap-1 w-full overflow-hidden">${renderPreBlBadgeHtml(b)}${renderLoreRoleBadgesHtml(b, { compact: true, max: 2, micro: true })}${renderAudioIconOnlyHtml(b)}</div>
          </button>
        `;
      });

      canvas.innerHTML = html;

      canvas.querySelectorAll('[data-omni-card]').forEach(card => {
        const oid = card.dataset.omniCard;
        card.addEventListener('mouseenter', () => {
          state.hoveredOmniId = oid;
          applyHighlightClasses();
        });
        card.addEventListener('mouseleave', () => {
          state.hoveredOmniId = null;
          applyHighlightClasses();
        });
        card.addEventListener('click', (ev) => {
          ev.stopPropagation();
          toggleOmniSelection(oid);
        });
      });
      canvas.querySelectorAll('[data-book-card]').forEach(card => {
        const bid = card.dataset.bookCard;
        card.addEventListener('mouseenter', () => {
          state.hoveredBookId = bid;
          applyHighlightClasses();
        });
        card.addEventListener('mouseleave', () => {
          if (state.hoveredBookId === bid) {
            state.hoveredBookId = null;
            applyHighlightClasses();
          }
        });
        card.addEventListener('click', (ev) => {
          if (ev.target.closest('[data-open-pdf], [data-copy-pdf-path], [data-cover-zoom], a, button')) return;
          ev.stopPropagation();
          toggleBookSelection(bid);
        });
        card.addEventListener('keydown', (ev) => {
          if (ev.target !== card) return;
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            toggleBookSelection(bid);
          }
        });
      });

      drawHorizontalEdges();
    }

function buildHorizNodePath(p1, p2, fanIdx, fanTotal) {
      const idx = typeof fanIdx === 'number' ? fanIdx : 0;
      const total = typeof fanTotal === 'number' ? fanTotal : 1;
      const spread = total > 1 ? (idx - (total - 1) / 2) : 0;
      const offY1 = Math.max(-24, Math.min(24, spread * 14));
      const offY2 = Math.max(-24, Math.min(24, spread * 12));
      const lane = idx * 22;

      // Standard left-to-right horizontal cubic Bézier with fanned lane separation
      if (p2.x >= p1.x + p1.w - 4) {
        const x1 = p1.x + p1.w;
        const y1 = p1.y + p1.h / 2 + offY1;
        const x2 = p2.x;
        const y2 = p2.y + p2.h / 2 + offY2;
        const dx = Math.max(42, (x2 - x1) * 0.44) + lane;
        return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
      }
      // Same column vertical flow
      if (Math.abs(p1.x - p2.x) < 30 && p2.y > p1.y) {
        const offX = Math.max(-42, Math.min(42, spread * 24));
        return `M ${p1.x + p1.w / 2 + offX} ${p1.y + p1.h} L ${p2.x + p2.w / 2 + offX} ${p2.y}`;
      }
      // Cross-column / backward smooth curve with lane offset
      const offX = Math.max(-42, Math.min(42, spread * 22));
      const x1 = p1.x + p1.w / 2 + offX;
      const y1 = p1.y + p1.h;
      const x2 = p2.x + p2.w / 2 + offX;
      const y2 = p2.y;
      const midY = (y1 + y2) / 2 + (idx % 2 === 0 ? -lane * 0.6 : lane * 0.6);
      return `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
    }

function drawHorizontalEdges() {
      const svg = document.getElementById('horiz-edges-svg');
      if (!svg) return;
      svg.innerHTML = '';
      if (!state.showConnections) return;
      if (isGraphFactionFilterActive()) return;
      if (state.catalogSort && state.catalogSort !== 'chronological') return;

      const { nodePos, omniPos } = horizLayout;
      const activeOmniId = state.hoveredOmniId || (!state.hoveredBookId ? state.pinnedOmniId : null);
      const activeBookId = !activeOmniId ? (state.hoveredBookId || (!state.activePathId ? state.focusedGraphId : null)) : null;
      const activeSlice = (!state.hoveredOmniId && !state.hoveredBookId) ? getActivePathSlice() : null;

      // Keep the Horizontal Swimlane completely clean at rest — links only animate on hover or selection
      if (!activeSlice && !activeOmniId && !activeBookId && !state.activePathId) return;

      const defs = connSvgEl('defs');
      const addMarker = (id, color) => {
        const m = connSvgEl('marker', {
          id, viewBox: '0 0 14 14', refX: '11', refY: '7',
          markerUnits: 'userSpaceOnUse',
          markerWidth: '14', markerHeight: '14', orient: 'auto-start-reverse'
        });
        m.appendChild(connSvgEl('path', { d: 'M 1 1.5 L 12.5 7 L 1 12.5 z', fill: color }));
        defs.appendChild(m);
      };
      addMarker('h-active', 'var(--primary)');
      addMarker('h-upstream', 'var(--warning)');
      addMarker('h-omni', 'var(--chart-6)');
      addMarker('h-parallel', 'var(--muted-foreground)');
      svg.appendChild(defs);

      const actG = connSvgEl('g');
      let staggerIdx = 0;

      if (activeSlice && activeSlice.targetBook) {
        const edgeKeySet = new Set(activeSlice.activeEdgeKeys || []);
        const sliceEdges = EDGES.filter(e => edgeKeySet.has(e.from + '->' + e.to) && nodePos[e.from] && nodePos[e.to]);
        sliceEdges.forEach((e, idx) => {
          const isHard = e.weight === 'hard_prereq';
          const color = isHard ? 'var(--primary)' : 'var(--warning)';
          const marker = isHard ? 'url(#h-active)' : 'url(#h-upstream)';
          const sw = isHard ? 4.4 : 3.4;
          const d = buildHorizNodePath(nodePos[e.from], nodePos[e.to], idx, sliceEdges.length);
          const p = appendAnimatedEdge(actG, d, color, sw, marker, staggerIdx++ * 45);
          if (!isHard) p.setAttribute('stroke-dasharray', '10 7');
          attachEdgeInteractions(actG, d, p, sw, 1, e.from, e.to, isHard ? ui('Required prerequisite', '必读前置') : ui('Optional context', '选读背景'), color, false);
        });
      } else if (activeOmniId && OMNI_MAP[activeOmniId]) {
        const omniObj = OMNI_MAP[activeOmniId];
        const oSet = new Set(omniObj.bookIds);

        const intraEdges = EDGES.filter(e =>
          oSet.has(e.from) && oSet.has(e.to) && nodePos[e.from] && nodePos[e.to] &&
          !(e.type === 'solid' && !state.showSequel) && !(e.type === 'dashed' && !state.showLore)
        );
        intraEdges.forEach((e, idx) => {
          const d = buildHorizNodePath(nodePos[e.from], nodePos[e.to], idx, intraEdges.length);
          const p = appendAnimatedEdge(actG, d, 'var(--chart-6)', 4.0, 'url(#h-omni)', staggerIdx++ * 45);
          attachEdgeInteractions(actG, d, p, 4.0, 1, e.from, e.to, e.type === 'solid' ? ui('Omnibus · Sequel', '合集 · 正传续作') : ui('Omnibus · Lore link', '合集 · 背景关联'), 'var(--chart-6)', false);
        });

        if (state.showOmniLinks && omniPos[activeOmniId]) {
          const po = omniPos[activeOmniId];
          const targets = omniObj.bookIds.filter(bid => nodePos[bid]);
          const stepX = targets.length > 1 ? Math.min(26, Math.max(12, (po.w - 40) / (targets.length - 1))) : 0;
          targets.forEach((bid, idx) => {
            const pb = nodePos[bid];
            const ox = po.x + po.w / 2 + (idx - (targets.length - 1) / 2) * stepX;
            const oy = po.y + po.h;
            const bx = pb.x + pb.w / 2;
            const by = pb.y;
            const dy = Math.max(48, Math.min(240, (by - oy) * 0.42)) + idx * 20;
            const d = `M ${ox} ${oy} C ${ox} ${oy + dy}, ${bx} ${by - dy}, ${bx} ${by}`;
            const p = appendAnimatedEdge(actG, d, 'var(--chart-6)', 4.0, 'url(#h-omni)', staggerIdx++ * 45);
            attachEdgeInteractions(actG, d, p, 4.0, 1, activeOmniId, bid, ui(`Included in ${omniObj.title}`, `收录于合集《${tOmniTitle(omniObj)}》`), 'var(--chart-6)', true);
          });
        }
      } else if (state.activePathId === 'm42-core-spine' && !activeBookId) {
        const spineSteps = [];
        for (let i = 0; i < M42_CORE_SPINE.length - 1; i++) {
          const f = M42_CORE_SPINE[i].bookId, t = M42_CORE_SPINE[i + 1].bookId;
          if (nodePos[f] && nodePos[t]) spineSteps.push({ from: f, to: t });
        }
        spineSteps.forEach((e, idx) => {
          const d = buildHorizNodePath(nodePos[e.from], nodePos[e.to], idx, spineSteps.length);
          const p = appendAnimatedEdge(actG, d, 'var(--primary)', 4.8, 'url(#h-active)', staggerIdx++ * 45);
          attachEdgeInteractions(actG, d, p, 4.8, 1, e.from, e.to, ui('M42 Core Spine', 'M42 核心主线'), 'var(--primary)', false);
        });
        if (state.showParallelTracks) {
          const parEdges = [];
          PARALLEL_TRACKS.forEach(tr => {
            tr.entries.forEach(en => {
              if (nodePos[en.anchorBookId] && nodePos[en.bookId]) parEdges.push({ tr, en });
            });
          });
          parEdges.forEach(({ tr, en }, idx) => {
            const d = buildHorizNodePath(nodePos[en.anchorBookId], nodePos[en.bookId], idx, parEdges.length);
            const p = appendAnimatedEdge(actG, d, tr.accent, 3.0, 'url(#h-parallel)', staggerIdx++ * 28);
            p.setAttribute('stroke-dasharray', '9 6');
            p.setAttribute('opacity', '0.9');
            attachEdgeInteractions(actG, d, p, 3.0, 0.9, en.anchorBookId, en.bookId, `${ui('Parallel Track', '并行支线')} · ${isZh() ? tr.zhShortLabel : tr.shortLabel}`, tr.accent, false);
          });
        }
      } else if (state.activePathId && !activeBookId) {
        const pObj = READING_PATHS.find(p => p.id === state.activePathId);
        if (pObj) {
          const steps = [];
          for (let i = 0; i < pObj.books.length - 1; i++) {
            const f = pObj.books[i], t = pObj.books[i + 1];
            if (nodePos[f] && nodePos[t]) steps.push({ from: f, to: t });
          }
          steps.forEach((e, idx) => {
            const d = buildHorizNodePath(nodePos[e.from], nodePos[e.to], idx, steps.length);
            const p = appendAnimatedEdge(actG, d, 'var(--primary)', 4.4, 'url(#h-active)', staggerIdx++ * 55);
            attachEdgeInteractions(actG, d, p, 4.4, 1, e.from, e.to, ui('Reading Path Step', '阅读路线指引'), 'var(--primary)', false);
          });
        }
      } else if (activeBookId && BOOK_MAP[activeBookId]) {
        const inEdges = (ADJ_IN[activeBookId] || []).filter(e =>
          nodePos[e.from] && nodePos[e.to] &&
          !(e.type === 'solid' && !state.showSequel) && !(e.type === 'dashed' && !state.showLore)
        );
        const outEdges = (ADJ_OUT[activeBookId] || []).filter(e =>
          nodePos[e.from] && nodePos[e.to] &&
          !(e.type === 'solid' && !state.showSequel) && !(e.type === 'dashed' && !state.showLore)
        );
        const drawnPairs = new Set();

        inEdges.forEach((e, idx) => {
          drawnPairs.add(e.from + '->' + e.to);
          const d = buildHorizNodePath(nodePos[e.from], nodePos[e.to], idx, inEdges.length);
          const sw = e.type === 'solid' ? 4.4 : 3.4;
          const lbl = e.type === 'solid' ? ui('Before · Direct prequel', '前置 · 直接前作') : ui('Before · Lore context', '前置 · 背景铺垫');
          const p = appendAnimatedEdge(actG, d, 'var(--warning)', sw, 'url(#h-upstream)', staggerIdx++ * 50);
          if (e.type !== 'solid') { p.setAttribute('stroke-dasharray', '10 7'); p.setAttribute('opacity', '0.92'); }
          attachEdgeInteractions(actG, d, p, sw, e.type === 'solid' ? 1 : 0.92, e.from, e.to, lbl, 'var(--warning)', false);
        });

        outEdges.forEach((e, idx) => {
          drawnPairs.add(e.from + '->' + e.to);
          const d = buildHorizNodePath(nodePos[e.from], nodePos[e.to], idx, outEdges.length);
          const sw = e.type === 'solid' ? 4.4 : 3.4;
          const lbl = e.type === 'solid' ? ui('Next · Direct sequel', '后续 · 直接续作') : ui('Next · Lore consequence', '后续 · 背景延展');
          const p = appendAnimatedEdge(actG, d, 'var(--primary)', sw, 'url(#h-active)', staggerIdx++ * 50);
          if (e.type !== 'solid') { p.setAttribute('stroke-dasharray', '10 7'); p.setAttribute('opacity', '0.92'); }
          attachEdgeInteractions(actG, d, p, sw, e.type === 'solid' ? 1 : 0.92, e.from, e.to, lbl, 'var(--primary)', false);
        });

        const parInfo = PARALLEL_ENTRY_MAP[activeBookId];
        if (parInfo && nodePos[parInfo.entry.anchorBookId] && nodePos[activeBookId] && !drawnPairs.has(parInfo.entry.anchorBookId + '->' + activeBookId)) {
          const d = buildHorizNodePath(nodePos[parInfo.entry.anchorBookId], nodePos[activeBookId], 0, 1);
          const p = appendAnimatedEdge(actG, d, parInfo.track.accent, 3.2, 'url(#h-parallel)', staggerIdx++ * 40);
          p.setAttribute('stroke-dasharray', '9 6');
          p.setAttribute('opacity', '0.92');
          attachEdgeInteractions(actG, d, p, 3.2, 0.92, parInfo.entry.anchorBookId, activeBookId, `${ui('Parallel Anchor', '并行主线锚点')} · #${parInfo.anchorStep}`, parInfo.track.accent, false);
        }
        if (state.showParallelTracks && PARALLEL_BY_ANCHOR[activeBookId]) {
          const branches = PARALLEL_BY_ANCHOR[activeBookId].filter(x => nodePos[x.entry.bookId] && !drawnPairs.has(activeBookId + '->' + x.entry.bookId));
          branches.forEach(({ track: tr, entry: en }, idx) => {
            const d = buildHorizNodePath(nodePos[activeBookId], nodePos[en.bookId], idx, branches.length);
            const p = appendAnimatedEdge(actG, d, tr.accent, 3.0, 'url(#h-parallel)', staggerIdx++ * 35);
            p.setAttribute('stroke-dasharray', '9 6');
            p.setAttribute('opacity', '0.9');
            attachEdgeInteractions(actG, d, p, 3.0, 0.9, activeBookId, en.bookId, `${ui('Parallel Track', '并行支线')} · ${isZh() ? tr.zhShortLabel : tr.shortLabel}`, tr.accent, false);
          });
        }

        if (state.showOmniLinks && nodePos[activeBookId]) {
          const parentOmnis = BOOK_TO_OMNIS[activeBookId] || [];
          const pb = nodePos[activeBookId];
          parentOmnis.forEach((o, idx) => {
            const po = omniPos[o.id];
            if (!po) return;
            const spread = parentOmnis.length > 1 ? (idx - (parentOmnis.length - 1) / 2) * 28 : 0;
            const ox = po.x + po.w / 2;
            const oy = po.y + po.h;
            const bx = pb.x + pb.w / 2 + spread;
            const by = pb.y;
            const dy = Math.max(48, Math.min(220, (by - oy) * 0.42)) + idx * 18;
            const d = `M ${ox} ${oy} C ${ox} ${oy + dy}, ${bx} ${by - dy}, ${bx} ${by}`;
            const p = appendAnimatedEdge(actG, d, 'var(--chart-6)', 4.0, 'url(#h-omni)', staggerIdx++ * 50);
            attachEdgeInteractions(actG, d, p, 4.0, 1, o.id, activeBookId, escapeHtml(ui(`Included in ${o.title}`, `收录于合集《${tOmniTitle(o)}》`)), 'var(--chart-6)', true);
          });
        }
      }

      svg.appendChild(actG);
    }

export { applyHighlightClasses, buildOfficialLinksHtml, computeGraphLayout, getBookFormat, getBookGwStatus, getFilteredBooks, getOmniGwStatus, hideEdgeTooltip, horizLayout, normalizeSearchText, renderFactionTracks, renderGraph, renderGwBadgeHtml, renderGwFilterBarHtml, renderHorizontalNodeGraph, scheduleDrawConnections };
