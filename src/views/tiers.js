import { toggleBookSelection, toggleOmniSelection } from '../components/drawer';
import { getOmniArt, getSceneArt } from '../core/art';
import { BOOKS, BOOK_MAP, EDGES, ERA_MAP, OMNIBUSES, OMNI_MAP, TIER_ENTRIES, TRACKS, TRACK_MAP } from '../core/catalog';
import { escapeHtml } from '../core/dom';
import { getFactionToken, resolveFactionSlug } from '../core/factionTokens';
import { getBookLoreCues, getBookLoreRoles, getBookSearchHaystack, isZh, renderAudioBadgeHtml, renderEraBadgeHtml, renderGatewayBadgeHtml, renderLoreRoleBadgesHtml, renderPreBlBadgeHtml, renderTaxonomyEraTextHtml, renderTaxonomyTierBadgeHtml, tBookField, tBookSeries, tBookTitle, tEra, tFormat, tOmniTitle, tPubYear, tTierDef, tTierSource, tTierWhy, tTrack, ui } from '../core/i18n';
import { state } from '../core/state';
import { getBookFormat, getBookGwStatus, getOmniGwStatus, normalizeSearchText, renderGwBadgeHtml, renderGwFilterBarHtml } from './graph';
import { getOmnibusPageTotals } from './shifts';

const TIER_DEFS = [
      {
        id: 'S',
        label: 'S',
        title: 'Masterpieces',
        subtitle: 'Universally acclaimed Black Library peaks',
        color: 'var(--warning)'
      },
      {
        id: 'A',
        label: 'A',
        title: 'Fan Favorites',
        subtitle: 'Elite craft & defining faction stories',
        color: 'var(--primary)'
      },
      {
        id: 'B',
        label: 'B',
        title: 'Highly Recommended',
        subtitle: 'Beloved genre reads & classic arcs',
        color: 'var(--chart-2)'
      },
      {
        id: 'Watch',
        label: 'NEW',
        title: 'Watchlist & New Releases',
        subtitle: 'Recent releases & announced bundles pending wider consensus',
        color: 'var(--chart-6)'
      }
    ];

function getTierEntryTrack(entry) {
      if (entry.kind === 'book' && BOOK_MAP[entry.id]) return BOOK_MAP[entry.id].track;
      if (entry.kind === 'omni' && OMNI_MAP[entry.id]) {
        const o = OMNI_MAP[entry.id];
        const firstBk = o.bookIds.map(bid => BOOK_MAP[bid]).find(Boolean);
        return firstBk ? firstBk.track : 'core';
      }
      return 'core';
    }

function getTierEntryFactionToken(entry) {
      let bk = null;
      if (entry.kind === 'book' && BOOK_MAP[entry.id]) {
        bk = BOOK_MAP[entry.id];
      } else if (entry.kind === 'omni' && OMNI_MAP[entry.id]) {
        const o = OMNI_MAP[entry.id];
        bk = o.bookIds.map(bid => BOOK_MAP[bid]).find(Boolean) || null;
      }
      const raw = bk && Array.isArray(bk.factions) && bk.factions.length ? bk.factions[0] : (bk ? bk.track : 'default');
      return getFactionToken(resolveFactionSlug(raw));
    }

function getTierEntryRealm(entry) {
      const obj = entry.kind === 'book' ? BOOK_MAP[entry.id] : OMNI_MAP[entry.id];
      if (!obj) return '40k';
      if (obj.era === 'era1' || obj.era === 'era2') return 'hh';
      if (/horus heresy|siege of terra|the scouring/i.test(obj.series || '')) return 'hh';
      return '40k';
    }

const TIER_REALM_DEFS = [
      {
        id: '40k',
        accent: 'var(--primary)',
        title: 'Warhammer 40,000',
        zhTitle: '战锤 40,000',
        tag: 'M31–M42',
        zhTag: 'M31–M42',
        desc: 'From post-Heresy & M41 standalones to Era Indomitus — no 50-book homework required.',
        zhDesc: '从大清洗后与 M41 独立佳作到不屈纪元——无需先啃50本前作。'
      },
      {
        id: 'hh',
        accent: 'var(--warning)',
        title: 'The Horus Heresy',
        zhTitle: '荷鲁斯之乱',
        tag: '30K · Civil War & Scouring',
        zhTag: '30K · 内战与清剿战争',
        desc: '10,000 years earlier: the tragedy that broke the galaxy. Primarchs clash, brothers betray brothers, and the Imperium burns.',
        zhDesc: '一万年前毁灭银河的源头悲剧：基因原体陨落、手足相残，帝国在泰拉之火中迎来暮光。'
      }
    ];

const IA_SPOTLIGHT_BOOK_IDS = ['xenos', 'malleus', 'hereticus', 'infinite-and-divine', 'assassinorum-kingmaker'];

const TIER_40K_ERAS = [
      { id: 'era3', label: 'M31–M32', zhLabel: 'M31–M32', sub: 'Scouring & Beast', zhSub: '大清洗与野兽战争' },
      { id: 'era4', label: 'Mid M41', zhLabel: 'M41 中期', sub: 'Age of Imperium', zhSub: '帝国时代' },
      { id: 'era5', label: 'Late M41', zhLabel: 'M41 晚期', sub: 'Time of Ending', zhSub: '终末时代' },
      { id: 'era6', label: 'Early M42', zhLabel: 'M42 早期', sub: 'Era Indomitus', zhSub: '不屈纪元' },
      { id: 'era7', label: 'M42+', zhLabel: 'M42+', sub: 'Dark Imperium', zhSub: '黑暗帝国' }
    ];

const TIER_40K_ERA_IDS = TIER_40K_ERAS.map(e => e.id);

function getTierEntryEra(entry) {
      const obj = entry.kind === 'book' ? BOOK_MAP[entry.id] : OMNI_MAP[entry.id];
      return obj ? obj.era : 'era5';
    }

function formatSelected40kEraTag() {
      const sel = TIER_40K_ERAS.filter(e => state.tier40kEras.has(e.id));
      if (sel.length === TIER_40K_ERAS.length) return ui('M31–M42+ · All 5 Eras', 'M31–M42+ · 全部 5 纪元');
      if (sel.length === 0) return ui('0 Eras Selected', '未选择纪元');
      if (sel.length <= 3) return sel.map(e => (isZh() ? e.zhLabel : e.label)).join(' · ');
      return isZh() ? `已选 ${sel.length} / ${TIER_40K_ERAS.length} 纪元` : `${sel.length} of ${TIER_40K_ERAS.length} Eras`;
    }

