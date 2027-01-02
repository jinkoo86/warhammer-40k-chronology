import { openDetailDrawer, scrollToBookInGraph, scrollToOmniInGraph, syncDrawerDom, toggleBookSelection } from '../components/drawer';
import { AUTHOR_LANES, BOOKS, BOOK_MAP, BOOK_TO_OMNIS, ERAS, ERA_MAP, M42_SPINE_STEP_MAP, OMNIBUSES, OMNI_MAP, PARALLEL_ENTRY_MAP, PARALLEL_TRACKS, TRACK_MAP, bookMatchesActiveFaction } from '../core/catalog';
import { escapeHtml } from '../core/dom';
import { DATA_AS_OF_YEAR, TAXONOMY_ERAS, TAXONOMY_ERA_META, TAXONOMY_TIER_META, TAXONOMY_TIER_ORDER, THIRTY_K_SUB_ERA_MAP, bookMatchesCueFilter, bookMatchesEraScope, bookMatchesScope, ensureBookVisibleForJump, ensureOmniVisibleForJump, get30kSubEra, getBookLoreCues, getBookLoreRoleSortRank, getBookLoreRoles, getBookSearchHaystack, getBookTaxonomyEra, getBookTier, getCrossEraEdgesForBook, getEraScopePoolBooks, is30kPrequelBook, isBookGateway, isZh, jumpToCrossEraBook, renderAudioBadgeHtml, renderCrossEraLinkPillsHtml, renderEraBadgeHtml, renderGatewayBadgeHtml, renderLoreRoleBadgesHtml, renderPreBlBadgeHtml, renderTaxonomyEraTextHtml, renderTaxonomyTierBadgeHtml, setEraScope, syncEraSelectOptions, syncScopeBar, tBookField, tBookSeries, tBookTitle, tEra, tFormat, tLoc, tOmniTitle, tPubYear, tSubEra30k, tTrack, ui } from '../core/i18n';
import { navigateFromShiftJump, openPathSlicer, pushAppUrl } from '../core/nav';
import { switchTab, updateAllViews } from '../core/shell';
import { ALL_FORMATS, state } from '../core/state';
import { applyHighlightClasses, getBookFormat, getBookGwStatus, getFilteredBooks, normalizeSearchText, renderGwBadgeHtml, renderGwFilterBarHtml } from './graph';
import { getBookGalaxyLocId } from './map';
import { setShowParallelTracks } from '../core/lazyViews';

function syncAuthorsUrl(replace) {
      const sp = new URLSearchParams();
      sp.set('view', 'table');
      if (state.tableSubTab === 'author' && state.tableAuthorName) {
        sp.set('author', state.tableAuthorName);
      } else if (state.tableSubTab === 'authors') {
        sp.set('sub', 'authors');
        if (state.authorStatusFilter && state.authorStatusFilter !== 'all') {
          sp.set('authorStatus', state.authorStatusFilter);
        }
        if (state.authorCoreOnly) {
          sp.set('core', '1');
        }
      } else if (state.tableSubTab === 'author-lanes') {
        sp.set('sub', 'author-lanes');
        if (state.authorLaneTier && state.authorLaneTier !== 'active') {
          sp.set('tier', state.authorLaneTier);
        }
        if (state.scopeMode !== 'core') {
          sp.set('scope', state.scopeMode);
        }
      } else {
        if (state.tableAuthorFilter) {
          sp.set('filterAuthor', state.tableAuthorFilter);
        }
        if (state.tableSeriesFilter) {
          sp.set('filterSeries', state.tableSeriesFilter);
        }
        if (state.scopeMode !== 'core') {
          sp.set('scope', state.scopeMode);
        }
        if (state.eraScope === '30k' || state.eraScope === 'all') {
          sp.set('era', state.eraScope);
        }
      }
      const q = sp.toString();
      const nextHash = '#table' + (q ? '?' + q : '');
      try {
        if (window.location.hash === nextHash) return;
        if (replace) history.replaceState(null, '', nextHash);
        else history.pushState(null, '', nextHash);
      } catch (e) {
        try { window.location.hash = nextHash; } catch (e2) {}
      }
    }

const VARIOUS_AUTHORS_BUCKET = 'Various / Anthologies';

function parseBookAuthorBuckets(authorStr) {
      const raw = String(authorStr || '').trim();
      if (!raw) return [VARIOUS_AUTHORS_BUCKET];
      if (/^ed\.|\(eds?\.\)|\bvarious\b|\bblack library\b|\bet al\.?/i.test(raw)) {
        return [VARIOUS_AUTHORS_BUCKET];
      }
      const parts = raw.split(/[,&]/).map(s => s.trim()).filter(Boolean);
      return parts.length ? parts : [VARIOUS_AUTHORS_BUCKET];
    }

function getAuthorCatalogRows() {
      const map = new Map();
      for (let i = 0; i < BOOKS.length; i++) {
        const b = BOOKS[i];
        const parts = parseBookAuthorBuckets(b.author);
        const isCore = Array.isArray(b.loreRole) && b.loreRole.includes('core');
        const isEntry = Boolean(b.entryPoint);
        for (let j = 0; j < parts.length; j++) {
          const name = parts[j];
          let rec = map.get(name);
          if (!rec) {
            rec = { name, total: 0, core: 0, entry: 0, minYear: 9999, maxYear: 0, eras: new Set(), flagships: [] };
            map.set(name, rec);
          }
          rec.total++;
          if (isCore) rec.core++;
          if (isEntry) rec.entry++;
          if (b.pubYearNum < rec.minYear) rec.minYear = b.pubYearNum;
          if (b.pubYearNum > rec.maxYear) rec.maxYear = b.pubYearNum;
          rec.eras.add(b.era);
          if ((isCore || isEntry) && rec.flagships.length < 2) rec.flagships.push(b);
        }
      }
      const rosterByName = new Map(AUTHOR_LANES.map(l => [l.authorName, l]));
      return Array.from(map.values()).map(rec => {
        const rosterEntry = rosterByName.get(rec.name);
        const status = (rosterEntry && (rosterEntry.status === 'active' || rosterEntry.status === 'legacy'))
          ? rosterEntry.status
          : (rec.maxYear >= DATA_AS_OF_YEAR - 3
            ? 'active'
            : (rec.maxYear >= DATA_AS_OF_YEAR - 7 ? 'quiet' : 'legacy'));
        const statusRank = status === 'active' ? 3 : (status === 'quiet' ? 2 : 1);
        const eraLabels = ERAS.filter(e => rec.eras.has(e.id)).map(e => tEra(e).short);
        return {
          name: rec.name,
          status,
          statusRank,
          total: rec.total,
          core: rec.core,
          entry: rec.entry,
          minYear: rec.minYear,
          maxYear: rec.maxYear,
          eraLabels,
          flagships: rec.flagships
        };
      });
    }

