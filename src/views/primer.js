import { openDetailDrawer, renderInspector, resetDrawerKey, scrollToBookInGraph, syncDrawerDom } from '../components/drawer';
import { BOOKS, BOOK_MAP, M42_CORE_SPINE, M42_SPINE_STEP_MAP, OMNI_MAP, PARALLEL_BY_ANCHOR, PARALLEL_ENTRY_MAP, PARALLEL_TRACKS, READING_PATHS } from '../core/catalog';
import { escapeHtml, pulseElement } from '../core/dom';
import { getFactionToken, resolveFactionSlug } from '../core/factionTokens';
import { TAXONOMY_ERAS, TAXONOMY_ERA_META, TAXONOMY_TIER_META, TAXONOMY_TIER_ORDER, THIRTY_K_SUB_ERAS, ensureBookVisibleForJump, get30kSubEra, getAudioTooltipText, getBookTaxonomyEra, getBookTier, is30kPrequelBook, isBookGateway, isZh, renderAudioBadgeHtml, renderAudioIconOnlyHtml, renderLoreRoleBadgesHtml, renderTaxonomyTierBadgeHtml, setEraScope, syncEraSelectOptions, tBookTitle, tPath, tPubYear, tSubEra30k, ui } from '../core/i18n';
import { navigateToGraphSelection, openPathSlicer, pushAppUrl, recordNavOrigin } from '../core/nav';
import { switchTab, updateAllViews } from '../core/shell';
import { ALL_FORMATS, state } from '../core/state';
import { syncAuthorsUrl } from './table';

function setShowParallelTracks(enabled, opts) {
      const o = opts || {};
      const next = Boolean(enabled);
      state.showParallelTracks = next;
      if (next && state.scopeMode !== 'all') {
        state.scopeMode = 'all';
        state.autoExpandedNotice = null;
      } else if (!next && state.scopeMode === 'all') {
        state.scopeMode = 'core';
        state.autoExpandedNotice = null;
      }
      const pLegBtn = document.getElementById('toggle-parallel-link-btn');
      if (pLegBtn) {
        pLegBtn.classList.toggle('is-off', !state.showParallelTracks);
        pLegBtn.setAttribute('aria-pressed', String(state.showParallelTracks));
      }
      if (!o.skipUrl) {
        pushAppUrl({
          tab: state.activeTab,
          eraScope: state.eraScope,
          era: state.era !== 'all' ? state.era : undefined,
          faction: state.activeFactionGuideId || undefined,
          scope: state.scopeMode !== 'core' ? state.scopeMode : undefined
        }, true);
      }
      updateAllViews();
    }

const toPrimerMeta = (rawKey, enOverride, zhOverride) => {
      const tk = getFactionToken(rawKey);
      return { slug: tk.slug, color: tk.base, ink: tk.ink, en: enOverride || tk.label, zh: zhOverride || tk.zhLabel, glyph: tk.glyph };
    };

const M42_FACTION_META = {
      custodes:      toPrimerMeta('custodes-terra'),
      inquisition:   toPrimerMeta('inquisition'),
      'death-guard': toPrimerMeta('death-guard'),
      navy:          toPrimerMeta('imperial-navy'),
      'blood-angels':toPrimerMeta('blood-angels'),
      ultramarines:  toPrimerMeta('ultramarines'),
      mechanicus:    toPrimerMeta('adeptus-mechanicus'),
      spears:        toPrimerMeta('emperors-spears'),
      'dark-angels': toPrimerMeta('dark-angels'),
      necrons:       toPrimerMeta('necrons'),
      tyranids:      toPrimerMeta('tyranids'),
      chaos:         toPrimerMeta('black-legion', 'Chaos / Renegades', '混沌 / 叛军'),
      guard:         toPrimerMeta('astra-militarum'),
      aeldari:       toPrimerMeta('aeldari'),
      orks:          toPrimerMeta('orks'),
      tau:           toPrimerMeta('tau-empire'),
      templars:      toPrimerMeta('black-templars'),
      sisters:       toPrimerMeta('adepta-sororitas'),
      default:       toPrimerMeta('default')
    };