function render40kEraToggleBarHtml(eraCounts, barId) {
      const selCount = state.tier40kEras.size;
      const allOn = selCount === TIER_40K_ERAS.length;
      const m42Only = selCount === 2 && state.tier40kEras.has('era6') && state.tier40kEras.has('era7');
      return `
        <div id="${barId || 'tier-40k-era-bar'}" class="tier-era-bar" role="group" aria-label="${ui('Select or deselect Warhammer 40,000 eras', '勾选或取消勾选战锤 40,000 各纪元')}">
          <span class="text-[11px] font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('40K Eras:', '40K 纪元：')}</span>
          ${TIER_40K_ERAS.map(er => {
            const on = state.tier40kEras.has(er.id);
            const cnt = eraCounts[er.id] || 0;
            return `
              <button type="button" data-tier-40k-era="${er.id}" aria-pressed="${on}" class="tier-era-toggle-pill ${on ? 'is-on' : 'is-off'}" title="${escapeHtml(isZh() ? er.zhSub : er.sub)}">
                <span aria-hidden="true" class="text-[11px] font-bold">${on ? '✓' : '○'}</span>
                <span>${escapeHtml(isZh() ? er.zhLabel : er.label)}</span>
                <span class="font-mono text-[10.5px] tabular-nums opacity-80">${cnt}</span>
              </button>
            `;
          }).join('')}
          <span class="mx-0.5 text-[var(--card-border)]" aria-hidden="true">|</span>
          <button type="button" data-tier-40k-era-action="all" aria-pressed="${allOn}" class="tier-era-action-btn ${allOn ? 'is-active' : ''}">${ui('All', '全选')}</button>
          <button type="button" data-tier-40k-era-action="m42" aria-pressed="${m42Only}" class="tier-era-action-btn ${m42Only ? 'is-active' : ''}">${ui('M42 Only', '仅 M42')}</button>
          <button type="button" data-tier-40k-era-action="clear" aria-pressed="${selCount === 0}" class="tier-era-action-btn">${ui('Clear', '清空')}</button>
        </div>
      `;
    }

function bind40kEraToggleEvents(rootEl) {
      if (!rootEl) return;
      rootEl.querySelectorAll('[data-tier-40k-era]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-tier-40k-era');
          if (!id) return;
          if (state.tier40kEras.has(id)) state.tier40kEras.delete(id);
          else state.tier40kEras.add(id);
          syncTiersUrl(true);
          renderTierList();
        });
      });
      rootEl.querySelectorAll('[data-tier-40k-era-action]').forEach(btn => {
        btn.addEventListener('click', () => {
          const act = btn.getAttribute('data-tier-40k-era-action');
          if (act === 'all') state.tier40kEras = new Set(TIER_40K_ERA_IDS);
          else if (act === 'm42') state.tier40kEras = new Set(['era6', 'era7']);
          else if (act === 'clear') state.tier40kEras = new Set();
          syncTiersUrl(true);
          renderTierList();
        });
      });
    }

function syncTiersUrl(replace) {
      try {
        const sp = new URLSearchParams();
        sp.set('view', 'tiers');
        if (state.tierMode === 'ranked') sp.set('mode', 'ranked');
        if (state.tierRealm && state.tierRealm !== 'all') sp.set('realm', state.tierRealm);
        if (state.tier40kEras && state.tier40kEras.size < TIER_40K_ERA_IDS.length) {
          const ordered = TIER_40K_ERA_IDS.filter(id => state.tier40kEras.has(id));
          sp.set('eras', ordered.length ? ordered.join(',') : 'none');
        }
        const nextHash = '#tiers?' + sp.toString();
        if (window.location.hash === nextHash) return;
        if (replace) history.replaceState(null, '', nextHash);
        else history.pushState(null, '', nextHash);
      } catch (e) {
        try { window.location.hash = '#tiers'; } catch (e2) {}
      }
    }