function renderAuthorsSubTab() {
      const root = document.getElementById('table-subview-authors');
      if (!root) return;
      const prevFocus = root.querySelector('#authors-search-input');
      const hadFocus = Boolean(prevFocus && document.activeElement === prevFocus);
      const selStart = hadFocus && typeof prevFocus.selectionStart === 'number' ? prevFocus.selectionStart : null;

      const allAuthors = getAuthorCatalogRows();
      const laneByName = new Map(AUTHOR_LANES.map(l => [l.authorName, l]));
      const cntActive = allAuthors.filter(a => a.status === 'active').length;
      const cntQuiet = allAuthors.filter(a => a.status === 'quiet').length;
      const cntLegacy = allAuthors.filter(a => a.status === 'legacy').length;
      const cntLegacyQuiet = cntQuiet + cntLegacy;
      const q = normalizeSearchText(state.authorSearchQuery || '');

      let filtered = allAuthors.filter(a => {
        if (state.authorStatusFilter === 'active' && a.status !== 'active') return false;
        if (state.authorStatusFilter === 'quiet' && a.status !== 'quiet') return false;
        if (state.authorStatusFilter === 'legacy' && a.status !== 'legacy') return false;
        if (state.authorStatusFilter === 'legacy_quiet' && a.status === 'active') return false;
        if (state.authorCoreOnly && a.core === 0) return false;
        if (q) {
          const lane = laneByName.get(a.name);
          const hay = normalizeSearchText([
            a.name,
            a.flagships.map(b => b.title + ' ' + tBookTitle(b)).join(' '),
            lane ? [lane.laneTitle, lane.zhLaneTitle, ...(lane.focusAreas || []), ...(lane.zhFocusAreas || [])].join(' ') : ''
          ].join(' '));
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      filtered.sort((a, b) => {
        if ((state.authorSortKey === 'total' || state.authorSortKey === 'core') && state.authorSortDir === 'desc') {
          const aVar = a.name === VARIOUS_AUTHORS_BUCKET ? 1 : 0;
          const bVar = b.name === VARIOUS_AUTHORS_BUCKET ? 1 : 0;
          if (aVar !== bVar) return aVar - bVar;
        }
        let va = a[state.authorSortKey];
        let vb = b[state.authorSortKey];
        if (state.authorSortKey === 'status') { va = a.statusRank; vb = b.statusRank; }
        if (typeof va === 'string') { va = va.toLowerCase(); vb = vb.toLowerCase(); }
        if (va < vb) return state.authorSortDir === 'asc' ? -1 : 1;
        if (va > vb) return state.authorSortDir === 'asc' ? 1 : -1;
        return b.total - a.total || b.core - a.core || a.name.localeCompare(b.name);
      });

      const countEl = document.getElementById('table-count-label');
      if (countEl) {
        countEl.textContent = isZh()
          ? `共显示 ${filtered.length} / ${allAuthors.length} 位作者`
          : `Showing ${filtered.length} of ${allAuthors.length} authors`;
      }

      const guideOpen = Boolean(state.authorGuideOpen);
      const statusBadgeMeta = {
        active: { label: ui(`Active (${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR})`, `活跃（${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR}）`), cls: 'author-status-badge--active', dot: 'var(--chart-2)' },
        quiet: { label: ui(`Quiet (${DATA_AS_OF_YEAR - 7}–${DATA_AS_OF_YEAR - 4})`, `沉寂期（${DATA_AS_OF_YEAR - 7}–${DATA_AS_OF_YEAR - 4}）`), cls: 'author-status-badge--quiet', dot: 'var(--warning)' },
        legacy: { label: ui(`Legacy (≤${DATA_AS_OF_YEAR - 8})`, `早期编目（≤${DATA_AS_OF_YEAR - 8}）`), cls: 'author-status-badge--legacy', dot: 'var(--muted-foreground)' }
      };

      const statusFilters = [
        { id: 'all', label: ui('All', '全部'), cnt: allAuthors.length },
        { id: 'active', label: ui('Active', '活跃'), cnt: cntActive },
        { id: 'quiet', label: ui('Quiet', '沉寂期'), cnt: cntQuiet },
        { id: 'legacy', label: ui('Legacy', '早期编目'), cnt: cntLegacy },
        { id: 'legacy_quiet', label: ui('Quiet & Legacy', '沉寂与早期'), cnt: cntLegacyQuiet }
      ];

      const isActiveCoreSelected = state.authorStatusFilter === 'active' && state.authorCoreOnly;
      const isLegacyCoreSelected = state.authorStatusFilter === 'legacy_quiet' && state.authorCoreOnly;

      const sortArrow = (k) => state.authorSortKey === k ? (state.authorSortDir === 'asc' ? ' ▲' : ' ▼') : '';

      const rowsHtml = filtered.length ? filtered.map(a => {
        const sm = statusBadgeMeta[a.status];
        const span = a.minYear === a.maxYear ? String(a.maxYear) : `${a.minYear}–${a.maxYear}`;
        const flagHtml = a.flagships.map(b => escapeHtml(tBookTitle(b, true))).join(' · ');
        const lane = laneByName.get(a.name);
        return `
          <tr class="hover:bg-[var(--content)] transition-colors">
            <td class="px-1.5 py-2 font-semibold whitespace-nowrap">
              <div class="inline-flex items-center gap-1.5">
                <button type="button" data-author-books="${escapeHtml(a.name)}" class="text-left text-[var(--link)] hover:underline cursor-pointer">${escapeHtml(a.name === VARIOUS_AUTHORS_BUCKET ? ui(VARIOUS_AUTHORS_BUCKET, '群星 / 选集') : a.name)}</button>
                ${lane ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[var(--content)] text-[var(--muted-foreground)] border border-[var(--card-border)]" title="${escapeHtml(isZh() ? lane.zhLaneTitle : lane.laneTitle)}">${ui('Lane', '专栏')}</span>` : ''}
              </div>
            </td>
            <td class="px-1.5 py-2 whitespace-nowrap">
              <span class="author-status-badge ${sm.cls}">
                <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${sm.dot};"></span>
                ${escapeHtml(sm.label)}
              </span>
            </td>
            <td class="px-1.5 py-2 text-right font-mono tabular-nums text-xs text-[var(--muted-foreground)] whitespace-nowrap">${escapeHtml(span)}</td>
            <td class="px-1.5 py-2 text-right font-mono tabular-nums text-xs font-bold text-[var(--foreground)] whitespace-nowrap">${a.total}</td>
            <td class="px-1.5 py-2 text-right font-mono tabular-nums text-xs whitespace-nowrap">
              <span class="${a.core > 0 ? 'font-bold text-[var(--link)]' : 'text-[var(--muted-foreground)]'}">${a.core}</span>
            </td>
            <td class="px-1.5 py-2 text-xs text-[var(--muted-foreground)]">
              <div class="truncate max-w-[170px] text-[var(--foreground)]">${flagHtml || (lane ? escapeHtml(isZh() ? lane.zhLaneTitle : lane.laneTitle) : '—')}</div>
              <div class="text-[11px] truncate max-w-[170px]">${escapeHtml(a.eraLabels.join(' · '))}</div>
            </td>
            <td class="px-1.5 py-2 text-right whitespace-nowrap">
              <button type="button" data-author-books="${escapeHtml(a.name)}" class="ui-btn-secondary text-xs px-2 py-1">
                ${ui('Author Page →', '作者专页 →')}
              </button>
            </td>
          </tr>
        `;
      }).join('') : `
        <tr><td colspan="7" class="px-4 py-8 text-center text-xs text-[var(--muted-foreground)]">${ui('No authors match the current filter.', '当前筛选下暂无匹配作者。')}</td></tr>
      `;

      root.innerHTML = `
        <!-- Collapsible Editorial Brief (above Authors filter bar; collapsed by default) -->
        <div class="editorial-guide-card space-y-3" role="region" aria-label="${ui('Editorial Guide on GW Lore and Author Activity', 'GW 剧情主导与作者活跃度指南')}">
          <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div class="space-y-1 editorial-guide-prose">
              <div class="flex flex-wrap items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider" style="color: var(--warning);">
                <span>${ui(`Editorial Guide · As of ${DATA_AS_OF_YEAR}`, `阅读指南 · 截至 ${DATA_AS_OF_YEAR}`)}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-medium normal-case tracking-normal bg-[var(--card)] text-[var(--muted-foreground)] border border-[var(--card-border)]">${ui('Spoiler-Free', '无剧透')}</span>
              </div>
              <h3 class="text-sm sm:text-base font-bold text-[var(--foreground)] leading-snug">
                ${ui('How GW Steers Lore & Why Author Activity Matters', 'GW 如何主导世界观，以及作者活跃度意味着什么')}
              </h3>
              ${!guideOpen ? `
                <p class="hidden sm:block text-xs text-[var(--muted-foreground)] leading-relaxed line-clamp-2">
                  ${ui(
                    'Games Workshop\'s Studio sets edition roadmaps while Black Library authors bring them to life. Catalog recency signals which fronts are actively expanding—never whether an earlier or quieter author\'s canon is less important.',
                    '战锤宇宙的宏观大纲由 GW 工作室制定，黑图书馆作者负责将其落地成小说。作者编目活跃度仅反映当前推进的战线重心，并不代表早期或沉寂作者的经典正史不再重要。'
                  )}
                </p>
              ` : ''}
            </div>
            <button type="button" id="author-guide-toggle-btn" aria-expanded="${guideOpen}" aria-controls="author-guide-body" class="ui-btn-secondary text-xs shrink-0 self-start">
              <span>${guideOpen ? ui('Hide Guide', '收起指南') : ui('Read Guide (1 min)', '展开指南（1 分钟）')}</span>
              <span aria-hidden="true">${guideOpen ? '▲' : '▼'}</span>
            </button>
          </div>

          <div id="author-guide-body" class="${guideOpen ? 'space-y-4 pt-3 border-t border-[var(--card-border)]' : 'hidden'}">
            <!-- Part 1: Older / Low-Impact Lore vs. Lasting Foundations -->
            <div class="space-y-2">
              <h4 class="text-xs font-bold uppercase tracking-wider text-[var(--foreground)]">
                ${ui('1. Older / Low-Impact Lore vs. Lasting Foundations', '1. 早期支线/旧设定 vs. 历久弥新的基石经典')}
              </h4>
              <div class="editorial-contrast-grid">
                <div class="rounded-lg p-3 bg-[var(--card)] border border-[var(--card-border)] space-y-1">
                  <div class="text-xs font-bold" style="color: var(--warning);">${ui('Superseded / Side Lore', '已被覆盖或局部支线')}</div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed editorial-guide-prose">
                    ${ui(
                      'Early-edition experiments, localized tie-ins, or pre-retcon snapshots later revised by newer codices. Worth sampling for curiosity or niche faction flavor, but optional when catching up to the current M42 status quo.',
                      '早期版本的设定尝试、局部战役配套或已被后续规则书修订的旧版故事。适合猎奇或补充阵营风味，但追赶 M42 主线时完全可选。'
                    )}
                  </p>
                </div>
                <div class="rounded-lg p-3 bg-[var(--card)] border border-[var(--card-border)] space-y-1">
                  <div class="text-xs font-bold" style="color: var(--link);">${ui('Foundational Classics', '历久弥新的基石经典')}</div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed editorial-guide-prose">
                    ${ui(
                      'Enduring pillars written by authors whose catalog peak sits in earlier years or who are currently quiet in Black Library schedules. Their characters, prose, and worldbuilding still anchor modern 40K—publication recency never diminishes foundational canon.',
                      '由早期高产或近期在黑图书馆较少出书的作者写就的核心名作。他们的人物塑造与世界观至今仍是 40K 的根基——出版年份靠前绝不意味着正史价值降低。'
                    )}
                  </p>
                </div>
              </div>
            </div>

            <!-- Part 2: Active Authors as a Signal of GW's Future Plans -->
            <div class="space-y-2">
              <h4 class="text-xs font-bold uppercase tracking-wider text-[var(--foreground)]">
                ${ui('2. Active Authors as a Signal of GW\'s Future Plans', '2. 活跃作者如何折射 GW 的未来布局')}
              </h4>
              <p class="text-xs text-[var(--muted-foreground)] leading-relaxed editorial-guide-prose">
                ${ui(
                  `Black Library authors do not unilaterally invent edition-defining plot shifts—Games Workshop's Studio sets the tabletop roadmap first. Watching where active writers are assigned (as of ${DATA_AS_OF_YEAR}) still gives newcomers a clear signal of three publishing lanes:`,
                  `黑图书馆作者并非单方面发明版本级大事件——GW 工作室先制定战棋版本路线图，再指派作者撰写配套小说。观察截至 ${DATA_AS_OF_YEAR} 年的活跃作者分布，可清晰分辨三条出版线：`
                )}
              </p>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                <div class="rounded-lg p-3 bg-[var(--card)] border border-[var(--card-border)] space-y-1">
                  <div class="text-xs font-bold text-[var(--foreground)]">${ui('Macro Spine Anchors', '宏观主线锚点')}</div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">
                    ${ui('Recurring lead writers assigned to multi-book tentpoles such as the Horus Heresy, Dawn of Fire, Dark Imperium, and The Scouring.', '承担多卷制主线支柱（如荷鲁斯之乱、烈焰黎明、黑暗帝国与大清洗）的核心执笔阵容。')}
                  </p>
                </div>
                <div class="rounded-lg p-3 bg-[var(--card)] border border-[var(--card-border)] space-y-1">
                  <div class="text-xs font-bold text-[var(--foreground)]">${ui('Faction Momentum', '阵营势头信号')}</div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">
                    ${ui(`Clusters of recent releases (${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR}) often align with factions receiving model refreshes, codex spotlights, or active M42 theaters.`, `近期（${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR}）集中推出的新书往往对应获得模型翻新、新圣典或主战场戏份的阵营。`)}
                  </p>
                </div>
                <div class="rounded-lg p-3 bg-[var(--card)] border border-[var(--card-border)] space-y-1">
                  <div class="text-xs font-bold text-[var(--foreground)]">${ui('Localized Side Fiction', '局部独立故事')}</div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">
                    ${ui('Self-contained novels and sub-series that deepen atmosphere and daily life without moving the galactic map—ideal for zero-homework reading.', '不强行推动银河大格局、但氛围与文笔极佳的独立作品与子系列——零门槛入坑首选。')}
                  </p>
                </div>
              </div>
            </div>

            <!-- Part 3: Practical Takeaway for New Readers -->
            <div class="space-y-1.5">
              <h4 class="text-xs font-bold uppercase tracking-wider text-[var(--foreground)]">
                ${ui('3. Practical Takeaway for New Readers', '3. 新手实用阅读建议')}
              </h4>
              <ul class="text-xs text-[var(--muted-foreground)] space-y-1.5 list-disc pl-4 leading-relaxed editorial-guide-prose">
                <li><strong class="text-[var(--foreground)]">${ui('Follow Core Spine first:', '先看核心主线：')}</strong> ${ui('Use the Core Spine filter to trace major galaxy-wide turning points across both active and foundational authors.', '用 Core Spine 筛选串联银河级转折点，无论作者近期是否高产。')}</li>
                <li><strong class="text-[var(--foreground)]">${ui(`Use Active (${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR}) to spot live fronts:`, `用活跃作者（${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR}）追踪当前前线：`)}</strong> ${ui('Recent clusters highlight which M42 storylines GW is currently building out.', '近期密集出书的作者组合往往指向 GW 正在重点推进的 M42 战线。')}</li>
                <li><strong class="text-[var(--foreground)]">${ui('Read Quiet & Legacy as catalog windows only:', '理性看待沉寂与早期标签：')}</strong> ${ui(`These buckets reflect publication dates in this catalog as of ${DATA_AS_OF_YEAR}—never whether an author has retired or how essential their classic books remain.`, `这些分组仅反映截至 ${DATA_AS_OF_YEAR} 年本目录中的出版时间窗口，绝不代表作者已隐退或经典作品过时。`)}</li>
              </ul>
            </div>

            <!-- Interactive Quick-Filter Buttons -->
            <div class="pt-3 border-t border-[var(--card-border)] flex flex-wrap items-center gap-2">
              <button type="button" id="guide-filter-active-core" aria-pressed="${isActiveCoreSelected}" class="${isActiveCoreSelected ? 'ui-btn-primary' : 'ui-btn-secondary'} text-xs">
                ${ui('Show Active Core-Spine Drivers', '筛选活跃核心主线作者')}
              </button>
              <button type="button" id="guide-filter-legacy-core" aria-pressed="${isLegacyCoreSelected}" class="${isLegacyCoreSelected ? 'ui-btn-primary' : 'ui-btn-secondary'} text-xs">
                ${ui('Show Legacy & Quiet Foundations', '筛选沉寂与早期基石作者')}
              </button>
            </div>
          </div>
        </div>

        <!-- Authors Filter & Search Bar -->
        <div class="flex flex-col md:flex-row md:flex-wrap md:items-center md:justify-between gap-2.5">
          <div class="shifts-filter-strip" role="tablist" aria-label="${ui('Filter authors by catalog publication window', '按编目活跃窗口筛选作者')}">
            <div class="ui-seg-group shrink-0">
              ${statusFilters.map(sf => `
                <button type="button" role="tab" aria-selected="${state.authorStatusFilter === sf.id}" data-author-status="${sf.id}" class="ui-seg-btn shrink-0 px-3 ${state.authorStatusFilter === sf.id ? 'is-active' : ''}">
                  <span>${escapeHtml(sf.label)}</span>
                  <span class="ml-1.5 font-mono text-[11px] tabular-nums opacity-75">${sf.cnt}</span>
                </button>
              `).join('')}
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <input id="authors-search-input" type="text" autocomplete="off" spellcheck="false"
              value="${escapeHtml(state.authorSearchQuery || '')}"
              placeholder="${ui(`Search ${allAuthors.length} authors (e.g. Nate Crowley)…`, `搜索全部 ${allAuthors.length} 位作者（如 Nate Crowley）…`)}"
              aria-label="${ui('Search authors', '搜索作者')}"
              class="ui-control px-3 w-full sm:w-64 shrink-0 text-xs" />
            <button type="button" id="authors-core-toggle-btn" aria-pressed="${Boolean(state.authorCoreOnly)}" class="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer border transition-colors whitespace-nowrap ${state.authorCoreOnly ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--content)] text-[var(--muted-foreground)] border-[var(--card-border)] hover:text-[var(--foreground)]'}">
              ${ui('Core Spine Only', '仅核心主线作者')}
            </button>
          </div>
        </div>

        <!-- Sortable Authors Table -->
        <div class="w-full table-scroll-wrap custom-scroll rounded-xl border border-[var(--card-border)] overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)] bg-[var(--content)] border-b border-[var(--card-border)]">
                <th data-author-sort="name" class="px-2 py-2.5 cursor-pointer hover:text-[var(--foreground)] select-none whitespace-nowrap">${ui('Author', '作者')}${sortArrow('name')}</th>
                <th data-author-sort="status" class="px-2 py-2.5 cursor-pointer hover:text-[var(--foreground)] select-none whitespace-nowrap">${ui('Activity', '活跃度')}${sortArrow('status')}</th>
                <th data-author-sort="maxYear" class="px-1.5 py-2.5 text-right cursor-pointer hover:text-[var(--foreground)] select-none whitespace-nowrap">${ui('Span', '跨度')}${sortArrow('maxYear')}</th>
                <th data-author-sort="total" class="px-1.5 py-2.5 text-right cursor-pointer hover:text-[var(--foreground)] select-none whitespace-nowrap">${ui('Works', '作品数')}${sortArrow('total')}</th>
                <th data-author-sort="core" class="px-1.5 py-2.5 text-right cursor-pointer hover:text-[var(--foreground)] select-none whitespace-nowrap">${ui('Core', '核心')}${sortArrow('core')}</th>
                <th class="px-2 py-2.5 whitespace-nowrap">${ui('Flagships & Eras', '代表作与纪元')}</th>
                <th class="px-2 py-2.5 text-right whitespace-nowrap">${ui('Page', '专页')}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--card-border)]">
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      `;

      // Wire live author search input (preserving focus & caret)
      const searchInput = root.querySelector('#authors-search-input');
      if (searchInput) {
        if (hadFocus) {
          searchInput.focus();
          if (selStart !== null) {
            try { searchInput.setSelectionRange(selStart, selStart); } catch (e) {}
          }
        }
        searchInput.addEventListener('input', () => {
          state.authorSearchQuery = searchInput.value;
          renderAuthorsSubTab();
        });
      }

      // Wire collapsible guide toggle (session UI only — no URL change!)
      const toggleBtn = root.querySelector('#author-guide-toggle-btn');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          state.authorGuideOpen = !state.authorGuideOpen;
          renderAuthorsSubTab();
        });
      }

      // Wire quick-filter buttons inside the guide
      const activeCoreBtn = root.querySelector('#guide-filter-active-core');
      if (activeCoreBtn) {
        activeCoreBtn.addEventListener('click', () => {
          state.authorStatusFilter = 'active';
          state.authorCoreOnly = true;
          syncAuthorsUrl(true);
          renderAuthorsSubTab();
        });
      }
      const legacyCoreBtn = root.querySelector('#guide-filter-legacy-core');
      if (legacyCoreBtn) {
        legacyCoreBtn.addEventListener('click', () => {
          state.authorStatusFilter = 'legacy_quiet';
          state.authorCoreOnly = true;
          syncAuthorsUrl(true);
          renderAuthorsSubTab();
        });
      }

      // Wire status filter bar
      root.querySelectorAll('[data-author-status]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.authorStatusFilter = btn.dataset.authorStatus || 'all';
          syncAuthorsUrl(true);
          renderAuthorsSubTab();
        });
      });

      // Wire Core Spine Only toggle
      const coreBtn = root.querySelector('#authors-core-toggle-btn');
      if (coreBtn) {
        coreBtn.addEventListener('click', () => {
          state.authorCoreOnly = !state.authorCoreOnly;
          syncAuthorsUrl(true);
          renderAuthorsSubTab();
        });
      }

      // Wire column sorting
      root.querySelectorAll('[data-author-sort]').forEach(th => {
        th.addEventListener('click', () => {
          const k = th.dataset.authorSort;
          if (state.authorSortKey === k) {
            state.authorSortDir = state.authorSortDir === 'asc' ? 'desc' : 'asc';
          } else {
            state.authorSortKey = k;
            state.authorSortDir = k === 'name' ? 'asc' : 'desc';
          }
          renderAuthorsSubTab();
        });
      });

      // Wire Author name & Books -> open dedicated Author Works sub-page
      root.querySelectorAll('[data-author-books]').forEach(btn => {
        btn.addEventListener('click', () => {
          const authorName = btn.dataset.authorBooks || '';
          if (authorName) openAuthorWorksPage(authorName, { fromSub: 'authors' });
        });
      });
    }

function openAuthorWorksPage(authorName, opts) {
      const o = opts || {};
      if (!authorName) return;
      if (state.tableSubTab !== 'author') {
        state.tableAuthorPrevSub = o.fromSub || (state.tableSubTab === 'authors' ? 'authors' : (state.tableSubTab === 'author-lanes' ? 'author-lanes' : 'books'));
      }
      state.tableSubTab = 'author';
      state.tableAuthorName = authorName;
      state.tableAuthorSearch = '';
      state.tableAuthorFormat = 'all';
      state.tableAuthorCoreOnly = false;
      state.tableAuthorSortKey = 'order';
      state.tableAuthorSortDir = 'asc';
      if (state.activeTab !== 'table') switchTab('table', { fromHash: true });
      syncAuthorsUrl(Boolean(o.replace));
      renderTable();
      const tbl = document.getElementById('view-table');
      if (tbl) tbl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

function renderAuthorWorksSubPage() {
      const root = document.getElementById('table-subview-author');
      if (!root) return;
      const authorName = state.tableAuthorName;
      if (!authorName) {
        state.tableSubTab = 'authors';
        renderTable();
        return;
      }

      const authorBooks = BOOKS.filter(b => parseBookAuthorBuckets(b.author).includes(authorName));
      const years = authorBooks.map(b => b.pubYearNum).filter(y => typeof y === 'number' && y > 0);
      const minYear = years.length ? Math.min(...years) : null;
      const maxYear = years.length ? Math.max(...years) : null;
      const span = minYear && maxYear ? (minYear === maxYear ? String(maxYear) : `${minYear}–${maxYear}`) : '—';
      const coreCount = authorBooks.filter(b => getBookLoreRoles(b).includes('core')).length;
      const rosterEntry = AUTHOR_LANES.find(l => l.authorName === authorName) || null;
      const statusKey = (rosterEntry && (rosterEntry.status === 'active' || rosterEntry.status === 'legacy'))
        ? rosterEntry.status
        : (!maxYear ? 'legacy' : (maxYear >= DATA_AS_OF_YEAR - 3 ? 'active' : (maxYear >= DATA_AS_OF_YEAR - 7 ? 'quiet' : 'legacy')));
      const statusMeta = {
        active: { label: rosterEntry ? ui('Active · 2026 Roster', '活跃 · 2026 名录') : ui(`Active (${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR})`, `活跃（${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR}）`), cls: 'author-status-badge--active', dot: 'var(--chart-2)' },
        quiet: { label: ui(`Quiet (${DATA_AS_OF_YEAR - 7}–${DATA_AS_OF_YEAR - 4})`, `沉寂期（${DATA_AS_OF_YEAR - 7}–${DATA_AS_OF_YEAR - 4}）`), cls: 'author-status-badge--quiet', dot: 'var(--warning)' },
        legacy: { label: rosterEntry ? ui('Legacy · Reprints Only', '经典 · 仅再版') : ui(`Legacy (≤${DATA_AS_OF_YEAR - 8})`, `早期编目（≤${DATA_AS_OF_YEAR - 8}）`), cls: 'author-status-badge--legacy', dot: 'var(--muted-foreground)' }
      }[statusKey];

      const fmtCounts = {};
      authorBooks.forEach(b => {
        const f = getBookFormat(b);
        fmtCounts[f] = (fmtCounts[f] || 0) + 1;
      });
      const availableFmts = ALL_FORMATS.filter(f => fmtCounts[f] > 0);
      const eraLabels = [...new Set(authorBooks.map(b => tEra(ERA_MAP[b.era]).short))].filter(Boolean);
      const authorOmniCount = OMNIBUSES.filter(o => (o.bookIds || []).some(bid => authorBooks.some(b => b.id === bid))).length;

      // Filter & sort author's works locally
      const q = normalizeSearchText(state.tableAuthorSearch || '');
      let filtered = authorBooks.filter(b => {
        if (state.tableAuthorFormat !== 'all' && getBookFormat(b) !== state.tableAuthorFormat) return false;
        if (state.tableAuthorCoreOnly && !getBookLoreRoles(b).includes('core')) return false;
        if (q) {
          const hay = normalizeSearchText([b.title, tBookTitle(b), b.series, tBookSeries(b), b.inUniverseDate, b.pubYear, b.keyEvent].join(' '));
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const dir = state.tableAuthorSortDir === 'desc' ? -1 : 1;
      filtered.sort((a, b) => {
        const k = state.tableAuthorSortKey;
        if (k === 'title') return dir * tBookTitle(a, true).localeCompare(tBookTitle(b, true));
        if (k === 'pubYearNum') return dir * ((a.pubYearNum || 0) - (b.pubYearNum || 0)) || (a.order - b.order);
        return dir * (a.order - b.order);
      });

      const countEl = document.getElementById('table-count-label');
      if (countEl) {
        countEl.textContent = isZh()
          ? `显示 ${filtered.length} / ${authorBooks.length} 部（作者页）`
          : `Showing ${filtered.length} of ${authorBooks.length} works`;
      }

      const dispName = authorName === VARIOUS_AUTHORS_BUCKET ? ui(VARIOUS_AUTHORS_BUCKET, '群星 / 选集') : authorName;
      const authorLane = rosterEntry;
      const authorTierLabels = {
        core_pillar: ui('Core Pillar', '核心支柱'),
        modern_regular: ui('Modern Regular', '现代主力'),
        specialized_contributor: ui('Specialized', '专项 / 新锐'),
        other_active: ui('Active Catalog', '活跃书目'),
        legacy: ui('Legacy · Reprints Only', '经典 · 仅再版')
      };
      const authorLaneHtml = authorLane ? `
        <div class="pt-3 border-t border-[var(--card-border)] space-y-2" style="--lane-accent: ${authorLane.accent};">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[var(--card)] text-[var(--foreground)] border border-[var(--card-border)]">${escapeHtml(authorTierLabels[authorLane.tier] || authorLane.tier)}</span>
            <span class="text-xs sm:text-sm font-bold" style="color: ${authorLane.accent};">${escapeHtml(isZh() ? authorLane.zhLaneTitle : authorLane.laneTitle)}</span>
            <span class="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[var(--card)] text-[var(--muted-foreground)] border border-[var(--card-border)]">${escapeHtml(isZh() ? authorLane.zhEraStrength : authorLane.eraStrength)}</span>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            ${(isZh() ? (authorLane.zhSpecialty || authorLane.zhFocusAreas) : (authorLane.specialty || authorLane.focusAreas)).map(tag => `<span class="author-lane-focus-pill">${escapeHtml(tag)}</span>`).join('')}
          </div>
          <p class="text-xs sm:text-[13px] text-[var(--foreground)] leading-relaxed">${escapeHtml(isZh() ? (authorLane.zhFocusNote || authorLane.zhDescription) : (authorLane.focusNote || authorLane.description))}</p>
        </div>
      ` : '';
      const backLabel = state.tableAuthorPrevSub === 'books'
        ? ui('← Back to Books', '← 返回书目列表')
        : (state.tableAuthorPrevSub === 'author-lanes'
          ? ui('← Back to Author Roles', '← 返回作者分工')
          : ui('← Back to Authors', '← 返回作者总览'));

      const rowsHtml = filtered.length ? filtered.map(b => {
        const era = tEra(ERA_MAP[b.era]);
        const track = tTrack(TRACK_MAP[b.track]);
        const dispTitle = tBookTitle(b, true);
        const seriesLine = tBookSeries(b);
        const selectedCls = state.selectedId === b.id ? 'bg-[var(--content)]' : '';
        const scopeTxt = (typeof b.scope === 'string' && b.scope.trim()) ? b.scope.trim() : '';
        return `
          <tr data-author-row-id="${escapeHtml(b.id)}" class="table-row-item cursor-pointer transition-colors hover:bg-[var(--content)] ${selectedCls}">
            <td class="px-2.5 py-2.5 text-right font-mono tabular-nums text-xs text-[var(--muted-foreground)] whitespace-nowrap">${b.order}</td>
            <td class="px-2.5 py-2.5 text-left min-w-[260px]">
              <div class="min-w-0 flex-1 space-y-0.5">
                <div class="font-semibold text-[var(--foreground)] leading-snug">${escapeHtml(dispTitle)}</div>
                <div class="text-[11px] text-[var(--muted-foreground)] truncate max-w-[300px]" title="${escapeHtml(seriesLine)}">${escapeHtml(seriesLine)}${scopeTxt ? ` · <span class="font-mono">${escapeHtml(scopeTxt)}</span>` : ''}</div>
              </div>
            </td>
            <td class="px-2.5 py-2.5 text-left whitespace-nowrap">
              <div class="flex flex-col items-start gap-1">${renderPreBlBadgeHtml(b)}${renderLoreRoleBadgesHtml(b, { compact: true, max: 2 })}${renderGwBadgeHtml(getBookGwStatus(b))}${renderAudioBadgeHtml(b, { compact: true })}</div>
            </td>
            <td class="px-2.5 py-2.5 text-right font-mono tabular-nums text-xs text-[var(--muted-foreground)] whitespace-nowrap">${escapeHtml(tPubYear(b.pubYear))}</td>
            <td class="px-2.5 py-2.5 text-left text-xs text-[var(--muted-foreground)] whitespace-nowrap">
              <div class="flex items-center gap-1.5">${renderEraBadgeHtml(b)}<span class="font-medium text-[var(--foreground)]">${escapeHtml(era.short)}</span></div>
            </td>
            <td class="px-2.5 py-2.5 text-left text-xs whitespace-nowrap">
              <span class="inline-flex items-center gap-1.5 text-[var(--foreground)]">
                <span class="w-2 h-2 rounded-full shrink-0" style="background: ${track.colorVar};"></span>
                <span>${escapeHtml(track.name)}</span>
              </span>
            </td>
            <td class="px-2.5 py-2.5 text-right whitespace-nowrap">
              <div class="inline-flex items-center gap-1">
                <button type="button" data-author-row-path="${escapeHtml(b.id)}" class="px-2 h-7 rounded-md text-[11px] font-semibold bg-[var(--content)] text-[var(--link)] border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer transition-colors">${ui('Path', '路线')}</button>
                <button type="button" data-author-row-graph="${escapeHtml(b.id)}" class="px-2 h-7 rounded-md text-[11px] font-semibold bg-[var(--content)] text-[var(--foreground)] border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer transition-colors">${ui('Graph →', '图谱 →')}</button>
              </div>
            </td>
          </tr>
        `;
      }).join('') : `
        <tr><td colspan="7" class="px-4 py-8 text-center text-xs text-[var(--muted-foreground)]">${ui('No works by this author match the current filter.', '当前筛选下暂无该作者的匹配作品。')}</td></tr>
      `;

      const sortVal = `${state.tableAuthorSortKey}:${state.tableAuthorSortDir}`;
      const prevFocus = root.querySelector('#author-page-search');
      const hadFocus = Boolean(prevFocus && document.activeElement === prevFocus);
      const selStart = hadFocus && typeof prevFocus.selectionStart === 'number' ? prevFocus.selectionStart : null;

      root.innerHTML = `
        <!-- Back Navigation Bar -->
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="author-page-back-btn" class="ui-btn-secondary text-xs">${backLabel}</button>
            ${state.tableAuthorPrevSub === 'books' ? `<button type="button" id="author-page-all-authors-btn" class="ui-btn-ghost text-xs">${ui('All Authors →', '查看全部作者 →')}</button>` : ''}
          </div>
          <span class="text-xs font-mono text-[var(--muted-foreground)]">${ui('Author Bibliography', '作者作品专页')}</span>
        </div>

        <!-- Author Summary Header Card -->
        <div class="rounded-xl p-4 sm:p-5 bg-[var(--content)] border border-[var(--card-border)] space-y-3">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <h2 class="text-lg sm:text-xl font-bold text-[var(--foreground)]">${escapeHtml(dispName)}</h2>
                <span class="author-status-badge ${statusMeta.cls}">
                  <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${statusMeta.dot};"></span>
                  ${escapeHtml(statusMeta.label)}
                </span>
              </div>
              <p class="text-xs text-[var(--muted-foreground)]">${escapeHtml(eraLabels.join(' · '))}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <div class="px-3 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
                <span class="text-[var(--muted-foreground)]">${ui('Works:', '作品：')}</span>
                <strong class="ml-1 font-mono tabular-nums text-[var(--foreground)]">${authorBooks.length}</strong>
              </div>
              <div class="px-3 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
                <span class="text-[var(--muted-foreground)]">${ui('Core:', '核心：')}</span>
                <strong class="ml-1 font-mono tabular-nums text-[var(--link)]">${coreCount}</strong>
              </div>
              <div class="px-3 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
                <span class="text-[var(--muted-foreground)]">${ui('Span:', '跨度：')}</span>
                <strong class="ml-1 font-mono tabular-nums text-[var(--foreground)]">${escapeHtml(span)}</strong>
              </div>
              ${authorOmniCount ? `
                <div class="px-3 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
                  <span class="text-[var(--muted-foreground)]">${ui('Omnibuses:', '合集：')}</span>
                  <strong class="ml-1 font-mono tabular-nums text-[var(--foreground)]">${authorOmniCount}</strong>
                </div>
              ` : ''}
            </div>
          </div>
          ${authorLaneHtml}
        </div>

        <!-- Author Local Filter Bar -->
        <div class="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2.5">
          <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto sm:flex-1 sm:min-w-[240px]">
            <input id="author-page-search" type="text" autocomplete="off" spellcheck="false"
              value="${escapeHtml(state.tableAuthorSearch || '')}"
              placeholder="${ui('Filter works by title, series, or date…', '按书名、系列或年代筛选该作者作品…')}"
              class="ui-control px-3 w-full sm:w-64 shrink-0" />
            <div class="flex flex-wrap items-center gap-1.5 w-full sm:w-auto" role="group" aria-label="${ui('Filter author works by format', '按体裁筛选作者作品')}">
              <button type="button" data-author-fmt="all" aria-pressed="${state.tableAuthorFormat === 'all'}" class="filter-pill whitespace-nowrap text-xs px-2.5 py-1 rounded-full cursor-pointer border ${state.tableAuthorFormat === 'all' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--content)] text-[var(--muted-foreground)] border-[var(--card-border)]'}">${ui('All', '全部')} ${authorBooks.length}</button>
              ${availableFmts.map(f => `
                <button type="button" data-author-fmt="${escapeHtml(f)}" aria-pressed="${state.tableAuthorFormat === f}" class="filter-pill whitespace-nowrap text-xs px-2.5 py-1 rounded-full cursor-pointer border ${state.tableAuthorFormat === f ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--content)] text-[var(--muted-foreground)] border-[var(--card-border)]'}">${escapeHtml(tFormat(f))} ${fmtCounts[f]}</button>
              `).join('')}
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button type="button" id="author-page-core-btn" aria-pressed="${Boolean(state.tableAuthorCoreOnly)}" class="whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer border transition-colors ${state.tableAuthorCoreOnly ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--content)] text-[var(--muted-foreground)] border-[var(--card-border)] hover:text-[var(--foreground)]'}">
              ${ui('Core Spine Only', '仅核心主线')}
            </button>
            <select id="author-page-sort" aria-label="${ui('Sort author works', '排序作者作品')}" class="ui-control px-2.5 text-xs">
              <option value="order:asc"${sortVal === 'order:asc' ? ' selected' : ''}>${ui('In-Universe Order', '故事内顺序')}</option>
              <option value="pubYearNum:desc"${sortVal === 'pubYearNum:desc' ? ' selected' : ''}>${ui('Newest First', '最新出版')}</option>
              <option value="pubYearNum:asc"${sortVal === 'pubYearNum:asc' ? ' selected' : ''}>${ui('Oldest First', '最早出版')}</option>
              <option value="title:asc"${sortVal === 'title:asc' ? ' selected' : ''}>${ui('Title A–Z', '按书名')}</option>
            </select>
          </div>
        </div>

        <!-- Author Works Table -->
        <div class="w-full table-scroll-wrap custom-scroll rounded-xl border border-[var(--card-border)] overflow-hidden">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)] bg-[var(--content)] border-b border-[var(--card-border)]">
                <th class="px-2.5 py-2.5 text-right whitespace-nowrap">#</th>
                <th class="px-2.5 py-2.5 text-left whitespace-nowrap">${ui('Title, Series &amp; Length', '书名、系列与篇幅')}</th>
                <th class="px-2.5 py-2.5 text-left whitespace-nowrap">${ui('Role', '定位')}</th>
                <th class="px-2.5 py-2.5 text-right whitespace-nowrap">${ui('Pub', '出版')}</th>
                <th class="px-2.5 py-2.5 text-left whitespace-nowrap">${ui('Era', '纪元')}</th>
                <th class="px-2.5 py-2.5 text-left whitespace-nowrap">${ui('Track', '阵营线')}</th>
                <th class="px-2.5 py-2.5 text-right whitespace-nowrap">${ui('Actions', '操作')}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--card-border)]">${rowsHtml}</tbody>
          </table>
        </div>
      `;

      const backBtn = root.querySelector('#author-page-back-btn');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          state.tableSubTab = state.tableAuthorPrevSub === 'books'
            ? 'books'
            : (state.tableAuthorPrevSub === 'author-lanes' ? 'author-lanes' : 'authors');
          state.tableAuthorName = null;
          syncAuthorsUrl(false);
          renderTable();
        });
      }
      const allAuthBtn = root.querySelector('#author-page-all-authors-btn');
      if (allAuthBtn) {
        allAuthBtn.addEventListener('click', () => {
          state.tableSubTab = 'authors';
          state.tableAuthorName = null;
          syncAuthorsUrl(false);
          renderTable();
        });
      }
      const sInp = root.querySelector('#author-page-search');
      if (sInp) {
        let composing = false;
        sInp.addEventListener('compositionstart', () => { composing = true; });
        sInp.addEventListener('compositionend', (ev) => { composing = false; state.tableAuthorSearch = ev.target.value; renderAuthorWorksSubPage(); });
        sInp.addEventListener('input', (ev) => {
          if (composing || ev.isComposing) return;
          state.tableAuthorSearch = ev.target.value;
          renderAuthorWorksSubPage();
        });
        if (hadFocus) {
          sInp.focus();
          if (selStart !== null) {
            try { sInp.setSelectionRange(selStart, selStart); } catch (e) {}
          }
        }
      }
      root.querySelectorAll('[data-author-fmt]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.tableAuthorFormat = btn.dataset.authorFmt;
          renderAuthorWorksSubPage();
        });
      });
      const coreBtn = root.querySelector('#author-page-core-btn');
      if (coreBtn) {
        coreBtn.addEventListener('click', () => {
          state.tableAuthorCoreOnly = !state.tableAuthorCoreOnly;
          renderAuthorWorksSubPage();
        });
      }
      const sortSel = root.querySelector('#author-page-sort');
      if (sortSel) {
        sortSel.addEventListener('change', (ev) => {
          const [k, d] = ev.target.value.split(':');
          state.tableAuthorSortKey = k || 'order';
          state.tableAuthorSortDir = d === 'desc' ? 'desc' : 'asc';
          renderAuthorWorksSubPage();
        });
      }
      root.querySelectorAll('[data-author-row-id]').forEach(tr => {
        tr.addEventListener('click', () => toggleBookSelection(tr.dataset.authorRowId));
      });
      root.querySelectorAll('[data-author-row-path]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          openPathSlicer(btn.dataset.authorRowPath, { tab: 'table' });
        });
      });
      root.querySelectorAll('[data-author-row-graph]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const bid = btn.dataset.authorRowGraph;
          const expanded = ensureBookVisibleForJump(bid);
          state.selectedId = bid;
          state.focusedGraphId = bid;
          state.pinnedOmniId = null;
          state.activePathId = null;
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', book: bid, scope: expanded ? 'all' : (state.scopeMode !== 'core' ? state.scopeMode : undefined) });
          if (window.innerWidth >= 1024) openDetailDrawer();
          else { state.drawerOpen = false; syncDrawerDom(); }
          updateAllViews();
          requestAnimationFrame(() => requestAnimationFrame(() => scrollToBookInGraph(bid, true)));
        });
      });
    }

function filterMainTableByAuthor(authorName) {
      if (!authorName) return;
      const authorBooks = BOOKS.filter(b => parseBookAuthorBuckets(b.author).includes(authorName));
      const cleared = [];

      if (state.search && state.search.trim()) {
        const q = normalizeSearchText(state.search);
        if (authorBooks.some(b => !getBookSearchHaystack(b).includes(q))) {
          state.search = '';
          const si = document.getElementById('search-input');
          if (si) si.value = '';
          cleared.push(ui('Search', '搜索词'));
        }
      }
      const authorHas30 = authorBooks.some(is30kPrequelBook);
      const authorHas40 = authorBooks.some(b => !is30kPrequelBook(b));
      if (authorHas30 && authorHas40 && state.eraScope !== 'all') {
        const prevLbl = state.eraScope === '30k' ? ui('30K Prequel Era', '30K 前传纪元') : ui('40K Only', '仅 40K');
        state.eraScope = 'all';
        state.subEra30k = 'all';
        syncEraSelectOptions();
        cleared.push(prevLbl);
      } else if (authorHas30 && !authorHas40 && state.eraScope === '40k') {
        state.eraScope = '30k';
        state.subEra30k = 'all';
        syncEraSelectOptions();
        cleared.push(ui('40K Only', '仅 40K'));
      } else if (authorHas40 && !authorHas30 && state.eraScope === '30k') {
        state.eraScope = '40k';
        state.subEra30k = 'all';
        syncEraSelectOptions();
        cleared.push(ui('30K Prequel Era', '30K 前传纪元'));
      } else if (state.eraScope === '30k' && state.subEra30k !== 'all' && authorBooks.some(b => get30kSubEra(b) !== state.subEra30k)) {
        state.subEra30k = 'all';
        cleared.push(ui('30K Sub-Era', '30K 子阶段'));
      }
      if (state.era !== 'all' && authorBooks.some(b => b.era !== state.era)) {
        state.era = 'all';
        syncEraSelectOptions();
        cleared.push(ui('Era', '纪元'));
      }
      if (state.track !== 'all' && authorBooks.some(b => b.track !== state.track && !(b.secondaryTracks && b.secondaryTracks.includes(state.track)))) {
        state.track = 'all';
        cleared.push(ui('Track', '阵营线'));
      }
      if (state.activeFactionGuideId && authorBooks.some(b => !bookMatchesActiveFaction(b))) {
        state.activeFactionGuideId = null;
        cleared.push(ui('Faction', '阵营'));
      }
      if (state.formats && state.formats.size < ALL_FORMATS.length && authorBooks.some(b => !state.formats.has(getBookFormat(b)))) {
        state.formats = new Set(ALL_FORMATS);
        state.format = 'all';
        cleared.push(ui('Format', '体裁'));
      }
      if (state.entryOnly && authorBooks.some(b => !b.entryPoint)) {
        state.entryOnly = false;
        const eo = document.getElementById('entry-only-toggle');
        if (eo) eo.checked = false;
        cleared.push(ui('Start Here only', '仅看入门'));
      }
      if (state.cueFilter && state.cueFilter !== 'all' && authorBooks.some(b => !bookMatchesCueFilter(b))) {
        state.cueFilter = 'all';
        cleared.push(ui('Lore cues', '设定线索'));
      }
      if (state.tableGwFilter && state.tableGwFilter !== 'all' && authorBooks.some(b => getBookGwStatus(b) !== state.tableGwFilter)) {
        state.tableGwFilter = 'all';
        cleared.push(ui('Era & Print Status', '纪元与再版'));
      }
      if (state.tableParallelFilter && state.tableParallelFilter !== 'all') {
        state.tableParallelFilter = 'all';
        cleared.push(ui('Parallel Track', '并行支线'));
      }
      if (state.scopeMode !== 'all' && authorBooks.some(b => !bookMatchesScope(b))) {
        const prevScopeLabel = state.scopeMode === 'essential' ? ui('Essential 29', '精简 29 部') : ui('Main & Starters', '核心与入门');
        state.scopeMode = 'all';
        state.autoExpandedNotice = null;
        cleared.push(prevScopeLabel);
      }

      state.tableSubTab = 'books';
      state.tableAuthorName = null;
      state.tableAuthorFilter = authorName;
      state.tableAuthorFilterNotice = cleared.length ? cleared : null;
      if (state.activeTab !== 'table') switchTab('table', { fromHash: true });
      syncScopeBar();
      syncAuthorsUrl(false);
      updateAllViews();
      const tbl = document.getElementById('view-table');
      if (tbl) tbl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

function renderAuthorLanesSubTab() {
      const root = document.getElementById('table-subview-lanes');
      if (!root) return;
      const prevFocus = root.querySelector('#lanes-search-input');
      const hadFocus = Boolean(prevFocus && document.activeElement === prevFocus);
      const selStart = hadFocus && typeof prevFocus.selectionStart === 'number' ? prevFocus.selectionStart : null;

      const allAuthorRows = getAuthorCatalogRows();
      const authorRowMap = new Map(allAuthorRows.map(r => [r.name, r]));
      const filteredBooks = getFilteredBooks();
      const laneAuthorSet = new Set(AUTHOR_LANES.map(l => l.authorName));
      const uniqueLaneBookCount = BOOKS.filter(b => parseBookAuthorBuckets(b.author).some(n => laneAuthorSet.has(n))).length;

      const cntAllActive = AUTHOR_LANES.filter(l => l.status === 'active').length;
      const cntCore = AUTHOR_LANES.filter(l => l.tier === 'core_pillar').length;
      const cntModern = AUTHOR_LANES.filter(l => l.tier === 'modern_regular').length;
      const cntSpec = AUTHOR_LANES.filter(l => l.tier === 'specialized_contributor').length;
      const cntLegacy = AUTHOR_LANES.filter(l => l.status === 'legacy' || l.tier === 'legacy').length;

      const tierFilters = [
        { id: 'active', label: ui('All Active', '全部活跃'), cnt: cntAllActive },
        { id: 'core_pillar', label: ui('Core Pillars', '核心支柱'), cnt: cntCore },
        { id: 'modern_regular', label: ui('Modern Regulars', '现代主力'), cnt: cntModern },
        { id: 'specialized_contributor', label: ui('Specialized', '专项 / 新锐'), cnt: cntSpec },
        { id: 'legacy', label: ui('Legacy', '经典 / 仅再版'), cnt: cntLegacy }
      ];
      const activeTier = state.authorLaneTier || 'active';
      const q = normalizeSearchText(state.authorLaneSearch || '');

      const visibleLanes = AUTHOR_LANES.filter(lane => {
        if (activeTier === 'active') {
          if (lane.status !== 'active') return false;
        } else if (activeTier === 'legacy') {
          if (lane.status !== 'legacy' && lane.tier !== 'legacy') return false;
        } else if (lane.tier !== activeTier) {
          return false;
        }
        if (q) {
          const hay = normalizeSearchText([
            lane.authorName,
            lane.shortName,
            lane.laneTitle,
            lane.zhLaneTitle,
            lane.focusNote,
            lane.zhFocusNote,
            lane.toneGenre,
            lane.zhToneGenre,
            lane.description,
            lane.zhDescription,
            ...(lane.specialty || lane.focusAreas || []),
            ...(lane.zhSpecialty || lane.zhFocusAreas || [])
          ].join(' '));
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const countEl = document.getElementById('table-count-label');
      if (countEl) {
        countEl.textContent = isZh()
          ? `显示 ${visibleLanes.length} / ${AUTHOR_LANES.length} 位作者（2026 名录）· 覆盖 ${uniqueLaneBookCount} 部编目作品`
          : `Showing ${visibleLanes.length} of ${AUTHOR_LANES.length} roster authors · ${uniqueLaneBookCount} catalog works`;
      }

      const tierMeta = {
        core_pillar: { label: ui('Core Pillar', '核心支柱'), color: 'var(--primary)' },
        modern_regular: { label: ui('Modern Regular', '现代主力'), color: 'var(--chart-2)' },
        specialized_contributor: { label: ui('Specialized', '专项 / 新锐'), color: 'var(--chart-6)' },
        other_active: { label: ui('Active Catalog', '活跃书目'), color: 'var(--chart-3)' },
        legacy: { label: ui('Legacy · Reprints Only', '经典 · 仅再版'), color: 'var(--muted-foreground)' }
      };

      const rosterDisclaimerHtml = `
        <div class="rounded-xl px-3.5 py-2.5 bg-[var(--content)] border border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]" role="note">
          <span>
            <strong class="text-[var(--foreground)] font-semibold">${ui('2026 Active Black Library Roster:', '2026 黑图书馆活跃作者名录：')}</strong>
            ${ui(
              'Black Library uses a mix of GW staff writers, freelancers, and anthology contributors—this reflects the active roster rather than a fixed corporate headcount.',
              '黑图书馆由 GW 内部作者、自由撰稿人与选集作者共同构成——本表反映 2026 年实际活跃阵容，而非固定企业编制人数。'
            )}
          </span>
        </div>
      `;

      const laneById = Object.fromEntries(AUTHOR_LANES.map(l => [l.id, l]));
      const collabNodes = [
        { type: 'chip', lane: laneById['dan-abnett'], label: ui('Arc Bookends (Abnett)', '宏观起承 (Abnett)') },
        { type: 'sep', text: '→' },
        { type: 'chip', lane: laneById['guy-haley'], label: ui('Frontline & Tech (Haley)', '前线与科技 (Haley)') },
        { type: 'sep', text: '↔' },
        { type: 'chip', lane: laneById['chris-wraight'], label: ui('Terra Politics (Wraight)', '泰拉政治 (Wraight)') },
        { type: 'sep', text: '/' },
        { type: 'chip', lane: laneById['john-french'], label: ui('Espionage & Warp (French)', '谍战与亚空间 (French)') },
        { type: 'sep', text: '↔' },
        { type: 'chip', lane: laneById['aaron-dembski-bowden'], label: ui('Head of Narrative (ADB)', '叙事负责人 (ADB)') },
        { type: 'sep', text: '·' },
        { type: 'chip', lane: laneById['graham-mcneill'], label: ui('Heresy & Ventris (McNeill)', '经典大片 (McNeill)') },
        { type: 'sep', text: '·' },
        { type: 'chip', lane: laneById['gav-thorpe'], label: ui('Dark Angels & Aeldari (Thorpe)', '暗黑天使与灵族 (Thorpe)') }
      ];

      const collabStripHtml = `
        <div class="author-collab-strip space-y-2" role="region" aria-label="${ui('Core Pillars collaboration flow', '核心支柱作者协作链路')}">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-[11px] font-mono font-bold uppercase tracking-wider" style="color: var(--warning);">
              ${ui('Core Pillars · Main Narrative & Macro Arcs', '核心支柱 · 宏观主线叙事分工')}
            </div>
            <span class="text-[11px] text-[var(--muted-foreground)]">${ui('Click any pillar to jump to its card', '点击任意核心支柱定位至对应卡片')}</span>
          </div>
          <div class="author-collab-flow">
            ${collabNodes.map(n => {
              if (n.type === 'sep') return `<span class="author-collab-sep" aria-hidden="true">${n.text}</span>`;
              if (!n.lane) return '';
              return `<button type="button" data-lane-jump="lane-card-${escapeHtml(n.lane.id)}" class="author-collab-chip" style="--lane-accent: ${n.lane.accent};"><span class="w-2 h-2 rounded-full shrink-0" style="background: ${n.lane.accent};"></span><span>${escapeHtml(n.label)}</span></button>`;
            }).join('')}
          </div>
        </div>
      `;

      const filterBarHtml = `
        <div class="flex flex-col lg:flex-row lg:flex-wrap lg:items-center lg:justify-between gap-2.5">
          <div class="shifts-filter-strip" role="tablist" aria-label="${ui('Filter authors by 2026 roster tier', '按 2026 名录梯队筛选作者')}">
            <div class="ui-seg-group shrink-0">
              ${tierFilters.map(t => `
                <button type="button" role="tab" aria-selected="${activeTier === t.id}" data-lane-tier="${t.id}" class="ui-seg-btn shrink-0 px-2.5 sm:px-3 ${activeTier === t.id ? 'is-active' : ''}">
                  <span>${escapeHtml(t.label)}</span>
                  <span class="ml-1.5 font-mono text-[11px] tabular-nums opacity-75">(${t.cnt})</span>
                </button>
              `).join('')}
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            <input id="lanes-search-input" type="text" autocomplete="off" spellcheck="false"
              value="${escapeHtml(state.authorLaneSearch || '')}"
              placeholder="${ui('Search author, faction, or specialty…', '搜索作者、阵营或专长…')}"
              aria-label="${ui('Search author roster', '搜索作者名录')}"
              class="ui-control px-3 w-full sm:w-60 shrink-0 text-xs" />
            <button type="button" id="lanes-browse-all-authors-btn" class="ui-btn-ghost text-xs whitespace-nowrap">
              ${ui(`Browse all ${allAuthorRows.length} authors →`, `浏览全部 ${allAuthorRows.length} 位作者 →`)}
            </button>
          </div>
        </div>
      `;

      const legacyNoteHtml = activeTier === 'legacy' ? `
        <div class="rounded-xl px-3.5 py-2.5 bg-[var(--content)] border border-[var(--card-border)] text-xs text-[var(--muted-foreground)]" style="border-left: 3px solid var(--warning);">
          <strong class="text-[var(--foreground)] font-semibold">${ui('Legacy / Reprint-Only Authors:', '经典 / 仅再版作者说明：')}</strong>
          ${ui(
            'These authors (including Josh Reynolds and Anthony Reynolds) are no longer writing new Black Library books, though their reprints, omnibuses, and back-catalogue classics remain available and widely recommended.',
            '这些作者（包括乔什·雷诺兹、安东尼·雷诺兹等）已不再为黑图书馆撰写新书，但其再版合集与经典目录仍在流通且极具阅读价值。'
          )}
        </div>
      ` : '';

      const cardsHtml = visibleLanes.length ? visibleLanes.map(lane => {
        const rec = authorRowMap.get(lane.authorName) || null;
        const totalInCatalog = rec ? rec.total : 0;
        const coreInCatalog = rec ? rec.core : 0;
        const matchingFiltered = filteredBooks.filter(b => parseBookAuthorBuckets(b.author).includes(lane.authorName)).length;
        const isNarrowed = totalInCatalog > 0 && matchingFiltered < totalInCatalog;

        const isLegacy = lane.status === 'legacy' || lane.tier === 'legacy';
        const statusCls = isLegacy ? 'author-status-badge--legacy' : 'author-status-badge--active';
        const statusDot = isLegacy ? 'var(--muted-foreground)' : 'var(--chart-2)';
        const statusTxt = isLegacy ? ui('Legacy · Reprints Only', '经典 · 仅再版') : ui('Active · 2026', '活跃 · 2026');
        const tm = tierMeta[lane.tier] || tierMeta.other_active;

        const specialtyTags = isZh() ? (lane.zhSpecialty || lane.zhFocusAreas || []) : (lane.specialty || lane.focusAreas || []);
        const focusNote = isZh() ? (lane.zhFocusNote || lane.zhDescription) : (lane.focusNote || lane.description);
        const eraStrength = isZh() ? lane.zhEraStrength : lane.eraStrength;

        const countSummary = totalInCatalog === 0
          ? ui('0 in 40K catalog', '40K 目录收录 0 部')
          : (isZh()
            ? `40K 目录收录 ${totalInCatalog} 部 · 核心 ${coreInCatalog} 部`
            : `${totalInCatalog} ${totalInCatalog === 1 ? 'book' : 'books'} in catalog · ${coreInCatalog} Core`);
        const filteredNote = isNarrowed
          ? (isZh()
            ? `当前筛选下匹配 ${matchingFiltered} 部`
            : `${matchingFiltered} matching current filters`)
          : '';

        return `
          <article id="lane-card-${escapeHtml(lane.id)}" data-lane-tier-card="${escapeHtml(lane.tier)}" class="author-lane-card" style="--lane-accent: ${lane.accent};">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div class="space-y-1 min-w-0">
                <div class="flex flex-wrap items-center gap-1.5">
                  <h3 class="text-base font-bold text-[var(--foreground)] leading-snug">${escapeHtml(lane.authorName)}</h3>
                  <span class="author-status-badge ${statusCls}">
                    <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${statusDot};"></span>
                    ${escapeHtml(statusTxt)}
                  </span>
                </div>
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="px-2 py-0.5 rounded-full text-[10.5px] font-bold" style="background: color-mix(in srgb, ${tm.color} 16%, var(--content)); color: var(--foreground); border: 1px solid color-mix(in srgb, ${tm.color} 40%, transparent);">${escapeHtml(tm.label)}</span>
                  <span class="px-2 py-0.5 rounded-full text-[10.5px] font-mono font-semibold bg-[var(--content)] text-[var(--muted-foreground)] border border-[var(--card-border)]">${escapeHtml(eraStrength)}</span>
                </div>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-1.5">
              ${specialtyTags.slice(0, 3).map(tag => `<span class="author-lane-focus-pill">${escapeHtml(tag)}</span>`).join('')}
            </div>

            <p class="text-xs sm:text-[13px] text-[var(--foreground)] leading-relaxed">${escapeHtml(focusNote)}</p>

            <div class="mt-auto pt-3 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs min-w-0">
                <div class="font-mono font-semibold tabular-nums ${totalInCatalog === 0 ? 'text-[var(--muted-foreground)]' : 'text-[var(--foreground)]'}">${escapeHtml(countSummary)}</div>
                ${filteredNote ? `<div class="text-[11px] text-[var(--muted-foreground)]">${escapeHtml(filteredNote)}</div>` : ''}
              </div>
              <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                <button type="button" data-lane-view-books="${escapeHtml(lane.authorName)}" ${totalInCatalog === 0 ? 'disabled' : ''} class="${totalInCatalog === 0 ? 'ui-btn-secondary opacity-55 cursor-not-allowed' : 'ui-btn-primary'} text-xs px-3 py-1.5">
                  ${totalInCatalog === 0 ? ui('0 in 40K catalog', '40K 目录 0 部') : ui(`View Books (${totalInCatalog}) →`, `查看作品 (${totalInCatalog}) →`)}
                </button>
                ${totalInCatalog > 0 ? `
                  <button type="button" data-lane-open-page="${escapeHtml(lane.authorName)}" class="ui-btn-secondary text-xs px-2.5 py-1.5">
                    ${ui('Author Page', '作者专页')}
                  </button>
                ` : ''}
              </div>
            </div>
          </article>
        `;
      }).join('') : `
        <div class="col-span-full py-10 text-center text-xs text-[var(--muted-foreground)] rounded-xl border border-[var(--card-border)] bg-[var(--content)]">
          ${ui('No authors match your filter. Try clearing search or switching tiers.', '当前筛选下暂无匹配作者。请清空搜索或切换梯队。')}
        </div>
      `;

      root.innerHTML = `
        ${rosterDisclaimerHtml}
        ${collabStripHtml}
        ${filterBarHtml}
        ${legacyNoteHtml}
        <div class="author-lanes-grid">${cardsHtml}</div>
      `;

      const laneSearchInput = root.querySelector('#lanes-search-input');
      if (laneSearchInput) {
        if (hadFocus) {
          laneSearchInput.focus();
          if (selStart !== null) {
            try { laneSearchInput.setSelectionRange(selStart, selStart); } catch (e) {}
          }
        }
        laneSearchInput.addEventListener('input', () => {
          state.authorLaneSearch = laneSearchInput.value;
          renderAuthorLanesSubTab();
        });
      }

      root.querySelectorAll('[data-lane-tier]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.authorLaneTier = btn.dataset.laneTier || 'active';
          syncAuthorsUrl(true);
          renderAuthorLanesSubTab();
        });
      });

      const browseAllBtn = root.querySelector('#lanes-browse-all-authors-btn');
      if (browseAllBtn) {
        browseAllBtn.addEventListener('click', () => {
          state.tableSubTab = 'authors';
          state.tableAuthorName = null;
          syncAuthorsUrl(false);
          renderTable();
        });
      }

      root.querySelectorAll('[data-lane-jump]').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetId = btn.dataset.laneJump;
          if (!document.getElementById(targetId)) {
            state.authorLaneTier = 'active';
            state.authorLaneSearch = '';
            syncAuthorsUrl(true);
            renderAuthorLanesSubTab();
          }
          requestAnimationFrame(() => {
            const el = document.getElementById(targetId);
            if (!el) return;
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.classList.remove('is-pulse');
            void el.offsetWidth;
            el.classList.add('is-pulse');
            setTimeout(() => el.classList.remove('is-pulse'), 1500);
          });
        });
      });

      root.querySelectorAll('[data-lane-view-books]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (btn.disabled) return;
          filterMainTableByAuthor(btn.dataset.laneViewBooks);
        });
      });

      root.querySelectorAll('[data-lane-open-page]').forEach(btn => {
        btn.addEventListener('click', () => {
          openAuthorWorksPage(btn.dataset.laneOpenPage, { fromSub: 'author-lanes' });
        });
      });
    }

function renderTable() {
      const booksWrap = document.getElementById('table-subview-books');
      const authorsWrap = document.getElementById('table-subview-authors');
      const authorPageWrap = document.getElementById('table-subview-author');
      const lanesWrap = document.getElementById('table-subview-lanes');
      const bTab = document.getElementById('table-subtab-books');
      const aTab = document.getElementById('table-subtab-authors');
      const lTab = document.getElementById('table-subtab-lanes');
      const subHint = document.getElementById('table-sub-hint');
      const authorFilterBar = document.getElementById('table-author-filter-bar');
      const isAuthors = state.tableSubTab === 'authors';
      const isLanes = state.tableSubTab === 'author-lanes';
      const isAuthorPage = state.tableSubTab === 'author' && Boolean(state.tableAuthorName);
      const isBooks = !isAuthors && !isLanes && !isAuthorPage;

      if (bTab) {
        bTab.classList.toggle('is-active', isBooks);
        bTab.setAttribute('aria-selected', String(isBooks));
        bTab.textContent = ui('Books', '书目列表');
      }
      if (aTab) {
        const aActive = isAuthors || (isAuthorPage && state.tableAuthorPrevSub !== 'author-lanes');
        aTab.classList.toggle('is-active', aActive);
        aTab.setAttribute('aria-selected', String(aActive));
        aTab.textContent = ui('Authors', '作者总览');
      }
      if (lTab) {
        const lActive = isLanes || (isAuthorPage && state.tableAuthorPrevSub === 'author-lanes');
        lTab.classList.toggle('is-active', lActive);
        lTab.setAttribute('aria-selected', String(lActive));
        lTab.textContent = ui('Author Roles', '作者分工');
      }
      if (booksWrap) booksWrap.classList.toggle('hidden', !isBooks);
      if (authorsWrap) authorsWrap.classList.toggle('hidden', !isAuthors);
      if (authorPageWrap) authorPageWrap.classList.toggle('hidden', !isAuthorPage);
      if (lanesWrap) lanesWrap.classList.toggle('hidden', !isLanes);
      const gwBarPre = document.getElementById('table-gw-bar');
      if (gwBarPre) gwBarPre.classList.toggle('hidden', !isBooks);
      const taxBarPre = document.getElementById('table-taxonomy-bar');
      if (taxBarPre) taxBarPre.classList.toggle('hidden', !isBooks);
      const auditBarPre = document.getElementById('table-audit-bar');
      if (auditBarPre) auditBarPre.classList.toggle('hidden', !isBooks);
      const pBarPre = document.getElementById('table-parallel-bar');
      if (pBarPre) pBarPre.classList.toggle('hidden', !isBooks);
      if (authorFilterBar && !isBooks) authorFilterBar.classList.add('hidden');
      if (subHint) subHint.classList.toggle('sm:hidden', !isBooks);

      if (isAuthorPage) {
        renderAuthorWorksSubPage();
        return;
      }
      if (isAuthors) {
        renderAuthorsSubTab();
        return;
      }
      if (isLanes) {
        renderAuthorLanesSubTab();
        return;
      }

      const tbody = document.getElementById('books-table-body');
      let baseFiltered = getFilteredBooks().slice();
      if (state.tableAuthorFilter) {
        baseFiltered = baseFiltered.filter(b => parseBookAuthorBuckets(b.author).includes(state.tableAuthorFilter));
      }
      if (state.tableSeriesFilter) {
        const sLower = state.tableSeriesFilter.toLowerCase();
        baseFiltered = baseFiltered.filter(b => String(b.series || '').toLowerCase().startsWith(sLower));
      }
      if (authorFilterBar) {
        if (state.tableAuthorFilter) {
          const totalByAuthor = BOOKS.filter(b => parseBookAuthorBuckets(b.author).includes(state.tableAuthorFilter)).length;
          const clearedNote = Array.isArray(state.tableAuthorFilterNotice) && state.tableAuthorFilterNotice.length
            ? (isZh()
              ? `已自动清除冲突筛选：${state.tableAuthorFilterNotice.join('、')}`
              : `Cleared conflicting filters: ${state.tableAuthorFilterNotice.join(', ')}`)
            : '';
          authorFilterBar.classList.remove('hidden');
          authorFilterBar.innerHTML = `
            <div class="flex flex-wrap items-center gap-2 min-w-0">
              <span class="font-semibold text-[var(--foreground)]">${ui('Author filter:', '作者筛选：')}</span>
              <span class="px-2.5 py-0.5 rounded-full font-semibold bg-[var(--card)] text-[var(--link)] border border-[var(--primary)]">${escapeHtml(state.tableAuthorFilter)}</span>
              <span class="font-mono tabular-nums text-[var(--muted-foreground)]">${isZh() ? `显示 ${baseFiltered.length} / ${totalByAuthor} 部` : `${baseFiltered.length} of ${totalByAuthor} catalog works`}</span>
              ${clearedNote ? `<span class="text-[11px] text-[var(--muted-foreground)]">· ${escapeHtml(clearedNote)}</span>` : ''}
            </div>
            <div class="flex flex-wrap items-center gap-1.5 shrink-0">
              <button type="button" id="table-back-to-lanes-btn" class="ui-btn-ghost text-xs px-2 py-1">${ui('← Author Roles', '← 作者分工')}</button>
              <button type="button" id="table-clear-author-filter-btn" class="ui-btn-secondary text-xs px-2.5 py-1">${ui('× Clear author filter', '× 清除作者筛选')}</button>
            </div>
          `;
          const backLanesBtn = authorFilterBar.querySelector('#table-back-to-lanes-btn');
          if (backLanesBtn) {
            backLanesBtn.addEventListener('click', () => {
              state.tableSubTab = 'author-lanes';
              syncAuthorsUrl(false);
              renderTable();
            });
          }
          const clrBtn = authorFilterBar.querySelector('#table-clear-author-filter-btn');
          if (clrBtn) {
            clrBtn.addEventListener('click', () => {
              state.tableAuthorFilter = null;
              state.tableAuthorFilterNotice = null;
              syncAuthorsUrl(true);
              renderTable();
            });
          }
        } else if (state.tableSeriesFilter) {
          const sLower = state.tableSeriesFilter.toLowerCase();
          const totalInSeries = BOOKS.filter(b => String(b.series || '').toLowerCase().startsWith(sLower)).length;
          authorFilterBar.classList.remove('hidden');
          authorFilterBar.innerHTML = `
            <div class="flex flex-wrap items-center gap-2 min-w-0">
              <span class="font-semibold text-[var(--foreground)]">${ui('Series filter:', '系列筛选：')}</span>
              <span class="px-2.5 py-0.5 rounded-full font-semibold bg-[var(--card)] text-[var(--link)] border border-[var(--primary)]">${escapeHtml(state.tableSeriesFilter)}</span>
              <span class="font-mono tabular-nums text-[var(--muted-foreground)]">${isZh() ? `显示 ${baseFiltered.length} / ${totalInSeries} 部接力小说` : `${baseFiltered.length} of ${totalInSeries} relay novels`}</span>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 shrink-0">
              <button type="button" id="table-clear-series-filter-btn" class="ui-btn-secondary text-xs px-2.5 py-1">${ui('× Clear series filter', '× 清除系列筛选')}</button>
            </div>
          `;
          const clrSBtn = authorFilterBar.querySelector('#table-clear-series-filter-btn');
          if (clrSBtn) {
            clrSBtn.addEventListener('click', () => {
              state.tableSeriesFilter = null;
              syncAuthorsUrl(true);
              renderTable();
            });
          }
        } else {
          authorFilterBar.classList.add('hidden');
          authorFilterBar.innerHTML = '';
        }
      }
      const gwCounts = { all: baseFiltered.length, current: 0, classic: 0, 'pre-retcon': 0, oop: 0 };
      baseFiltered.forEach(b => { gwCounts[getBookGwStatus(b)]++; });
      const gwBar = document.getElementById('table-gw-bar');
      if (gwBar) {
        gwBar.classList.toggle('hidden', !isBooks);
        gwBar.innerHTML = renderGwFilterBarHtml(gwCounts, state.tableGwFilter || 'all', 'gw-filter', 'Era & Print Status:', '纪元与再版：');
        gwBar.querySelectorAll('[data-gw-filter]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tableGwFilter = btn.dataset.gwFilter;
            renderTable();
          });
        });
      }
      const gwFiltered = state.tableGwFilter && state.tableGwFilter !== 'all'
        ? baseFiltered.filter(b => getBookGwStatus(b) === state.tableGwFilter)
        : baseFiltered;
      const curTaxEra = state.tableTaxEraFilter || 'all';
      const curTaxTier = state.tableTierFilter || 'all';
      const curGatewayOnly = Boolean(state.tableGatewayOnly);
      const matchesTax = (b, te, ti, gw) => {
        if (te !== 'all' && getBookTaxonomyEra(b) !== te) return false;
        if (ti !== 'all' && getBookTier(b) !== ti) return false;
        if (gw && !isBookGateway(b)) return false;
        return true;
      };
      const taxBar = document.getElementById('table-taxonomy-bar');
      if (taxBar) {
        taxBar.classList.toggle('hidden', !isBooks);
        // Cross-era counts use BOOKS under the same tier/gateway filters so switching 30K/40K feels seamless
        const allForEraBtn = (state.scopeMode === 'all' ? BOOKS : BOOKS.filter(b => bookMatchesScope(b)))
          .filter(b => (state.tableGwFilter && state.tableGwFilter !== 'all' ? getBookGwStatus(b) === state.tableGwFilter : true))
          .filter(b => matchesTax(b, 'all', curTaxTier, curGatewayOnly));
        const eraBtnCounts = {};
        TAXONOMY_ERAS.forEach(k => { eraBtnCounts[k] = 0; });
        allForEraBtn.forEach(b => { eraBtnCounts[getBookTaxonomyEra(b)]++; });
        const eraPoolForCounts = gwFiltered.filter(b => matchesTax(b, curTaxEra, 'all', curGatewayOnly));
        const tierBtnCounts = { all: eraPoolForCounts.length };
        TAXONOMY_TIER_ORDER.forEach(k => { tierBtnCounts[k] = 0; });
        eraPoolForCounts.forEach(b => { tierBtnCounts[getBookTier(b)]++; });
        const gwBtnCount = gwFiltered.filter(b => matchesTax(b, curTaxEra, curTaxTier, true)).length;
        const anyTaxActive = curTaxEra !== 'all' || curTaxTier !== 'all' || curGatewayOnly;
        taxBar.innerHTML = `
          <div class="tax-filter-bar" role="group" aria-label="${ui('Orthogonal era, tier, and gateway filters', '正交纪元、分级与新手安全筛选')}">
            <div class="tax-filter-group">
              <span class="tax-filter-label">${ui('Tax Era:', '分类纪元：')}</span>
              <button type="button" data-table-tax-era="all" aria-pressed="${curTaxEra === 'all'}" class="tax-filter-btn ${curTaxEra === 'all' ? 'is-active' : ''}">${ui('All', '全部')} <span class="tax-filter-cnt">${gwFiltered.filter(b => matchesTax(b, 'all', curTaxTier, curGatewayOnly)).length}</span></button>
              ${TAXONOMY_ERAS.map(k => {
                const m = TAXONOMY_ERA_META[k];
                return `<button type="button" data-table-tax-era="${k}" aria-pressed="${curTaxEra === k}" title="${escapeHtml(isZh() ? m.zhDesc : m.desc)}" class="tax-filter-btn ${curTaxEra === k ? 'is-active' : ''}">${escapeHtml(isZh() ? m.zhLabel : m.label)} <span class="tax-filter-cnt">${eraBtnCounts[k] || 0}</span></button>`;
              }).join('')}
            </div>
            <span class="hidden sm:inline-block ui-divider-v"></span>
            <div class="tax-filter-group">
              <span class="tax-filter-label">${ui('Tier:', '分级：')}</span>
              <button type="button" data-table-tax-tier="all" aria-pressed="${curTaxTier === 'all'}" class="tax-filter-btn ${curTaxTier === 'all' ? 'is-active' : ''}">${ui('All', '全部')} <span class="tax-filter-cnt">${tierBtnCounts.all}</span></button>
              ${TAXONOMY_TIER_ORDER.map(k => {
                const m = TAXONOMY_TIER_META[k];
                return `<button type="button" data-table-tax-tier="${k}" aria-pressed="${curTaxTier === k}" title="${escapeHtml(isZh() ? m.zhDesc : m.desc)}" class="tax-filter-btn ${curTaxTier === k ? 'is-active' : ''}">${escapeHtml(isZh() ? m.zhLabel : m.label)} <span class="tax-filter-cnt">${tierBtnCounts[k] || 0}</span></button>`;
              }).join('')}
            </div>
            <span class="hidden sm:inline-block ui-divider-v"></span>
            <button type="button" data-table-tax-gateway="1" aria-pressed="${curGatewayOnly}" title="${ui('Show only books that do not require prior series reading', '仅显示无需前置系列阅读即可上手的新手安全作品')}" class="tax-filter-btn is-gateway ${curGatewayOnly ? 'is-active' : ''}"><span class="tax-gateway-dot" aria-hidden="true"></span><span>${ui('Newcomer-Safe', '新手安全')}</span> <span class="tax-filter-cnt">${gwBtnCount}</span></button>
            ${anyTaxActive ? `<button type="button" id="table-tax-reset-btn" class="tax-filter-reset">${ui('Clear', '清除')}</button>` : ''}
          </div>
        `;
        taxBar.querySelectorAll('[data-table-tax-era]').forEach(btn => {
          btn.addEventListener('click', () => {
            const val = btn.dataset.tableTaxEra || 'all';
            state.tableTaxEraFilter = val;
            if ((val === '30K-Heresy' || val === '30K-Scouring') && state.eraScope !== '30k') {
              setEraScope('30k', { replace: true });
              return;
            }
            if ((val === 'M41-PreRift' || val === 'M42-Indomitus') && state.eraScope === '30k') {
              setEraScope('40k', { replace: true });
              return;
            }
            renderTable();
          });
        });
        taxBar.querySelectorAll('[data-table-tax-tier]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tableTierFilter = btn.dataset.tableTaxTier || 'all';
            renderTable();
          });
        });
        const gwToggleBtn = taxBar.querySelector('[data-table-tax-gateway]');
        if (gwToggleBtn) {
          gwToggleBtn.addEventListener('click', () => {
            state.tableGatewayOnly = !state.tableGatewayOnly;
            renderTable();
          });
        }
        const taxResetBtn = taxBar.querySelector('#table-tax-reset-btn');
        if (taxResetBtn) {
          taxResetBtn.addEventListener('click', () => {
            state.tableTaxEraFilter = 'all';
            state.tableTierFilter = 'all';
            state.tableGatewayOnly = false;
            renderTable();
          });
        }
      }
      const taxFiltered = gwFiltered.filter(b => matchesTax(b, curTaxEra, curTaxTier, curGatewayOnly));
      const pBar = document.getElementById('table-parallel-bar');
      if (pBar) {
        pBar.classList.toggle('hidden', !isBooks || state.eraScope === '30k');
        const matchesParallelFilter = (b, key) => {
          if (key === 'all') return true;
          if (key === 'm42-spine') return Boolean(M42_SPINE_STEP_MAP[b.id]);
          if (key === 'parallel-all') return Boolean(PARALLEL_ENTRY_MAP[b.id]);
          return Boolean(PARALLEL_ENTRY_MAP[b.id] && PARALLEL_ENTRY_MAP[b.id].track.id === key);
        };
        const pChoices = [
          { id: 'all', label: ui('All', '全部'), count: taxFiltered.length },
          { id: 'm42-spine', label: ui('M42 Core Spine', 'M42 核心主线'), count: taxFiltered.filter(b => matchesParallelFilter(b, 'm42-spine')).length },
          { id: 'parallel-all', label: ui('All Parallel', '全部并行支线'), count: taxFiltered.filter(b => matchesParallelFilter(b, 'parallel-all')).length },
          ...PARALLEL_TRACKS.map(tr => ({
            id: tr.id,
            label: isZh() ? tr.zhShortLabel : tr.shortLabel,
            count: taxFiltered.filter(b => matchesParallelFilter(b, tr.id)).length
          }))
        ];
        const curPF = state.tableParallelFilter || 'all';
        pBar.innerHTML = `<span class="text-[11px] font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('M42 Spine & Parallel:', 'M42 主线与并行支线：')}</span>` +
          pChoices.map(ch => `<button type="button" data-table-pfilter="${escapeHtml(ch.id)}" aria-pressed="${curPF === ch.id}" class="filter-pill text-[11px] px-2.5 py-0.5 rounded-full cursor-pointer border transition-colors ${curPF === ch.id ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--card-border)] hover:text-[var(--foreground)]'}">${escapeHtml(ch.label)} <span class="font-mono tabular-nums opacity-80">${ch.count}</span></button>`).join('');
        pBar.querySelectorAll('[data-table-pfilter]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tableParallelFilter = btn.dataset.tablePfilter;
            if (state.tableParallelFilter !== 'all' && state.tableParallelFilter !== 'm42-spine' && state.scopeMode !== 'all') {
              setShowParallelTracks(true, { skipUrl: true });
              return;
            }
            renderTable();
          });
        });
      }
      const filtered = state.tableParallelFilter && state.tableParallelFilter !== 'all'
        ? taxFiltered.filter(b => {
            if (state.tableParallelFilter === 'm42-spine') return Boolean(M42_SPINE_STEP_MAP[b.id]);
            if (state.tableParallelFilter === 'parallel-all') return Boolean(PARALLEL_ENTRY_MAP[b.id]);
            return Boolean(PARALLEL_ENTRY_MAP[b.id] && PARALLEL_ENTRY_MAP[b.id].track.id === state.tableParallelFilter);
          })
        : taxFiltered;

      filtered.sort((a, b) => {
        let va = a[state.sortKey];
        let vb = b[state.sortKey];
        if (state.sortKey === 'era') {
          va = ERA_MAP[a.era].index;
          vb = ERA_MAP[b.era].index;
        } else if (state.sortKey === 'loreRoleSort') {
          va = getBookLoreRoleSortRank(a);
          vb = getBookLoreRoleSortRank(b);
        } else if (typeof va === 'string') {
          va = va.toLowerCase();
          vb = vb.toLowerCase();
        }
        if (va < vb) return state.sortDir === 'asc' ? -1 : 1;
        if (va > vb) return state.sortDir === 'asc' ? 1 : -1;
        return a.order - b.order;
      });

      const tableEraTotal = getEraScopePoolBooks().length;
      document.getElementById('table-count-label').textContent = isZh()
        ? `共显示 ${filtered.length} / ${tableEraTotal} 条记录`
        : `Showing ${filtered.length} of ${tableEraTotal} entries`;

      // Update sort indicators & active column highlight
      document.querySelectorAll('.sort-th').forEach(th => {
        const ind = th.querySelector('.sort-ind');
        const active = th.dataset.sort === state.sortKey;
        th.style.color = active ? 'var(--foreground)' : '';
        if (active) {
          ind.textContent = state.sortDir === 'asc' ? '▲' : '▼';
          ind.style.color = 'var(--primary)';
        } else {
          ind.textContent = '';
          ind.style.color = '';
        }
      });

      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="9" class="px-4 py-8 text-center text-sm text-[var(--muted-foreground)]">${ui('No books match your current filters.', '当前筛选条件下暂无匹配书目。')}</td></tr>`;
        return;
      }

      const groupBy30kSubEra = state.eraScope === '30k' && state.sortKey === 'order' && state.sortDir === 'asc';
      if (groupBy30kSubEra) {
        const subEraOrder = { crusade: 0, early_heresy: 1, mid_heresy: 2, siege: 3, scouring: 4 };
        filtered.sort((a, b) => {
          const sa = subEraOrder[get30kSubEra(a)] ?? 99;
          const sb = subEraOrder[get30kSubEra(b)] ?? 99;
          if (sa !== sb) return sa - sb;
          return a.order - b.order;
        });
      }
      let prev30kSubEra = null;
      const subEraCountsInTable = {};
      if (groupBy30kSubEra) {
        filtered.forEach(bk => {
          const sid = get30kSubEra(bk);
          if (sid) subEraCountsInTable[sid] = (subEraCountsInTable[sid] || 0) + 1;
        });
      }
      tbody.innerHTML = filtered.map(b => {
        let subEraHeaderRow = '';
        if (groupBy30kSubEra) {
          const sid = get30kSubEra(b);
          if (sid && sid !== prev30kSubEra) {
            prev30kSubEra = sid;
            const se = tSubEra30k(THIRTY_K_SUB_ERA_MAP[sid]);
            subEraHeaderRow = `<tr class="subera-group-row"><td colspan="9"><div class="flex flex-wrap items-center justify-between gap-2"><div class="flex flex-wrap items-baseline gap-2"><span class="font-mono text-xs font-bold" style="color: var(--warning);">${escapeHtml(se.range)}</span><span class="text-xs sm:text-sm font-bold text-[var(--foreground)]">${escapeHtml(se.label)}</span><span class="text-xs text-[var(--muted-foreground)] hidden md:inline">${escapeHtml(se.desc)}</span></div><span class="font-mono text-xs tabular-nums text-[var(--muted-foreground)]">${isZh() ? `${subEraCountsInTable[sid] || 0} 部` : `${subEraCountsInTable[sid] || 0} ${(subEraCountsInTable[sid] || 0) === 1 ? 'work' : 'works'}`}</span></div></td></tr>`;
          }
        }
        const era = tEra(ERA_MAP[b.era]);
        const track = tTrack(TRACK_MAP[b.track]);
        const omnis = (BOOK_TO_OMNIS[b.id] || []).filter(o => o.bookIds.some(bid => BOOK_MAP[bid] && bookMatchesEraScope(BOOK_MAP[bid], state.eraScope, true)));
        const cues = getBookLoreCues(b);
        const selectedCls = (state.drawerOpen && !state.pinnedOmniId && state.selectedId === b.id) ? 'table-row-selected' : 'hover:bg-[var(--content)]';
        const firstOmni = omnis[0];
        const dispTitle = tBookTitle(b);
        const enSub = isZh() && dispTitle !== b.title ? `<span class="text-[11px] font-normal text-[var(--muted-foreground)]">(${escapeHtml(b.title)})</span>` : '';
        const seriesLine = `${tBookSeries(b)} · ${tFormat(getBookFormat(b))}${b.editionNote ? ' · ' + tBookField(b, 'editionNote') : ''}`;

        // Build compact Connected To relationship chips (Direct Sequel/Prequel, Omnibus, Map World, Cross-Era)
        const connChips = [];
        const tblOutSplit = getCrossEraEdgesForBook(b.id, 'out');
        const tblInSplit = getCrossEraEdgesForBook(b.id, 'in');
        const outEdge = tblOutSplit.visible.find(e => e.type === 'solid') || tblOutSplit.visible[0];
        const inEdge = !outEdge ? (tblInSplit.visible.find(e => e.type === 'solid') || tblInSplit.visible[0]) : null;
        if (outEdge && BOOK_MAP[outEdge.to]) {
          const nb = BOOK_MAP[outEdge.to];
          const isDupN = BOOKS.filter(x => x.title.toLowerCase() === nb.title.toLowerCase()).length > 1;
          const nt = tBookTitle(nb, true) + (isDupN ? ` (${nb.author.split(' ').slice(-1)[0]} '${String(nb.pubYearNum).slice(-2)})` : '');
          connChips.push(`
            <button type="button" data-table-book="${escapeHtml(nb.id)}" title="${escapeHtml(ui('Next: ', '后续：') + nt)}" class="table-conn-chip max-w-full inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--content)] text-[var(--foreground)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
              <span class="shrink-0" style="color: var(--link);">→</span>
              <span class="truncate">${escapeHtml(nt)}</span>
            </button>
          `);
        } else if (inEdge && BOOK_MAP[inEdge.from]) {
          const pb = BOOK_MAP[inEdge.from];
          const isDupP = BOOKS.filter(x => x.title.toLowerCase() === pb.title.toLowerCase()).length > 1;
          const pt = tBookTitle(pb, true) + (isDupP ? ` (${pb.author.split(' ').slice(-1)[0]} '${String(pb.pubYearNum).slice(-2)})` : '');
          connChips.push(`
            <button type="button" data-table-book="${escapeHtml(pb.id)}" title="${escapeHtml(ui('Before: ', '前置：') + pt)}" class="table-conn-chip max-w-full inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--content)] text-[var(--foreground)] border border-transparent hover:border-[var(--warning)] cursor-pointer transition-colors">
              <span class="shrink-0" style="color: var(--warning);">←</span>
              <span class="truncate">${escapeHtml(pt)}</span>
            </button>
          `);
        }
        if (firstOmni) {
          const ot = tOmniTitle(firstOmni);
          connChips.push(`
            <button type="button" data-table-omni="${escapeHtml(firstOmni.id)}" title="${escapeHtml(ot)}" class="table-omni-chip inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--content)] text-[var(--foreground)] cursor-pointer text-left border border-transparent hover:border-[var(--chart-6)] transition-colors">
              <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${firstOmni.status === 'New / Announced' ? 'var(--warning)' : 'var(--chart-6)'};"></span>
              <span>${escapeHtml(ot)}</span>
            </button>
          `);
        } else if (cues.mapLoc) {
          const wn = tLoc(cues.mapLoc, 'short');
          connChips.push(`
            <button type="button" data-table-world="${escapeHtml(cues.mapLoc.id)}" title="${escapeHtml(ui('View on Galaxy Map: ', '在星图中查看：') + tLoc(cues.mapLoc, 'name'))}" class="table-world-chip max-w-full inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--content)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
              <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${cues.mapLoc.color};"></span>
              <span class="truncate">${escapeHtml(wn)}</span>
            </button>
          `);
        }
        if (connChips.length < 2 && tblInSplit.hidden.length) {
          connChips.push(renderCrossEraLinkPillsHtml(tblInSplit.hidden, 'in'));
        } else if (connChips.length < 2 && tblOutSplit.hidden.length) {
          connChips.push(renderCrossEraLinkPillsHtml(tblOutSplit.hidden, 'out'));
        }
        const connectedCellHtml = connChips.length
          ? `<div class="flex flex-col items-start gap-1 min-w-0">${connChips.slice(0, 2).join('')}</div>`
          : `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] bg-[var(--content)] text-[var(--muted-foreground)]">${ui('Standalone', '独立单本')}</span>`;
        const mapLocId = getBookGalaxyLocId(b);
        return subEraHeaderRow + `
          <tr data-id="${b.id}" class="table-row-item cursor-pointer transition-colors ${selectedCls}">
            <td class="col-num text-right font-mono tabular-nums text-xs text-[var(--muted-foreground)]">${b.order}</td>
            <td class="col-title text-left">
              <div class="table-title-cell">
                <div class="table-book-title">
                  <span>${escapeHtml(dispTitle)}</span>
                  ${enSub ? ` ${enSub}` : ''}
                </div>
                <div class="table-book-series" title="${escapeHtml(seriesLine)}">${escapeHtml(seriesLine)}</div>
              </div>
            </td>
            <td class="col-role text-left">
              <div class="flex flex-col items-start gap-1 min-w-0">${renderPreBlBadgeHtml(b)}${renderLoreRoleBadgesHtml(b, { compact: true, max: 2 })}<div class="flex flex-wrap gap-1">${renderTaxonomyTierBadgeHtml(b, { compact: true })}${renderGatewayBadgeHtml(b, { compact: true, short: true })}</div>${renderGwBadgeHtml(getBookGwStatus(b))}${renderAudioBadgeHtml(b, { compact: true })}${(() => {
                const pt = PARALLEL_ENTRY_MAP[b.id];
                if (pt) {
                  const ab = BOOK_MAP[pt.entry.anchorBookId];
                  const tip = `${isZh() ? pt.track.zhTitle : pt.track.title} (${ui('anchored to #', '锚定于第 ')}${pt.anchorStep} ${ab ? tBookTitle(ab) : ''})`;
                  return `<span class="parallel-track-pill" style="--track-accent: ${pt.track.accent};" title="${escapeHtml(tip)}">⇢ ${escapeHtml(isZh() ? pt.track.zhShortLabel : pt.track.shortLabel)}</span>`;
                }
                const sp = M42_SPINE_STEP_MAP[b.id];
                if (sp) {
                  return `<span class="m42-spine-chip" title="${escapeHtml(ui(`M42 Core Spine · Step #${sp.step} of 8`, `M42 核心主线 · 第 ${sp.step} / 8 步`))}">M42 #${sp.step}</span>`;
                }
                return '';
              })()}</div>
            </td>
            <td class="col-author text-left text-xs sm:text-sm text-[var(--foreground)] break-words" title="${escapeHtml(b.author)}">${parseBookAuthorBuckets(b.author).map(an => `<button type="button" data-open-author="${escapeHtml(an)}" class="text-left font-medium text-[var(--link)] hover:underline cursor-pointer">${escapeHtml(an === VARIOUS_AUTHORS_BUCKET ? b.author : an)}</button>`).join(', ')}</td>
            <td class="col-pub text-right font-mono tabular-nums text-xs text-[var(--muted-foreground)] break-words">${escapeHtml(tPubYear(b.pubYear))}</td>
            <td class="col-era text-left text-xs text-[var(--muted-foreground)] break-words">
              <div class="flex flex-col items-start gap-0.5">
                <div class="flex items-center gap-1.5 flex-wrap">${renderEraBadgeHtml(b)}<span class="font-medium text-[var(--foreground)]">${escapeHtml(era.short)}</span></div>
                ${renderTaxonomyEraTextHtml(b, { compact: true })}
                <span class="font-mono tabular-nums text-[11px] text-[var(--muted-foreground)]">${escapeHtml(b.inUniverseDate)}</span>
              </div>
            </td>
            <td class="col-track text-left">
              <span class="inline-flex items-start gap-2 text-xs text-[var(--foreground)] min-w-0">
                <span class="w-2 h-2 rounded-full shrink-0 mt-1" style="background: ${track.colorVar};"></span>
                <span class="break-words min-w-0">${escapeHtml(track.name)}</span>
              </span>
            </td>
            <td class="col-connected text-left">${connectedCellHtml}</td>
            <td class="col-actions text-right relative whitespace-nowrap">
              <div class="inline-flex items-center justify-end gap-1">
                <button type="button" data-row-path="${b.id}" title="${escapeHtml(ui('Path to this book', '查看前置阅读路线'))}" aria-label="${escapeHtml(ui(`Path to ${b.title}`, `查看《${dispTitle}》前置路线`))}"
                  class="row-action-path -mt-1 inline-flex items-center justify-center px-2 h-7 rounded-md text-[11px] font-semibold bg-[var(--content)] text-[var(--link)] border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer transition-colors">
                  ${ui('Path', '路线')}
                </button>
                <button type="button" data-row-menu="${b.id}" aria-label="${escapeHtml(ui(`More actions for ${b.title}`, `更多操作：${dispTitle}`))}"
                  class="row-menu-btn -mt-1 inline-flex items-center justify-center w-8 h-8 rounded-md text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--content)] cursor-pointer">
                  ···
                </button>
              </div>
              <div class="row-menu-popover hidden" data-menu-panel="${b.id}">
                <button type="button" class="row-menu-item row-action-path-menu" data-id="${b.id}">${ui('Path to this book', '阅读前置路线')}</button>
                <button type="button" class="row-menu-item row-action-inspect" data-id="${b.id}">${ui('Inspect details', '查看详情')}</button>
                <button type="button" class="row-menu-item row-action-locate" data-id="${b.id}">${ui('Jump to Graph', '在图谱中定位')}</button>
                ${mapLocId ? `<button type="button" class="row-menu-item row-action-map" data-world="${escapeHtml(mapLocId)}">${ui('View on Map', '在星图中查看')}</button>` : ''}
                ${firstOmni ? `<button type="button" class="row-menu-item row-action-omni" data-omni="${firstOmni.id}">${ui('Pin ', '定位合集：')}${escapeHtml(tOmniTitle(firstOmni))}</button>` : ''}
              </div>
            </td>
          </tr>
        `;
      }).join('');

      tbody.querySelectorAll('.table-row-item').forEach(tr => {
        tr.addEventListener('click', () => {
          toggleBookSelection(tr.dataset.id);
        });
      });
      tbody.querySelectorAll('[data-open-author]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          openAuthorWorksPage(btn.dataset.openAuthor, { fromSub: 'books' });
        });
      });

      // Row overflow (...) menu handlers
      tbody.querySelectorAll('.row-menu-btn').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const id = btn.dataset.rowMenu;
          const panel = tbody.querySelector(`.row-menu-popover[data-menu-panel="${id}"]`);
          const wasOpen = panel && !panel.classList.contains('hidden');
          tbody.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
          if (panel && !wasOpen) panel.classList.remove('hidden');
        });
      });
      tbody.querySelectorAll('.row-action-path').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          openPathSlicer(btn.dataset.rowPath, { tab: 'table' });
        });
      });
      tbody.querySelectorAll('.row-action-path-menu').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          tbody.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
          openPathSlicer(btn.dataset.id, { tab: 'table' });
        });
      });
      tbody.querySelectorAll('.row-action-inspect').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          tbody.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
          state.selectedId = btn.dataset.id;
          state.focusedGraphId = btn.dataset.id;
          state.pinnedOmniId = null;
          openDetailDrawer();
          renderTable();
          applyHighlightClasses();
        });
      });
      tbody.querySelectorAll('.row-action-locate').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const bid = btn.dataset.id;
          tbody.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
          const expanded = ensureBookVisibleForJump(bid);
          state.selectedId = bid;
          state.focusedGraphId = bid;
          state.activePathId = null;
          state.pinnedOmniId = null;
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', book: bid, scope: expanded ? 'all' : (state.scopeMode !== 'core' ? state.scopeMode : undefined) });
          updateAllViews();
          requestAnimationFrame(() => scrollToBookInGraph(bid));
        });
      });
      tbody.querySelectorAll('.row-action-map').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          tbody.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
          navigateFromShiftJump({ view: 'map', world: btn.dataset.world });
        });
      });
      tbody.querySelectorAll('.table-conn-chip').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const bid = btn.dataset.tableBook;
          const expanded = ensureBookVisibleForJump(bid);
          if (expanded) {
            updateAllViews();
            pushAppUrl({ tab: state.activeTab, book: bid, scope: 'all' });
          }
          toggleBookSelection(bid);
        });
      });
      tbody.querySelectorAll('[data-cross-era-jump-book]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          jumpToCrossEraBook(btn.getAttribute('data-cross-era-jump-book'), btn.getAttribute('data-cross-era-jump-scope'));
        });
      });
      tbody.querySelectorAll('.table-world-chip').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          navigateFromShiftJump({ view: 'map', world: btn.dataset.tableWorld });
        });
      });
      tbody.querySelectorAll('.row-action-omni').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const oid = btn.dataset.omni;
          tbody.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
          const expanded = ensureOmniVisibleForJump(oid);
          state.pinnedOmniId = oid;
          state.selectedId = null;
          state.focusedGraphId = null;
          state.activePathId = null;
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', omni: oid, scope: expanded ? 'all' : (state.scopeMode !== 'core' ? state.scopeMode : undefined) });
          openDetailDrawer();
          updateAllViews();
          requestAnimationFrame(() => scrollToOmniInGraph(oid));
        });
      });

      // Hovering an Omnibus chip in the table highlights all related book rows; clicking jumps to Graph
      tbody.querySelectorAll('.table-omni-chip').forEach(chip => {
        chip.addEventListener('mouseenter', () => {
          const o = OMNI_MAP[chip.dataset.tableOmni];
          if (!o) return;
          const set = new Set(o.bookIds);
          tbody.querySelectorAll('.table-row-item').forEach(r => {
            if (set.has(r.dataset.id)) {
              r.style.outline = '2px solid var(--chart-6)';
              r.style.outlineOffset = '-2px';
            } else {
              r.style.opacity = '0.4';
            }
          });
        });
        chip.addEventListener('mouseleave', () => {
          tbody.querySelectorAll('.table-row-item').forEach(r => {
            r.style.outline = '';
            r.style.outlineOffset = '';
            r.style.opacity = '';
          });
        });
        chip.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const oid = chip.dataset.tableOmni;
          const expanded = ensureOmniVisibleForJump(oid);
          state.pinnedOmniId = oid;
          state.selectedId = null;
          state.focusedGraphId = null;
          state.activePathId = null;
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', omni: oid, scope: expanded ? 'all' : (state.scopeMode !== 'core' ? state.scopeMode : undefined) });
          openDetailDrawer();
          updateAllViews();
          requestAnimationFrame(() => scrollToOmniInGraph(oid));
        });
      });
    }

export { VARIOUS_AUTHORS_BUCKET, openAuthorWorksPage, parseBookAuthorBuckets, renderTable, syncAuthorsUrl };