function getBookFactionColorMeta(bk) {
      if (!bk) return M42_FACTION_META.default;
      const matchFactionStr = (s) => {
        if (!s) return null;
        if (/custodes|high lords|sisters of silence/.test(s)) return M42_FACTION_META.custodes;
        if (/inquisition/.test(s)) return M42_FACTION_META.inquisition;
        if (/death guard|nurgle/.test(s)) return M42_FACTION_META['death-guard'];
        if (/imperial navy/.test(s)) return M42_FACTION_META.navy;
        if (/blood angels|flesh tearers/.test(s)) return M42_FACTION_META['blood-angels'];
        if (/black templars/.test(s)) return M42_FACTION_META.templars;
        if (/dark angels|fallen/.test(s)) return M42_FACTION_META['dark-angels'];
        if (/ultramarines|primaris marines/.test(s)) return M42_FACTION_META.ultramarines;
        if (/mechanicus|mechanicum/.test(s)) return M42_FACTION_META.mechanicus;
        if (/emperor's spears/.test(s)) return M42_FACTION_META.spears;
        if (/necron/.test(s)) return M42_FACTION_META.necrons;
        if (/tyranid|genestealer/.test(s)) return M42_FACTION_META.tyranids;
        if (/aeldari|drukhari|ynnari|harlequin/.test(s)) return M42_FACTION_META.aeldari;
        if (/\bork/.test(s)) return M42_FACTION_META.orks;
        if (/t'au/.test(s)) return M42_FACTION_META.tau;
        if (/sororitas|sisters of battle/.test(s)) return M42_FACTION_META.sisters;
        if (/astra militarum|cadian|krieg|tanith|valhallan/.test(s)) return M42_FACTION_META.guard;
        if (/chaos|night lords|black legion|word bearers|thousand sons|world eaters|iron warriors|emperor's children|alpha legion|red corsairs/.test(s)) return M42_FACTION_META.chaos;
        return null;
      };
      const list = Array.isArray(bk.factions) ? bk.factions : [];
      for (let i = 0; i < list.length; i++) {
        const hit = matchFactionStr(String(list[i] || '').toLowerCase());
        if (hit) return hit;
      }
      return M42_FACTION_META.default;
    }

const M42_AUTHOR_ARCS = [
      {
        id: 'chris-wraight',
        author: 'Chris Wraight',
        title: 'Part 1 · Sanctus Decay & Institutions',
        zhTitle: '第一部分 · 帝国圣域衰朽与机构权谋',
        subtitle: 'Holy Terra, Golden Throne conspiracies, the Great Rift opening, and the Death Guard mirror.',
        zhSubtitle: '神圣泰拉、黄金王座阴谋、大裂隙开启与死亡守卫镜像视角。',
        lanes: [
          {
            factionKey: 'custodes',
            arcLabel: 'Watchers of the Throne',
            zhArcLabel: '《王座守望者》双部曲',
            timing: 'Cadia Falls → Indomitus Launch',
            zhTiming: '卡迪亚陨落 → 远征启航',
            bookIds: ['emperors-legion', 'regents-shadow']
          },
          {
            factionKey: 'inquisition',
            arcLabel: 'Vaults of Terra (Same-Author Trilogy)',
            zhArcLabel: '《泰拉地库》同作者三部曲',
            timing: 'Concurrent w/ Watchers of the Throne',
            zhTiming: '与《王座守望者》并行',
            bookIds: ['carrion-throne', 'hollow-dark-city', 'the-dark-city']
          },
          {
            factionKey: 'death-guard',
            arcLabel: 'Lords of Silence Duology · Great Rift → M42 Sequel',
            zhArcLabel: '《寂静领主》双部曲 · 大裂隙 → 2026 续作',
            timing: 'Great Rift → New 2026 Sequel',
            zhTiming: '大裂隙 → 2026 直接续作',
            bookIds: ['lords-of-silence', 'realm-of-silence'],
            hasDirectSequel: true
          },
          {
            factionKey: 'navy',
            arcLabel: 'Optional Standalone (Same Author)',
            zhArcLabel: '同作者可选独立篇',
            timing: 'Indomitus Fleet Gothic Horror',
            zhTiming: '不屈远征舰队哥特恐怖',
            bookIds: ['sea-of-souls']
          }
        ]
      },
      {
        id: 'guy-haley',
        author: 'Guy Haley',
        title: 'Part 2 · Sanctus Macro-Crusade & Primarch Return',
        zhTitle: '第二部分 · 宏大远征、瘟疫战争与原体归来',
        subtitle: 'One continuous macro-plot author from Dante & Baal through Guilliman, Plague War, and Belisarius Cawl.',
        zhSubtitle: '单一主线作者连贯串联但丁与巴尔、基里曼、瘟疫战争与考尔。',
        lanes: [
          {
            factionKey: 'blood-angels',
            arcLabel: 'Lords of Blood Trilogy',
            zhArcLabel: '《鲜血领主》三部曲',
            timing: 'Imperium Nihilus Front',
            zhTiming: '暗黑帝国前线',
            bookIds: ['dante', 'devastation-of-baal', 'darkness-in-the-blood']
          },
          {
            factionKey: 'ultramarines',
            arcLabel: 'Dawn of Fire Key Picks → Dark Imperium Trilogy',
            zhArcLabel: '《烈焰黎明》精选 → 《黑暗帝国》三部曲',
            timing: 'Indomitus Crusade → Plague War',
            zhTiming: '不屈远征 → 瘟疫战争',
            bookIds: ['avenging-son', 'throne-of-light', 'the-silent-king-novel', 'dark-imperium', 'plague-war', 'godblight']
          },
          {
            factionKey: 'mechanicus',
            arcLabel: 'Belisarius Cawl Arc (The Great Work → Genefather → Archmagos)',
            zhArcLabel: '贝利撒留·考尔三部曲（伟大工程 → 基因之父 → 大贤者）',
            timing: 'Parallel to & after Dark Imperium · Silent King not required',
            zhTiming: '与《黑暗帝国》并行并承接其后 · 无需先读《寂静王》',
            bookIds: ['cawl-great-work', 'genefather', 'archmagos']
          }
        ]
      },
      {
        id: 'mike-brooks',
        author: 'Mike Brooks',
        title: 'Part 3 · Nihilus, Chaos Renegades & Xenos',
        zhTitle: '第三部分 · 暗黑帝国、混沌叛军与异形全景',
        subtitle: 'The sole Black Library author writing across all three non-Sanctus poles of M42: Lion El’Jonson, Chaos renegades, Orks, and Drukhari.',
        zhSubtitle: '唯一同时横跨 M42 三大非圣域阵营的作者：暗黑帝国狮王回归、混沌叛军、欧克蛮人与暗黑灵族。',
        lanes: [
          {
            factionKey: 'dark-angels',
            arcLabel: 'Imperium Nihilus / Loyalist Return',
            zhArcLabel: '暗黑帝国 / 忠诚原体归来',
            timing: 'Bridges into Dark Imperium Primarch axis',
            zhTiming: '直连《黑暗帝国》原体主轴',
            bookIds: ['lion-son-of-forest']
          },
          {
            factionKey: 'chaos',
            arcLabel: 'Chaos / Renegades — Red Corsairs & Alpha Legion',
            zhArcLabel: '混沌 / 叛军 —— 猩红海盗与阿尔法军团',
            timing: 'Mirrors Lords of Silence & Imperial fracturing',
            zhTiming: '呼应《寂静领主》与帝国裂解',
            bookIds: ['huron-blackheart-maelstrom', 'renegades-harrowmaster', 'ghost-legion']
          },
          {
            factionKey: 'orks',
            arcLabel: 'Ufthak Blackhawk & The Green Tide',
            zhArcLabel: '乌夫塔克与绿潮系列',
            timing: 'Xenos counterweight · Momentum & humor',
            zhTiming: '异形制衡线 · 节奏爽快幽默',
            bookIds: ['brutal-kunnin', 'warboss', 'da-big-dakka']
          },
          {
            factionKey: 'aeldari',
            arcLabel: 'Drukhari / Commorragh',
            zhArcLabel: '暗黑灵族 / 科摩罗',
            timing: 'Pairs with Da Big Dakka · Xenos counterweight',
            zhTiming: '联动《更大的达卡》 · 异形制衡线',
            bookIds: ['lelith-hesperax-queen-of-knives']
          }
        ]
      }
    ];

function buildSpineFilterPanel(cfg) {
      const panel = document.createElement('div');
      panel.className = 'm42-spine-filter-panel';
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-label', cfg.ariaLabel);

      const makeBtn = (item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'm42-faction-pill m42-faction-btn';
        if (item.factionSlug) btn.setAttribute('data-faction', item.factionSlug);
        if (item.active) btn.classList.add('is-active');
        if (item.dimmed) btn.classList.add('is-dimmed');
        if (item.parallelOnly) btn.classList.add('m42-faction-btn--parallel');
        btn.setAttribute('aria-pressed', String(Boolean(item.active)));
        if (item.dataAttr && item.id) btn.setAttribute(item.dataAttr, item.id);
        if (item.title) btn.title = item.title;
        if (item.dot) {
          const dot = document.createElement('span');
          dot.className = 'faction-glyph-dot';
          dot.setAttribute('aria-hidden', 'true');
          dot.textContent = item.glyph || '●';
          btn.appendChild(dot);
        }
        const label = document.createElement('span');
        label.textContent = item.label;
        btn.appendChild(label);
        if (item.countText !== undefined && item.countText !== null && item.countText !== '') {
          const cnt = document.createElement('span');
          cnt.className = 'm42-faction-count';
          cnt.textContent = String(item.countText);
          btn.appendChild(cnt);
        }
        btn.addEventListener('click', item.onClick);
        return btn;
      };

      // Row 1: Camp quick filters + live match status + Reset
      const topRow = document.createElement('div');
      topRow.className = 'm42-spine-filter-row m42-spine-filter-row--spaced';
      const campGroup = document.createElement('div');
      campGroup.className = 'm42-spine-filter-row';
      campGroup.setAttribute('role', 'group');
      campGroup.setAttribute('aria-label', cfg.campAriaLabel);
      const campLbl = document.createElement('span');
      campLbl.className = 'm42-spine-filter-label';
      campLbl.textContent = cfg.campLabel;
      campGroup.appendChild(campLbl);
      cfg.campItems.forEach(item => campGroup.appendChild(makeBtn(item)));
      topRow.appendChild(campGroup);

      const meta = document.createElement('div');
      meta.className = 'm42-spine-filter-meta';
      const status = document.createElement('span');
      status.className = 'font-mono tabular-nums';
      status.setAttribute('aria-live', 'polite');
      status.textContent = cfg.statusText;
      meta.appendChild(status);
      if (cfg.hasActiveFilter && cfg.onReset) {
        const rst = document.createElement('button');
        rst.type = 'button';
        rst.className = 'ui-btn-ghost text-[11px] px-2 py-0.5';
        rst.textContent = ui('Reset filters', '重置筛选');
        rst.addEventListener('click', cfg.onReset);
        meta.appendChild(rst);
      }
      topRow.appendChild(meta);
      panel.appendChild(topRow);

      // Row 2: All individual faction chips (zero collapse/truncation)
      const facRow = document.createElement('div');
      facRow.className = 'm42-spine-filter-row';
      facRow.setAttribute('role', 'group');
      facRow.setAttribute('aria-label', cfg.factionAriaLabel);
      const facLbl = document.createElement('span');
      facLbl.className = 'm42-spine-filter-label';
      facLbl.textContent = cfg.factionLabel;
      facRow.appendChild(facLbl);
      cfg.factionItems.forEach(item => facRow.appendChild(makeBtn(item)));
      panel.appendChild(facRow);

      // Optional Row 3: Parallel Track category chips when Core Spine Only is OFF
      if (cfg.parallelItems && cfg.parallelItems.length) {
        const parRow = document.createElement('div');
        parRow.className = 'm42-spine-filter-row pt-1 border-t border-[var(--card-border)]';
        parRow.setAttribute('role', 'group');
        parRow.setAttribute('aria-label', cfg.parallelAriaLabel);
        const parLbl = document.createElement('span');
        parLbl.className = 'm42-spine-filter-label';
        parLbl.textContent = cfg.parallelLabel;
        parRow.appendChild(parLbl);
        cfg.parallelItems.forEach(item => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'm42-ptrack-btn';
          if (item.factionSlug) btn.setAttribute('data-faction', item.factionSlug);
          if (item.active) btn.classList.add('is-active');
          btn.setAttribute('aria-pressed', String(Boolean(item.active)));
          btn.setAttribute('data-primer-pcat', item.id);
          const dot = document.createElement('span');
          dot.className = 'faction-glyph-dot';
          dot.setAttribute('aria-hidden', 'true');
          dot.textContent = item.glyph || '●';
          const lbl = document.createElement('span');
          lbl.textContent = item.label;
          const cnt = document.createElement('span');
          cnt.className = 'm42-faction-count';
          cnt.textContent = String(item.count);
          btn.appendChild(dot);
          btn.appendChild(lbl);
          btn.appendChild(cnt);
          btn.addEventListener('click', item.onClick);
          parRow.appendChild(btn);
        });
        panel.appendChild(parRow);
      }

      return panel;
    }

function renderM42CoreSpineSection() {
      const root = document.getElementById('m42-spine-parallel-section');
      if (!root) return;

      // Single unified card-block template shared by BOTH 40K M42 and 30K Prequel Era
      const renderUnifiedSpineBlocksHtml = (blocks, opts) => {
        const o = opts || {};
        const cardPrefix = o.cardPrefix || 'm42-card-';
        const activeFac = o.activeFaction || 'all';
        const activeEv = o.activeEvent || 'all';
        const seenAnchors = new Set();
        return blocks.map(block => {
          const items = block.items.filter(it => Boolean(it.book));
          const anyLit = activeFac === 'all' || items.some(it => it.fk === activeFac);
          return `
            <div class="m42-author-block space-y-2.5 ${anyLit ? '' : 'm42-is-dimmed'}">
              <div class="flex flex-wrap items-start justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
                <div class="space-y-0.5">
                  <div class="flex flex-wrap items-center gap-2">
                    <h3 class="text-sm sm:text-base font-bold text-[var(--foreground)]">${escapeHtml(block.title)}</h3>
                    <span class="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[var(--card)] text-[var(--foreground)] border border-[var(--card-border)]">${escapeHtml(block.meta)} · ${items.length}</span>
                  </div>
                  <p class="text-xs text-[var(--muted-foreground)]">${escapeHtml(block.subtitle)}</p>
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                ${items.map((it, idx) => {
                  const bk = it.book;
                  const fm = it.fm;
                  const lit = (activeFac === 'all' || activeFac === it.fk) && (activeEv === 'all' || activeEv === it.ev);
                  const isSel = state.drawerOpen && !state.pinnedOmniId && state.selectedId === bk.id;
                  const anchorAttr = !seenAnchors.has(it.fk) ? (seenAnchors.add(it.fk), `data-faction-anchor="${escapeHtml(it.fk)}"`) : '';
                  const badgeHtml = it.badge
                    ? `<span class="px-1.5 py-0 rounded text-[10px] font-mono font-semibold shrink-0" style="background: color-mix(in srgb, ${it.badgeColor || fm.color} 18%, transparent); color: var(--foreground);">${escapeHtml(it.badge)}</span>`
                    : '';
                  return `
                    <div id="${escapeHtml(cardPrefix + bk.id)}" ${anchorAttr} class="m42-author-book-card ${lit ? '' : 'm42-is-dimmed'} ${isSel ? 'ring-2' : ''}" style="--faction-accent: ${fm.color}; ${isSel ? `box-shadow: 0 0 0 2px ${fm.color};` : ''}">
                      <div class="flex items-start justify-between gap-2">
                        <button type="button" data-m42-inspect="${escapeHtml(bk.id)}" class="text-left text-xs font-bold text-[var(--foreground)] hover:text-[var(--link)] leading-snug cursor-pointer">
                          <span class="inline-flex items-center justify-center w-4 h-4 rounded-full text-[10px] font-mono font-extrabold mr-1 align-middle" style="background: ${fm.color}; color: ${fm.ink};">${idx + 1}</span>
                          ${escapeHtml(tBookTitle(bk))}
                        </button>
                        <span class="text-[10.5px] font-mono tabular-nums text-[var(--muted-foreground)] shrink-0">${escapeHtml(tPubYear(bk.pubYear))}</span>
                      </div>
                      <div class="flex flex-wrap items-center gap-1.5 text-[10.5px] text-[var(--muted-foreground)]">
                        <span class="inline-flex items-center gap-1 font-medium text-[var(--secondary-foreground)]"><span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${fm.color};"></span>${escapeHtml(isZh() ? fm.zh : fm.en)}</span>
                        ${it.shortTag ? `<span>·</span><span class="font-mono">${escapeHtml(it.shortTag)}</span>` : ''}
                        ${badgeHtml}
                      </div>
                      <div class="flex flex-wrap items-center gap-1.5 text-[10.5px] text-[var(--muted-foreground)]">
                        <span class="font-medium">${escapeHtml(bk.author)}</span>
                        <span>·</span>
                        <span class="font-mono">${escapeHtml(bk.inUniverseDate)}</span>
                        <button type="button" data-m42-graph="${escapeHtml(bk.id)}" class="ml-auto font-semibold text-[var(--link)] hover:underline cursor-pointer">${ui('Timeline →', '时间线 →')}</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('');
      };

      // Dedicated 30K Prequel Era (M30–M31) Event-First Pillar Dashboard (mirrors 40K M42 view!)
      if (state.eraScope === '30k') {
        const total30k = BOOKS.filter(is30kPrequelBook).length;
        const subCounts = {};
        THIRTY_K_SUB_ERAS.forEach(s => { subCounts[s.id] = 0; });
        BOOKS.filter(is30kPrequelBook).forEach(b => {
          const sid = get30kSubEra(b);
          if (sid && subCounts[sid] !== undefined) subCounts[sid]++;
        });

        const viewMode30k = state.primer30kMode === 'phases' ? 'phases' : 'spine';
        const activeEv30k = state.primer30kEvent || 'all';
        const activeCamp30k = state.primer30kCamp || 'all';
        const activeFac30k = state.primer30kFaction || 'all';

        const F30K = {
          emperor:      toPrimerMeta('custodes-terra', 'Emperor / Custodes', '帝皇 / 禁军'),
          horus:        toPrimerMeta('sons-of-horus'),
          fists:        toPrimerMeta('imperial-fists'),
          ultramarines: toPrimerMeta('ultramarines'),
          'blood-angels':toPrimerMeta('blood-angels'),
          'white-scars':toPrimerMeta('white-scars'),
          wolves:       toPrimerMeta('space-wolves'),
          tsons:        toPrimerMeta('thousand-sons'),
          traitors:     toPrimerMeta('word-bearers'),
          'death-guard':toPrimerMeta('death-guard'),
          ec:           toPrimerMeta('emperors-children')
        };

        const pillars30k = [
          { id: 'crusade',      num: '1', label: ui('Late Great Crusade', '大远征末期'), date: '~M30 – 004.M31', color: '#D97706', x: 12,  w: 188 },
          { id: 'early_heresy', num: '2', label: ui('The Betrayal', '背叛开端'),         date: '005 – 006.M31',  color: '#DC2626', x: 208, w: 188 },
          { id: 'mid_heresy',   num: '3', label: ui('Mid-Heresy War', '中期内战'),       date: '~007 – 013.M31', color: '#7C3AED', x: 404, w: 188 },
          { id: 'siege',        num: '4', label: ui('Siege of Terra', '泰拉围城'),       date: '014.M31',        color: '#E11D48', x: 600, w: 188 },
          { id: 'scouring',     num: '5', label: ui('The Scouring', '大清洗'),           date: '014.M31+',       color: '#2563EB', x: 796, w: 188 }
        ];
        const px = (i) => pillars30k[i].x + pillars30k[i].w / 2;

        // 26 flagship 30K works strictly contained in ONE pillar (w=176 inside 188px pillars, earliest top -> latest bottom)
        const nodes30k = [
          // Row 1: Opening & Loyalist Spine (Abnett / McNeill / Counter)
          { id: 'horus-rising',               row: 1, col: 'crusade',      label: 'Horus Rising',        sub: 'HH #1 · ~000–004.M31', x: px(0), y: 116, w: 176, fk: 'horus' },
          { id: 'thousand-sons',              row: 1, col: 'crusade',      label: 'A Thousand Sons',     sub: 'HH #12 · 000–004.M31', x: px(0), y: 170, w: 176, fk: 'tsons' },
          { id: 'prospero-burns',             row: 1, col: 'crusade',      label: 'Prospero Burns',      sub: 'HH #15 · 004.M31',     x: px(0), y: 224, w: 176, fk: 'wolves' },
          { id: 'false-gods',                 row: 1, col: 'early_heresy', label: 'False Gods',          sub: 'HH #2 · 004–005.M31',  x: px(1), y: 116, w: 176, fk: 'horus' },
          { id: 'galaxy-in-flames',           row: 1, col: 'early_heresy', label: 'Galaxy in Flames',    sub: 'HH #3 · 005.M31',      x: px(1), y: 170, w: 176, fk: 'horus' },
          { id: 'fulgrim',                    row: 1, col: 'early_heresy', label: 'Fulgrim',             sub: 'HH #5 · 005–006.M31',  x: px(1), y: 224, w: 176, fk: 'ec' },
          { id: 'know-no-fear',               row: 1, col: 'mid_heresy',   label: 'Know No Fear',        sub: 'HH #19 · 007.M31',     x: px(2), y: 116, w: 176, fk: 'ultramarines' },
          { id: 'hh-the-unremembered-empire', row: 1, col: 'mid_heresy',   label: 'Unremembered Empire', sub: 'HH #27 · 008.M31',     x: px(2), y: 170, w: 176, fk: 'ultramarines' },
          { id: 'hh-vengeful-spirit',         row: 1, col: 'mid_heresy',   label: 'Vengeful Spirit',     sub: 'HH #29 · 009.M31',     x: px(2), y: 224, w: 176, fk: 'horus' },
          { id: 'saturnine',                  row: 1, col: 'siege',        label: 'Saturnine',           sub: 'SoT #4 · 014.M31',     x: px(3), y: 116, w: 176, fk: 'fists' },
          { id: 'end-and-the-death',          row: 1, col: 'siege',        label: 'End & the Death',     sub: 'SoT #8 · Vols I–III',  x: px(3), y: 170, w: 176, fk: 'emperor' },

          // Row 2: Traitor Fall & Webway (ADB / Swallow)
          { id: 'first-heretic',              row: 2, col: 'crusade',      label: 'The First Heretic',   sub: 'HH #14 · 963.M30+',    x: px(0), y: 316, w: 176, fk: 'traitors' },
          { id: 'flight-eisenstein',          row: 2, col: 'early_heresy', label: 'Flight of Eisenstein',sub: 'HH #4 · 005.M31',      x: px(1), y: 316, w: 176, fk: 'death-guard' },
          { id: 'betrayer',                   row: 2, col: 'mid_heresy',   label: 'Betrayer',            sub: 'HH #24 · 007–008.M31', x: px(2), y: 316, w: 176, fk: 'traitors' },
          { id: 'master-of-mankind',          row: 2, col: 'mid_heresy',   label: 'Master of Mankind',   sub: 'HH #41 · ~009–013.M31',x: px(2), y: 370, w: 176, fk: 'emperor' },
          { id: 'the-buried-dagger',          row: 2, col: 'mid_heresy',   label: 'Buried Dagger',       sub: 'HH #54 · 013–014.M31', x: px(2), y: 424, w: 176, fk: 'death-guard' },
          { id: 'echoes-of-eternity',         row: 2, col: 'siege',        label: 'Echoes of Eternity',  sub: 'SoT #7 · 014.M31',     x: px(3), y: 316, w: 176, fk: 'blood-angels' },
          { id: 'era-of-ruin',                row: 2, col: 'siege',        label: 'Era of Ruin',         sub: 'SoT Anthology · 2025', x: px(3), y: 370, w: 176, fk: 'fists' },

          // Row 3: Terra, Siege & Scouring (Wraight / French)
          { id: 'valdor',                     row: 3, col: 'crusade',      label: 'Valdor',              sub: 'Birth · ~798.M30',     x: px(0), y: 516, w: 176, fk: 'emperor' },
          { id: 'dropsite-massacre',          row: 3, col: 'early_heresy', label: 'Dropsite Massacre',   sub: 'Event · 006.M31',      x: px(1), y: 516, w: 176, fk: 'horus' },
          { id: 'hh-praetorian-of-dorn',      row: 3, col: 'mid_heresy',   label: 'Praetorian of Dorn',  sub: 'HH #39 · 010.M31',     x: px(2), y: 516, w: 176, fk: 'fists' },
          { id: 'hh-slaves-to-darkness',      row: 3, col: 'mid_heresy',   label: 'Slaves to Darkness',  sub: 'HH #51 · 013.M31',     x: px(2), y: 570, w: 176, fk: 'horus' },
          { id: 'solar-war',                  row: 3, col: 'siege',        label: 'The Solar War',       sub: 'SoT #1 · 014.M31',     x: px(3), y: 516, w: 176, fk: 'fists' },
          { id: 'warhawk-sot',                row: 3, col: 'siege',        label: 'Warhawk',             sub: 'SoT #6 · 014.M31',     x: px(3), y: 570, w: 176, fk: 'white-scars' },
          { id: 'ashes-of-imperium',          row: 3, col: 'scouring',     label: 'Ashes of the Imperium',sub: 'Scouring #1 · ~014+', x: px(4), y: 516, w: 176, fk: 'ultramarines', isNew: true },
          { id: 'wrath-of-terra',             row: 3, col: 'scouring',     label: 'Wrath of Terra',      sub: 'Scouring #2 · ~014+',  x: px(4), y: 570, w: 176, fk: 'fists', isNew: true }
        ].filter(n => Boolean(BOOK_MAP[n.id]));

        const arcs30k = [
          {
            id: 'opening-spine',
            title: 'Part 1 · Opening & Loyalist Spine',
            zhTitle: '第一部分 · 开篇三部曲与忠诚派主轴',
            authors: 'Dan Abnett · Graham McNeill · Ben Counter',
            subtitle: 'From Horus Rising and Prospero through Calth, Imperium Secundus, Saturnine, and The End and the Death.',
            zhSubtitle: '从《荷鲁斯崛起》《普罗斯佩罗》一路串联卡尔斯、第二帝国、《土星》与《终结与死亡》。',
            ids: ['horus-rising', 'thousand-sons', 'prospero-burns', 'false-gods', 'galaxy-in-flames', 'fulgrim', 'know-no-fear', 'hh-the-unremembered-empire', 'hh-vengeful-spirit', 'saturnine', 'end-and-the-death']
          },
          {
            id: 'traitor-webway',
            title: 'Part 2 · Traitor Fall & Webway War',
            zhTitle: '第二部分 · 叛军堕落与网道之战',
            authors: 'Aaron Dembski-Bowden · James Swallow',
            subtitle: 'Why the Word Bearers fell, Garro’s escape, the Webway defense, Mortarion’s doom, and Sanguinius at the Eternity Gate.',
            zhSubtitle: '怀言者堕落起源、艾森斯坦逃亡、网道保卫战、死亡守卫堕落与永恒之门决战。',
            ids: ['first-heretic', 'flight-eisenstein', 'betrayer', 'master-of-mankind', 'the-buried-dagger', 'echoes-of-eternity', 'era-of-ruin']
          },
          {
            id: 'terra-scouring',
            title: 'Part 3 · Terra, Siege & The Scouring',
            zhTitle: '第三部分 · 泰拉起源、围城启幕与大清洗',
            authors: 'Chris Wraight · John French',
            subtitle: 'Birth of the Imperium, Dropsite Massacre, Solar War, Warhawk, and the post-Siege Scouring directly bridging toward M41.',
            zhSubtitle: '帝国诞生、登陆场大屠杀、太阳战争、战鹰与直连 M41 时代的《大清洗》。',
            ids: ['valdor', 'dropsite-massacre', 'hh-praetorian-of-dorn', 'hh-slaves-to-darkness', 'solar-war', 'warhawk-sot', 'ashes-of-imperium', 'wrath-of-terra']
          }
        ];

        const nodeFkMap = Object.fromEntries(nodes30k.map(n => [n.id, n.fk]));
        const nodeColMap = Object.fromEntries(nodes30k.map(n => [n.id, n.col]));
        const CAMP_30K_MAP = {
          emperor: 'terra', fists: 'terra',
          ultramarines: 'loyalist', 'blood-angels': 'loyalist', 'white-scars': 'loyalist', wolves: 'loyalist',
          horus: 'traitor', tsons: 'traitor', traitors: 'traitor', 'death-guard': 'traitor', ec: 'traitor'
        };
        const CAMPS_30K = [
          { id: 'terra',    slug: 'camp-terra',    color: getFactionToken('camp-terra').base,    glyph: getFactionToken('camp-terra').glyph,    en: 'Terra & Custodes', zh: '泰拉与禁军' },
          { id: 'loyalist', slug: 'camp-loyalist', color: getFactionToken('camp-loyalist').base, glyph: getFactionToken('camp-loyalist').glyph, en: 'Loyalists',        zh: '忠诚派军团' },
          { id: 'traitor',  slug: 'camp-traitor',  color: getFactionToken('camp-traitor').base,  glyph: getFactionToken('camp-traitor').glyph,  en: 'Horus & Traitors', zh: '荷鲁斯与叛军' }
        ];
        const isLit30k = (n) => {
          const eOk = activeEv30k === 'all' || n.col === activeEv30k;
          const camp = CAMP_30K_MAP[n.fk] || 'traitor';
          const cOk = activeCamp30k === 'all' || camp === activeCamp30k;
          const fOk = activeFac30k === 'all' || n.fk === activeFac30k;
          return eOk && cOk && fOk;
        };
        const lit30kCount = nodes30k.filter(isLit30k).length;
        const F30K_ORDER = ['emperor', 'fists', 'ultramarines', 'blood-angels', 'white-scars', 'wolves', 'horus', 'tsons', 'traitors', 'death-guard', 'ec'];
        const camp30kCounts = { terra: 0, loyalist: 0, traitor: 0 };
        const fac30kCounts = {};
        nodes30k.forEach(n => {
          const c = CAMP_30K_MAP[n.fk] || 'traitor';
          camp30kCounts[c] = (camp30kCounts[c] || 0) + 1;
          fac30kCounts[n.fk] = (fac30kCounts[n.fk] || 0) + 1;
        });

        const svg30kHtml = `
          <div class="m42-braid-wrap space-y-1.5" role="region" aria-label="${ui('30K Horus Heresy and Siege of Terra Event-First Pillar Timeline', '30K 荷鲁斯之乱与泰拉围城历史事件柱状时间线')}">
            <div class="flex flex-wrap items-center justify-between gap-2 px-1">
              <span class="ui-section-label">${ui('30K History Timeline · Crusade › Betrayal › Mid-Heresy › Siege › Scouring', '30K 历史主轴 · 大远征 › 背叛 › 中期内战 › 泰拉围城 › 大清洗')}</span>
              <span class="text-xs font-medium text-[var(--muted-foreground)]">${activeEv30k !== 'all' ? ui('Filtered by phase · click active banner to reset', '已按阶段高亮 · 再次点击顶部横幅重置') : ui('Stacked earliest → latest inside each phase · Click any banner or node', '同阶段内自上而下按时间排列 · 点击横幅或节点查看')}</span>
            </div>
            <svg viewBox="0 0 1000 622" class="m42-braid-svg" role="group" aria-label="${ui('Five chronological 30K prequel phases spanning three narrative spines', '横跨三条叙事主线的五个 30K 前传历史阶段')}">
              <!-- Strictly separated 30K history phase pillars -->
              ${pillars30k.map(pb => {
                const isAct = activeEv30k === pb.id;
                const op = activeEv30k === 'all' ? '0.055' : (isAct ? '0.13' : '0.015');
                return `<rect x="${pb.x}" y="64" width="${pb.w}" height="544" rx="10" fill="${pb.color}" fill-opacity="${op}" stroke="${pb.color}" stroke-opacity="${isAct ? '0.52' : '0.2'}" stroke-dasharray="4 4" stroke-width="${isAct ? '1.4' : '0.9'}" />`;
              }).join('')}

              <!-- Clickable top 5 Phase Event Banners -->
              ${pillars30k.map((pb, idx) => {
                const isAct = activeEv30k === pb.id;
                const dim = activeEv30k !== 'all' && !isAct;
                const cx = pb.x + pb.w / 2;
                return `
                  <g class="m42-braid-event-btn" opacity="${dim ? '0.42' : '1'}" role="button" tabindex="0" data-30k-event="${pb.id}" aria-pressed="${isAct}" aria-label="${escapeHtml(pb.num + '. ' + pb.label + ' (' + pb.date + ')')}">
                    <title>${escapeHtml(ui(`Highlight ${pb.label} (${pb.date})`, `突出显示「${pb.label}」(${pb.date})`))}</title>
                    <rect class="m42-braid-event-rect" x="${pb.x}" y="8" width="${pb.w}" height="48" rx="10" fill="color-mix(in srgb, ${pb.color} ${isAct ? '34%' : '18%'}, var(--card))" stroke="${pb.color}" stroke-width="${isAct ? '2.4' : '1.5'}" />
                    <circle cx="${pb.x + 17}" cy="32" r="10.5" fill="${pb.color}" />
                    <text x="${pb.x + 17}" y="36" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="900">${pb.num}</text>
                    <text x="${cx + 11}" y="27" text-anchor="middle" fill="var(--foreground)" font-size="11.6" font-weight="800">${escapeHtml(pb.label)}</text>
                    <text x="${cx + 11}" y="44" text-anchor="middle" class="m42-braid-date" font-size="9.8" font-weight="600">${escapeHtml(pb.date)}</text>
                  </g>
                  ${idx < pillars30k.length - 1 ? `<text x="${pb.x + pb.w + 4}" y="36" text-anchor="middle" fill="var(--foreground)" fill-opacity="0.55" font-size="15" font-weight="900">›</text>` : ''}
                `;
              }).join('')}

              <!-- Subtle horizontal spine dividers -->
              <line x1="12" y1="262" x2="984" y2="262" stroke="var(--foreground)" stroke-opacity="0.1" stroke-width="1" />
              <line x1="12" y1="462" x2="984" y2="462" stroke="var(--foreground)" stroke-opacity="0.1" stroke-width="1" />

              <!-- Spine row labels -->
              <text class="m42-braid-rail-label" x="20" y="82" fill="var(--secondary-foreground)" font-size="10.8" font-weight="800" letter-spacing="0.35">${escapeHtml(ui('PART 1 · OPENING & LOYALIST SPINE — ABNETT · McNEILL · COUNTER (11)', '第一部分 · 开篇三部曲与忠诚派主轴 — 阿布内特 · 麦克尼尔 · 康特 (11)'))}</text>
              <text class="m42-braid-rail-label" x="20" y="282" fill="var(--secondary-foreground)" font-size="10.8" font-weight="800" letter-spacing="0.35">${escapeHtml(ui('PART 2 · TRAITOR FALL & WEBWAY — ADB · SWALLOW (7)', '第二部分 · 叛军堕落与网道之战 — ADB · 斯沃洛 (7)'))}</text>
              <text class="m42-braid-rail-label" x="20" y="482" fill="var(--secondary-foreground)" font-size="10.8" font-weight="800" letter-spacing="0.35">${escapeHtml(ui('PART 3 · TERRA, SIEGE & SCOURING — WRAIGHT · FRENCH (8)', '第三部分 · 泰拉起源、围城与大清洗 — 雷特 · 弗兰奇 (8)'))}</text>

              <!-- 26 strictly pillar-contained 30K book pills -->
              ${nodes30k.map(n => {
                const fm = F30K[n.fk] || F30K.horus;
                const camp30 = CAMP_30K_MAP[n.fk] || 'traitor';
                const lit = isLit30k(n);
                const isSel30 = state.drawerOpen && !state.pinnedOmniId && state.selectedId === n.id;
                const isFacHi = activeFac30k === n.fk || (activeFac30k === 'all' && activeCamp30k === camp30);
                const audioTip30 = getAudioTooltipText(BOOK_MAP[n.id]);
                return `
                  <g class="m42-braid-node ${lit ? '' : 'm42-is-dimmed'} ${isSel30 ? 'is-selected' : ''}" style="--node-accent: ${fm.color};" role="button" tabindex="0" data-30k-node="${escapeHtml(n.id)}" aria-label="${escapeHtml(n.label + ' — ' + fm.en + (audioTip30 ? '. ' + audioTip30 : ''))}">
                    <title>${escapeHtml(n.label + ' — ' + fm.en + (audioTip30 ? ' · ' + audioTip30 : ''))}</title>
                    <rect class="m42-braid-pill" x="${(n.x - n.w / 2).toFixed(1)}" y="${n.y - 23}" width="${n.w}" height="46" rx="10" fill="var(--card)" stroke="${fm.color}" stroke-width="${isSel30 ? '3' : (isFacHi ? '2.6' : '1.7')}" />
                    <rect x="${(n.x - n.w / 2).toFixed(1)}" y="${n.y - 23}" width="6" height="46" rx="3" fill="${fm.color}" />
                    <text class="m42-braid-title" x="${n.x + 2.5}" y="${n.y - 3}" text-anchor="middle" fill="var(--foreground)" font-size="11.8" font-weight="700">${escapeHtml(n.label)}</text>
                    <text class="m42-braid-sub" x="${n.x + 2.5}" y="${n.y + 13.5}" text-anchor="middle" fill="${n.isNew ? 'var(--link)' : ''}" font-size="9.8" font-weight="${n.isNew ? '700' : '600'}">${escapeHtml(n.sub)}</text>
                  </g>
                `;
              }).join('')}
            </svg>
          </div>
        `;

        const omnis30k = ['omni-hh-crusade', 'omni-hh-prospero'].map(id => OMNI_MAP[id]).filter(Boolean);
        const omniStrip30k = omnis30k.length ? `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${omnis30k.map(o => `
              <button type="button" data-30k-omni="${escapeHtml(o.id)}" class="text-left rounded-xl p-3 bg-[var(--content)] border border-[var(--card-border)] hover:border-[var(--warning)] transition-colors cursor-pointer space-y-1">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[10.5px] font-mono font-bold uppercase tracking-wide" style="color: var(--warning);">${ui('30K Starter Omnibus', '30K 入门合集')}</span>
                  <span class="text-[10.5px] font-mono text-[var(--muted-foreground)]">${o.pages ? `${o.pages}p` : ''}</span>
                </div>
                <div class="text-xs sm:text-sm font-bold text-[var(--foreground)]">${escapeHtml(o.title)}</div>
                <div class="text-[11px] text-[var(--muted-foreground)] leading-snug">${escapeHtml(o.extraContents || '')}</div>
              </button>
            `).join('')}
          </div>
        ` : '';

        const phaseCards30k = `
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
            ${THIRTY_K_SUB_ERAS.map((se, i) => {
              const ts = tSubEra30k(se);
              const cnt = subCounts[se.id] || 0;
              return `
                <div class="subera-overview-card">
                  <div class="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span style="color: var(--warning);" class="font-bold">0${i + 1} · ${escapeHtml(ts.range)}</span>
                    <span class="text-[var(--muted-foreground)] tabular-nums">${cnt}</span>
                  </div>
                  <h3 class="text-sm font-bold text-[var(--foreground)] leading-snug">${escapeHtml(ts.label)}</h3>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed flex-1">${escapeHtml(ts.desc)}</p>
                  <div class="pt-2 flex flex-wrap gap-1.5">
                    <button type="button" data-open-subera-tab="graph" data-open-subera-id="${se.id}" class="ui-btn-secondary text-[11px] px-2.5 py-1 flex-1">${ui('Graph →', '图谱 →')}</button>
                    <button type="button" data-open-subera-tab="table" data-open-subera-id="${se.id}" class="ui-btn-ghost text-[11px] px-2 py-1">${ui('Table', '表格')}</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;

        const spineCards30k = renderUnifiedSpineBlocksHtml(
          arcs30k.map(arc => ({
            title: isZh() ? arc.zhTitle : arc.title,
            meta: arc.authors,
            subtitle: isZh() ? arc.zhSubtitle : arc.subtitle,
            items: arc.ids.map(id => {
              const bk = BOOK_MAP[id];
              const fk = nodeFkMap[id] || 'horus';
              const shortTag = bk && bk.series ? String(bk.series).replace(/^Horus Heresy:\s*/i, 'HH ').replace(/^Horus Heresy\s*/i, 'HH ').replace(/^Siege of Terra\s*/i, 'SoT ').replace(/\s*\(.*?\)\s*/g, '').trim() : '';
              return { book: bk, fk, fm: F30K[fk] || F30K.horus, ev: nodeColMap[id] || (bk ? get30kSubEra(bk) : ''), shortTag };
            })
          })),
          { cardPrefix: 'm30-card-', activeFaction: activeFac30k, activeEvent: activeEv30k }
        );

        root.innerHTML = `
          <div class="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 pb-4 border-b border-[var(--card-border)]">
            <div class="space-y-1.5 prose-measure">
              <div class="flex flex-wrap items-center gap-2">
                <h2 class="text-base sm:text-lg font-bold text-[var(--foreground)]">
                  ${viewMode30k === 'spine'
                    ? ui('30K Prequel Era (M30–M31) — Horus Heresy & Siege Spine', '30K 前传纪元（M30–M31）— 荷鲁斯之乱与泰拉围城主轴')
                    : ui('30K Prequel Era (M30–M31) — 5 Historical Phases', '30K 前传纪元（M30–M31）— 五大历史阶段')}
                </h2>
                <span class="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold" style="background: color-mix(in srgb, var(--warning) 18%, var(--content)); color: var(--foreground); border: 1px solid color-mix(in srgb, var(--warning) 45%, transparent);">
                  ${total30k} ${ui('catalog works', '部收录作品')}
                </span>
              </div>
              <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                ${ui(
                  'Mythic origins of the Primarchs, the Horus Heresy, Siege of Terra, and The Scouring — isolated from modern 40K.',
                  '梳理原体往史、《荷鲁斯之乱》《泰拉围城》与《大清洗》，与现代 40K 清晰隔离。'
                )}
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <div class="ui-seg-group shrink-0" role="group" aria-label="${ui('30K path layout', '30K 路线视图')}">
                <button type="button" data-30k-mode="spine" aria-pressed="${viewMode30k === 'spine'}" class="ui-seg-btn px-2.5 text-xs ${viewMode30k === 'spine' ? 'is-active' : ''}">${ui(`Core Spine (${nodes30k.length})`, `核心主轴 (${nodes30k.length})`)}</button>
                <button type="button" data-30k-mode="phases" aria-pressed="${viewMode30k === 'phases'}" class="ui-seg-btn px-2.5 text-xs ${viewMode30k === 'phases' ? 'is-active' : ''}">${ui(`5 Phases (${total30k})`, `五大阶段 (${total30k})`)}</button>
              </div>
              <button type="button" id="primer-30k-catalog-btn" class="ui-btn-secondary text-xs">${ui('All 30K in Catalog →', '查看全部 30K 书目 →')}</button>
              <button type="button" id="primer-back-40k-btn" class="ui-btn-secondary text-xs">${ui('← Back to M31–M42', '← 返回 M31–M42')}</button>
            </div>
          </div>

          ${viewMode30k === 'spine'
            ? `
              <div id="m30-spine-filter-mount"></div>
              ${svg30kHtml}
              ${omniStrip30k}
              <div class="pt-3 space-y-2 border-t border-[var(--card-border)]">
                <div class="ui-section-label">${ui(`Explore All ${total30k} Works by Phase`, `按阶段浏览全部 ${total30k} 部 30K 作品`)}</div>
                ${phaseCards30k}
              </div>
            `
            : phaseCards30k
          }
        `;

        const b40 = root.querySelector('#primer-back-40k-btn');
        if (b40) b40.addEventListener('click', () => setEraScope('40k', { scrollToTop: true }));
        const catBtn = root.querySelector('#primer-30k-catalog-btn');
        if (catBtn) catBtn.addEventListener('click', () => {
          recordNavOrigin('Reading Paths (30K)', '阅读路线（30K）');
          state.eraScope = '30k';
          state.subEra30k = 'all';
          state.era = 'all';
          state.scopeMode = 'all';
          state.tableSubTab = 'books';
          syncEraSelectOptions();
          switchTab('table', { fromHash: true });
          pushAppUrl({ tab: 'table', eraScope: '30k', scope: 'all' });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        root.querySelectorAll('[data-30k-mode]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.primer30kMode = btn.getAttribute('data-30k-mode') === 'phases' ? 'phases' : 'spine';
            renderM42CoreSpineSection();
          });
        });
        const mount30 = root.querySelector('#m30-spine-filter-mount');
        if (mount30) {
          const has30Filter = activeCamp30k !== 'all' || activeFac30k !== 'all' || activeEv30k !== 'all';
          mount30.appendChild(buildSpineFilterPanel({
            ariaLabel: ui('Filter 30K Core Spine by camp and legion', '按阵营与军团筛选 30K 核心主轴'),
            campAriaLabel: ui('Filter 30K Core Spine by camp', '按阵营筛选 30K 核心主轴'),
            campLabel: ui('Camp:', '阵营：'),
            factionAriaLabel: ui('Filter 30K Core Spine by legion or faction', '按军团或派系筛选 30K 核心主轴'),
            factionLabel: ui('Factions:', '军团/派系：'),
            statusText: isZh() ? `${lit30kCount} / ${nodes30k.length} 部高亮` : `${lit30kCount} / ${nodes30k.length} highlighted`,
            hasActiveFilter: has30Filter,
            onReset: () => {
              state.primer30kCamp = 'all';
              state.primer30kFaction = 'all';
              state.primer30kEvent = 'all';
              renderM42CoreSpineSection();
            },
            campItems: [
              {
                id: 'all',
                label: ui('All', '全部'),
                countText: nodes30k.length,
                factionSlug: 'default',
                dataAttr: 'data-30k-camp',
                active: activeCamp30k === 'all' && activeFac30k === 'all',
                onClick: () => {
                  state.primer30kCamp = 'all';
                  state.primer30kFaction = 'all';
                  renderM42CoreSpineSection();
                }
              },
              ...CAMPS_30K.map(mc => ({
                id: mc.id,
                label: isZh() ? mc.zh : mc.en,
                countText: camp30kCounts[mc.id] || 0,
                factionSlug: mc.slug,
                glyph: mc.glyph,
                dataAttr: 'data-30k-camp',
                dot: true,
                active: activeCamp30k === mc.id,
                dimmed: activeCamp30k !== 'all' && activeCamp30k !== mc.id,
                onClick: () => {
                  const nextCamp = state.primer30kCamp === mc.id ? 'all' : mc.id;
                  state.primer30kCamp = nextCamp;
                  if (nextCamp !== 'all' && state.primer30kFaction !== 'all' && (CAMP_30K_MAP[state.primer30kFaction] || 'traitor') !== nextCamp) {
                    state.primer30kFaction = 'all';
                  }
                  renderM42CoreSpineSection();
                }
              }))
            ],
            factionItems: F30K_ORDER.filter(fk => fac30kCounts[fk] > 0).map(fk => {
              const fm = F30K[fk];
              const camp = CAMP_30K_MAP[fk] || 'traitor';
              const isAct = activeFac30k === fk;
              const isDim = (activeFac30k !== 'all' && !isAct) || (activeFac30k === 'all' && activeCamp30k !== 'all' && camp !== activeCamp30k);
              return {
                id: fk,
                label: isZh() ? fm.zh : fm.en,
                countText: fac30kCounts[fk],
                factionSlug: fm.slug,
                glyph: fm.glyph,
                dataAttr: 'data-30k-faction',
                dot: true,
                active: isAct,
                dimmed: isDim,
                onClick: () => {
                  const nextFac = state.primer30kFaction === fk ? 'all' : fk;
                  state.primer30kFaction = nextFac;
                  if (nextFac !== 'all' && state.primer30kCamp !== 'all' && state.primer30kCamp !== camp) {
                    state.primer30kCamp = 'all';
                  }
                  renderM42CoreSpineSection();
                }
              };
            })
          }));
        }
        root.querySelectorAll('[data-30k-event]').forEach(el => {
          const toggle = (ev) => {
            ev.stopPropagation();
            const eid = el.getAttribute('data-30k-event') || 'all';
            state.primer30kEvent = state.primer30kEvent === eid ? 'all' : eid;
            renderM42CoreSpineSection();
          };
          el.addEventListener('click', toggle);
          el.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggle(ev); } });
        });
        const triggerPrimerSelectAnim = (el) => {
          root.querySelectorAll('.m42-braid-node.is-selected, .m42-braid-node.is-select-pop, [data-30k-omni].is-selected').forEach(node => {
            node.classList.remove('is-selected', 'is-select-pop');
          });
          if (!el) return;
          el.classList.add('is-selected');
          void el.getBoundingClientRect();
          el.classList.add('is-select-pop');
          window.setTimeout(() => el.classList.remove('is-select-pop'), 380);
        };
        root.querySelectorAll('[data-30k-node]').forEach(el => {
          const openNode = (ev) => {
            ev.stopPropagation();
            const bid = el.getAttribute('data-30k-node');
            if (!bid || !BOOK_MAP[bid]) return;
            triggerPrimerSelectAnim(el);
            const card = root.querySelector(`#m30-card-${bid}`);
            if (card) { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); pulseElement(card); }
            state.pinnedOmniId = null;
            state.selectedFactionGuideId = null;
            state.pathTargetId = null;
            state.selectedId = bid;
            state.drawerOpen = true;
            resetDrawerKey();
            openDetailDrawer();
            renderInspector();
            syncDrawerDom();
          };
          el.addEventListener('click', openNode);
          el.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openNode(ev); } });
        });
        root.querySelectorAll('[data-30k-omni]').forEach(btn => {
          btn.addEventListener('click', () => {
            const oid = btn.getAttribute('data-30k-omni');
            if (!oid || !OMNI_MAP[oid]) return;
            triggerPrimerSelectAnim(btn);
            state.pinnedOmniId = oid;
            state.selectedId = null;
            state.drawerOpen = true;
            resetDrawerKey();
            openDetailDrawer();
            renderInspector();
            syncDrawerDom();
          });
        });
        root.querySelectorAll('[data-m42-inspect]').forEach(btn => {
          btn.addEventListener('click', () => {
            const bid = btn.dataset.m42Inspect;
            if (!BOOK_MAP[bid]) return;
            state.pinnedOmniId = null;
            state.selectedFactionGuideId = null;
            state.pathTargetId = null;
            state.selectedId = bid;
            state.drawerOpen = true;
            resetDrawerKey();
            openDetailDrawer();
            renderInspector();
            syncDrawerDom();
          });
        });
        root.querySelectorAll('[data-m42-graph]').forEach(btn => {
          btn.addEventListener('click', () => {
            const bid = btn.dataset.m42Graph;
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
        root.querySelectorAll('[data-open-subera-tab]').forEach(btn => {
          btn.addEventListener('click', () => {
            const tab = btn.getAttribute('data-open-subera-tab');
            const sid = btn.getAttribute('data-open-subera-id');
            state.eraScope = '30k';
            state.subEra30k = sid;
            state.era = 'all';
            state.scopeMode = 'all';
            syncEraSelectOptions();
            switchTab(tab, { fromHash: true });
            pushAppUrl({ tab, eraScope: '30k', scope: 'all' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
        });
        return;
      }

      const spineMode = state.primerSpineMode === 'phases' ? 'phases' : 'setting';
      const activeCamp40k = state.primerCampFilter || 'all';
      const activeFaction = state.primerFactionFilter || 'all';
      const showParallel = Boolean(state.showParallelTracks);
      const activeCat = state.primerParallelCategory || 'all';
      const totalParallel = Object.keys(PARALLEL_ENTRY_MAP).length;
      const trackCounts = {};
      PARALLEL_TRACKS.forEach(tr => {
        trackCounts[tr.id] = tr.entries.filter(en => Boolean(BOOK_MAP[en.bookId])).length;
      });
      const books40kAll = BOOKS.filter(b => !is30kPrequelBook(b));
      const total40k = books40kAll.length;
      const FORTY_K_PHASES = [
        {
          id: 'era3',
          range: '014.M31 – 544.M32',
          label: 'Post-Heresy & Beast',
          zhLabel: '大清洗后与野兽战争',
          desc: 'War of the Beast, the 1st Black Crusade, and the foundations of the modern Imperium after The Scouring.',
          zhDesc: '野兽战争、第一次黑色远征，以及大清洗结束后帝国的早期定型。'
        },
        {
          id: 'era4',
          range: '240 – 931.M41',
          label: 'Age of the Imperium',
          zhLabel: '帝国时代',
          desc: 'Classic 40K: Eisenhorn, Ravenor, Ciaphas Cain, Gaunt’s Ghosts, Night Lords, and acclaimed standalones.',
          zhDesc: '经典 40K 时期：艾森霍恩、雷文诺、凯恩、幽灵军团、午夜领主与高口碑独立作。'
        },
        {
          id: 'era5',
          range: '989 – 999.M41',
          label: 'The Time of Ending',
          zhLabel: '终末时代',
          desc: 'Armageddon, Damocles, Badab, and the final years leading up to the 13th Black Crusade and Cadia.',
          zhDesc: '阿米吉多顿、达摩克利斯、巴达布战争，直抵第十三次黑色远征与卡迪亚陨落。'
        },
        {
          id: 'era6',
          range: '999.M41 – 012.M42',
          label: 'Era Indomitus & Dawn of Fire',
          zhLabel: '不屈纪元与烈焰黎明',
          desc: 'The Great Rift opens, Guilliman returns, Terra is besieged, Baal burns, and the Indomitus Crusade launches.',
          zhDesc: '大裂隙开启、基里曼归来、泰拉遇袭、巴尔之劫与不屈远征全面启航。'
        },
        {
          id: 'era7',
          range: '012+.M42',
          label: 'Dark Imperium & Nihilus',
          zhLabel: '黑暗帝国与暗黑星域',
          desc: 'Plague Wars, Belisarius Cawl, Pariah Nexus, the Fourth Tyrannic War, and Lion El’Jonson in Nihilus.',
          zhDesc: '瘟疫战争、考尔三部曲、帕里亚星域、第四次泰伦战争及狮王回归。'
        }
      ];
      const phaseCounts40k = {};
      FORTY_K_PHASES.forEach(ph => { phaseCounts40k[ph.id] = 0; });
      books40kAll.forEach(b => {
        if (phaseCounts40k[b.era] !== undefined) phaseCounts40k[b.era]++;
      });
      const phaseCards40k = `
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
          ${FORTY_K_PHASES.map((ph, i) => `
            <div class="subera-overview-card">
              <div class="flex items-center justify-between gap-2 text-[11px] font-mono">
                <span style="color: var(--primary);" class="font-bold">0${i + 1} · ${escapeHtml(ph.range)}</span>
                <span class="text-[var(--muted-foreground)] tabular-nums">${phaseCounts40k[ph.id] || 0}</span>
              </div>
              <h3 class="text-sm font-bold text-[var(--foreground)] leading-snug">${escapeHtml(isZh() ? ph.zhLabel : ph.label)}</h3>
              <p class="text-xs text-[var(--muted-foreground)] leading-relaxed flex-1">${escapeHtml(isZh() ? ph.zhDesc : ph.desc)}</p>
              <div class="pt-2 flex flex-wrap gap-1.5">
                <button type="button" data-open-40k-phase-tab="graph" data-open-40k-phase-id="${ph.id}" class="ui-btn-secondary text-[11px] px-2.5 py-1 flex-1">${ui('Graph →', '图谱 →')}</button>
                <button type="button" data-open-40k-phase-tab="table" data-open-40k-phase-id="${ph.id}" class="ui-btn-ghost text-[11px] px-2 py-1">${ui('Table', '表格')}</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;

      const catPills = [
        { id: 'all', label: ui('All Tracks', '全部支线'), count: totalParallel, accent: 'var(--primary)' },
        ...PARALLEL_TRACKS.map(tr => ({
          id: tr.id,
          label: isZh() ? tr.zhShortLabel : tr.shortLabel,
          count: trackCounts[tr.id] || 0,
          accent: tr.accent
        }))
      ];

      const MACRO_CAMPS_40K = [
        { id: 'imperium', slug: 'camp-imperium', color: getFactionToken('camp-imperium').base, glyph: getFactionToken('camp-imperium').glyph, en: 'Imperium & Terra', zh: '帝国与泰拉' },
        { id: 'marines',  slug: 'camp-marines',  color: getFactionToken('camp-marines').base,  glyph: getFactionToken('camp-marines').glyph,  en: 'Space Marines',    zh: '星际战士' },
        { id: 'chaos',    slug: 'camp-chaos',    color: getFactionToken('camp-chaos').base,    glyph: getFactionToken('camp-chaos').glyph,    en: 'Chaos',            zh: '混沌' },
        { id: 'xenos',    slug: 'camp-xenos',    color: getFactionToken('camp-xenos').base,    glyph: getFactionToken('camp-xenos').glyph,    en: 'Xenos',            zh: '异形' }
      ];
      const FACTION_CAMP_40K = {
        guard: 'imperium', custodes: 'imperium', inquisition: 'imperium', navy: 'imperium', mechanicus: 'imperium', sisters: 'imperium',
        ultramarines: 'marines', 'blood-angels': 'marines', 'dark-angels': 'marines', spears: 'marines', templars: 'marines',
        'death-guard': 'chaos', chaos: 'chaos',
        orks: 'xenos', tyranids: 'xenos', necrons: 'xenos', tau: 'xenos', aeldari: 'xenos',
        default: 'imperium'
      };
      const M42_FACTION_ORDER = [
        'guard', 'custodes', 'inquisition', 'navy', 'mechanicus',
        'ultramarines', 'blood-angels', 'dark-angels', 'spears',
        'death-guard', 'chaos',
        'orks', 'tyranids', 'necrons', 'tau'
      ];
      const totalAuthorBooks = M42_AUTHOR_ARCS.reduce((sum, arc) => sum + arc.lanes.reduce((ls, l) => ls + l.bookIds.filter(id => Boolean(BOOK_MAP[id])).length, 0), 0);
      const authorArcBookIds = new Set(M42_AUTHOR_ARCS.flatMap(arc => arc.lanes.flatMap(l => l.bookIds)));

      const m42OmniStripHtml = (() => {
        const m42OmniIds = ['omni-vaults-of-terra', 'omni-lords-of-blood', 'omni-dawn-of-fire', 'omni-green-tide'].filter(id => Boolean(OMNI_MAP[id]));
        return `
          <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-2.5 pt-1">
            ${m42OmniIds.map(id => {
              const o = OMNI_MAP[id];
              const isNew = id === 'omni-dawn-of-fire';
              return `
                <button type="button" data-m42-omni="${escapeHtml(o.id)}" class="text-left rounded-xl p-2.5 bg-[var(--content)] border border-[var(--card-border)] hover:border-[var(--primary)] transition-colors cursor-pointer space-y-0.5">
                  <div class="flex items-center justify-between gap-1.5">
                    <span class="text-[10px] font-mono font-bold uppercase tracking-wide" style="color: ${isNew ? '#38BDF8' : 'var(--warning)'};">${isNew ? ui('New Oct 2026', '2026 年 10 月') : ui('M42 Omnibus', 'M42 合集')}</span>
                    <span class="text-[10px] font-mono text-[var(--muted-foreground)]">${o.pages ? `${o.pages}p` : ''}</span>
                  </div>
                  <div class="text-xs font-bold text-[var(--foreground)] leading-snug">${escapeHtml(o.title)}</div>
                </button>
              `;
            }).join('')}
            <button type="button" data-braid-bridge="dof-series" class="text-left rounded-xl p-2.5 bg-[var(--content)] border border-dashed border-[#2563EB]/70 hover:border-[#38BDF8] transition-colors cursor-pointer space-y-0.5">
              <div class="flex items-center justify-between gap-1.5">
                <span class="text-[10px] font-mono font-bold uppercase tracking-wide text-[#38BDF8]">${ui('Relay Series', '接力系列')}</span>
                <span class="text-[10px] font-mono text-[var(--muted-foreground)]">9 →</span>
              </div>
              <div class="text-xs font-bold text-[var(--foreground)] leading-snug">${ui('All 9 Dawn of Fire Novels', '查看全部 9 部烈焰黎明')}</div>
            </button>
          </div>
        `;
      })();

      // Interactive Visual "M42 History Timeline" SVG — 30K-style clean 4-pillar grid, ALL 28 books spread into true era slots!
      const activeEvent = state.primerBraidEvent || 'all';
      const renderIntertwinedLoreBraidHtml = () => {
        const eventBands = [
          { id: 'rift',      num: '1', label: ui('Great Rift Opens', '大裂隙开启'),     date: '999.M41 – 000.M42', color: '#A855F7', x: 14,  w: 232 },
          { id: 'indomitus', num: '2', label: ui('Indomitus Launch', '不屈远征启航'),   date: '~001 – 010.M42',    color: '#2563EB', x: 260, w: 232 },
          { id: 'plague',    num: '3', label: ui('Plague Wars & DoF', '瘟疫战争与烈焰黎明'), date: '~012.M42',       color: '#84CC16', x: 506, w: 232 },
          { id: 'late',      num: '4', label: ui('Late M42 Fronts', 'M42 后期战线'),     date: '~012 – 015+.M42',  color: '#06B6D4', x: 752, w: 232 }
        ];
        const cx = (i) => eventBands[i].x + eventBands[i].w / 2;

        // ALL 27 M42 books spread individually into their true chronological pillar (w=208 inside 232px pillars, earliest top -> latest bottom)
        const nodes = [
          // PART 1 · Chris Wraight (8)
          // Pillar ① Great Rift Opens (3)
          { id: 'carrion-throne',   label: 'The Carrion Throne',     sub: 'Vaults #1 · 999.M41',        x: cx(0), y: 102, w: 208, fk: 'inquisition', ev: 'rift' },
          { id: 'emperors-legion',  label: "The Emperor's Legion",   sub: 'Watchers #1 · 999–000.M42',  x: cx(0), y: 152, w: 208, fk: 'custodes',    ev: 'rift' },
          { id: 'lords-of-silence', label: 'The Lords of Silence',   sub: 'Death Guard #1 · ~000.M42',  x: cx(0), y: 202, w: 208, fk: 'death-guard', ev: 'rift' },
          // Pillar ② Indomitus Launch (4)
          { id: 'hollow-dark-city', label: 'The Hollow Mountain',    sub: 'Vaults #2 · ~001.M42',       x: cx(1), y: 102, w: 208, fk: 'inquisition', ev: 'indomitus' },
          { id: 'regents-shadow',   label: "The Regent's Shadow",    sub: 'Watchers #2 · ~001.M42',     x: cx(1), y: 152, w: 208, fk: 'custodes',    ev: 'indomitus' },
          { id: 'the-dark-city',    label: 'The Dark City',          sub: 'Vaults #3 · ~004.M42',       x: cx(1), y: 202, w: 208, fk: 'inquisition', ev: 'indomitus' },
          { id: 'sea-of-souls',     label: 'Sea of Souls',           sub: 'DoF #7 · ~009–010.M42',      x: cx(1), y: 252, w: 208, fk: 'navy',        ev: 'indomitus' },
          // Pillar ③ Plague Wars & Era Indomitus (1)
          { id: 'realm-of-silence', label: 'Realm of Silence',       sub: 'Lords #2 · 2026 Sequel ★',   x: cx(2), y: 102, w: 208, fk: 'death-guard', ev: 'plague', isNew: true },

          // PART 2 · Guy Haley (12)
          // Pillar ① Great Rift Opens (2)
          { id: 'dante',                 label: 'Dante',                 sub: 'Blood Angels #1 · 447–999.M41', x: cx(0), y: 338, w: 208, fk: 'blood-angels', ev: 'rift' },
          { id: 'devastation-of-baal',   label: 'Devastation of Baal',   sub: 'Blood Angels #2 · 999–000.M42', x: cx(0), y: 388, w: 208, fk: 'blood-angels', ev: 'rift' },
          // Pillar ② Indomitus Launch (3)
          { id: 'avenging-son',          label: 'Crusade of Vengeance',  sub: 'DoF #1–3 · Omnibus (912p)',     x: cx(1), y: 338, w: 208, fk: 'ultramarines', ev: 'indomitus', omniId: 'omni-dawn-of-fire', tip: 'Dawn of Fire: Crusade of Vengeance (Oct 2026, 912p) collects #1 Avenging Son, #2 The Gate of Bones, and #3 The Wolftime.' },
          { id: 'darkness-in-the-blood', label: 'Darkness in the Blood', sub: 'Blood Angels #3 · ~001–005',    x: cx(1), y: 388, w: 208, fk: 'blood-angels', ev: 'indomitus' },
          { id: 'throne-of-light',       label: 'Throne of Light',       sub: 'DoF #4 · ~004–006.M42',         x: cx(1), y: 438, w: 208, fk: 'ultramarines', ev: 'indomitus' },
          // Pillar ③ Plague Wars & DoF (4 — Silent King -> Dark Imperium -> Plague War -> Godblight)
          { id: 'the-silent-king-novel', label: 'The Silent King',       sub: 'DoF #9 Finale · ~012.M42',      x: cx(2), y: 338, w: 208, fk: 'ultramarines', ev: 'plague' },
          { id: 'dark-imperium',         label: 'Dark Imperium',         sub: 'Book #1 · ~012.M42',            x: cx(2), y: 388, w: 208, fk: 'ultramarines', ev: 'plague' },
          { id: 'plague-war',            label: 'Plague War',            sub: 'Book #2 · ~012.M42',            x: cx(2), y: 438, w: 208, fk: 'ultramarines', ev: 'plague' },
          { id: 'godblight',             label: 'Godblight',             sub: 'Book #3 · ~012.M42',            x: cx(2), y: 488, w: 208, fk: 'ultramarines', ev: 'plague' },
          // Pillar ④ Late M42 Fronts (3 — Cawl parallel/post-Dark Imperium)
          { id: 'cawl-great-work',       label: 'The Great Work',        sub: 'Cawl #1 · ~012+.M42',           x: cx(3), y: 338, w: 208, fk: 'mechanicus',   ev: 'late', tip: 'Belisarius Cawl arc runs parallel to and after Dark Imperium; Silent King not required.' },
          { id: 'genefather',            label: 'Genefather',            sub: 'Cawl #2 · ~012+.M42',           x: cx(3), y: 388, w: 208, fk: 'mechanicus',   ev: 'late', tip: 'Belisarius Cawl arc runs parallel to and after Dark Imperium; Silent King not required.' },
          { id: 'archmagos',             label: 'Archmagos',             sub: 'Cawl #3 · ~013+.M42',           x: cx(3), y: 438, w: 208, fk: 'mechanicus',   ev: 'late', tip: 'Belisarius Cawl arc runs parallel to and after Dark Imperium; Silent King not required.' },

          // PART 3 · Mike Brooks (7)
          // Pillar ② Indomitus Launch (2)
          { id: 'brutal-kunnin',                   label: "Brutal Kunnin'",   sub: 'Ufthak #1 · Early M42',  x: cx(1), y: 574, w: 208, fk: 'orks',        ev: 'indomitus' },
          { id: 'warboss',                         label: 'Warboss',          sub: 'Green Tide · Early M42', x: cx(1), y: 624, w: 208, fk: 'orks',        ev: 'indomitus' },
          // Pillar ③ Plague Wars & DoF (3)
          { id: 'huron-blackheart-maelstrom',      label: 'Huron Blackheart', sub: 'Red Corsairs · M42',         x: cx(2), y: 574, w: 208, fk: 'chaos',       ev: 'plague' },
          { id: 'renegades-harrowmaster',          label: 'Harrowmaster',     sub: 'Alpha Legion #1 · M42',      x: cx(2), y: 624, w: 208, fk: 'chaos',       ev: 'plague' },
          { id: 'ghost-legion',                    label: 'Ghost Legion',     sub: 'Harrowmaster #2 · 2026 ★',   x: cx(2), y: 674, w: 208, fk: 'chaos',       ev: 'plague', isNew: true },
          // Pillar ④ Late M42 Fronts (3)
          { id: 'da-big-dakka',                    label: 'Da Big Dakka',     sub: 'Ufthak #2 · ~012+.M42',  x: cx(3), y: 574, w: 208, fk: 'orks',        ev: 'late' },
          { id: 'lelith-hesperax-queen-of-knives', label: 'Lelith Hesperax',  sub: 'Drukhari · M42',         x: cx(3), y: 624, w: 208, fk: 'aeldari',     ev: 'late' },
          { id: 'lion-son-of-forest',              label: 'The Lion',         sub: '~015+.M42 · Nihilus',    x: cx(3), y: 674, w: 208, fk: 'dark-angels', ev: 'late' }
        ];
        const isLitNode = (n) => {
          const fOk = activeFaction === 'all' || activeFaction === n.fk;
          const eOk = activeEvent === 'all' || n.ev === activeEvent;
          return fOk && eOk;
        };
        return `
          <div class="m42-braid-wrap space-y-1.5" role="region" aria-label="${ui('40K M42 Event-First Pillar Timeline across Chris Wraight, Guy Haley, and Mike Brooks', '横跨 Chris Wraight、Guy Haley 与 Mike Brooks 的 40K M42 历史柱状时间线')}">
            <div class="flex flex-wrap items-center justify-between gap-2 px-1">
              <span class="ui-section-label">${ui('M42 History Timeline · Great Rift › Indomitus › Plague Wars › Late M42', 'M42 历史主轴 · 大裂隙开启 › 不屈远征 › 瘟疫战争 › M42 后期战线')}</span>
              <span class="text-[10.5px] font-medium text-[var(--muted-foreground)]">${activeEvent !== 'all' ? ui('Filtered by event · click active banner to reset', '已按事件高亮 · 再次点击顶部横幅重置') : ui(`All ${nodes.length} books placed by real in-universe date · earliest top → latest bottom`, `全部 ${nodes.length} 部按设定时间分栏 · 自上而下早→晚`)}</span>
            </div>
            <svg viewBox="0 0 1000 720" class="m42-braid-svg" role="group" aria-label="${ui(`Four chronological M42 history pillars containing all ${nodes.length} author spine books`, `包含全部 ${nodes.length} 部核心主线书目的四个 M42 历史事件栏`)}">
              <!-- Strictly separated vertical history-event pillars -->
              ${eventBands.map(eb => {
                const isAct = activeEvent === eb.id;
                const op = activeEvent === 'all' ? '0.055' : (isAct ? '0.13' : '0.015');
                return `<rect x="${eb.x}" y="54" width="${eb.w}" height="652" rx="10" fill="${eb.color}" fill-opacity="${op}" stroke="${eb.color}" stroke-opacity="${isAct ? '0.52' : '0.2'}" stroke-dasharray="4 4" stroke-width="${isAct ? '1.4' : '0.9'}" />`;
              }).join('')}

              <!-- Clickable Top Priority History Event Ribbon -->
              ${eventBands.map((eb, idx) => {
                const isAct = activeEvent === eb.id;
                const dim = activeEvent !== 'all' && !isAct;
                const mid = eb.x + eb.w / 2;
                return `
                  <g class="m42-braid-event-btn" opacity="${dim ? '0.42' : '1'}" role="button" tabindex="0" data-braid-event="${eb.id}" aria-pressed="${isAct}" aria-label="${escapeHtml(eb.num + '. ' + eb.label + ' (' + eb.date + ')')}">
                    <title>${escapeHtml(ui(`Highlight ${eb.label} (${eb.date}) across all 3 authors`, `在三位作者中突出显示「${eb.label}」(${eb.date})`))}</title>
                    <rect class="m42-braid-event-rect" x="${eb.x}" y="8" width="${eb.w}" height="40" rx="10" fill="color-mix(in srgb, ${eb.color} ${isAct ? '34%' : '18%'}, var(--card))" stroke="${eb.color}" stroke-width="${isAct ? '2.4' : '1.5'}" />
                    <circle cx="${eb.x + 19}" cy="28" r="10" fill="${eb.color}" />
                    <text x="${eb.x + 19}" y="31.5" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="900">${eb.num}</text>
                    <text x="${mid + 10}" y="25" text-anchor="middle" fill="var(--foreground)" font-size="10.5" font-weight="800">${escapeHtml(eb.label)}</text>
                    <text x="${mid + 10}" y="39" text-anchor="middle" fill="var(--muted-foreground)" font-size="8.6" font-family="ui-monospace, monospace" font-weight="700">${escapeHtml(eb.date)}</text>
                  </g>
                  ${idx < eventBands.length - 1 ? `<text x="${eb.x + eb.w + 7}" y="32" text-anchor="middle" fill="var(--foreground)" fill-opacity="0.5" font-size="15" font-weight="900">›</text>` : ''}
                `;
              }).join('')}

              <!-- Subtle horizontal author band dividers -->
              <line x1="14" y1="288" x2="984" y2="288" stroke="var(--foreground)" stroke-opacity="0.09" stroke-width="1" />
              <line x1="14" y1="524" x2="984" y2="524" stroke="var(--foreground)" stroke-opacity="0.09" stroke-width="1" />

              <!-- Author band labels -->
              <text class="m42-braid-rail-label" x="24" y="71" fill="var(--muted-foreground)" font-size="9.2" font-weight="800" letter-spacing="0.65">${escapeHtml(ui('PART 1 · CHRIS WRAIGHT (8) — SANCTUS DECAY & INSTITUTIONS', '第一部分 · CHRIS WRAIGHT (8) — 帝国圣域衰朽与机构权谋'))}</text>
              <text class="m42-braid-rail-label" x="24" y="306" fill="var(--muted-foreground)" font-size="9.2" font-weight="800" letter-spacing="0.65">${escapeHtml(ui('PART 2 · GUY HALEY (12) — SANCTUS MACRO-CRUSADE & PRIMARCH RETURN', '第二部分 · GUY HALEY (12) — 宏大远征、瘟疫战争与原体归来'))}</text>
              <text class="m42-braid-rail-label" x="24" y="542" fill="var(--muted-foreground)" font-size="9.2" font-weight="800" letter-spacing="0.65">${escapeHtml(ui('PART 3 · MIKE BROOKS (8) — NIHILUS, CHAOS RENEGADES & XENOS', '第三部分 · MIKE BROOKS (8) — 暗黑帝国、混沌叛军与异形全景'))}</text>

              <!-- 27 strictly pillar-contained individual book pills -->
              ${nodes.map(n => {
                const fm = M42_FACTION_META[n.fk] || M42_FACTION_META.default;
                const lit = isLitNode(n);
                const audioTipB = getAudioTooltipText(BOOK_MAP[n.id]);
                const braidTip = [n.tip, audioTipB].filter(Boolean).join(' · ');
                return `
                  <g class="m42-braid-node ${lit ? '' : 'm42-is-dimmed'}" role="button" tabindex="0" data-braid-book="${escapeHtml(n.id)}" ${n.omniId ? `data-braid-omni="${escapeHtml(n.omniId)}"` : ''} data-braid-faction="${escapeHtml(n.fk)}" aria-label="${escapeHtml(n.label + ' — ' + fm.en + (braidTip ? '. ' + braidTip : ''))}">
                    ${braidTip ? `<title>${escapeHtml(braidTip)}</title>` : ''}
                    <rect class="m42-braid-pill" x="${(n.x - n.w / 2).toFixed(1)}" y="${n.y - 20}" width="${n.w}" height="40" rx="10" fill="var(--card)" stroke="${fm.color}" stroke-width="${activeFaction === n.fk ? '2.6' : '1.7'}" />
                    <rect x="${(n.x - n.w / 2).toFixed(1)}" y="${n.y - 20}" width="6" height="40" rx="3" fill="${fm.color}" />
                    <text x="${n.x + 2}" y="${n.y - 3}" text-anchor="middle" fill="var(--foreground)" font-size="10" font-weight="800">${escapeHtml(n.label)}</text>
                    <text x="${n.x + 2}" y="${n.y + 11}" text-anchor="middle" fill="${n.isNew ? '#84CC16' : 'var(--muted-foreground)'}" font-size="8.1" font-weight="${n.isNew ? '800' : '600'}" font-family="ui-monospace, monospace">${escapeHtml(n.sub)}</text>
                  </g>
                `;
              }).join('')}
            </svg>
            ${m42OmniStripHtml}
          </div>
        `;
      };

      // Parallel tracks (other authors & fronts) shelf displayed AFTER same-author runs
      const otherAuthorTrackIds = ['nihilus', 'xenos'];
      const otherParallelEntries = PARALLEL_TRACKS
        .filter(tr => spineMode === 'author' ? otherAuthorTrackIds.includes(tr.id) : true)
        .filter(tr => activeCat === 'all' || tr.id === activeCat)
        .map(tr => ({
          track: tr,
          entries: tr.entries.filter(en => {
            const pb = BOOK_MAP[en.bookId];
            if (!pb) return false;
            if (spineMode === 'author' && authorArcBookIds.has(en.bookId)) return false;
            return true;
          })
        }))
        .filter(g => g.entries.length > 0);

      const M42_EVENT_MAP = {
        'carrion-throne': 'rift', 'emperors-legion': 'rift', 'lords-of-silence': 'rift',
        'hollow-dark-city': 'indomitus', 'regents-shadow': 'indomitus', 'the-dark-city': 'indomitus', 'sea-of-souls': 'indomitus',
        'realm-of-silence': 'plague',
        'dante': 'rift', 'devastation-of-baal': 'rift',
        'avenging-son': 'indomitus', 'darkness-in-the-blood': 'indomitus', 'throne-of-light': 'indomitus',
        'the-silent-king-novel': 'plague', 'dark-imperium': 'plague', 'plague-war': 'plague', 'godblight': 'plague',
        'cawl-great-work': 'late', 'genefather': 'late', 'archmagos': 'late',
        'brutal-kunnin': 'indomitus', 'warboss': 'indomitus',
        'huron-blackheart-maelstrom': 'plague', 'renegades-harrowmaster': 'plague', 'ghost-legion': 'plague',
        'da-big-dakka': 'late', 'lelith-hesperax-queen-of-knives': 'late', 'lion-son-of-forest': 'late'
      };
      const m42StageBands = [
        { id: 'rift',      num: '1', label: ui('Great Rift Opens', '大裂隙开启'),     date: '999.M41 – 000.M42', color: '#A855F7', x: 14,  w: 232 },
        { id: 'indomitus', num: '2', label: ui('Indomitus Launch', '不屈远征启航'),   date: '~001 – 010.M42',    color: '#2563EB', x: 260, w: 232 },
        { id: 'plague',    num: '3', label: ui('Plague Wars & DoF', '瘟疫战争与烈焰黎明'), date: '~012.M42',     color: '#84CC16', x: 506, w: 232 },
        { id: 'late',      num: '4', label: ui('Late M42 Fronts', 'M42 后期战线'),     date: '~012 – 015+.M42',  color: '#06B6D4', x: 752, w: 232 }
      ];
      const scx = (i) => m42StageBands[i].x + m42StageBands[i].w / 2;
      const settingNodes40k = [
        // Row 1: Imperium Sanctus (12)
        { id: 'fall-of-cadia',         label: 'The Fall of Cadia',     sub: 'Rath · 999.M41',              x: scx(0), y: 116, w: 214, fk: 'guard',        camp: 'imperium', ev: 'rift',      row: 1 },
        { id: 'emperors-legion',       label: "The Emperor's Legion",  sub: 'Wraight · 999–000.M42',       x: scx(0), y: 170, w: 214, fk: 'custodes',     camp: 'imperium', ev: 'rift',      row: 1 },
        { id: 'regents-shadow',        label: "The Regent's Shadow",   sub: 'Wraight · ~001.M42',          x: scx(1), y: 116, w: 214, fk: 'custodes',     camp: 'imperium', ev: 'indomitus', row: 1 },
        { id: 'avenging-son',          label: 'Crusade of Vengeance',  sub: 'Haley/Clark/Thorpe · DoF #1–3',x:scx(1), y: 170, w: 214, fk: 'ultramarines', camp: 'marines',  ev: 'indomitus', row: 1, omniId: 'omni-dawn-of-fire', tip: 'Dawn of Fire: Crusade of Vengeance (Oct 2026, 912p) collects #1 Avenging Son, #2 The Gate of Bones, and #3 The Wolftime.' },
        { id: 'sea-of-souls',          label: 'Sea of Souls',          sub: 'Wraight · DoF #7',            x: scx(1), y: 224, w: 214, fk: 'navy',         camp: 'imperium', ev: 'indomitus', row: 1 },
        { id: 'the-silent-king-novel', label: 'The Silent King',       sub: 'Haley · DoF #9 Finale',       x: scx(2), y: 116, w: 214, fk: 'ultramarines', camp: 'marines',  ev: 'plague',    row: 1 },
        { id: 'dark-imperium',         label: 'Dark Imperium',         sub: 'Haley · #1 ~012.M42',         x: scx(2), y: 170, w: 214, fk: 'ultramarines', camp: 'marines',  ev: 'plague',    row: 1 },
        { id: 'plague-war',            label: 'Plague War',            sub: 'Haley · #2 ~012.M42',         x: scx(2), y: 224, w: 214, fk: 'ultramarines', camp: 'marines',  ev: 'plague',    row: 1 },
        { id: 'godblight',             label: 'Godblight',             sub: 'Haley · #3 ~012.M42',         x: scx(2), y: 278, w: 214, fk: 'ultramarines', camp: 'marines',  ev: 'plague',    row: 1 },
        { id: 'cawl-great-work',       label: 'The Great Work',        sub: 'Haley · Cawl #1 · ~012+.M42', x: scx(3), y: 116, w: 214, fk: 'mechanicus',   camp: 'imperium', ev: 'late',      row: 1, tip: 'Belisarius Cawl arc runs parallel to and after Dark Imperium; Silent King not required.' },
        { id: 'archmagos',             label: 'Archmagos',             sub: 'Haley · Cawl #3 · ~013+.M42', x: scx(3), y: 170, w: 214, fk: 'mechanicus',   camp: 'imperium', ev: 'late',      row: 1, tip: 'Belisarius Cawl arc runs parallel to and after Dark Imperium; Silent King not required.' },
        { id: 'leviathan-hinks',       label: 'Leviathan',             sub: 'Hinks · 10th Ed. Tyranids',   x: scx(3), y: 224, w: 214, fk: 'tyranids',     camp: 'xenos',    ev: 'late',      row: 1 },
        // Row 2: Nihilus & Primarchs (5)
        { id: 'devastation-of-baal',   label: 'Devastation of Baal',   sub: 'Haley · 999–000.M42',         x: scx(0), y: 368, w: 214, fk: 'blood-angels', camp: 'marines',  ev: 'rift',      row: 2 },
        { id: 'darkness-in-the-blood', label: 'Darkness in the Blood', sub: 'Haley · ~001–005.M42',        x: scx(1), y: 368, w: 214, fk: 'blood-angels', camp: 'marines',  ev: 'indomitus', row: 2 },
        { id: 'creed-ashes-of-cadia',  label: 'Creed: Ashes of Cadia', sub: 'Reid · M42',                  x: scx(2), y: 368, w: 214, fk: 'guard',        camp: 'imperium', ev: 'plague',    row: 2 },
        { id: 'lion-son-of-forest',    label: 'The Lion',              sub: 'Brooks · ~015+.M42',          x: scx(3), y: 368, w: 214, fk: 'dark-angels',  camp: 'marines',  ev: 'late',      row: 2 },
        { id: 'spear-of-emperor',      label: 'Spear of the Emperor',  sub: 'ADB · ~012+.M42',             x: scx(3), y: 422, w: 214, fk: 'spears',       camp: 'marines',  ev: 'late',      row: 2 },
        // Row 3: Chaos & Xenos (6)
        { id: 'lords-of-silence',      label: 'The Lords of Silence',  sub: 'Wraight · ~000.M42',          x: scx(0), y: 512, w: 214, fk: 'death-guard',  camp: 'chaos',    ev: 'rift',      row: 3 },
        { id: 'brutal-kunnin',         label: "Brutal Kunnin'",        sub: 'Brooks · Early M42',          x: scx(1), y: 512, w: 214, fk: 'orks',         camp: 'xenos',    ev: 'indomitus', row: 3 },
        { id: 'realm-of-silence',      label: 'Realm of Silence',      sub: 'Wraight · 2026 Sequel ★',     x: scx(2), y: 512, w: 214, fk: 'death-guard',  camp: 'chaos',    ev: 'plague',    row: 3, isNew: true },
        { id: 'ghost-legion',          label: 'Ghost Legion',          sub: 'Brooks · 2026 Sequel ★',      x: scx(2), y: 566, w: 214, fk: 'chaos',        camp: 'chaos',    ev: 'plague',    row: 3, isNew: true },
        { id: 'da-big-dakka',          label: 'Da Big Dakka',          sub: 'Brooks · ~012+.M42',          x: scx(3), y: 512, w: 214, fk: 'orks',         camp: 'xenos',    ev: 'late',      row: 3 },
        { id: 'elemental-council',     label: 'Elemental Council',     sub: 'Nguyen · M42',                x: scx(3), y: 566, w: 214, fk: 'tau',          camp: 'xenos',    ev: 'late',      row: 3 }
      ].filter(n => Boolean(BOOK_MAP[n.id]));
      const settingAuthorCount40k = new Set(settingNodes40k.map(n => BOOK_MAP[n.id].author)).size;
      const spineCampCounts40k = { imperium: 0, marines: 0, chaos: 0, xenos: 0 };
      const spineFacCounts40k = {};
      const parallelFacCounts40k = {};
      settingNodes40k.forEach(n => {
        spineCampCounts40k[n.camp] = (spineCampCounts40k[n.camp] || 0) + 1;
        spineFacCounts40k[n.fk] = (spineFacCounts40k[n.fk] || 0) + 1;
      });
      PARALLEL_TRACKS.forEach(tr => {
        tr.entries.forEach(en => {
          const pb = BOOK_MAP[en.bookId];
          if (!pb) return;
          const fm = getBookFactionColorMeta(pb);
          const fk = Object.keys(M42_FACTION_META).find(k => M42_FACTION_META[k] === fm) || 'default';
          parallelFacCounts40k[fk] = (parallelFacCounts40k[fk] || 0) + 1;
        });
      });
      const isLitSettingNode = (n) => (activeCamp40k === 'all' || activeCamp40k === n.camp) && (activeFaction === 'all' || activeFaction === n.fk) && (activeEvent === 'all' || n.ev === activeEvent);
      const litSettingCount40k = settingNodes40k.filter(isLitSettingNode).length;
      const renderM42SettingSpineHtml = () => {
        const sNodes = settingNodes40k;
        const isLitNode = isLitSettingNode;
        const r1Cnt = sNodes.filter(n => n.row === 1).length;
        const r2Cnt = sNodes.filter(n => n.row === 2).length;
        const r3Cnt = sNodes.filter(n => n.row === 3).length;
        const curSelId = state.drawerOpen && !state.pinnedOmniId ? state.selectedId : null;
        return `
          <div class="m42-braid-wrap space-y-2" role="region" aria-label="${ui('M42 Modern Spine — 4 Post-Great Rift Stages', 'M42 现代主线 — 大裂隙后四大阶段')}">
            <div class="flex flex-wrap items-center justify-between gap-2 px-1">
              <span class="ui-section-label">${ui('M42 Post-Rift Story · Great Rift › Indomitus › Plague Wars › Late M42', 'M42 裂隙后主线 · 大裂隙开启 › 不屈远征 › 瘟疫战争 › M42 后期')}</span>
              <span class="text-xs font-medium text-[var(--muted-foreground)]">${activeEvent !== 'all' ? ui('Filtered by stage · click active banner to reset', '已按阶段高亮 · 再次点击顶部横幅重置') : ui(`${sNodes.length} essentials across ${settingAuthorCount40k} authors`, `${settingAuthorCount40k} 位作者共 ${sNodes.length} 部精选`)}</span>
            </div>
            <svg viewBox="0 0 1000 620" class="m42-braid-svg" role="group" aria-label="${ui('Four post-Great Rift M42 story stages across three galaxy fronts', '横跨三大战线的四个大裂隙后 M42 阶段')}">
              ${m42StageBands.map(eb => {
                const isAct = activeEvent === eb.id;
                const op = activeEvent === 'all' ? '0.055' : (isAct ? '0.13' : '0.015');
                return `<rect x="${eb.x}" y="64" width="${eb.w}" height="542" rx="10" fill="${eb.color}" fill-opacity="${op}" stroke="${eb.color}" stroke-opacity="${isAct ? '0.52' : '0.2'}" stroke-dasharray="4 4" stroke-width="${isAct ? '1.4' : '0.9'}" />`;
              }).join('')}
              ${m42StageBands.map((eb, idx) => {
                const isAct = activeEvent === eb.id;
                const dim = activeEvent !== 'all' && !isAct;
                const mid = eb.x + eb.w / 2;
                return `
                  <g class="m42-braid-event-btn" opacity="${dim ? '0.42' : '1'}" role="button" tabindex="0" data-braid-event="${eb.id}" aria-pressed="${isAct}" aria-label="${escapeHtml(eb.num + '. ' + eb.label + ' (' + eb.date + ')')}">
                    <title>${escapeHtml(ui(`Highlight ${eb.label} (${eb.date})`, `突出显示「${eb.label}」(${eb.date})`))}</title>
                    <rect class="m42-braid-event-rect" x="${eb.x}" y="8" width="${eb.w}" height="48" rx="10" fill="color-mix(in srgb, ${eb.color} ${isAct ? '34%' : '18%'}, var(--card))" stroke="${eb.color}" stroke-width="${isAct ? '2.4' : '1.5'}" />
                    <circle cx="${eb.x + 20}" cy="32" r="11" fill="${eb.color}" />
                    <text x="${eb.x + 20}" y="36.5" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="900">${eb.num}</text>
                    <text x="${mid + 12}" y="27" text-anchor="middle" fill="var(--foreground)" font-size="12.6" font-weight="800">${escapeHtml(eb.label)}</text>
                    <text x="${mid + 12}" y="44" text-anchor="middle" class="m42-braid-date" font-size="10.4" font-weight="600">${escapeHtml(eb.date)}</text>
                  </g>
                  ${idx < m42StageBands.length - 1 ? `<text x="${eb.x + eb.w + 7}" y="36" text-anchor="middle" fill="var(--foreground)" fill-opacity="0.55" font-size="16" font-weight="900">›</text>` : ''}
                `;
              }).join('')}
              <line x1="14" y1="314" x2="984" y2="314" stroke="var(--foreground)" stroke-opacity="0.1" stroke-width="1" />
              <line x1="14" y1="458" x2="984" y2="458" stroke="var(--foreground)" stroke-opacity="0.1" stroke-width="1" />
              <text class="m42-braid-rail-label" x="24" y="82" fill="var(--secondary-foreground)" font-size="11" font-weight="800" letter-spacing="0.35">${escapeHtml(ui(`PART 1 · IMPERIUM SANCTUS (${r1Cnt})`, `第一部分 · 神圣帝国 (${r1Cnt})`))}</text>
              <text class="m42-braid-rail-label" x="24" y="334" fill="var(--secondary-foreground)" font-size="11" font-weight="800" letter-spacing="0.35">${escapeHtml(ui(`PART 2 · NIHILUS & PRIMARCHS (${r2Cnt})`, `第二部分 · 暗黑帝国与原体 (${r2Cnt})`))}</text>
              <text class="m42-braid-rail-label" x="24" y="478" fill="var(--secondary-foreground)" font-size="11" font-weight="800" letter-spacing="0.35">${escapeHtml(ui(`PART 3 · CHAOS & XENOS (${r3Cnt})`, `第三部分 · 混沌与异形 (${r3Cnt})`))}</text>
              ${sNodes.map(n => {
                const fm = M42_FACTION_META[n.fk] || M42_FACTION_META.default;
                const lit = isLitNode(n);
                const isSel = curSelId === n.id;
                const isFacHi = activeFaction === n.fk || (activeFaction === 'all' && activeCamp40k === n.camp);
                const audioTipS = getAudioTooltipText(BOOK_MAP[n.id]);
                const settingTip = [n.tip, audioTipS].filter(Boolean).join(' · ');
                return `
                  <g class="m42-braid-node ${lit ? '' : 'm42-is-dimmed'} ${isSel ? 'is-selected' : ''}" style="--node-accent: ${fm.color};" role="button" tabindex="0" data-braid-book="${escapeHtml(n.id)}" ${n.omniId ? `data-braid-omni="${escapeHtml(n.omniId)}"` : ''} data-braid-faction="${escapeHtml(n.fk)}" data-braid-camp="${escapeHtml(n.camp)}" aria-label="${escapeHtml(n.label + ' — ' + fm.en + (audioTipS ? '. ' + audioTipS : ''))}">
                    ${settingTip ? `<title>${escapeHtml(settingTip)}</title>` : ''}
                    <rect class="m42-braid-pill" x="${(n.x - n.w / 2).toFixed(1)}" y="${n.y - 23}" width="${n.w}" height="46" rx="10" fill="var(--card)" stroke="${fm.color}" stroke-width="${isSel ? '2.8' : (isFacHi ? '2.5' : '1.7')}" />
                    <rect x="${(n.x - n.w / 2).toFixed(1)}" y="${n.y - 23}" width="6" height="46" rx="3" fill="${fm.color}" />
                    <text class="m42-braid-title" x="${n.x + 2.5}" y="${n.y - 3}" text-anchor="middle" fill="var(--foreground)" font-size="12.2" font-weight="700">${escapeHtml(n.label)}</text>
                    <text class="m42-braid-sub" x="${n.x + 2.5}" y="${n.y + 13.5}" text-anchor="middle" fill="${n.isNew ? 'var(--faction-death-guard-base)' : ''}" font-size="10.2" font-weight="${n.isNew ? '700' : '600'}">${escapeHtml(n.sub)}</text>
                  </g>
                `;
              }).join('')}
            </svg>
            ${m42OmniStripHtml}
          </div>
        `;
      };

      const renderAuthorArcsHtml = () => renderUnifiedSpineBlocksHtml(
        M42_AUTHOR_ARCS.map(arc => ({
          title: isZh() ? arc.zhTitle : arc.title,
          meta: arc.author,
          subtitle: isZh() ? arc.zhSubtitle : arc.subtitle,
          items: arc.lanes.flatMap(lane => {
            const fm = M42_FACTION_META[lane.factionKey] || M42_FACTION_META.default;
            return lane.bookIds.map(id => {
              const bk = BOOK_MAP[id];
              const coreStep = M42_SPINE_STEP_MAP[id];
              const isCawl = lane.factionKey === 'mechanicus';
              const shortTag = bk && bk.series
                ? String(bk.series).replace(/^Dawn of Fire\s*/i, 'DoF ').replace(/^Vaults of Terra\s*/i, 'Vaults ').replace(/^Watchers of the Throne\s*/i, 'Watchers ').replace(/^Belisarius Cawl\s*/i, 'Cawl ').replace(/^The Lords of Silence\s*/i, 'Lords ').replace(/^Blood Angels\s*/i, 'BA ').replace(/\s*\(.*?\)\s*/g, '').trim()
                : '';
              const badge = (id === 'realm-of-silence' || id === 'ghost-legion')
                ? ui('2026 Sequel', '2026 续作')
                : (coreStep ? `Core #${coreStep.step}` : (isCawl ? ui('Parallel', '并行') : ''));
              const badgeColor = (id === 'realm-of-silence' || id === 'ghost-legion') ? '#84CC16' : fm.color;
              return { book: bk, fk: lane.factionKey, fm, ev: M42_EVENT_MAP[id] || '', shortTag, badge, badgeColor };
            });
          })
        })),
        { cardPrefix: 'm42-card-', activeFaction, activeEvent }
      );

      const parallelShelfHtml = showParallel ? `
        <div class="m42-parallel-shelf space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm font-bold text-[var(--foreground)]">${ui('Parallel Tracks — Other Authors & Fronts', '并行支线 — 其他作者与外围战线')}</h3>
              <p class="text-xs text-[var(--muted-foreground)]">${ui('Branch into these side-fronts anytime after reading Chris Wraight, Guy Haley, or Mike Brooks above.', '读完上方 Chris Wraight、Guy Haley 或 Mike Brooks 主线后，可随时按阵营切入下列并行战线。')}</p>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${otherParallelEntries.map(grp => `
              <div class="m42-parallel-card space-y-2" style="--track-accent: ${grp.track.accent};">
                <div class="text-xs font-bold text-[var(--foreground)]">${escapeHtml(isZh() ? grp.track.zhTitle : grp.track.title)}</div>
                <div class="space-y-1.5">
                  ${grp.entries.map(en => {
                    const pb = BOOK_MAP[en.bookId];
                    if (!pb) return '';
                    const fm = getBookFactionColorMeta(pb);
                    const fk = Object.keys(M42_FACTION_META).find(k => M42_FACTION_META[k] === fm) || 'default';
                    const pCamp = FACTION_CAMP_40K[fk] || 'imperium';
                    const pLit = (activeCamp40k === 'all' || activeCamp40k === pCamp) && (activeFaction === 'all' || activeFaction === fk);
                    return `
                      <div id="m42-card-${escapeHtml(pb.id)}" data-faction-anchor="${escapeHtml(fk)}" class="rounded-lg px-2.5 py-2 bg-[var(--card)] border border-[var(--card-border)] flex flex-col gap-1 ${pLit ? '' : 'm42-is-dimmed'}" style="border-left: 3px solid ${fm.color}; ${activeFaction === fk ? `box-shadow: 0 0 0 2px ${fm.color};` : ''}">
                        <div class="flex items-start justify-between gap-2">
                          <button type="button" data-m42-inspect="${escapeHtml(pb.id)}" class="text-left text-xs font-bold text-[var(--foreground)] hover:text-[var(--link)] leading-snug cursor-pointer">${escapeHtml(tBookTitle(pb))}</button>
                          <span class="m42-faction-pill shrink-0" style="--faction-accent: ${fm.color}; padding: 0 6px; font-size: 10px;"><span class="m42-faction-dot" style="width:6px;height:6px;"></span><span>${escapeHtml(isZh() ? fm.zh : fm.en)}</span></span>
                        </div>
                        <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
                          <span>${escapeHtml(pb.author)}</span><span>·</span><span class="font-mono">${escapeHtml(tPubYear(pb.pubYear))}</span>
                          ${pb.scope ? `<span>·</span><span class="font-mono">${escapeHtml(pb.scope)}</span>` : ''}
                          ${renderAudioBadgeHtml(pb, { compact: true })}
                          <button type="button" data-m42-graph="${escapeHtml(pb.id)}" class="ml-auto font-semibold text-[var(--link)] hover:underline cursor-pointer">${ui('Timeline →', '时间线 →')}</button>
                        </div>
                        <p class="text-[11px] text-[var(--muted-foreground)] leading-snug">${escapeHtml(isZh() ? en.zhNote : en.note)}</p>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : '';

      const rowsHtml = M42_CORE_SPINE.map(sp => {
        const bk = BOOK_MAP[sp.bookId];
        if (!bk) return '';
        const rawParallels = (PARALLEL_BY_ANCHOR[sp.bookId] || []).filter(item =>
          activeCat === 'all' || item.track.id === activeCat
        );
        const allAnchorParallels = PARALLEL_BY_ANCHOR[sp.bookId] || [];

        // Group parallel entries by track for clean side-cards
        const byTrack = [];
        const seenTrack = new Map();
        rawParallels.forEach(item => {
          let grp = seenTrack.get(item.track.id);
          if (!grp) {
            grp = { track: item.track, entries: [] };
            seenTrack.set(item.track.id, grp);
            byTrack.push(grp);
          }
          grp.entries.push(item.entry);
        });

        const renderTrackCardInner = (grp) => {
          const tr = grp.track;
          const trShort = isZh() ? tr.zhShortLabel : tr.shortLabel;
          const trTitle = isZh() ? tr.zhTitle : tr.title;
          const timingTxt = grp.entries[0] ? (isZh() ? grp.entries[0].zhTiming : grp.entries[0].timing) : '';
          return `
            <div class="m42-parallel-card space-y-2" style="--track-accent: ${tr.accent};">
              <div class="flex flex-wrap items-center justify-between gap-1.5">
                <span class="parallel-track-pill" style="--track-accent: ${tr.accent};">⇢ ${escapeHtml(trShort)}</span>
                <span class="text-[11px] font-mono text-[var(--muted-foreground)]">${escapeHtml(timingTxt)}</span>
              </div>
              <div class="text-[11px] font-semibold text-[var(--muted-foreground)]">${escapeHtml(trTitle)}</div>
              <div class="space-y-1.5">
                ${grp.entries.map(en => {
                  const pb = BOOK_MAP[en.bookId];
                  if (!pb) return '';
                  const note = isZh() ? en.zhNote : en.note;
                  return `
                    <div class="rounded-lg px-2.5 py-2 bg-[var(--card)] border border-[var(--card-border)] flex flex-col gap-1">
                      <div class="flex items-start justify-between gap-2">
                        <button type="button" data-m42-inspect="${escapeHtml(pb.id)}" class="text-left text-xs font-bold text-[var(--foreground)] hover:text-[var(--link)] leading-snug cursor-pointer">
                          ${escapeHtml(tBookTitle(pb))}
                        </button>
                        <button type="button" data-m42-graph="${escapeHtml(pb.id)}" class="text-[11px] font-semibold text-[var(--link)] hover:underline shrink-0 cursor-pointer">
                          ${ui('Graph →', '图谱 →')}
                        </button>
                      </div>
                      <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
                        <span>${escapeHtml(pb.author)}</span>
                        <span>·</span>
                        <span class="font-mono tabular-nums">${escapeHtml(tPubYear(pb.pubYear))}</span>
                        ${pb.scope ? `<span>·</span><span class="font-mono">${escapeHtml(pb.scope)}</span>` : ''}
                        ${renderAudioBadgeHtml(pb, { compact: true })}
                      </div>
                      <p class="text-[11px] text-[var(--muted-foreground)] leading-snug">${escapeHtml(note)}</p>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        };

        const desktopBranchHtml = showParallel && byTrack.length
          ? `<div class="m42-parallel-branch m42-parallel-desktop flex-col gap-2.5">${byTrack.map(renderTrackCardInner).join('')}</div>`
          : (showParallel ? `<div class="m42-parallel-desktop items-center text-[11px] text-[var(--muted-foreground)] italic pt-3">${ui('Pure Core Spine milestone — stay on the main highway.', '纯主线节点 —— 顺着主干继续阅读即可。')}</div>` : '');

        const mobileAccordionHtml = showParallel && byTrack.length
          ? `
            <details class="parallel-mobile-accordion mt-2">
              <summary class="cursor-pointer select-none flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold bg-[var(--content)] text-[var(--foreground)] border border-dashed border-[var(--card-border)]">
                <span class="inline-flex items-center gap-1.5">
                  <span>+ ${rawParallels.length} ${isZh() ? '部并行支线读物' : (rawParallels.length === 1 ? 'parallel read' : 'parallel reads')}</span>
                </span>
                <span class="inline-flex flex-wrap items-center gap-1">
                  ${byTrack.map(g => `<span class="parallel-track-pill" style="--track-accent: ${g.track.accent};">${escapeHtml(isZh() ? g.track.zhShortLabel : g.track.shortLabel)}</span>`).join('')}
                </span>
              </summary>
              <div class="mt-2 space-y-2">${byTrack.map(renderTrackCardInner).join('')}</div>
            </details>
          `
          : '';

        const isSel = state.drawerOpen && !state.pinnedOmniId && state.selectedId === bk.id;
        const fm = getBookFactionColorMeta(bk);
        const fk = Object.keys(M42_FACTION_META).find(k => M42_FACTION_META[k] === fm) || 'default';
        const cLit = activeFaction === 'all' || activeFaction === fk;
        return `
          <div class="m42-highway-row">
            <div class="min-w-0">
              <div id="m42-card-${escapeHtml(bk.id)}" data-faction-anchor="${escapeHtml(fk)}" class="m42-spine-card ${isSel ? 'ring-2' : ''} ${cLit ? '' : 'm42-is-dimmed'}" style="--faction-accent: ${fm.color}; --faction-ink: ${fm.ink}; ${(isSel || activeFaction === fk) ? `box-shadow: 0 0 0 2px ${fm.color};` : ''}">
                <div class="flex items-start gap-3">
                  <span class="m42-step-num shrink-0" style="--faction-accent: ${fm.color}; --faction-ink: ${fm.ink};" aria-label="${ui(`Step ${sp.step} of 8`, `第 ${sp.step} / 8 步`)}">${sp.step}</span>
                  <div class="min-w-0 flex-1 space-y-1.5">
                    <div class="flex flex-wrap items-start justify-between gap-2">
                      <button type="button" data-m42-inspect="${escapeHtml(bk.id)}" class="text-left text-sm sm:text-[15px] font-bold text-[var(--foreground)] hover:text-[var(--link)] leading-snug cursor-pointer">
                        ${escapeHtml(tBookTitle(bk))}
                      </button>
                      <span class="font-mono text-[11px] tabular-nums text-[var(--muted-foreground)] shrink-0">${escapeHtml(tPubYear(bk.pubYear))}</span>
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
                      <span class="m42-faction-pill" style="--faction-accent: ${fm.color};"><span class="m42-faction-dot"></span><span>${escapeHtml(isZh() ? fm.zh : fm.en)}</span></span>
                      <span class="font-semibold text-[var(--secondary-foreground)]">${escapeHtml(bk.author)}</span>
                      <span>·</span>
                      <span class="font-mono text-[11px]">${escapeHtml(bk.inUniverseDate)}</span>
                      ${bk.scope ? `<span>·</span><span class="font-mono text-[11px]">${escapeHtml(bk.scope)}</span>` : ''}
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5">
                      ${renderLoreRoleBadgesHtml(bk, { compact: true, max: 2 })}
                      ${bk.id === 'lords-of-silence' && BOOK_MAP['realm-of-silence'] ? `<button type="button" data-m42-inspect="realm-of-silence" class="m42-sequel-link-btn">══► ${ui('Sequel: Realm of Silence (2026)', '续作：《寂静之域》(2026)')}</button>` : ''}
                      ${!showParallel && allAnchorParallels.length ? `
                        <button type="button" data-m42-expand-parallel="1" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--content)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] border border-dashed border-[var(--card-border)] cursor-pointer transition-colors">
                          + ${allAnchorParallels.length} ${isZh() ? '部并行支线' : (allAnchorParallels.length === 1 ? 'parallel read' : 'parallel reads')}
                        </button>
                      ` : ''}
                    </div>
                    <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(isZh() ? sp.zhRoleNote : sp.roleNote)}</p>
                    <div class="pt-1 flex flex-wrap items-center gap-2 text-xs">
                      <button type="button" data-m42-inspect="${escapeHtml(bk.id)}" class="ui-btn-secondary text-[11px] px-2.5 py-1">${ui('Details', '查看详情')}</button>
                      <button type="button" data-m42-slice="${escapeHtml(bk.id)}" class="ui-btn-ghost text-[11px] px-2 py-1">${ui('Path', '前置路线')}</button>
                      <button type="button" data-m42-graph="${escapeHtml(bk.id)}" class="text-[11px] font-semibold text-[var(--link)] hover:underline ml-auto cursor-pointer">${ui('Open in Graph →', '在图谱中查看 →')}</button>
                    </div>
                  </div>
                </div>
              </div>
              ${mobileAccordionHtml}
            </div>
            ${desktopBranchHtml}
          </div>
        `;
      }).join('');

      root.innerHTML = `
        <div class="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 pb-4 border-b border-[var(--card-border)]">
          <div class="space-y-1.5 prose-measure">
            <div class="flex flex-wrap items-center gap-2">
              <h2 class="text-base sm:text-lg font-bold text-[var(--foreground)]">
                ${spineMode === 'setting'
                  ? ui('40K Reading Guide — M42 Modern Spine', '40K 阅读指南 — M42 现代主线')
                  : ui('40K (M31–M42) — 5 Catalog Eras', '40K（M31–M42）— 五大书目纪元')}
              </h2>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold" style="background: color-mix(in srgb, var(--primary) 16%, var(--content)); color: var(--foreground); border: 1px solid color-mix(in srgb, var(--primary) 42%, transparent);">
                ${total40k} ${ui('catalog works', '部收录作品')}
              </span>
            </div>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
              ${spineMode === 'setting'
                ? ui(
                  `Modern 40K’s post-Great Rift story in 4 stages (${settingNodes40k.length} essentials, ${settingAuthorCount40k} authors). Pre-Rift classics (Eisenhorn, Gaunt, Night Lords, Infinite & Divine) live in the 8 Reading Paths below and 5 Catalog Eras.`,
                  `大裂隙后的现代 40K 四阶段主线（${settingAuthorCount40k} 位作者共 ${settingNodes40k.length} 部核心）。裂隙前经典（艾森霍恩、幽灵军团、午夜领主、无限与神圣）见下方「8 条阅读路线」与「五大书目纪元」。`
                )
                : ui(
                  'Browse the complete 40K catalog (M31–M42) across all five chronological eras, jumping straight into the Story Timeline or Full Catalog.',
                  '按五个时间纪元浏览全部 40K 书目（M31–M42），一键直达对应纪元的故事时间线或完整书目表。'
                )}
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <div class="ui-seg-group shrink-0" role="group" aria-label="${ui('40K guide view', '40K 指南视图')}">
              <button type="button" data-primer-spine-mode="setting" aria-pressed="${spineMode === 'setting'}" class="ui-seg-btn px-2.5 text-xs ${spineMode === 'setting' ? 'is-active' : ''}">${ui(`M42 Modern Spine (${settingNodes40k.length})`, `M42 现代主线 (${settingNodes40k.length})`)}</button>
              <button type="button" data-primer-spine-mode="phases" aria-pressed="${spineMode === 'phases'}" class="ui-seg-btn px-2.5 text-xs ${spineMode === 'phases' ? 'is-active' : ''}">${ui(`5 Catalog Eras (${total40k})`, `五大书目纪元 (${total40k})`)}</button>
            </div>
            <button type="button" id="primer-parallel-toggle" aria-pressed="${!showParallel}" class="${!showParallel ? 'ui-btn-primary' : 'ui-btn-secondary'} text-xs">
              <span>${ui('Core Spine Only', '仅核心主线')}</span>
              <span class="ml-1 font-mono tabular-nums opacity-85">${!showParallel ? ui('ON', '开') : ui('OFF', '关')}</span>
            </button>
            <button type="button" id="primer-40k-catalog-btn" class="ui-btn-secondary text-xs">${ui('All 40K in Catalog →', '查看全部 40K 书目 →')}</button>
            <button type="button" id="primer-highlight-m42-btn" class="ui-btn-secondary text-xs">
              ${ui('Highlight in Timeline →', '在时间线高亮 →')}
            </button>
          </div>
        </div>

        ${spineMode === 'setting'
          ? `
            <div id="m42-spine-filter-mount"></div>
            ${renderM42SettingSpineHtml()}
            ${showParallel
              ? parallelShelfHtml
              : `<div class="text-xs text-[var(--muted-foreground)] bg-[var(--content)] rounded-lg px-3 py-2 border border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2">
                  <span>${ui('Core Spine Only — Parallel Tracks are tucked away to keep the M42 spine clean.', '当前处于核心主线精简模式 —— 并行支线已折叠，保持 M42 主干清晰易读。')}</span>
                  <button type="button" data-m42-expand-parallel="1" class="text-[var(--link)] font-semibold hover:underline cursor-pointer shrink-0">${ui(`Reveal all ${totalParallel} parallel reads →`, `展开全部 ${totalParallel} 部并行支线 →`)}</button>
                </div>`
            }
            <div class="pt-3 space-y-2 border-t border-[var(--card-border)]">
              <div class="ui-section-label">${ui(`Explore All ${total40k} Works by Catalog Era (M31–M42)`, `按五大书目纪元浏览全部 ${total40k} 部 40K 作品（M31–M42）`)}</div>
              ${phaseCards40k}
            </div>
          `
          : phaseCards40k
        }

        <aside class="era-bridge-callout flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4" role="note" aria-label="${ui('30K Prequel Era bridge note', '30K 前传纪元跳转提示')}">
          <p class="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed prose-measure">
            ${isZh()
              ? '想了解基里曼、莱昂、阿巴顿或考尔背后的神话往史？切换到 <strong>30K 前传纪元（M30–M31）</strong>视图即可探索《荷鲁斯之乱》《泰拉围城》与《大清洗》，且不会干扰 M42 主线顺序。'
              : 'Looking for the mythic backstory behind Guilliman, the Lion, Abaddon, or Cawl? Switch to the <strong>30K Prequel Era (M30–M31)</strong> view to explore the Horus Heresy, Siege of Terra, and The Scouring without cluttering M42.'}
          </p>
          <button type="button" id="primer-switch-30k-bridge-btn" class="ui-btn-secondary text-xs shrink-0 self-start sm:self-center" style="border-color: var(--warning);">
            ${ui('30K Prequel Era (M30–M31) →', '切换至 30K 前传纪元 →')}
          </button>
        </aside>
      `;

      const bridge30kBtn = root.querySelector('#primer-switch-30k-bridge-btn');
      if (bridge30kBtn) {
        bridge30kBtn.addEventListener('click', () => setEraScope('30k', { scrollToTop: true }));
      }
      const cat40Btn = root.querySelector('#primer-40k-catalog-btn');
      if (cat40Btn) {
        cat40Btn.addEventListener('click', () => {
          recordNavOrigin('Reading Paths (40K)', '阅读路线（40K）');
          state.eraScope = '40k';
          state.subEra30k = 'all';
          state.era = 'all';
          state.scopeMode = 'all';
          state.tableSubTab = 'books';
          state.tableSeriesFilter = null;
          state.tableAuthorFilter = null;
          syncEraSelectOptions();
          switchTab('table', { fromHash: true });
          pushAppUrl({ tab: 'table', eraScope: '40k', scope: 'all' });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
      root.querySelectorAll('[data-open-40k-phase-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          const tab = btn.getAttribute('data-open-40k-phase-tab');
          const phId = btn.getAttribute('data-open-40k-phase-id');
          recordNavOrigin('Reading Paths (40K)', '阅读路线（40K）');
          state.eraScope = '40k';
          state.subEra30k = 'all';
          state.era = phId;
          state.scopeMode = 'all';
          state.tableSubTab = 'books';
          state.tableSeriesFilter = null;
          state.tableAuthorFilter = null;
          syncEraSelectOptions();
          switchTab(tab, { fromHash: true });
          pushAppUrl({ tab, era: phId, eraScope: '40k', scope: 'all' });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
      const coreOnlyBtn = root.querySelector('#primer-parallel-toggle');
      if (coreOnlyBtn) {
        coreOnlyBtn.addEventListener('click', () => setShowParallelTracks(!state.showParallelTracks));
      }
      const mount40 = root.querySelector('#m42-spine-filter-mount');
      if (mount40) {
        const has40Filter = activeCamp40k !== 'all' || activeFaction !== 'all' || activeEvent !== 'all' || (showParallel && activeCat !== 'all');
        const totalParallelVisible = otherParallelEntries.reduce((s, g) => s + g.entries.length, 0);
        const statusParts = isZh()
          ? `${litSettingCount40k} / ${settingNodes40k.length} 主线高亮${showParallel ? ` · 并行 ${totalParallelVisible} 部` : ''}`
          : `${litSettingCount40k} / ${settingNodes40k.length} spine highlighted${showParallel ? ` · ${totalParallelVisible} parallel` : ''}`;
        mount40.appendChild(buildSpineFilterPanel({
          ariaLabel: ui('Filter M42 Modern Spine by camp, faction, and parallel track', '按阵营、派系与并行支线筛选 M42 现代主线'),
          campAriaLabel: ui('Filter M42 Modern Spine by camp', '按阵营筛选 M42 现代主线'),
          campLabel: ui('Camp:', '阵营：'),
          factionAriaLabel: ui('Filter M42 Modern Spine by faction', '按派系筛选 M42 现代主线'),
          factionLabel: ui('Factions:', '派系：'),
          parallelAriaLabel: ui('Filter parallel tracks by category', '按类别筛选并行支线'),
          parallelLabel: ui('Parallel Track:', '并行支线：'),
          statusText: statusParts,
          hasActiveFilter: has40Filter,
          onReset: () => {
            state.primerCampFilter = 'all';
            state.primerFactionFilter = 'all';
            state.primerBraidEvent = 'all';
            state.primerParallelCategory = 'all';
            renderM42CoreSpineSection();
          },
          campItems: [
            {
              id: 'all',
              label: ui('All', '全部'),
              countText: settingNodes40k.length,
              factionSlug: 'default',
              dataAttr: 'data-primer-camp',
              active: activeCamp40k === 'all' && activeFaction === 'all',
              onClick: () => {
                state.primerCampFilter = 'all';
                state.primerFactionFilter = 'all';
                renderM42CoreSpineSection();
              }
            },
            ...MACRO_CAMPS_40K.map(mc => ({
              id: mc.id,
              label: isZh() ? mc.zh : mc.en,
              countText: spineCampCounts40k[mc.id] || 0,
              factionSlug: mc.slug,
              glyph: mc.glyph,
              dataAttr: 'data-primer-camp',
              dot: true,
              active: activeCamp40k === mc.id,
              dimmed: activeCamp40k !== 'all' && activeCamp40k !== mc.id,
              onClick: () => {
                const nextCamp = state.primerCampFilter === mc.id ? 'all' : mc.id;
                state.primerCampFilter = nextCamp;
                if (nextCamp !== 'all' && state.primerFactionFilter !== 'all' && (FACTION_CAMP_40K[state.primerFactionFilter] || 'imperium') !== nextCamp) {
                  state.primerFactionFilter = 'all';
                }
                renderM42CoreSpineSection();
              }
            }))
          ],
          factionItems: M42_FACTION_ORDER.filter(fk => (spineFacCounts40k[fk] || 0) + (parallelFacCounts40k[fk] || 0) > 0).map(fk => {
            const fm = M42_FACTION_META[fk] || M42_FACTION_META.default;
            const camp = FACTION_CAMP_40K[fk] || 'imperium';
            const spineCnt = spineFacCounts40k[fk] || 0;
            const parCnt = parallelFacCounts40k[fk] || 0;
            const isParOnly = spineCnt === 0 && parCnt > 0;
            const countText = showParallel
              ? (isParOnly ? String(parCnt) : (parCnt > 0 ? `${spineCnt}+${parCnt}` : String(spineCnt)))
              : (isParOnly ? `+${parCnt}` : String(spineCnt));
            const isAct = activeFaction === fk;
            const isDim = (activeFaction !== 'all' && !isAct) || (activeFaction === 'all' && activeCamp40k !== 'all' && camp !== activeCamp40k);
            return {
              id: fk,
              label: isZh() ? fm.zh : fm.en,
              countText,
              factionSlug: fm.slug,
              glyph: fm.glyph,
              dataAttr: 'data-primer-faction',
              dot: true,
              active: isAct,
              dimmed: isDim,
              parallelOnly: !showParallel && isParOnly,
              title: isParOnly && !showParallel
                ? ui(`In Parallel Tracks (${parCnt}) — click to reveal & filter`, `位于并行支线（${parCnt} 部）— 点击自动展开并筛选`)
                : undefined,
              onClick: () => {
                const nextFac = state.primerFactionFilter === fk ? 'all' : fk;
                state.primerFactionFilter = nextFac;
                if (nextFac !== 'all' && state.primerCampFilter !== 'all' && state.primerCampFilter !== camp) {
                  state.primerCampFilter = 'all';
                }
                if (nextFac !== 'all' && isParOnly && !state.showParallelTracks) {
                  setShowParallelTracks(true);
                } else {
                  renderM42CoreSpineSection();
                }
                if (nextFac !== 'all') {
                  requestAnimationFrame(() => {
                    const target = root.querySelector(`[data-faction-anchor="${nextFac}"]`);
                    if (target) {
                      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      pulseElement(target);
                    }
                  });
                }
              }
            };
          }),
          parallelItems: showParallel ? catPills.map(cp => ({
            id: cp.id,
            label: cp.label,
            count: cp.count,
            factionSlug: cp.id === 'all' ? 'default' : `ptrack-${cp.id}`,
            glyph: cp.id === 'all' ? '●' : getFactionToken(`ptrack-${cp.id}`).glyph,
            active: activeCat === cp.id,
            onClick: () => {
              state.primerParallelCategory = cp.id;
              renderM42CoreSpineSection();
            }
          })) : null
        }));
      }
      root.querySelectorAll('[data-primer-spine-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          const next = btn.getAttribute('data-primer-spine-mode');
          state.primerSpineMode = next === 'phases' ? 'phases' : 'setting';
          state.primerBraidEvent = 'all';
          state.primerCampFilter = 'all';
          state.primerFactionFilter = 'all';
          renderM42CoreSpineSection();
        });
      });
      const triggerM42SelectAnim = (el) => {
        root.querySelectorAll('.m42-braid-node.is-selected, .m42-braid-node.is-select-pop, [data-m42-omni].is-selected').forEach(node => {
          node.classList.remove('is-selected', 'is-select-pop');
        });
        if (!el) return;
        el.classList.add('is-selected');
        void el.getBoundingClientRect();
        el.classList.add('is-select-pop');
        window.setTimeout(() => el.classList.remove('is-select-pop'), 380);
      };
      const activateBraidNode = (el) => {
        const bid = el.getAttribute('data-braid-book');
        const oid = el.getAttribute('data-braid-omni');
        if (!bid && !oid) return;
        triggerM42SelectAnim(el);
        const targetSel = el.getAttribute('data-braid-target') || (bid ? `#m42-card-${bid}` : '');
        const scrollEl = targetSel ? (root.querySelector(targetSel) || (bid ? root.querySelector(`#m42-card-${bid}`) : null)) : null;
        if (scrollEl) {
          scrollEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          pulseElement(scrollEl);
        }
        if (oid && OMNI_MAP[oid]) {
          state.pinnedOmniId = oid;
          state.selectedFactionGuideId = null;
          state.pathTargetId = null;
          state.selectedId = null;
          state.drawerOpen = true;
          resetDrawerKey();
          openDetailDrawer();
          renderInspector();
          syncDrawerDom();
        } else if (bid && BOOK_MAP[bid]) {
          state.pinnedOmniId = null;
          state.selectedFactionGuideId = null;
          state.pathTargetId = null;
          state.selectedId = bid;
          state.drawerOpen = true;
          resetDrawerKey();
          openDetailDrawer();
          renderInspector();
          syncDrawerDom();
        }
      };
      root.querySelectorAll('[data-braid-event]').forEach(el => {
        const toggleEv = (ev) => {
          ev.stopPropagation();
          const eid = el.getAttribute('data-braid-event') || 'all';
          state.primerBraidEvent = state.primerBraidEvent === eid ? 'all' : eid;
          renderM42CoreSpineSection();
        };
        el.addEventListener('click', toggleEv);
        el.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggleEv(ev); }
        });
      });
      root.querySelectorAll('[data-braid-book]').forEach(el => {
        el.addEventListener('click', (ev) => { ev.stopPropagation(); activateBraidNode(el); });
        el.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ev.stopPropagation(); activateBraidNode(el); }
        });
      });
      root.querySelectorAll('[data-m42-omni]').forEach(btn => {
        btn.addEventListener('click', () => {
          const oid = btn.getAttribute('data-m42-omni');
          if (!oid || !OMNI_MAP[oid]) return;
          triggerM42SelectAnim(btn);
          state.pinnedOmniId = oid;
          state.selectedId = null;
          state.drawerOpen = true;
          resetDrawerKey();
          openDetailDrawer();
          renderInspector();
          syncDrawerDom();
        });
      });
      root.querySelectorAll('[data-braid-bridge="dof-series"]').forEach(el => {
        const openDofCatalog = (ev) => {
          ev.stopPropagation();
          recordNavOrigin('Reading Paths', '阅读路线');
          state.tableSubTab = 'books';
          if (state.eraScope === '30k') state.eraScope = '40k';
          state.scopeMode = 'all';
          state.era = 'all';
          state.track = 'all';
          state.format = 'all';
          state.formats = new Set(ALL_FORMATS);
          state.entryOnly = false;
          state.cueFilter = 'all';
          state.tableAuthorFilter = null;
          state.tableAuthorFilterNotice = null;
          state.tableSeriesFilter = 'Dawn of Fire';
          state.tableGwFilter = 'all';
          state.tableParallelFilter = 'all';
          state.activeFactionGuideId = null;
          state.search = '';
          const si = document.getElementById('search-input');
          if (si) si.value = '';
          state.drawerOpen = false;
          syncEraSelectOptions();
          switchTab('table', { fromHash: true });
          syncAuthorsUrl(false);
          updateAllViews();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        };
        el.addEventListener('click', openDofCatalog);
        el.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openDofCatalog(ev); }
        });
      });
      root.querySelectorAll('[data-m42-expand-parallel]').forEach(btn => {
        btn.addEventListener('click', () => setShowParallelTracks(true));
      });
      root.querySelectorAll('[data-primer-pcat]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.primerParallelCategory = btn.dataset.primerPcat;
          renderM42CoreSpineSection();
        });
      });
      const hiBtn = root.querySelector('#primer-highlight-m42-btn');
      if (hiBtn) {
        hiBtn.addEventListener('click', () => {
          state.activePathId = 'm42-core-spine';
          state.eraScope = '40k';
          state.subEra30k = 'all';
          state.era = 'all';
          state.focusedGraphId = null;
          state.pinnedOmniId = null;
          state.activeFactionGuideId = null;
          state.selectedFactionGuideId = null;
          state.activeVibeGlowId = null;
          syncEraSelectOptions();
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', path: 'm42-core-spine', scope: state.scopeMode !== 'core' ? state.scopeMode : undefined });
          updateAllViews();
          requestAnimationFrame(() => requestAnimationFrame(() => scrollToBookInGraph('emperors-legion', true)));
        });
      }
      root.querySelectorAll('[data-m42-inspect]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.m42Inspect;
          if (!BOOK_MAP[bid]) return;
          state.pinnedOmniId = null;
          state.selectedFactionGuideId = null;
          state.pathTargetId = null;
          state.selectedId = bid;
          openDetailDrawer();
          renderM42CoreSpineSection();
        });
      });
      root.querySelectorAll('[data-m42-slice]').forEach(btn => {
        btn.addEventListener('click', () => {
          openPathSlicer(btn.dataset.m42Slice, { tab: 'graph', coreOnly: !state.showParallelTracks });
        });
      });
      root.querySelectorAll('[data-m42-graph]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.m42Graph;
          const expanded = ensureBookVisibleForJump(bid);
          if (expanded && state.scopeMode === 'all') state.showParallelTracks = true;
          state.selectedId = bid;
          state.focusedGraphId = bid;
          state.pinnedOmniId = null;
          state.activePathId = null;
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', book: bid, scope: (expanded || state.scopeMode === 'all') ? 'all' : (state.scopeMode !== 'core' ? state.scopeMode : undefined) });
          if (window.innerWidth >= 1024) openDetailDrawer();
          else { state.drawerOpen = false; syncDrawerDom(); }
          updateAllViews();
          requestAnimationFrame(() => requestAnimationFrame(() => scrollToBookInGraph(bid, true)));
        });
      });
    }