function renderIaSpotlight() {
      const slot = document.getElementById('tier-ia-spotlight');
      if (!slot) return;
      const open = Boolean(state.iaGuideOpen);
      const chipsHtml = IA_SPOTLIGHT_BOOK_IDS.map(id => {
        const b = BOOK_MAP[id];
        if (!b) return '';
        const isFirst = id === 'xenos';
        return `
          <button type="button" data-ia-book="${escapeHtml(id)}" class="px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors bg-[var(--content)] text-[var(--foreground)] border border-[var(--card-border)] hover:border-[var(--warning)] inline-flex items-center gap-1.5">
            <span style="color: var(--warning);">✦</span>
            <span>${escapeHtml(tBookTitle(b, true))}</span>
            ${isFirst ? `<span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--card)]" style="color: var(--warning);">${ui('Feb 2022 · #1', '2022.2 · 首部')}</span>` : ''}
          </button>
        `;
      }).join('');

      slot.innerHTML = `
        <aside class="ia-spotlight-card space-y-3" aria-label="${ui("Black Library Illustrated & Annotated Edition Spotlight", "黑图书馆插图注释精装版专题")}">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div class="space-y-0.5 min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="ia-edition-badge">✦ ${ui("Collector's Line · Since Feb 2022", '官方典藏线 · 始于 2022年2月')}</span>
                <h3 class="text-xs sm:text-sm font-bold text-[var(--foreground)]">
                  ${ui("GW's Illustrated & Annotated Editions — Started with Eisenhorn: Xenos", 'GW 黑图书馆“插图注释精装版”系列 —— 从《艾森霍恩：异形》启航')}
                </h3>
              </div>
              ${!open ? `
                <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">
                  ${ui(
                    'Launched during Black Library Celebration (Feb 2022) for Xenos’s 20th anniversary with ~15 illustrations & Dan Abnett’s margin notes — now GW’s official stamp of an evergreen canon classic.',
                    '2022年2月“黑图书馆庆典”以《异形》20周年纪念版首发（含约15幅插画与丹·阿布内特亲笔批注），现已成为 GW 认证常青经典的旗舰收藏线。'
                  )}
                </p>
              ` : ''}
            </div>
            <button type="button" id="ia-spotlight-toggle-btn" aria-expanded="${open}" aria-controls="ia-spotlight-body" class="ui-btn-secondary text-xs shrink-0 self-start sm:self-center">
              <span>${open ? ui('Hide Origin', '收起详情') : ui('Why GW Started It & Sources', '了解缘由与出处')}</span>
              <span aria-hidden="true">${open ? '▲' : '▼'}</span>
            </button>
          </div>

          <div id="ia-spotlight-body" class="${open ? 'space-y-3 pt-3 border-t border-[var(--card-border)] text-xs text-[var(--muted-foreground)] leading-relaxed' : 'hidden'}">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div class="bg-[var(--content)] rounded-xl p-3 space-y-1.5">
                <div class="font-bold text-[var(--foreground)]">${ui('How It Started (February 2022)', '起源（2022年2月）')}</div>
                <p>
                  ${ui(
                    'Games Workshop launched Black Library’s Illustrated & Annotated Edition hardback format during Black Library Celebration 2022 (pre-order February 19, 2022), beginning with Dan Abnett’s Eisenhorn: Xenos to commemorate the 20th anniversary of the 2001 classic. The prestige hardback pairs ~15 black, white, and red interior illustrations, colored page edges, and a ribbon bookmark with Abnett’s afterword and extensive margin annotations unpacking his writing and lore choices.',
                    'Games Workshop 于 2022 年 2 月 19 日“黑图书馆庆典”预售期间正式开启插图注释精装版（Illustrated & Annotated Edition）产品线，首部作品正是为庆祝 2001 年经典问世 20 周年的《艾森霍恩：异形》。该典藏精装本收录约 15 幅黑白红三色内页插画、刷边书口、丝带书签，并附带丹·阿布内特的后记与大量亲笔页边批注，详解创作幕后与设定脉络。'
                  )}
                </p>
              </div>
              <div class="bg-[var(--content)] rounded-xl p-3 space-y-1.5">
                <div class="font-bold text-[var(--foreground)]">${ui('Why GW Expanded It — & What It Signals for Newbies', 'GW 扩充该系列的原因 —— 以及对新手的意义')}</div>
                <p>
                  ${ui(
                    'At first readers treated Xenos as a one-off anniversary curiosity, but when Malleus followed in late 2024 collectors realized it was a permanent range — sending original 2022 Xenos copies to $200–$400+ secondhand. Seeing strong demand for prestige evergreen editions, GW expanded the line (adding Print-on-Demand waves for the Eisenhorn trilogy plus modern hits like The Infinite and the Divine and Assassinorum: Kingmaker). For newcomers, any book given this edition is effectively GW’s own seal of a must-read, evergreen starter classic.',
                    '发售初期读者一度以为《异形》只是单次周年纪念品；直到 2024 年末《神锤》接棒推出，收藏圈才意识到这是一条常驻产品线，2022 年初版《异形》在二手市场一度飙升至 200–400+ 美元。看到玩家对常青经典典藏版的强烈需求后，GW 将其升级为常驻旗舰线——不仅为《艾森霍恩》三部曲开放按需印刷（PoD），更将《无尽与神圣》《刺客庭：造王者》等新锐口碑神作纳入其中。对新手而言，获得插图注释版的书目基本等于 GW 官方盖章的“必读常青经典”。'
                  )}
                </p>
              </div>
            </div>
            <div class="space-y-1.5">
              <div class="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">${ui('Inspect Featured Illustrated & Annotated Titles', '点击查看插图注释精装版代表书目')}</div>
              <div class="flex flex-wrap items-center gap-1.5">${chipsHtml}</div>
            </div>
            <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--card-border)] text-[11px]">
              <span class="font-semibold text-[var(--foreground)]">${ui('Sources:', '参考出处：')}</span>
              <a href="https://www.ozdestro.com/beardy-hammer-blog/black-library-celebration-2022-pre-orders" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">
                ${ui('Black Library Celebration 2022 Pre-orders (Feb 19, 2022)', '黑图书馆庆典 2022 预售记录（2022年2月19日）')} ↗
              </a>
              <span aria-hidden="true">·</span>
              <a href="https://www.warhammerwordforge.com/p/black-library-weekly-black-library" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">
                ${ui('The Warhammer Wordforge — Illustrated & Annotated Range & PoD', 'The Warhammer Wordforge — 插图注释精装线与 PoD 报道')} ↗
              </a>
            </div>
          </div>
        </aside>
      `;

      const tBtn = slot.querySelector('#ia-spotlight-toggle-btn');
      if (tBtn) {
        tBtn.addEventListener('click', () => {
          state.iaGuideOpen = !state.iaGuideOpen;
          renderIaSpotlight();
        });
      }
      slot.querySelectorAll('[data-ia-book]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          toggleBookSelection(btn.dataset.iaBook);
        });
      });
    }

const RANKED_BAND_META = {
      S: { rank: 1, badge: 'S · Masterpiece', zhBadge: 'S · 传世神作', color: 'var(--warning)' },
      A: { rank: 2, badge: 'A · Fan Favorite', zhBadge: 'A · 读者力荐', color: 'var(--primary)' },
      B: { rank: 3, badge: 'B · Recommended', zhBadge: 'B · 广受好评', color: 'var(--chart-2)' },
      omni: { rank: 4, badge: 'Omnibus-Acclaimed', zhBadge: '口碑合集收录', color: 'var(--chart-6)' },
      Watch: { rank: 5, badge: 'NEW · Watchlist', zhBadge: '新作观察', color: 'var(--chart-3)' },
      core: { rank: 6, badge: 'Core & Starter', zhBadge: '主线与入门', color: 'var(--link)' },
      deep: { rank: 7, badge: 'Deep Cut', zhBadge: '进阶拓展', color: 'var(--muted-foreground)' },
      preretcon: { rank: 8, badge: 'Pre-Retcon Classic', zhBadge: '旧版经典', color: 'var(--warning)' }
    };

let _rankedCache = null;

function getCompleteRankedBooks() {
      if (_rankedCache) return _rankedCache;
      const directTierByBook = new Map();
      const omniTierByOmni = new Map();
      for (let i = 0; i < TIER_ENTRIES.length; i++) {
        const te = TIER_ENTRIES[i];
        if (te.kind === 'book') directTierByBook.set(te.id, { entry: te, idx: i });
        else if (te.kind === 'omni') omniTierByOmni.set(te.id, { entry: te, idx: i });
      }
      const tierPri = { S: 1, A: 2, B: 3, Watch: 5 };
      const bestOmniByBook = new Map();
      for (const o of OMNIBUSES) {
        const ot = omniTierByOmni.get(o.id);
        if (!ot) continue;
        const p = tierPri[ot.entry.tier] || 9;
        for (const bid of o.bookIds) {
          const prev = bestOmniByBook.get(bid);
          if (!prev || p < prev.pri) bestOmniByBook.set(bid, { pri: p, omni: o, tierEntry: ot.entry });
        }
      }
      const edgeDegree = new Map();
      for (const e of EDGES) {
        edgeDegree.set(e.from, (edgeDegree.get(e.from) || 0) + 1);
        edgeDegree.set(e.to, (edgeDegree.get(e.to) || 0) + 1);
      }

      const rows = BOOKS.map(b => {
        const dt = directTierByBook.get(b.id);
        const bo = bestOmniByBook.get(b.id);
        const roles = getBookLoreRoles(b);
        const isPre = roles.includes('pre-retcon');
        const isCore = roles.includes('core');
        const isEntry = Boolean(b.entryPoint);
        const deg = edgeDegree.get(b.id) || 0;
        let band = 'deep';
        let subScore = 0;
        if (dt) {
          band = dt.entry.tier;
          subScore = dt.idx;
        } else if (bo && bo.tierEntry.tier !== 'Watch') {
          band = 'omni';
          subScore = bo.pri * 1000 - (isEntry ? 200 : 0) - (isCore ? 100 : 0) - deg * 5;
        } else if (bo && bo.tierEntry.tier === 'Watch') {
          band = 'Watch';
          subScore = 500 - (isEntry ? 50 : 0);
        } else if (isPre) {
          band = 'preretcon';
          subScore = -deg * 10;
        } else if (isCore || isEntry) {
          band = 'core';
          subScore = (isEntry && isCore ? 0 : (isEntry ? 100 : 200)) - (b.illustratedAnnotated ? 40 : 0) - deg * 5;
        } else {
          band = 'deep';
          subScore = -deg * 10 - (b.pubYearNum >= 2020 ? 30 : 0);
        }
        const realm = (b.era === 'era1' || b.era === 'era2' || /horus heresy|siege of terra|the scouring/i.test(b.series || '')) ? 'hh' : '40k';
        const isAcclaimed = band === 'S' || band === 'A' || band === 'B' || band === 'omni' || band === 'Watch';
        return {
          book: b,
          band,
          bandRank: RANKED_BAND_META[band].rank,
          subScore,
          tierEntry: dt ? dt.entry : null,
          parentOmni: bo ? bo.omni : null,
          parentOmniTier: bo ? bo.tierEntry.tier : null,
          realm,
          isAcclaimed,
          isEntry,
          isCore,
          deg
        };
      });

      rows.sort((a, b) => {
        if (a.bandRank !== b.bandRank) return a.bandRank - b.bandRank;
        if (a.subScore !== b.subScore) return a.subScore - b.subScore;
        if ((b.book.pubYearNum || 0) !== (a.book.pubYearNum || 0)) return (b.book.pubYearNum || 0) - (a.book.pubYearNum || 0);
        return a.book.order - b.book.order;
      });
      rows.forEach((r, idx) => { r.rank = idx + 1; });
      _rankedCache = rows;
      return rows;
    }

function renderRankedRowsInto(tbodyEl, countBadgeEl, visibleRows, totalPool) {
      if (!tbodyEl) return;
      if (countBadgeEl) {
        countBadgeEl.textContent = isZh()
          ? `${visibleRows.length} / ${totalPool} 部`
          : `${visibleRows.length} of ${totalPool} ranked`;
      }
      if (!visibleRows.length) {
        tbodyEl.innerHTML = `<tr><td colspan="4" class="px-4 py-8 text-center text-xs text-[var(--muted-foreground)]">${ui('No books match these filters. Try clearing search or switching Setting/Track back to All.', '当前筛选下没有匹配书目，请清空搜索或将时代/阵营切回全部。')}</td></tr>`;
        return;
      }
      const isCustomSort = state.rankedSort !== 'rank';
      tbodyEl.innerHTML = visibleRows.map((r, idx) => {
        const b = r.book;
        const bm = RANKED_BAND_META[r.band];
        const art = getSceneArt(b);
        const fTok = getFactionToken(resolveFactionSlug(Array.isArray(b.factions) && b.factions.length ? b.factions[0] : b.track));
        const isSelected = state.drawerOpen && !state.pinnedOmniId && state.selectedId === b.id;
        const cleanTitle = tBookTitle(b, true);
        const reasonHtml = r.tierEntry
          ? `<span class="text-[var(--foreground)]">${escapeHtml(tTierWhy(r.tierEntry))}</span> <span class="text-[11px] text-[var(--muted-foreground)]">(${escapeHtml(tTierSource(r.tierEntry.source))})</span>`
          : (r.parentOmni
            ? `<span class="text-[var(--foreground)]">${ui(`Collected in ${r.parentOmni.title} (${r.parentOmniTier}-Tier Omnibus)`, `收录于 ${tOmniTitle(r.parentOmni)}（${r.parentOmniTier} 级口碑合集）`)}</span> — ${escapeHtml(tBookField(b, 'loreSignificance'))}`
            : escapeHtml(tBookField(b, 'loreSignificance')));
        const bandText = isZh()
          ? (r.band === 'omni' ? `${r.parentOmniTier} 级合集收录` : bm.zhBadge)
          : (r.band === 'omni' ? `Via ${r.parentOmniTier}-Tier Omni` : bm.badge);
        return `
          <tr data-ranked-book="${escapeHtml(b.id)}" data-faction="${escapeHtml(fTok.slug)}" tabindex="0" role="button" aria-pressed="${isSelected}" class="ranked-row-btn ${isSelected ? 'is-selected' : ''}">
            <td class="px-3 py-3 align-top font-mono tabular-nums text-xs font-bold text-[var(--muted-foreground)] whitespace-nowrap w-16">
              <div class="text-[var(--foreground)]">#${isCustomSort ? idx + 1 : r.rank}</div>
              ${isCustomSort && idx + 1 !== r.rank ? `<div class="text-[10px] font-normal text-[var(--muted-foreground)] opacity-80">Tier #${r.rank}</div>` : ''}
            </td>
            <td class="px-3 py-3 align-top min-w-[220px] max-w-[320px]">
              <div class="flex items-start gap-2.5">
                ${art.src ? `<img src="${art.src}" alt="" width="44" height="32" loading="lazy" decoding="async" class="w-11 h-8 rounded-md object-cover shrink-0 border border-[var(--card-border)] mt-0.5" />` : ''}
                <div class="min-w-0 flex-1 space-y-1">
                  <div class="text-sm font-bold text-[var(--foreground)] leading-snug">${escapeHtml(cleanTitle)}</div>
                  <div class="text-xs text-[var(--muted-foreground)] truncate" title="${escapeHtml(tBookSeries(b))}">${escapeHtml(tBookSeries(b))} · ${escapeHtml(b.author)} · <span class="font-mono tabular-nums">${escapeHtml(tPubYear(String(b.pubYear).split('(')[0].trim()))}</span></div>
                  <div class="flex flex-wrap items-center gap-1.5 pt-0.5 text-[11px] text-[var(--muted-foreground)]">
                    ${renderTaxonomyTierBadgeHtml(b, { compact: true, hideStandard: true })}
                    ${renderTaxonomyEraTextHtml(b, { compact: true })}
                    ${renderGatewayBadgeHtml(b, { compact: true, short: true })}
                    ${(() => {
                      const tags = [];
                      if (b.preBlackLibrary === true) tags.push(ui('Pre-BL', '黑图书馆前'));
                      if (r.isEntry) tags.push(ui('Entry Point', '入坑起点'));
                      else if (r.isCore) tags.push(ui('Core Spine', '核心主线'));
                      if (b.audiobook === true) tags.push(ui('Audio', '有声书'));
                      if (b.illustratedAnnotated) tags.push('✦ I&A');
                      const gw = getBookGwStatus(b);
                      if (gw === 'pre-retcon') tags.push(ui('Pre-Retcon', '旧设定'));
                      return tags.length ? `<span class="ranked-meta-inline">${escapeHtml(tags.join(' · '))}</span>` : '';
                    })()}
                  </div>
                </div>
              </div>
            </td>
            <td class="px-3 py-3 align-top whitespace-nowrap">
              <div class="flex flex-col items-start gap-1">
                <span class="ranked-band-pill" style="background: color-mix(in srgb, ${bm.color} 15%, transparent); color: ${bm.color}; border-color: color-mix(in srgb, ${bm.color} 32%, transparent);">
                  ${escapeHtml(bandText)}
                </span>
                <span class="tier-faction-pill faction-token-badge">
                  <span class="faction-glyph-dot" aria-hidden="true">${fTok.glyph}</span>
                  <span>${escapeHtml(isZh() ? fTok.zhLabel : fTok.label)}</span>
                </span>
                <span class="text-[11px] text-[var(--muted-foreground)]">${escapeHtml(tEra(ERA_MAP[b.era]).short)}</span>
              </div>
            </td>
            <td class="px-3 py-3 align-top text-xs text-[var(--muted-foreground)] leading-relaxed min-w-[220px]">${reasonHtml}</td>
          </tr>
        `;
      }).join('');

      tbodyEl.querySelectorAll('[data-ranked-book]').forEach(row => {
        const open = (ev) => {
          ev.stopPropagation();
          toggleBookSelection(row.dataset.rankedBook);
        };
        row.addEventListener('click', open);
        row.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); open(ev); }
        });
      });
    }

function renderCompleteRankedCatalog(realmPillsEl, tierGwPillsEl, pillsEl, badgeEl) {
      const container = document.getElementById('tier-ranked-container');
      if (!container) return;
      const allRanked = getCompleteRankedBooks();

      const preGw = allRanked.filter(r => {
        if (state.tierBeginnerOnly && !r.isEntry) return false;
        if (state.tierAudioOnly && r.book.audiobook !== true) return false;
        if (state.tierTrack !== 'all' && r.book.track !== state.tierTrack) return false;
        return true;
      });
      const gwCounts = { all: preGw.length, current: 0, classic: 0, 'pre-retcon': 0, oop: 0 };
      preGw.forEach(r => { gwCounts[getBookGwStatus(r.book)]++; });
      if (tierGwPillsEl) {
        tierGwPillsEl.innerHTML = renderGwFilterBarHtml(gwCounts, state.tierGwFilter || 'all', 'tier-gw', 'Era & Print Status:', '纪元与再版：');
        tierGwPillsEl.querySelectorAll('[data-tier-gw]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tierGwFilter = btn.dataset.tierGw;
            renderTierList();
          });
        });
      }
      const afterGw = (state.tierGwFilter && state.tierGwFilter !== 'all')
        ? preGw.filter(r => getBookGwStatus(r.book) === state.tierGwFilter)
        : preGw;
      const ranked40kAll = afterGw.filter(r => r.realm === '40k');
      const ranked40kEraCounts = {};
      TIER_40K_ERA_IDS.forEach(id => { ranked40kEraCounts[id] = 0; });
      ranked40kAll.forEach(r => { if (ranked40kEraCounts[r.book.era] !== undefined) ranked40kEraCounts[r.book.era]++; });
      const ranked40kFiltered = ranked40kAll.filter(r => state.tier40kEras.has(r.book.era));
      const rankedHh = afterGw.filter(r => r.realm === 'hh');
      const cnt40k = ranked40kFiltered.length;
      const cnt40kTotal = ranked40kAll.length;
      const cntHh = rankedHh.length;
      const rankedAfterEra = afterGw.filter(r => r.realm !== '40k' || state.tier40kEras.has(r.book.era));

      if (realmPillsEl) {
        realmPillsEl.innerHTML = `
          <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('Setting:', '时代背景：')}</span>
          <button type="button" data-tier-realm="all" aria-pressed="${state.tierRealm === 'all'}" class="tier-realm-btn filter-pill ${state.tierRealm === 'all' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--muted-foreground)] font-medium hover:text-[var(--foreground)]'}">
            <span>${ui('Both Settings', '全部时代')}</span>
            <span class="font-mono tabular-nums opacity-80">${rankedAfterEra.length}</span>
          </button>
          <button type="button" data-tier-realm="40k" aria-pressed="${state.tierRealm === '40k'}" class="tier-realm-btn filter-pill ${state.tierRealm === '40k' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
            <span class="w-2 h-2 rounded-full shrink-0" style="background: ${state.tierRealm === '40k' ? 'var(--primary-foreground)' : 'var(--primary)'};"></span>
            <span>${ui('Warhammer 40,000', '战锤 40,000')}</span>
            <span class="font-mono tabular-nums opacity-80">${cnt40k < cnt40kTotal ? `${cnt40k}/${cnt40kTotal}` : cnt40k}</span>
          </button>
          <button type="button" data-tier-realm="hh" aria-pressed="${state.tierRealm === 'hh'}" class="tier-realm-btn filter-pill ${state.tierRealm === 'hh' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
            <span class="w-2 h-2 rounded-full shrink-0" style="background: ${state.tierRealm === 'hh' ? 'var(--primary-foreground)' : 'var(--warning)'};"></span>
            <span>${ui('Horus Heresy (30K)', '荷鲁斯之乱 (30K)')}</span>
            <span class="font-mono tabular-nums opacity-80">${cntHh}</span>
          </button>
        `;
        realmPillsEl.querySelectorAll('.tier-realm-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tierRealm = btn.dataset.tierRealm;
            syncTiersUrl(true);
            renderTierList();
          });
        });
      }

      if (pillsEl) {
        pillsEl.innerHTML = `
          <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('Track:', '阵营线：')}</span>
          <button type="button" data-tier-track="all" class="tier-track-btn filter-pill ${state.tierTrack === 'all' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--muted-foreground)] font-medium hover:text-[var(--foreground)]'}">
            ${ui('All Tracks', '全部阵营')}
          </button>
          ${TRACKS.map(t => {
            const active = state.tierTrack === t.id;
            return `
              <button type="button" data-tier-track="${t.id}" class="tier-track-btn filter-pill ${active ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
                <span class="w-2 h-2 rounded-full shrink-0" style="background: ${active ? 'var(--primary-foreground)' : t.colorVar};"></span>
                <span>${escapeHtml(tTrack(t).name)}</span>
              </button>
            `;
          }).join('')}
        `;
        pillsEl.querySelectorAll('.tier-track-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tierTrack = btn.dataset.tierTrack;
            renderTierList();
          });
        });
      }

      const pool = state.tierRealm === 'all' ? rankedAfterEra : rankedAfterEra.filter(r => r.realm === state.tierRealm);
      const cntAcclaimed = pool.filter(r => r.isAcclaimed).length;
      const cntStarter = pool.filter(r => r.isEntry).length;
      const cntAudio = pool.filter(r => r.book.audiobook === true).length;
      const cntIa = pool.filter(r => Boolean(r.book.illustratedAnnotated)).length;

      const filterAndSort = () => {
        const q = normalizeSearchText(state.rankedSearch || '');
        let out = pool.filter(r => {
          if (state.rankedBand === 'acclaimed' && !r.isAcclaimed) return false;
          if (state.rankedBand === 'starter' && !r.isEntry) return false;
          if (state.rankedBand === 'audio' && r.book.audiobook !== true) return false;
          if (state.rankedBand === 'ia' && !r.book.illustratedAnnotated) return false;
          if (q && !getBookSearchHaystack(r.book).includes(q)) return false;
          return true;
        });
        if (state.rankedSort === 'newest') {
          out = [...out].sort((a, b) => (b.book.pubYearNum || 0) - (a.book.pubYearNum || 0) || a.rank - b.rank);
        } else if (state.rankedSort === 'chrono') {
          out = [...out].sort((a, b) => a.book.order - b.book.order);
        }
        return out;
      };

      const bandButtons = [
        { id: 'all', label: ui(`All (${pool.length})`, `全部 (${pool.length})`) },
        { id: 'acclaimed', label: ui(`Acclaimed S–B + Omnibus (${cntAcclaimed})`, `口碑佳作 S–B 及合集 (${cntAcclaimed})`) },
        { id: 'starter', label: ui(`★ Safe First Reads (${cntStarter})`, `★ 零门槛入门 (${cntStarter})`) },
        { id: 'audio', label: ui(`Audio Verified (${cntAudio})`, `官方有声书 (${cntAudio})`) },
        { id: 'ia', label: ui(`✦ Illustrated & Annotated (${cntIa})`, `✦ 插图注释版 (${cntIa})`) }
      ];

      container.innerHTML = `
        <div class="ui-panel p-4 sm:p-5 space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2.5">
            <div class="space-y-0.5">
              <h3 class="text-sm sm:text-base font-bold text-[var(--foreground)]">${ui('Complete Catalog Ranked by Reader Consensus', '全目录读者口碑总榜')}</h3>
              <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">
                ${ui(
                  'Every book in our catalog ordered across transparent community consensus bands (S–B Tier picks, acclaimed omnibus inclusions, core spine milestones, and deep-cut reads).',
                  '按社区口碑分级（S–B 级精选、高口碑合集收录、核心主线里程碑与深度补完）对全目录作品透明排序。'
                )}
              </p>
            </div>
          </div>

          ${(state.tierRealm === 'all' || state.tierRealm === '40k') ? render40kEraToggleBarHtml(ranked40kEraCounts, 'tier-ranked-40k-era-bar') : ''}
          <div class="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-[var(--card-border)]">
            <div class="flex flex-wrap items-center gap-1.5">
              ${bandButtons.map(bb => `
                <button type="button" data-ranked-band="${bb.id}" aria-pressed="${state.rankedBand === bb.id}" class="filter-pill ${state.rankedBand === bb.id ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
                  ${escapeHtml(bb.label)}
                </button>
              `).join('')}
            </div>
            <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <input id="ranked-search-input" type="search" value="${escapeHtml(state.rankedSearch || '')}" placeholder="${ui('Filter ranked books…', '搜索总榜书目、作者、阵营…')}"
                class="flex-1 sm:w-56 px-3 py-1.5 rounded-lg text-xs bg-[var(--content)] text-[var(--foreground)] border border-[var(--card-border)] focus:outline-none focus:border-[var(--primary)]" />
              <select id="ranked-sort-select" aria-label="${ui('Sort complete ranked catalog', '全目录排序方式')}"
                class="px-2.5 py-1.5 rounded-lg text-xs bg-[var(--content)] text-[var(--foreground)] border border-[var(--card-border)] cursor-pointer">
                <option value="rank" ${state.rankedSort === 'rank' ? 'selected' : ''}>${ui('Sort: Curated Tier Rank', '排序：编辑口碑分级')}</option>
                <option value="newest" ${state.rankedSort === 'newest' ? 'selected' : ''}>${ui('Sort: Newest Published', '排序：最新出版')}</option>
                <option value="chrono" ${state.rankedSort === 'chrono' ? 'selected' : ''}>${ui('Sort: Chronology (M30→M42)', '排序：时间线 (M30→M42)')}</option>
              </select>
            </div>
          </div>

          <div class="w-full table-scroll-wrap custom-scroll rounded-xl border border-[var(--card-border)] overflow-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)] bg-[var(--content)] border-b border-[var(--card-border)]">
                  <th class="px-3 py-2.5 whitespace-nowrap">${ui('Rank', '排名')}</th>
                  <th class="px-3 py-2.5 whitespace-nowrap">${ui('Book, Series & Author', '书名、系列与作者')}</th>
                  <th class="px-3 py-2.5 whitespace-nowrap">${ui('Consensus Band', '口碑分级')}</th>
                  <th class="px-3 py-2.5 whitespace-nowrap">${ui('Why Readers Recommend It / Lore Role', '推荐理由 / 宇宙地位')}</th>
                </tr>
              </thead>
              <tbody id="ranked-catalog-tbody" class="divide-y divide-[var(--card-border)]"></tbody>
            </table>
          </div>
        </div>
      `;

      const tbodyEl = container.querySelector('#ranked-catalog-tbody');
      renderRankedRowsInto(tbodyEl, badgeEl, filterAndSort(), BOOKS.length);

      // IME-safe surgical search update (never destroys the <input>)
      const searchInput = container.querySelector('#ranked-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', (ev) => {
          state.rankedSearch = ev.target.value || '';
          renderRankedRowsInto(tbodyEl, badgeEl, filterAndSort(), BOOKS.length);
        });
      }
      const sortSel = container.querySelector('#ranked-sort-select');
      if (sortSel) {
        sortSel.addEventListener('change', (ev) => {
          state.rankedSort = ev.target.value || 'rank';
          renderRankedRowsInto(tbodyEl, badgeEl, filterAndSort(), BOOKS.length);
        });
      }
      bind40kEraToggleEvents(container);
      container.querySelectorAll('[data-ranked-band]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.rankedBand = btn.dataset.rankedBand;
          renderCompleteRankedCatalog(realmPillsEl, tierGwPillsEl, pillsEl, badgeEl);
        });
      });
    }

function renderTierList() {
      const rowsEl = document.getElementById('tier-rows-container');
      const realmPillsEl = document.getElementById('tier-realm-pills');
      const tierGwPillsEl = document.getElementById('tier-gw-pills');
      const pillsEl = document.getElementById('tier-track-pills');
      const badgeEl = document.getElementById('tier-count-badge');
      const begLabel = document.getElementById('tier-beginner-label');
      const audioLabel = document.getElementById('tier-audio-label');
      const audioToggle = document.getElementById('tier-audio-toggle');
      if (!rowsEl) return;

      const isRanked = state.tierMode === 'ranked';
      const rankedEl = document.getElementById('tier-ranked-container');
      const typeGrpEl = document.getElementById('tier-type-group');
      document.querySelectorAll('.tier-mode-btn').forEach(btn => {
        const active = btn.dataset.tierMode === state.tierMode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      if (typeGrpEl) typeGrpEl.classList.toggle('hidden', isRanked);
      rowsEl.classList.toggle('hidden', isRanked);
      if (rankedEl) rankedEl.classList.toggle('hidden', !isRanked);
      renderIaSpotlight();

      if (begLabel) begLabel.classList.toggle('is-checked', state.tierBeginnerOnly);
      if (audioLabel) audioLabel.classList.toggle('is-checked', Boolean(state.tierAudioOnly));
      if (audioToggle) audioToggle.checked = Boolean(state.tierAudioOnly);
      document.querySelectorAll('.tier-type-btn').forEach(btn => {
        const active = btn.dataset.tierType === state.tierType;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      if (isRanked) {
        renderCompleteRankedCatalog(realmPillsEl, tierGwPillsEl, pillsEl, badgeEl);
        return;
      }

      const preGwEntries = TIER_ENTRIES.filter(e => {
        if (e.kind === 'book' && !BOOK_MAP[e.id]) return false;
        if (e.kind === 'omni' && !OMNI_MAP[e.id]) return false;
        if (state.tierType !== 'all' && e.kind !== state.tierType) return false;
        if (state.tierBeginnerOnly && !e.beginner) return false;
        if (state.tierAudioOnly && (e.kind !== 'book' || BOOK_MAP[e.id].audiobook !== true)) return false;
        if (state.tierTrack !== 'all' && getTierEntryTrack(e) !== state.tierTrack) return false;
        return true;
      });
      const getTierEntryGw = (e) => e.kind === 'omni' ? getOmniGwStatus(OMNI_MAP[e.id]) : getBookGwStatus(BOOK_MAP[e.id]);
      const tGwCounts = { all: preGwEntries.length, current: 0, classic: 0, 'pre-retcon': 0, oop: 0 };
      preGwEntries.forEach(e => { tGwCounts[getTierEntryGw(e)]++; });
      if (tierGwPillsEl) {
        tierGwPillsEl.innerHTML = renderGwFilterBarHtml(tGwCounts, state.tierGwFilter || 'all', 'tier-gw', 'Era & Print Status:', '纪元与再版：');
        tierGwPillsEl.querySelectorAll('[data-tier-gw]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tierGwFilter = btn.dataset.tierGw;
            renderTierList();
          });
        });
      }
      const baseEntries = (state.tierGwFilter && state.tierGwFilter !== 'all')
        ? preGwEntries.filter(e => getTierEntryGw(e) === state.tierGwFilter)
        : preGwEntries;
      const base40kAll = baseEntries.filter(e => getTierEntryRealm(e) === '40k');
      const era40kCounts = {};
      TIER_40K_ERA_IDS.forEach(id => { era40kCounts[id] = 0; });
      base40kAll.forEach(e => {
        const er = getTierEntryEra(e);
        if (era40kCounts[er] !== undefined) era40kCounts[er]++;
      });
      const filtered40k = base40kAll.filter(e => state.tier40kEras.has(getTierEntryEra(e)));
      const baseHh = baseEntries.filter(e => getTierEntryRealm(e) === 'hh');
      const count40k = filtered40k.length;
      const count40kTotal = base40kAll.length;
      const countHh = baseHh.length;
      const eraFilteredEntries = baseEntries.filter(e => getTierEntryRealm(e) !== '40k' || state.tier40kEras.has(getTierEntryEra(e)));

      if (realmPillsEl) {
        realmPillsEl.innerHTML = `
          <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('Setting:', '时代背景：')}</span>
          <button type="button" data-tier-realm="all" aria-pressed="${state.tierRealm === 'all'}" class="tier-realm-btn filter-pill ${state.tierRealm === 'all' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--muted-foreground)] font-medium hover:text-[var(--foreground)]'}">
            <span>${ui('Both Settings', '全部时代')}</span>
            <span class="font-mono tabular-nums opacity-80">${eraFilteredEntries.length}</span>
          </button>
          <button type="button" data-tier-realm="40k" aria-pressed="${state.tierRealm === '40k'}" class="tier-realm-btn filter-pill ${state.tierRealm === '40k' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
            <span class="w-2 h-2 rounded-full shrink-0" style="background: ${state.tierRealm === '40k' ? 'var(--primary-foreground)' : 'var(--primary)'};"></span>
            <span>${ui('Warhammer 40,000', '战锤 40,000')}</span>
            <span class="font-mono tabular-nums opacity-80">${count40k < count40kTotal ? `${count40k}/${count40kTotal}` : count40k}</span>
          </button>
          <button type="button" data-tier-realm="hh" aria-pressed="${state.tierRealm === 'hh'}" class="tier-realm-btn filter-pill ${state.tierRealm === 'hh' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
            <span class="w-2 h-2 rounded-full shrink-0" style="background: ${state.tierRealm === 'hh' ? 'var(--primary-foreground)' : 'var(--warning)'};"></span>
            <span>${ui('Horus Heresy (30K)', '荷鲁斯之乱 (30K)')}</span>
            <span class="font-mono tabular-nums opacity-80">${countHh}</span>
          </button>
        `;
        realmPillsEl.querySelectorAll('.tier-realm-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tierRealm = btn.dataset.tierRealm;
            syncTiersUrl(true);
            renderTierList();
          });
        });
      }

      if (pillsEl) {
        pillsEl.innerHTML = `
          <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('Track:', '阵营线：')}</span>
          <button type="button" data-tier-track="all" class="tier-track-btn filter-pill ${state.tierTrack === 'all' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--muted-foreground)] font-medium hover:text-[var(--foreground)]'}">
            ${ui('All Tracks', '全部阵营')}
          </button>
          ${TRACKS.map(t => {
            const active = state.tierTrack === t.id;
            return `
              <button type="button" data-tier-track="${t.id}" class="tier-track-btn filter-pill ${active ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
                <span class="w-2 h-2 rounded-full shrink-0" style="background: ${active ? 'var(--primary-foreground)' : t.colorVar};"></span>
                <span>${escapeHtml(tTrack(t).name)}</span>
              </button>
            `;
          }).join('')}
        `;
        pillsEl.querySelectorAll('.tier-track-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tierTrack = btn.dataset.tierTrack;
            renderTierList();
          });
        });
      }

      const validEntries = state.tierRealm === 'all'
        ? eraFilteredEntries
        : eraFilteredEntries.filter(e => getTierEntryRealm(e) === state.tierRealm);
      const hasAnyPool = state.tierRealm === 'all'
        ? baseEntries.length > 0
        : (state.tierRealm === '40k' ? base40kAll.length > 0 : baseHh.length > 0);

      if (badgeEl) badgeEl.textContent = isZh() ? `${validEntries.length} 部精选` : `${validEntries.length} ${validEntries.length === 1 ? 'pick' : 'picks'}`;

      if (!hasAnyPool) {
        rowsEl.innerHTML = `<div class="ui-panel p-8 text-center text-sm text-[var(--muted-foreground)]">${ui('No tier list picks match these filters. Try switching to Both Settings / All or clearing Start Here only.', '当前筛选下没有符合条件的榜单作品，请切换回“全部时代/全部”或取消“仅看推荐入门”。')}</div>`;
        return;
      }

      const renderTierCardsRow = (rawTd, items) => {
        const td = tTierDef(rawTd);
        if (!items.length) return '';
        return `
          <div class="tier-row">
            <div class="tier-badge-col" style="background: color-mix(in srgb, ${td.color} 14%, transparent);">
              <div class="tier-badge-sticky">
                <span class="tier-letter" style="color: ${td.color};">${escapeHtml(td.label)}</span>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-[var(--foreground)] leading-tight">${escapeHtml(td.title)}</div>
                  <div class="text-xs text-[var(--muted-foreground)] leading-snug mt-0.5">${escapeHtml(td.subtitle)}</div>
                </div>
              </div>
            </div>
            <div class="flex-1 p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              ${items.map(e => {
                const isOmni = e.kind === 'omni';
                const obj = isOmni ? OMNI_MAP[e.id] : BOOK_MAP[e.id];
                const art = isOmni ? getOmniArt(obj) : getSceneArt(obj);
                const fTok = getTierEntryFactionToken(e);
                const cleanTitle = isOmni ? tOmniTitle(obj) : tBookTitle(obj, true);
                const authorStr = obj.author.includes(',') ? obj.author.split(',')[0].trim() + '+' : obj.author;
                const yearStr = tPubYear(String(obj.pubYear).split('(')[0].trim());
                const isSelected = state.drawerOpen && (isOmni ? state.pinnedOmniId === obj.id : (!state.pinnedOmniId && state.selectedId === obj.id));
                const omniPages = isOmni ? getOmnibusPageTotals(obj) : null;
                const kindPill = isOmni
                  ? `<span class="px-2 py-0.5 rounded-full text-xs font-semibold leading-tight" style="background: color-mix(in srgb, var(--chart-6) 18%, transparent); color: var(--chart-6);" title="${omniPages ? escapeHtml(ui(omniPages.noteEn, omniPages.noteZh)) : ''}">${ui(`Omnibus · ${obj.bookIds.length}w`, `合集 · ${obj.bookIds.length}部`)}${omniPages ? ` · ${escapeHtml(omniPages.label)}` : ''}</span>`
                  : `<span class="px-2 py-0.5 rounded-full text-xs font-medium leading-tight bg-[var(--card)] text-[var(--muted-foreground)]">${escapeHtml(tFormat(getBookFormat(obj)))}</span>`;
                const loreCue = isOmni
                  ? `<span class="font-mono text-[11px] text-[var(--muted-foreground)]">${escapeHtml(tEra(ERA_MAP[obj.era]).short)}</span>`
                  : (() => {
                      const c = getBookLoreCues(obj);
                      return `${renderEraBadgeHtml(obj)}${c.totalLinks ? ` <span class="font-mono text-[11px] text-[var(--link)]">→ ${c.totalLinks}</span>` : ''}`;
                    })();
                return `
                  <button type="button" data-tier-kind="${e.kind}" data-tier-id="${escapeHtml(obj.id)}" data-faction="${escapeHtml(fTok.slug)}"
                    class="tier-card ${isOmni ? 'is-omni' : ''} ${isSelected ? 'is-selected' : ''}" aria-pressed="${isSelected}">
                    <div class="flex items-start gap-2.5 w-full">
                      ${art.src ? `<img src="${art.src}" alt="" width="52" height="38" loading="lazy" decoding="async" class="w-[52px] h-[38px] rounded-lg object-cover shrink-0 border border-[var(--card-border)] mt-0.5" />` : ''}
                      <div class="min-w-0 flex-1 space-y-1">
                        <div class="flex flex-wrap items-center gap-1.5">
                          ${kindPill}
                          <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${escapeHtml(yearStr)}</span>
                          ${renderPreBlBadgeHtml(obj)}${isOmni ? (e.beginner ? `<span class="role-badge role-badge--entry">${ui('Entry Point', '入坑起点')}</span>` : '') : `${renderTaxonomyTierBadgeHtml(obj, { compact: true, hideStandard: true })}${renderTaxonomyEraTextHtml(obj, { compact: true })}${renderLoreRoleBadgesHtml(obj, { compact: true, max: 2 })}`}${renderGwBadgeHtml(getTierEntryGw(e))}${!isOmni ? renderAudioBadgeHtml(obj, { compact: true }) : ''}
                        </div>
                        <div class="text-sm font-bold text-[var(--foreground)] leading-snug line-clamp-2">${escapeHtml(cleanTitle)}</div>
                        <div class="text-xs font-medium text-[var(--secondary-foreground)] truncate">${escapeHtml(authorStr)}</div>
                      </div>
                    </div>
                    <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(tTierWhy(e))}</p>
                    <div class="mt-auto pt-2 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-1.5 text-xs">
                      <span class="inline-flex items-center gap-1.5 min-w-0">
                        <span class="tier-faction-pill faction-token-badge shrink-0">
                          <span class="faction-glyph-dot" aria-hidden="true">${fTok.glyph}</span>
                          <span>${escapeHtml(isZh() ? fTok.zhLabel : fTok.label)}</span>
                        </span>
                        <span class="text-[11px] text-[var(--muted-foreground)] truncate">${escapeHtml(tTierSource(e.source))}</span>
                      </span>
                      <span class="inline-flex items-center gap-1 shrink-0">${loreCue}</span>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      };

      const activeRealms = TIER_REALM_DEFS.filter(rd => {
        if (state.tierRealm !== 'all' && rd.id !== state.tierRealm) return false;
        if (rd.id === '40k') return base40kAll.length > 0;
        return validEntries.some(e => getTierEntryRealm(e) === rd.id);
      });
      const showJumpButtons = activeRealms.length === 2;

      rowsEl.innerHTML = activeRealms.map(rd => {
        const is40k = rd.id === '40k';
        const realmItems = validEntries.filter(e => getTierEntryRealm(e) === rd.id);
        const rowsHtml = realmItems.length
          ? TIER_DEFS.map(rawTd => renderTierCardsRow(rawTd, realmItems.filter(e => e.tier === rawTd.id))).filter(Boolean).join('')
          : `<div class="ui-panel p-6 text-center space-y-2.5">
              <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">${ui('No Warhammer 40,000 eras are currently selected. Toggle any era pill above to view picks.', '当前未勾选任何战锤 40,000 纪元。请点击上方任意纪元按钮查看榜单。')}</p>
              <button type="button" data-tier-40k-era-action="all" class="ui-btn-primary text-xs px-3 py-1.5">${ui('Select All 40K Eras', '全选 40K 纪元')}</button>
            </div>`;
        const jumpHtml = showJumpButtons
          ? (is40k
            ? `<button type="button" data-tier-jump="tier-section-hh" class="tier-realm-jump">${ui('Jump to Horus Heresy ↓', '前往荷鲁斯之乱 ↓')}</button>`
            : `<button type="button" data-tier-jump="tier-section-40k" class="tier-realm-jump">${ui('Back to 40,000 ↑', '返回 40,000 ↑')}</button>`)
          : '';
        const tagText = is40k ? formatSelected40kEraTag() : (isZh() ? rd.zhTag : rd.tag);
        const countText = is40k
          ? (realmItems.length < count40kTotal
            ? (isZh() ? `${realmItems.length} / ${count40kTotal} 部` : `${realmItems.length} / ${count40kTotal} picks`)
            : (isZh() ? `${realmItems.length} 部` : `${realmItems.length} picks`))
          : (isZh() ? `${realmItems.length} 部` : `${realmItems.length} picks`);
        return `
          <section id="tier-section-${rd.id}" class="tier-realm-section" aria-label="${escapeHtml(isZh() ? rd.zhTitle : rd.title)}">
            <div class="tier-realm-header" style="--realm-accent: ${rd.accent};">
              <div class="flex flex-wrap items-center justify-between gap-3 w-full">
                <div class="space-y-1 min-w-0 max-w-2xl">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${rd.accent};"></span>
                    <h3 class="text-base sm:text-lg font-bold text-[var(--foreground)] tracking-tight">${escapeHtml(isZh() ? rd.zhTitle : rd.title)}</h3>
                    <span class="px-2 py-0.5 rounded-full text-xs font-mono font-semibold" style="background: color-mix(in srgb, ${rd.accent} 18%, transparent); color: ${rd.accent};">${escapeHtml(tagText)}</span>
                    <span class="px-2 py-0.5 rounded-full text-xs font-mono tabular-nums bg-[var(--content)] text-[var(--muted-foreground)]">${escapeHtml(countText)}</span>
                  </div>
                  <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(isZh() ? rd.zhDesc : rd.desc)}</p>
                </div>
                ${jumpHtml}
              </div>
              ${is40k ? render40kEraToggleBarHtml(era40kCounts) : ''}
            </div>
            <div class="space-y-4">
              ${rowsHtml}
            </div>
          </section>
        `;
      }).join('');

      bind40kEraToggleEvents(rowsEl);

      rowsEl.querySelectorAll('[data-tier-jump]').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = document.getElementById(btn.dataset.tierJump);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      rowsEl.querySelectorAll('[data-tier-id]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          if (btn.dataset.tierKind === 'omni') toggleOmniSelection(btn.dataset.tierId);
          else toggleBookSelection(btn.dataset.tierId);
        });
      });
    }

export { renderTierList, syncTiersUrl };