const PATH_CATEGORY_MAP = {
      'inquisition-noir-saga': 'starter',
      'gaunts-ghosts-abnett': 'starter',
      'night-lords-adb': 'starter',
      'haley-m42-arc': 'm42',
      'wraight-terra-arc': 'm42',
      'brooks-non-sanctus': 'm42',
      'fabius-bile-reynolds': 'acclaimed',
      'dark-coil-fehervari': 'acclaimed',
      'adb-heresy-arc': '30k',
      'wraight-scars-30k': '30k',
      'abnett-heresy-arc': '30k',
      'french-siege-30k': '30k'
    };

const PATH_SHORT_TAGLINES = {
      'inquisition-noir-saga': ['Noir detective thriller to the King in Yellow — one voice.', '从黑色侦探悬疑一路通向黄衣之王。'],
      'gaunts-ghosts-abnett': ['“Band of Brothers” in 40K — zero homework needed.', '战锤版兄弟连，零前置门槛。'],
      'night-lords-adb': ['Community #1 Chaos Space Marine trilogy.', '社区公认第一混沌星际战士三部曲。'],
      'haley-m42-arc': ['Baal → Dark Imperium → Belisarius Cawl in one voice.', '巴尔 → 黑暗帝国 → 考尔一线直通。'],
      'wraight-terra-arc': ['Holy Terra politics into the Death Guard duology.', '泰拉权谋衔接《寂静领主》双部曲。'],
      'brooks-non-sanctus': ['Orks, Alpha Legion #1–2, Red Corsairs & The Lion.', '欧克、阿尔法 #1–2、猩红海盗与狮王。'],
      'fabius-bile-reynolds': ['Cult-classic Chaos mad-scientist character trilogy.', '口碑极佳的混沌科学家三部曲。'],
      'dark-coil-fehervari': ['Surreal cosmic horror in Fehervari’s interconnected coil.', '费赫瓦里独一档的心理恐怖谱系。'],
      'adb-heresy-arc': ['Highest-rated Heresy author run: fall to Eternity Gate.', '公认最强荷鲁斯之乱单作者弧线。'],
      'wraight-scars-30k': ['White Scars redemption arc straight into The Scouring.', '白色疤痕封神弧线直通《大清洗》。'],
      'abnett-heresy-arc': ['Opening triumph, Calth, Saturnine & the finale.', '开篇、卡尔斯、《土星》与终局。'],
      'french-siege-30k': ['Espionage, Dorn’s defenses, Solar War & Scouring.', '谍战、泰拉防线、太阳战争与大清洗。']
    };

function renderReadingPaths() {
      renderM42CoreSpineSection();
      const curScope = state.eraScope || '40k';
      const eraPaths = READING_PATHS.filter(p => {
        const cnt30 = p.books.filter(bid => BOOK_MAP[bid] && is30kPrequelBook(BOOK_MAP[bid])).length;
        const cnt40 = p.books.filter(bid => BOOK_MAP[bid] && !is30kPrequelBook(BOOK_MAP[bid])).length;
        if (curScope === 'all') return true;
        if (curScope === '30k') return cnt30 > 0;
        return cnt40 > cnt30;
      });
      const filterDefs = [
        { id: 'all', en: 'All', zh: '全部' },
        { id: 'starter', en: 'Starter', zh: '入门首选' },
        { id: 'm42', en: 'M42', zh: 'M42 主线' },
        { id: 'acclaimed', en: 'Top Rated', zh: '高口碑佳作' },
        { id: '30k', en: '30K', zh: '30K 前传' }
      ];
      let curCat = state.primerPathFilter || 'all';
      if (curCat !== 'all' && !eraPaths.some(p => (PATH_CATEGORY_MAP[p.id] || 'acclaimed') === curCat)) {
        curCat = 'all';
        state.primerPathFilter = 'all';
      }
      const curTaxEra = state.primerTaxEraFilter || 'all';
      const curTaxTier = state.primerTierFilter || 'all';
      const curTaxGw = Boolean(state.primerGatewayOnly);
      const anyTaxActive = curTaxEra !== 'all' || curTaxTier !== 'all' || curTaxGw;
      const matchesPrimerTax = (bid, te, ti, gw) => {
        const bk = BOOK_MAP[bid];
        if (!bk) return false;
        if (te !== 'all' && getBookTaxonomyEra(bk) !== te) return false;
        if (ti !== 'all' && getBookTier(bk) !== ti) return false;
        if (gw && !isBookGateway(bk)) return false;
        return true;
      };
      // When an orthogonal taxonomy filter is active, inspect across ALL Reading Paths so 30K-Heresy / M41-PreRift never silently zero out
      const taxSourcePaths = anyTaxActive ? READING_PATHS : eraPaths;
      const taxBar = document.getElementById('primer-taxonomy-bar');
      if (taxBar) {
        const uniqBooks = new Set();
        READING_PATHS.forEach(p => p.books.forEach(bid => { if (BOOK_MAP[bid]) uniqBooks.add(bid); }));
        const allPathBooks = Array.from(uniqBooks);
        const eraCounts = {};
        TAXONOMY_ERAS.forEach(k => { eraCounts[k] = 0; });
        allPathBooks.forEach(bid => {
          if (matchesPrimerTax(bid, 'all', curTaxTier, curTaxGw)) eraCounts[getBookTaxonomyEra(BOOK_MAP[bid])]++;
        });
        const tierCounts = {};
        TAXONOMY_TIER_ORDER.forEach(k => { tierCounts[k] = 0; });
        allPathBooks.forEach(bid => {
          if (matchesPrimerTax(bid, curTaxEra, 'all', curTaxGw)) tierCounts[getBookTier(BOOK_MAP[bid])]++;
        });
        const gwCnt = allPathBooks.filter(bid => matchesPrimerTax(bid, curTaxEra, curTaxTier, true)).length;
        taxBar.innerHTML = `
          <div class="tax-filter-bar" role="group" aria-label="${ui('Filter reading paths by era, tier, and gateway status', '按分类纪元、分级与新手安全筛选阅读路线')}">
            <div class="tax-filter-group">
              <span class="tax-filter-label">${ui('Era:', '纪元：')}</span>
              <button type="button" data-primer-tax-era="all" aria-pressed="${curTaxEra === 'all'}" class="tax-filter-btn ${curTaxEra === 'all' ? 'is-active' : ''}">${ui('All', '全部')}</button>
              ${TAXONOMY_ERAS.map(k => {
                const m = TAXONOMY_ERA_META[k];
                return `<button type="button" data-primer-tax-era="${k}" aria-pressed="${curTaxEra === k}" title="${escapeHtml(isZh() ? m.zhDesc : m.desc)}" class="tax-filter-btn ${curTaxEra === k ? 'is-active' : ''}">${escapeHtml(isZh() ? m.zhLabel : m.label)} <span class="tax-filter-cnt">${eraCounts[k] || 0}</span></button>`;
              }).join('')}
            </div>
            <span class="hidden sm:inline-block ui-divider-v"></span>
            <div class="tax-filter-group">
              <span class="tax-filter-label">${ui('Tier:', '分级：')}</span>
              <button type="button" data-primer-tax-tier="all" aria-pressed="${curTaxTier === 'all'}" class="tax-filter-btn ${curTaxTier === 'all' ? 'is-active' : ''}">${ui('All', '全部')}</button>
              ${TAXONOMY_TIER_ORDER.map(k => {
                const m = TAXONOMY_TIER_META[k];
                return `<button type="button" data-primer-tax-tier="${k}" aria-pressed="${curTaxTier === k}" title="${escapeHtml(isZh() ? m.zhDesc : m.desc)}" class="tax-filter-btn ${curTaxTier === k ? 'is-active' : ''}">${escapeHtml(isZh() ? m.zhLabel : m.label)} <span class="tax-filter-cnt">${tierCounts[k] || 0}</span></button>`;
              }).join('')}
            </div>
            <span class="hidden sm:inline-block ui-divider-v"></span>
            <button type="button" data-primer-tax-gateway="1" aria-pressed="${curTaxGw}" title="${ui('Highlight paths with safe no-prerequisite entry points', '筛选包含无需前置阅读安全入口的路线')}" class="tax-filter-btn is-gateway ${curTaxGw ? 'is-active' : ''}"><span class="tax-gateway-dot" aria-hidden="true"></span><span>${ui('Newcomer-Safe', '新手安全')}</span> <span class="tax-filter-cnt">${gwCnt}</span></button>
            ${anyTaxActive ? `<button type="button" id="primer-tax-reset-btn" class="tax-filter-reset">${ui('Clear', '清除')}</button>` : ''}
          </div>
        `;
        taxBar.querySelectorAll('[data-primer-tax-era]').forEach(btn => {
          btn.addEventListener('click', () => { state.primerTaxEraFilter = btn.dataset.primerTaxEra || 'all'; renderReadingPaths(); });
        });
        taxBar.querySelectorAll('[data-primer-tax-tier]').forEach(btn => {
          btn.addEventListener('click', () => { state.primerTierFilter = btn.dataset.primerTaxTier || 'all'; renderReadingPaths(); });
        });
        const gwBtn = taxBar.querySelector('[data-primer-tax-gateway]');
        if (gwBtn) gwBtn.addEventListener('click', () => { state.primerGatewayOnly = !state.primerGatewayOnly; renderReadingPaths(); });
        const rstBtn = taxBar.querySelector('#primer-tax-reset-btn');
        if (rstBtn) rstBtn.addEventListener('click', () => {
          state.primerTaxEraFilter = 'all';
          state.primerTierFilter = 'all';
          state.primerGatewayOnly = false;
          renderReadingPaths();
        });
      }
      const catFiltered = curCat === 'all'
        ? taxSourcePaths
        : taxSourcePaths.filter(p => (PATH_CATEGORY_MAP[p.id] || 'acclaimed') === curCat);
      const pathsToShow = anyTaxActive
        ? catFiltered.filter(p => p.books.some(bid => matchesPrimerTax(bid, curTaxEra, curTaxTier, curTaxGw)))
        : catFiltered;
      const taxMatchedSourcePaths = anyTaxActive
        ? taxSourcePaths.filter(p => p.books.some(bid => matchesPrimerTax(bid, curTaxEra, curTaxTier, curTaxGw)))
        : taxSourcePaths;
      const filterBar = document.getElementById('primer-path-filter-bar');
      if (filterBar) {
        filterBar.innerHTML = filterDefs.map(fd => {
          const cnt = fd.id === 'all' ? taxMatchedSourcePaths.length : taxMatchedSourcePaths.filter(p => (PATH_CATEGORY_MAP[p.id] || 'acclaimed') === fd.id).length;
          if (fd.id !== 'all' && cnt === 0) return '';
          const act = curCat === fd.id;
          return `<button type="button" data-path-cat="${fd.id}" aria-pressed="${act}" class="px-2.5 py-1 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${act ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-[var(--content)] text-[var(--muted-foreground)] border-[var(--card-border)] hover:text-[var(--foreground)]'}">${isZh() ? fd.zh : fd.en} <span class="font-mono tabular-nums opacity-75">${cnt}</span></button>`;
        }).join('');
        filterBar.querySelectorAll('[data-path-cat]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.primerPathFilter = btn.getAttribute('data-path-cat') || 'all';
            renderReadingPaths();
          });
        });
      }
      const hidden30kPathsCount = (!anyTaxActive && curScope === '40k')
        ? READING_PATHS.length - eraPaths.length
        : 0;
      const heading = document.getElementById('primer-paths-heading');
      if (heading) {
        heading.textContent = anyTaxActive
          ? (isZh() ? `${pathsToShow.length} 条匹配路线` : `${pathsToShow.length} Matching Reading Paths`)
          : (curScope === '30k'
            ? (isZh() ? `${pathsToShow.length} 条 30K 同作者路线` : `${pathsToShow.length} 30K Author-Led Paths`)
            : (curScope === '40k'
              ? (isZh() ? `${pathsToShow.length} 条 40K 同作者路线` : `${pathsToShow.length} 40K Reading Paths`)
              : (isZh() ? `${pathsToShow.length} 条同作者精选路线` : `${pathsToShow.length} Curated Author Paths`)));
      }
      const container = document.getElementById('reading-paths-grid');
      const cardsMarkup = pathsToShow.map(rawPath => {
        const path = tPath(rawPath);
        const hidden30Books = curScope === '40k'
          ? path.books.filter(bid => BOOK_MAP[bid] && is30kPrequelBook(BOOK_MAP[bid]))
          : [];
        const displayBooks = (!anyTaxActive && curScope === '40k')
          ? path.books.filter(bid => BOOK_MAP[bid] && !is30kPrequelBook(BOOK_MAP[bid]))
          : path.books;
        const lastBookId = displayBooks[displayBooks.length - 1] || rawPath.books[rawPath.books.length - 1];
        const tagPair = PATH_SHORT_TAGLINES[rawPath.id];
        const shortDesc = tagPair ? (isZh() ? tagPair[1] : tagPair[0]) : path.desc;
        const ratingMeta = rawPath.ratingSource
          ? `<div class="text-[10.5px] font-medium text-[var(--muted-foreground)] flex items-center gap-1.5"><span style="color: var(--warning);">★</span><span>${ui('Reader-rated:', '读者口碑：')} ${escapeHtml(rawPath.ratingSource)}</span></div>`
          : '';
        return `
        <div id="guide-path-${escapeHtml(path.id)}" data-guide-path="${escapeHtml(path.id)}" class="bg-[var(--content)] rounded-xl p-3.5 border border-[var(--card-border)] flex flex-col justify-between gap-3 transition-colors">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-bold text-[var(--foreground)]">${escapeHtml(path.name)}</h3>
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--card)] text-[var(--muted-foreground)] border border-[var(--card-border)]">
                  ${escapeHtml(path.badge)} · <span class="font-mono tabular-nums">${displayBooks.length}</span>
                </span>
              </div>
            </div>
            <p class="text-xs text-[var(--muted-foreground)] leading-snug" title="${escapeHtml(path.desc)}">${escapeHtml(shortDesc)}</p>
            ${ratingMeta}
            ${hidden30Books.length ? `
              <button type="button" data-path-jump-30k="${escapeHtml(hidden30Books[0])}" class="cross-era-pill">
                <span>↶</span>
                <span>${isZh() ? `含 ${hidden30Books.length} 部 30K 前传步骤（点击切换）` : `+${hidden30Books.length} in 30K Era`}</span>
                <span>→</span>
              </button>
            ` : ''}
            <div class="flex flex-wrap items-center gap-1.5 pt-1">
              ${displayBooks.map((bid, i) => {
                const bk = BOOK_MAP[bid];
                const is30 = is30kPrequelBook(bk);
                const eraTag = (curScope !== '40k' && is30)
                  ? '<span class="era-badge era-badge--30k" style="font-size:9px;padding:0 5px;">30K</span>'
                  : (curScope === '30k' && !is30 ? '<span class="era-badge era-badge--40k" style="font-size:9px;padding:0 5px;">40K</span>' : '');
                const fmChip = getBookFactionColorMeta(bk);
                const taxMatched = anyTaxActive ? matchesPrimerTax(bid, curTaxEra, curTaxTier, curTaxGw) : false;
                const taxChipCls = anyTaxActive ? (taxMatched ? ' is-tax-match' : ' is-tax-dim') : '';
                return `
                  <button type="button" data-book="${bid}" data-path-id="${escapeHtml(path.id)}" style="--chip-accent: ${fmChip.color};" title="${escapeHtml((isZh() ? fmChip.zh : fmChip.en) + ' · ' + getBookTaxonomyEra(bk) + ' · ' + getBookTier(bk) + (isBookGateway(bk) ? ' · Newcomer-Safe' : '') + (getAudioTooltipText(bk) ? ' · ' + getAudioTooltipText(bk) : ''))}" class="path-book-chip${taxChipCls} inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs bg-[var(--card)] hover:bg-[var(--background)] text-[var(--foreground)] cursor-pointer transition-colors">
                    <span class="font-mono tabular-nums font-semibold text-[var(--muted-foreground)]">${i + 1}.</span>
                    <span>${escapeHtml(tBookTitle(bk))}</span>
                    ${taxMatched ? renderTaxonomyTierBadgeHtml(bk, { compact: true }) : ''}
                    ${renderAudioIconOnlyHtml(bk)}
                    ${eraTag}
                  </button>
                `;
              }).join('<span class="text-[11px] text-[var(--muted-foreground)]">→</span>')}
            </div>
          </div>
          <div class="pt-2 border-t border-[var(--card-border)] flex flex-wrap items-center justify-end gap-2">
            ${lastBookId ? `
              <button type="button" data-slice-book="${escapeHtml(lastBookId)}" class="slice-path-btn ui-btn-secondary text-xs py-1">
                ${ui('Slice Finale', '切片终章')}
              </button>
            ` : ''}
            <button type="button" data-highlight-path="${path.id}" class="highlight-path-btn ui-btn-primary text-xs py-1">
              ${ui('Highlight Path →', '高亮路线 →')}
            </button>
          </div>
        </div>
      `;
      }).join('');
      const hiddenNoticeMarkup = hidden30kPathsCount > 0 ? `
        <div class="col-span-full flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs bg-[var(--content)] border border-dashed border-[var(--warning)]/50 text-[var(--muted-foreground)]">
          <span>${isZh() ? `另有 ${hidden30kPathsCount} 条《荷鲁斯之乱》/《大清洗》路线收纳在 30K 前传纪元中。` : `${hidden30kPathsCount} Horus Heresy / Scouring ${hidden30kPathsCount === 1 ? 'path is' : 'paths are'} tucked inside 30K Prequel Era.`}</span>
          <button type="button" id="paths-switch-30k-btn" class="cross-era-pill">${ui('View 30K Prequel Paths →', '查看 30K 前传路线 →')}</button>
        </div>
      ` : '';
      const emptyTaxMarkup = (anyTaxActive && !pathsToShow.length)
        ? `<div class="col-span-full px-4 py-6 rounded-xl text-center text-xs bg-[var(--content)] border border-[var(--card-border)] text-[var(--muted-foreground)]">${ui('No curated reading paths contain a book matching this Era + Tier + Newcomer-Safe combination.', '当前精选路线中没有同时满足该纪元、分级与新手安全条件的书目。')}</div>`
        : '';
      container.innerHTML = (cardsMarkup || emptyTaxMarkup) + hiddenNoticeMarkup;
      const p30Btn = container.querySelector('#paths-switch-30k-btn');
      if (p30Btn) p30Btn.addEventListener('click', () => setEraScope('30k', { scrollToTop: true }));
      container.querySelectorAll('[data-path-jump-30k]').forEach(btn => {
        btn.addEventListener('click', () => setEraScope('30k', { scrollToTop: true }));
      });

      container.querySelectorAll('.path-book-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          btn.classList.remove('is-picking');
          void btn.getBoundingClientRect();
          btn.classList.add('is-picking');
          const pId = btn.dataset.pathId;
          const bId = btn.dataset.book;
          window.setTimeout(() => {
            navigateToGraphSelection({ path: pId, book: bId });
          }, 160);
        });
      });

      container.querySelectorAll('.slice-path-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          openPathSlicer(btn.dataset.sliceBook, { tab: 'graph', coreOnly: false });
        });
      });

      container.querySelectorAll('.highlight-path-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          navigateToGraphSelection({ path: btn.dataset.highlightPath });
        });
      });
    }

export { renderReadingPaths, setShowParallelTracks };
