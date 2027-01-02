import { SCENE_ART_DATA } from '../data/artMap';
import { closeDetailDrawer, openDetailDrawer, renderInspector, resetDrawerKey } from '../components/drawer';
import { BOOKS, BOOK_MAP, FACTION_GUIDE_MAP, OMNI_MAP, STARTER_VIBES } from '../core/catalog';
import { escapeHtml } from '../core/dom';
import { getFactionColorVar, getFactionGlyph } from '../core/factionTokens';
import { getBookLoreCues, getScopePoolBooks, isZh, renderGatewayBadgeHtml, renderTaxonomyTierBadgeHtml, tBookField, tBookTitle, ui } from '../core/i18n';
import { navigateToGraphSelection, openPathSlicer } from '../core/nav';
import { syncTiersUrl } from '../core/lazyViews';
import { switchTab, updateAllViews } from '../core/shell';
import { state } from '../core/state';
import { applyHighlightClasses } from './graph';
import { renderGalaxyMap } from './map';
import { START_FACTION_HINTS, START_GROUPS, START_M42_PATHS, START_VIBE_ORDER, START_VIBE_PATHS, bindSharedBuyerStrip, buildSharedBuyerStripHtml, getOmnibusPageTotals, getStartAccent, getStartBuyerTip, getStartCommitmentMeta, getStartGroupForFaction, getStartGroupVisibleIds, getStartStoreLinks, isClassicStartPick, parseBookPageRange, resolveStartPick, resolveStartVibe, syncStartUrl } from './shifts';
import { renderTierList } from '../core/lazyViews';

function renderStartFactionPills(container) {
      if (!container) return;
      const zh = isZh();
      const q = (state.startSearch || '').trim().toLowerCase();
      const activePick = resolveStartPick(state.startPick);
      const showClassic = Boolean(state.startShowClassic);
      let ids = [];
      let hiddenClassicMatches = 0;
      if (q) {
        for (const g of START_GROUPS) {
          for (const fid of g.ids) {
            const fg = FACTION_GUIDE_MAP[fid];
            if (!fg) continue;
            const hay = [fg.name, fg.zhName, fg.id, fg.lineageLabel || ''].join(' ').toLowerCase();
            if (!hay.includes(q)) continue;
            if (!showClassic && isClassicStartPick(fid)) { hiddenClassicMatches++; continue; }
            ids.push(fid);
          }
        }
      } else {
        ids = getStartGroupVisibleIds(state.startCat);
      }

      if (!ids.length) {
        if (hiddenClassicMatches > 0 && !showClassic) {
          container.innerHTML = `<div class="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)] py-1.5">
            <span>${ui(`${hiddenClassicMatches} matching faction(s) live in Pre-Rift Classics.`, `匹配到 ${hiddenClassicMatches} 个大裂隙前经典/30K 阵营。`)}</span>
            <button type="button" id="start-enable-classic-inline" class="font-semibold text-[var(--warning)] hover:underline cursor-pointer">${ui('Enable Pre-Rift Classics →', '开启大裂隙前经典 →')}</button>
          </div>`;
          const inlineBtn = container.querySelector('#start-enable-classic-inline');
          if (inlineBtn) {
            inlineBtn.addEventListener('click', () => {
              state.startShowClassic = true;
              syncStartUrl(true);
              renderStartHome();
            });
          }
        } else {
          container.innerHTML = `<div class="text-xs text-[var(--muted-foreground)] py-2">${ui('No factions match your filter. Try another name or clear search.', '没有匹配的阵营，请清空搜索词重试。')}</div>`;
        }
        return;
      }

      container.innerHTML = ids.map(fid => {
        const fg = FACTION_GUIDE_MAP[fid];
        const cfg = START_M42_PATHS[fid];
        const accent = getStartAccent(fid);
        const isSel = activePick === fid;
        const name = zh ? (fg.zhName || fg.name) : fg.name;
        const hPair = START_FACTION_HINTS[fid];
        const hint = hPair ? (zh ? hPair[1] : hPair[0]) : '';
        const tag = cfg && cfg.mode === 'omnibus'
          ? ui('Omnibus', '合集')
          : (cfg && cfg.preRift ? ui('Pre-2017', '2017前') : (cfg && cfg.origin30k ? '30K' : ''));
        return `
          <button type="button"
            data-start-pick="${escapeHtml(fid)}"
            data-faction="${escapeHtml(fid)}"
            aria-pressed="${isSel}"
            class="start-fcard ${isSel ? 'is-selected' : ''}">
            <span class="faction-glyph-dot shrink-0" aria-hidden="true">${getFactionGlyph(fid)}</span>
            <span>${escapeHtml(name)}</span>
            ${hint ? `<span class="start-fcard-hint">· ${escapeHtml(hint)}</span>` : ''}
            ${tag ? `<span class="start-fcard-subtag">${escapeHtml(tag)}</span>` : ''}
          </button>
        `;
      }).join('');

      container.querySelectorAll('[data-start-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextPick = resolveStartPick(btn.dataset.startPick);
          state.startMode = 'faction';
          state.startFactionPick = nextPick;
          state.startPick = nextPick;
          if (nextPick !== 'main-galaxy') state.startCat = getStartGroupForFaction(nextPick);
          syncStartUrl(false);
          renderStartHome();
        });
      });
    }

function renderStartVibePills(container) {
      if (!container) return;
      const zh = isZh();
      const activeVibe = resolveStartVibe(state.startVibePick || state.startPick);
      container.innerHTML = START_VIBE_ORDER.map(vid => {
        const v = START_VIBE_PATHS[vid];
        if (!v) return '';
        const isSel = activeVibe === vid;
        const label = zh ? (v.zhLabel || v.label) : v.label;
        const eraTxt = zh ? (v.zhEraPill || v.eraPill) : v.eraPill;
        return `
          <button type="button"
            data-start-vibe="${escapeHtml(vid)}"
            aria-pressed="${isSel}"
            style="--faction-accent:${escapeHtml(v.accent)};--vibe-accent:${escapeHtml(v.accent)};"
            class="start-fcard ${isSel ? 'is-selected' : ''}">
            <span class="start-fcard-dot" aria-hidden="true"></span>
            <span>${escapeHtml(label)}</span>
            <span class="start-fcard-subtag">${escapeHtml(eraTxt)}</span>
          </button>
        `;
      }).join('');

      container.querySelectorAll('[data-start-vibe]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nv = resolveStartVibe(btn.dataset.startVibe);
          state.startMode = 'vibe';
          state.startVibePick = nv;
          state.startPick = nv;
          syncStartUrl(false);
          renderStartHome();
        });
      });
    }

function renderStartHome() {
      const root = document.getElementById('view-start');
      if (!root) return;
      const zh = isZh();
      const shieldOn = Boolean(state.spoilerShield);
      const isVibeMode = state.startMode === 'vibe';
      let showClassic = !isVibeMode && Boolean(state.startShowClassic);

      let activePick = '';
      let cfg = null;
      let accent = getFactionColorVar('main-galaxy');
      let cardHeading = '';
      let statusText = '';
      let formatLabel = '';
      let pitchText = '';
      let totalVisibleCount = 0;
      let isMainSel = false;
      let eraBadgeHtml = '';
      let vibeMetaHtml = '';

      if (isVibeMode) {
        activePick = resolveStartVibe(state.startVibePick || state.startPick);
        state.startVibePick = activePick;
        state.startPick = activePick;
        cfg = START_VIBE_PATHS[activePick] || START_VIBE_PATHS[START_VIBE_ORDER[0]];
        accent = cfg.accent || getFactionColorVar('custodes-terra');
        cardHeading = zh ? (cfg.zhLabel || cfg.label) : cfg.label;
        statusText = shieldOn
          ? (zh ? (cfg.zhStatusSafe || cfg.statusSafe) : cfg.statusSafe)
          : (zh ? (cfg.zhStatusM42 || cfg.statusM42) : cfg.statusM42);
        formatLabel = zh ? (cfg.zhFormatLabel || cfg.formatLabel) : cfg.formatLabel;
        pitchText = zh ? (cfg.zhPitch || cfg.pitch) : cfg.pitch;
        const eraTxt = zh ? (cfg.zhEraPill || cfg.eraPill) : cfg.eraPill;
        eraBadgeHtml = `<span class="start-era-pill">${escapeHtml(eraTxt)}</span>`;
        const feelsTxt = zh ? (cfg.zhFeelsLike || cfg.feelsLike) : cfg.feelsLike;
        const toneTxt = zh ? (cfg.zhTone || cfg.tone) : cfg.tone;
        vibeMetaHtml = `
          <div class="start-vibe-meta">
            <span><strong class="text-[var(--foreground)]">${ui('Feels like:', '氛围参考：')}</strong> ${escapeHtml(feelsTxt)}</span>
            <span aria-hidden="true">·</span>
            <span><strong class="text-[var(--foreground)]">${ui('Tone:', '基调：')}</strong> ${escapeHtml(toneTxt)}</span>
          </div>
        `;
      } else {
        activePick = resolveStartPick(state.startFactionPick || state.startPick);
        if (!showClassic && isClassicStartPick(activePick)) {
          activePick = 'main-galaxy';
        }
        state.startFactionPick = activePick;
        state.startPick = activePick;
        if (activePick !== 'main-galaxy' && !state.startSearch) {
          state.startCat = getStartGroupForFaction(activePick);
        }
        totalVisibleCount = START_GROUPS.reduce((acc, g) => acc + getStartGroupVisibleIds(g.id).length, 0);
        cfg = START_M42_PATHS[activePick] || START_M42_PATHS['main-galaxy'];
        accent = getStartAccent(activePick);
        const fg = activePick === 'main-galaxy' ? null : FACTION_GUIDE_MAP[activePick];
        cardHeading = activePick === 'main-galaxy'
          ? ui('Main Galaxy Story', '银河主线剧情')
          : (zh ? (fg.zhName || fg.name) : fg.name);
        statusText = shieldOn
          ? (zh ? (cfg.zhStatusSafe || cfg.statusSafe) : cfg.statusSafe)
          : (zh ? (cfg.zhStatusM42 || cfg.statusM42) : cfg.statusM42);
        formatLabel = zh ? (cfg.zhFormatLabel || cfg.formatLabel) : cfg.formatLabel;
        pitchText = zh ? (cfg.zhPitch || cfg.pitch) : cfg.pitch;
        isMainSel = activePick === 'main-galaxy';
        if (cfg.preRift) {
          eraBadgeHtml = `<span class="start-prerift-badge">${ui('Pre-Rift Classic (Still Canon, Best Entry)', '大裂隙前经典（正史最佳入口）')}</span>`;
        } else if (cfg.origin30k) {
          eraBadgeHtml = `<span class="start-prerift-badge">${ui('30K Origin (Horus Heresy)', '30K 起源纪元')}</span>`;
        }
      }

      // Build Mode A (Omnibus) or Mode B (1-3 single-author books)
      let pathContentHtml = '';
      let graphJumpTarget = isVibeMode ? {} : { faction: activePick === 'main-galaxy' ? 'ultramarines' : activePick };
      let prereqBookId = null;
      const activeOmniObj = (cfg.mode === 'omnibus' && OMNI_MAP[cfg.omniId]) ? OMNI_MAP[cfg.omniId] : null;
      const activeBooksList = activeOmniObj
        ? (activeOmniObj.bookIds || []).map(id => BOOK_MAP[id]).filter(Boolean)
        : (cfg.bookIds || []).map(id => BOOK_MAP[id]).filter(Boolean);
      const commitmentText = getStartCommitmentMeta(cfg, activeOmniObj, activeBooksList);
      const buyerTipText = getStartBuyerTip(activePick, cfg, activeOmniObj, activeBooksList);
      const storeLinks = getStartStoreLinks(cfg, activeOmniObj, activeBooksList);
      const buyerStripHtml = buildSharedBuyerStripHtml({
        tip: buyerTipText,
        commitment: commitmentText,
        links: storeLinks,
        compact: false
      });

      if (cfg.mode === 'omnibus' && OMNI_MAP[cfg.omniId]) {
        const omni = OMNI_MAP[cfg.omniId];
        const omniPages = getOmnibusPageTotals(omni);
        const includedBooks = (omni.bookIds || []).map(id => BOOK_MAP[id]).filter(Boolean);
        const novels = includedBooks.filter(b => b.format === 'Novel');
        const capstoneBook = novels[novels.length - 1] || includedBooks[includedBooks.length - 1] || includedBooks[0] || null;
        prereqBookId = capstoneBook ? capstoneBook.id : null;
        graphJumpTarget = { omni: omni.id };

        const includedListHtml = includedBooks.length
          ? `<ol class="space-y-1.5 mt-2">
              ${includedBooks.map((b, i) => {
                const bp = b.scope ? parseBookPageRange(b.scope) : null;
                const bpTxt = bp ? (bp.min === bp.max ? `~${bp.min.toLocaleString('en-US')}p` : `~${bp.min.toLocaleString('en-US')}–${bp.max.toLocaleString('en-US')}p`) + (bp.plus ? '+' : '') : '';
                return `
                <li class="flex items-center justify-between gap-2 text-xs py-1 px-2 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="font-mono text-[10.5px] font-bold px-1.5 py-0.5 rounded bg-[var(--content)] text-[var(--muted-foreground)] shrink-0">${i + 1}</span>
                    <button type="button" data-start-open-book="${escapeHtml(b.id)}" class="font-semibold text-[var(--foreground)] hover:text-[var(--link)] truncate text-left cursor-pointer">${escapeHtml(tBookTitle(b))}</button>
                    ${isVibeMode ? `<span class="hidden sm:inline-flex items-center gap-1 shrink-0">${renderTaxonomyTierBadgeHtml(b, { compact: true, hideStandard: true })}${renderGatewayBadgeHtml(b, { compact: true, short: true })}</span>` : ''}
                  </div>
                  <span class="text-[10.5px] font-mono text-[var(--muted-foreground)] shrink-0">${escapeHtml(b.format === 'Novel' ? ui('Novel', '长篇') : b.format)}${bpTxt ? ` · ${escapeHtml(bpTxt)}` : ''}</span>
                </li>
              `;
              }).join('')}
            </ol>`
          : (omni.extraContents ? `<p class="text-xs text-[var(--muted-foreground)] mt-2 leading-relaxed">${escapeHtml(omni.extraContents)}</p>` : '');

        const footerNoteHtml = cfg.nextByAuthor
          ? `<div class="pt-2 mt-1 border-t border-[var(--card-border)]">
              <button type="button"
                ${cfg.nextByAuthor.pick ? `data-start-jump-pick="${escapeHtml(cfg.nextByAuthor.pick)}"` : `data-start-open-book="${escapeHtml(cfg.nextByAuthor.bookId)}"`}
                class="text-xs font-semibold text-[var(--link)] hover:underline text-left cursor-pointer">
                ${escapeHtml(zh ? cfg.nextByAuthor.zh : cfg.nextByAuthor.en)}
              </button>
            </div>`
          : (cfg.altNote
            ? `<div class="pt-2 mt-1 border-t border-[var(--card-border)]">
                <button type="button" data-start-jump-pick="${escapeHtml(cfg.altNote.pick)}" data-start-jump-mode="${escapeHtml(cfg.altNote.mode || 'faction')}" class="text-xs font-semibold text-[var(--link)] hover:underline text-left cursor-pointer">
                  ${escapeHtml(zh ? cfg.altNote.zh : cfg.altNote.en)}
                </button>
              </div>`
            : '');

        pathContentHtml = `
          <div class="start-omni-layout">
            <div class="start-book-tile">
              <div class="space-y-2.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="start-step-badge">${ui('Buy 1 Book · Full Arc', '买 1 本 · 全篇章')}</span>
                  ${omni.pubYear ? `<span class="text-[11px] font-mono text-[var(--muted-foreground)]">${escapeHtml(omni.pubYear)}</span>` : ''}
                  ${omniPages ? `<span class="text-[11px] font-mono font-semibold text-[var(--foreground)]" title="${escapeHtml(ui(omniPages.noteEn, omniPages.noteZh))}">${escapeHtml(omniPages.label)}</span>` : ''}
                </div>
                <div>
                  <h3 class="text-lg sm:text-xl font-extrabold text-[var(--foreground)] leading-snug">${escapeHtml(omni.title)}</h3>
                  <div class="text-xs text-[var(--muted-foreground)] mt-0.5">${ui('By', '作者：')} <strong class="text-[var(--foreground)]">${escapeHtml(cfg.author)}</strong></div>
                </div>
                <p class="text-xs sm:text-[13px] text-[var(--foreground)]/90 leading-relaxed">
                  <strong class="text-[var(--muted-foreground)] font-semibold">${ui('Why start here:', '推荐理由：')}</strong> ${escapeHtml(pitchText)}
                </p>
              </div>
              <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--card-border)]">
                <button type="button" id="start-open-graph-btn" class="ui-btn ui-btn-primary text-xs px-3.5 py-2 cursor-pointer">${ui('Open in Chronology Graph →', '在编年史图谱中打开 →')}</button>
                ${prereqBookId ? `<button type="button" data-start-prereq="${escapeHtml(prereqBookId)}" class="ui-btn ui-btn-ghost text-xs px-3 py-2 cursor-pointer">${ui('See Story Connections', '查看故事关联图')}</button>` : ''}
              </div>
            </div>

            <div class="start-book-tile">
              <div>
                <div class="text-[11px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                  ${ui(`Included Inside This Omnibus (${includedBooks.length})`, `合集收录内容（${includedBooks.length} 篇）`)}
                </div>
                ${includedListHtml}
              </div>
              ${footerNoteHtml}
            </div>
          </div>
        `;
      } else {
        const books = (cfg.bookIds || []).map(id => BOOK_MAP[id]).filter(Boolean);
        const firstBook = books[0] || null;
        const lastBook = books[books.length - 1] || firstBook;
        prereqBookId = lastBook ? lastBook.id : null;
        graphJumpTarget = isVibeMode
          ? {
              book: firstBook ? firstBook.id : undefined,
              vibe: firstBook && STARTER_VIBES.some(v => v.id === firstBook.id) ? firstBook.id : undefined
            }
          : {
              faction: activePick === 'main-galaxy' ? 'ultramarines' : activePick,
              book: firstBook ? firstBook.id : undefined
            };

        pathContentHtml = `
          <div class="space-y-3">
            <p class="text-xs sm:text-[13px] text-[var(--foreground)]/90 leading-relaxed">
              <strong class="text-[var(--muted-foreground)] font-semibold">${ui('Why start here:', '推荐理由：')}</strong> ${escapeHtml(pitchText)}
            </p>
            <div class="start-arc-grid" style="--book-cols:${Math.max(1, Math.min(3, books.length))};">
              ${books.map((b, idx) => {
                const bp = cfg.bookPitches && cfg.bookPitches[b.id];
                const bWhy = bp ? (zh ? bp[1] : bp[0]) : (zh ? tBookField(b, 'synopsis') : b.synopsis);
                const stepLbl = books.length === 1
                  ? ui('Standalone Read', '独立单行本')
                  : ui(`Book ${idx + 1} of ${books.length}`, `第 ${idx + 1} / ${books.length} 部`);
                return `
                  <article class="start-book-tile">
                    <div class="space-y-2">
                      <div class="flex items-center justify-between gap-2">
                        <span class="start-step-badge">${escapeHtml(stepLbl)}</span>
                        <div class="flex flex-wrap items-center justify-end gap-1">
                          ${isVibeMode ? `${renderTaxonomyTierBadgeHtml(b, { compact: true, hideStandard: true })}${renderGatewayBadgeHtml(b, { compact: true, short: true })}` : ''}
                          <span class="text-[11px] font-mono text-[var(--muted-foreground)]">${escapeHtml(b.pubYear || '')}</span>
                        </div>
                      </div>
                      <div>
                        <h3 class="text-base font-extrabold text-[var(--foreground)] leading-snug">${escapeHtml(tBookTitle(b))}</h3>
                        <div class="text-xs text-[var(--muted-foreground)] mt-0.5">${escapeHtml(b.author)}</div>
                      </div>
                      <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(bWhy)}</p>
                    </div>
                    <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--card-border)]">
                      <button type="button" data-start-open-book="${escapeHtml(b.id)}" class="text-[11.5px] font-semibold text-[var(--link)] hover:underline cursor-pointer">${ui('Inspect in Graph →', '图谱定位 →')}</button>
                      <button type="button" data-start-prereq="${escapeHtml(b.id)}" class="text-[11.5px] font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer ml-auto">${ui('Connections', '关联图')}</button>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
            <div class="flex flex-wrap items-center gap-2 pt-1">
              <button type="button" id="start-open-graph-btn" class="ui-btn ui-btn-primary text-xs px-3.5 py-2 cursor-pointer">${ui('Open in Chronology Graph →', '在编年史图谱中打开 →')}</button>
              ${prereqBookId ? `<button type="button" data-start-prereq="${escapeHtml(prereqBookId)}" class="ui-btn ui-btn-ghost text-xs px-3 py-2 cursor-pointer">${ui('See Story Connections', '查看故事关联图')}</button>` : ''}
            </div>
          </div>
        `;
      }

      const orient2Body = shieldOn
        ? ui('Legendary Imperial commanders have returned to rally a fractured humanity across both halves of the galaxy.', '传奇帝国统帅回归，试图在分裂的银河两岸重整人类防线。')
        : ui('Guilliman and Lion El’Jonson are back to lead a fractured Imperium.', '基里曼与狮王莱恩·艾尔庄森先后回归，统领分裂的人类帝国。');
      const orient3Body = shieldOn
        ? ui('The Indomitus Crusade pushes outward while massive alien and Chaos threats converge on key worlds.', '不屈远征向星海推进，各大异形与混沌强敌在关键战区交汇。')
        : ui('The Indomitus Crusade, the Fourth Tyrannic War, 500 Worlds, and Armageddon.', '不屈远征、第四次泰伦战争、五百世界重光与阿米吉多顿战线。');

      const classicOmnis = ['omni-eisenhorn', 'omni-gaunts-founding', 'omni-cain-hero', 'omni-night-lords']
        .map(id => OMNI_MAP[id]).filter(Boolean);
      const origin30kBooks = [
        { id: 'horus-rising', label: ui('Horus Rising (30K Start)', '《荷鲁斯崛起》（30K 起点）') },
        { id: 'end-and-the-death', label: ui('Siege of Terra: The End and the Death', '《泰拉围城：终结与死亡》') },
        { id: 'ashes-of-imperium', label: ui('The Scouring: Ashes of the Imperium', '《大清洗：帝国灰烬》') }
      ].filter(x => Boolean(BOOK_MAP[x.id]));

      const selectorInnerHtml = isVibeMode
        ? `<div id="start-vibe-grid" class="start-fcard-grid"></div>`
        : `
            <div class="start-selector-top">
              <div class="flex flex-wrap items-center gap-2">
                <button type="button"
                  data-start-pick="main-galaxy"
                  data-faction="main-galaxy"
                  aria-pressed="${isMainSel}"
                  class="start-fcard ${isMainSel ? 'is-selected' : ''}">
                  <span class="faction-glyph-dot shrink-0" aria-hidden="true">${getFactionGlyph('main-galaxy')}</span>
                  <span>${ui('Main Galaxy Story', '银河主线剧情')}</span>
                </button>
                <div class="ui-seg-group" role="tablist" aria-label="${ui('Faction groups', '阵营分类')}">
                  ${START_GROUPS.map(g => {
                    const isAct = !state.startSearch && state.startCat === g.id;
                    const cnt = getStartGroupVisibleIds(g.id).length;
                    return `<button type="button" role="tab" aria-selected="${isAct}" data-start-cat="${g.id}" class="ui-seg-btn px-3 text-xs inline-flex items-center gap-1.5 ${isAct ? 'is-active' : ''}" title="${escapeHtml(zh ? g.zhSubLabel : g.subLabel)}"><span>${escapeHtml(zh ? g.zhLabel : g.label)}</span><span class="opacity-70 text-[10.5px] hidden md:inline">· ${escapeHtml(zh ? g.zhSubLabel : g.subLabel)}</span><span class="opacity-65 font-mono text-[10.5px]">${cnt}</span></button>`;
                  }).join('')}
                </div>
              </div>
              <input id="start-faction-search" type="search" value="${escapeHtml(state.startSearch || '')}" placeholder="${ui(`Filter ${totalVisibleCount} factions...`, `筛选 ${totalVisibleCount} 个阵营...`)}" class="ui-input text-xs py-1.5 px-2.5 w-full sm:w-48" aria-label="${ui('Filter factions', '筛选阵营')}" />
            </div>
            <div id="start-faction-grid" class="start-fcard-grid"></div>
          `;

      const heroSubtext = isVibeMode
        ? ui('Era-agnostic, best-in-class picks chosen purely for mood and reader acclaim — jump straight into the story that matches your taste.', '不限纪元、严选高口碑代表作——只按你喜欢的氛围与故事质感推荐最对胃口的一本或合集。')
        : (showClassic
          ? ui('Showing Modern M42 alongside Pre-Rift Classics & 30K origins. Toggle Pre-Rift Classics back off anytime for a streamlined M42-only view.', '当前已同时显示现代 M42、大裂隙前经典与 30K 起源路线；可随时关闭右侧开关恢复极简现代 M42 视图。')
          : ui('Skip the 30-year backlog. Pick a faction for an M42 fast-track, or switch to Pick by Vibe for top-reviewed reads across any era.', '跳过 30 年庞杂旧坑。选阵营直通现代 M42 主线，或切换“按风格”不限纪元挑选口碑神作。'));

      root.innerHTML = `
        <div class="start-m42-shell">
          <!-- 1. Hero + 15-Second State of the Galaxy Orientation Strip -->
          <section class="start-hero-band">
            <div class="flex flex-wrap items-end justify-between gap-3">
              <div class="space-y-1.5 max-w-3xl">
                <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--foreground)] leading-tight">
                  ${isVibeMode
                    ? ui('Find Your First Warhammer 40,000 Book, Fast.', '快速找到你的第一本战锤 40,000。')
                    : ui('Get Caught Up on Modern Warhammer 40,000, Fast.', '快速入坑现代战锤 40,000（M42）。')}
                </h1>
                <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                  ${heroSubtext}
                </p>
              </div>
              <div class="flex flex-wrap items-center gap-2 shrink-0">
                ${!isVibeMode ? `
                  <button type="button" id="start-classic-toggle-btn" role="switch" aria-checked="${showClassic}" class="ui-btn ui-btn-ghost text-xs px-3 py-1.5 cursor-pointer ${showClassic ? 'border-[var(--warning)] text-[var(--warning)] bg-[color-mix(in_srgb,var(--warning)_10%,var(--content))]' : ''}" title="${ui('Show or hide older pre-2017 classic factions, 30K origins, and classic omnibuses', '开启或隐藏 2017 大裂隙前的经典阵营、30K 起源与经典合集')}">
                    <span class="inline-block w-2 h-2 rounded-full mr-1.5 ${showClassic ? 'bg-[var(--warning)]' : 'bg-[var(--muted-foreground)]/50'}" aria-hidden="true"></span>
                    ${showClassic ? ui('Pre-2017 Classics: ON', '2017 前经典：已开启') : ui('Pre-2017 Classics: OFF', '2017 前经典：已隐藏')}
                  </button>
                ` : ''}
                <button type="button" id="start-spoiler-toggle-btn" aria-pressed="${shieldOn}" class="ui-btn ui-btn-ghost text-xs px-3 py-1.5 cursor-pointer ${shieldOn ? 'border-[var(--warning)] text-[var(--warning)]' : ''}">
                  ${shieldOn ? ui('🛡️ Spoiler-Shield: ON', '🛡️ 防剧透护盾：已开启') : ui('🛡️ Spoiler-Shield: OFF', '🛡️ 防剧透护盾：关闭')}
                </button>
              </div>
            </div>

            <details class="start-orient-details"${window.innerWidth > 720 ? ' open' : ''}>
              <summary class="start-orient-summary">
                <span>${isVibeMode
                  ? ui('Optional Context · 3 Key Shifts in Modern 40K', '可选背景 · 15 秒了解现代 40K 格局')
                  : ui('15-Second State of the Galaxy (3 Key Shifts)', '15 秒看懂现代银河格局（3 个关键节点）')}</span>
                <span class="text-[var(--muted-foreground)] text-xs">▾</span>
              </summary>
              <div class="start-orient-grid">
                <div class="start-orient-card">
                  <div class="start-orient-media">
                    ${SCENE_ART_DATA['chaos-traitors'] ? `<img src="${SCENE_ART_DATA['chaos-traitors']}" alt="${ui('Abstract magenta and orange rift palette motif', '抽象洋红与橙色裂隙配色几何图')}" width="136" height="82" loading="eager" decoding="async" />` : ''}
                    <div class="start-orient-media-scrim" aria-hidden="true"></div>
                    <span class="start-orient-step" aria-hidden="true">1</span>
                  </div>
                  <div class="start-orient-body">
                    <div class="text-xs font-extrabold text-[var(--foreground)]">${ui('1. The Great Rift (2017 Reset)', '1. 大裂隙（2017 设定重启）')}</div>
                    <p class="text-[11.5px] text-[var(--muted-foreground)] leading-snug">${ui('Cadia fell and tore the galaxy in two. This is where modern 40K starts.', '卡迪亚陷落并将银河劈成两半，这就是现代 40K 的起点。')}</p>
                  </div>
                </div>
                <div class="start-orient-card">
                  <div class="start-orient-media start-orient-media--split">
                    ${SCENE_ART_DATA['ultramarines-primarch'] ? `<img src="${SCENE_ART_DATA['ultramarines-primarch']}" alt="${ui('Abstract cobalt orbital palette motif', '抽象钴蓝轨道配色几何图')}" width="68" height="82" loading="eager" decoding="async" />` : ''}
                    ${SCENE_ART_DATA['lion-dark-angels'] ? `<img src="${SCENE_ART_DATA['lion-dark-angels']}" alt="${ui('Abstract emerald light-beam palette motif', '抽象翠绿光束配色几何图')}" width="68" height="82" loading="eager" decoding="async" />` : ''}
                    <div class="start-orient-media-scrim" aria-hidden="true"></div>
                    <span class="start-orient-step" aria-hidden="true">2</span>
                  </div>
                  <div class="start-orient-body">
                    <div class="text-xs font-extrabold text-[var(--foreground)]">${ui('2. The Primarchs Return', '2. 原体归来')}</div>
                    <p class="text-[11.5px] text-[var(--muted-foreground)] leading-snug">${escapeHtml(orient2Body)}</p>
                  </div>
                </div>
                <div class="start-orient-card">
                  <div class="start-orient-media">
                    ${SCENE_ART_DATA['tyranids-swarm'] ? `<img src="${SCENE_ART_DATA['tyranids-swarm']}" alt="${ui('Abstract violet wave palette motif', '抽象紫罗兰波形配色几何图')}" width="136" height="82" loading="eager" decoding="async" />` : ''}
                    <div class="start-orient-media-scrim" aria-hidden="true"></div>
                    <span class="start-orient-step" aria-hidden="true">3</span>
                  </div>
                  <div class="start-orient-body">
                    <div class="text-xs font-extrabold text-[var(--foreground)]">${ui('3. Current Fronts (M42)', '3. 当前战线（M42）')}</div>
                    <p class="text-[11.5px] text-[var(--muted-foreground)] leading-snug">${escapeHtml(orient3Body)}</p>
                  </div>
                </div>
              </div>
            </details>
          </section>

          <!-- 2. Unified [ Pick by Faction | Pick by Vibe ] Compact Selector with Animated Border Beam -->
          <section class="start-selector-box" aria-label="${ui('Starter selector', '入门选择器')}">
            <div class="start-mode-bar">
              <div class="ui-seg-group" role="tablist" aria-label="${ui('Selection mode', '选择方式')}">
                <button type="button" role="tab" aria-selected="${!isVibeMode}" data-start-mode="faction" class="ui-seg-btn px-3.5 text-xs ${!isVibeMode ? 'is-active' : ''}">
                  ${ui('Pick by Faction', '按阵营挑选')}
                </button>
                <button type="button" role="tab" aria-selected="${isVibeMode}" data-start-mode="vibe" class="ui-seg-btn px-3.5 text-xs ${isVibeMode ? 'is-active' : ''}">
                  ${ui('Pick by Vibe', '按风格挑选')}
                </button>
              </div>
              <span class="text-[11.5px] text-[var(--muted-foreground)]">
                ${isVibeMode
                  ? ui('Era-agnostic · Best-reviewed mood picks across Classic 40k & M42', '不限纪元 · 严选经典 40K 与现代 M42 最高口碑氛围佳作')
                  : ui('M42 Fast-Track · Post-Great Rift single-author starting paths', 'M42 速通 · 大裂隙后的单作者连贯入门路线')}
              </span>
            </div>

            ${selectorInnerHtml}
          </section>

          <!-- 3. Shared Simple Starter Path Card (Omnibus-First, Single Author) -->
          <section id="start-path-card" class="start-path-card" style="--path-accent:${escapeHtml(accent)};" aria-live="polite">
            <div class="start-path-accent-bar" aria-hidden="true"></div>
            <div class="p-4 sm:p-5 space-y-4">
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div class="space-y-1 max-w-3xl">
                  <div class="flex flex-wrap items-center gap-2">
                    <h2 class="text-xl sm:text-2xl font-extrabold text-[var(--foreground)] tracking-tight">${escapeHtml(cardHeading)}</h2>
                    ${eraBadgeHtml}
                  </div>
                  <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(statusText)}</p>
                  ${vibeMetaHtml}
                </div>
                <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span class="px-2.5 py-1 rounded-full bg-[var(--content)] border border-[var(--card-border)] text-[var(--foreground)] font-semibold">${ui('Author:', '单作者：')} ${escapeHtml(cfg.author)}</span>
                  <span class="px-2.5 py-1 rounded-full bg-[var(--content)] border border-[var(--card-border)] text-[var(--foreground)] font-semibold">${ui('Format:', '形式：')} ${escapeHtml(formatLabel)}</span>
                  <span class="px-2.5 py-1 rounded-full bg-[var(--content)] border border-[var(--card-border)] text-[var(--muted-foreground)] font-semibold">${ui('No prior reading needed', '无需前置阅读')}</span>
                </div>
              </div>

              ${pathContentHtml}
              ${buyerStripHtml}
            </div>
          </section>

          ${!isVibeMode && showClassic ? `
          <!-- 4. Collapsed-by-Default Pre-Rift Classics & 30k Origins Drawer (Faction mode, enabled by toggle) -->
          <details id="start-classic-drawer" class="start-classic-drawer">
            <summary>
              <div class="space-y-0.5">
                <div class="text-sm font-extrabold text-[var(--foreground)]">
                  ${ui('Want the All-Time Classics or 30k Origins Instead? (Optional)', '想看大裂隙前永恒经典或 30K 荷鲁斯之乱起源？（可选）')}
                </div>
                <p class="text-xs text-[var(--muted-foreground)]">
                  ${ui('These are legendary standalone stories and the 10,000-year prequel. You don’t need them to understand modern M42, so save them for after your first series.', '这些都是传奇独立神作与一万年前的前传，理解现代 M42 并不强制要求先读它们，建议读完首个现代系列后再来探索。')}
                </p>
              </div>
              <span class="start-drawer-chev text-sm text-[var(--muted-foreground)]" aria-hidden="true">▾</span>
            </summary>
            <div class="start-classic-grid">
              <div class="start-book-tile">
                <div class="space-y-2">
                  <div class="text-xs font-extrabold uppercase tracking-wider text-[var(--muted-foreground)]">${ui('Classic Pre-Rift Omnibuses', '大裂隙前经典合集')}</div>
                  <ul class="space-y-1.5">
                    ${classicOmnis.map(o => `
                      <li class="flex items-center justify-between gap-2 text-xs">
                        <button type="button" data-start-open-omni="${escapeHtml(o.id)}" class="font-semibold text-[var(--foreground)] hover:text-[var(--link)] text-left cursor-pointer">${escapeHtml(o.title)}</button>
                        <span class="text-[11px] text-[var(--muted-foreground)] shrink-0">${escapeHtml(o.author)}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
                <div class="pt-2 border-t border-[var(--card-border)]">
                  <button type="button" id="start-explore-classic-btn" class="ui-btn ui-btn-ghost text-xs px-3 py-1.5 cursor-pointer">${ui('Explore Classic 40k in Graph →', '在图谱中探索经典 40K →')}</button>
                </div>
              </div>

              <div class="start-book-tile">
                <div class="space-y-2">
                  <div class="text-xs font-extrabold uppercase tracking-wider text-[var(--muted-foreground)]">${ui('The Origin Story (30k)', '起源史诗（30K 荷鲁斯之乱）')}</div>
                  <ol class="space-y-1.5">
                    ${origin30kBooks.map((item, i) => `
                      <li class="flex items-center gap-2 text-xs">
                        <span class="font-mono text-[10.5px] font-bold px-1.5 py-0.5 rounded bg-[var(--card)] border border-[var(--card-border)] text-[var(--muted-foreground)]">${i + 1}</span>
                        <button type="button" data-start-open-book="${escapeHtml(item.id)}" class="font-semibold text-[var(--foreground)] hover:text-[var(--link)] text-left cursor-pointer">${escapeHtml(item.label)}</button>
                      </li>
                    `).join('')}
                  </ol>
                </div>
                <div class="pt-2 border-t border-[var(--card-border)]">
                  <button type="button" id="start-explore-30k-btn" class="ui-btn ui-btn-ghost text-xs px-3 py-1.5 cursor-pointer">${ui('Explore 30k Spine in Graph →', '在图谱中探索 30K 主线 →')}</button>
                </div>
              </div>
            </div>
          </details>
          ` : ''}

          <!-- Compact Utility Footer Strip -->
          <div class="flex flex-wrap items-center justify-between gap-2.5 text-xs pt-0.5">
            <div class="flex flex-wrap items-center gap-3">
              <button type="button" id="start-open-ranked-btn" class="font-semibold text-[var(--warning)] hover:underline underline-offset-4 cursor-pointer">
                ${ui(`★ Complete Catalog Ranked by Reviews (${BOOKS.length}) →`, `★ 查看全目录读者口碑总榜（${BOOKS.length} 部） →`)}
              </button>
              <button type="button" id="start-open-paths-btn" class="font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] underline underline-offset-4 cursor-pointer">
                ${ui('Curated Multi-Book Paths →', '精选多书阅读路线 →')}
              </button>
              <button type="button" id="start-open-shifts-btn" class="font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] underline underline-offset-4 cursor-pointer">
                ${ui('Major Lore Shifts →', '银河重大设定剧变 →')}
              </button>
            </div>
            <button type="button" id="start-veteran-bypass-btn" class="font-semibold text-[var(--link)] hover:underline cursor-pointer">
              ${ui('Already know 40K? Jump to Story Timeline →', '老粉直达故事时间线 →')}
            </button>
          </div>
        </div>
      `;

      // Bind unified [ Pick by Faction | Pick by Vibe ] mode toggle
      root.querySelectorAll('[data-start-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextMode = btn.dataset.startMode === 'vibe' ? 'vibe' : 'faction';
          if (state.startMode === nextMode) return;
          state.startMode = nextMode;
          state.startPick = nextMode === 'vibe'
            ? resolveStartVibe(state.startVibePick)
            : resolveStartPick(state.startFactionPick);
          syncStartUrl(false);
          renderStartHome();
        });
      });

      if (isVibeMode) {
        renderStartVibePills(root.querySelector('#start-vibe-grid'));
      } else {
        renderStartFactionPills(root.querySelector('#start-faction-grid'));

        // Bind Main Galaxy Story pill
        const mainBtn = root.querySelector('[data-start-pick="main-galaxy"]');
        if (mainBtn) {
          mainBtn.addEventListener('click', () => {
            state.startMode = 'faction';
            state.startFactionPick = 'main-galaxy';
            state.startPick = 'main-galaxy';
            syncStartUrl(false);
            renderStartHome();
          });
        }

        // Bind 3 Category tabs
        root.querySelectorAll('[data-start-cat]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.startCat = btn.dataset.startCat || 'imperium';
            state.startSearch = '';
            const si = root.querySelector('#start-faction-search');
            if (si) si.value = '';
            root.querySelectorAll('[data-start-cat]').forEach(tb => {
              const act = tb.dataset.startCat === state.startCat;
              tb.classList.toggle('is-active', act);
              tb.setAttribute('aria-selected', String(act));
            });
            renderStartFactionPills(root.querySelector('#start-faction-grid'));
          });
        });

        // IME-safe search (updates only #start-faction-grid)
        const searchEl = root.querySelector('#start-faction-search');
        if (searchEl) {
          searchEl.addEventListener('input', (ev) => {
            state.startSearch = ev.target.value;
            const qAct = Boolean(state.startSearch.trim());
            root.querySelectorAll('[data-start-cat]').forEach(tb => {
              const act = !qAct && tb.dataset.startCat === state.startCat;
              tb.classList.toggle('is-active', act);
              tb.setAttribute('aria-selected', String(act));
            });
            renderStartFactionPills(root.querySelector('#start-faction-grid'));
          });
        }

        // Bind Pre-Rift Classics toggle button
        const classicToggleBtn = root.querySelector('#start-classic-toggle-btn');
        if (classicToggleBtn) {
          classicToggleBtn.addEventListener('click', () => {
            state.startShowClassic = !state.startShowClassic;
            if (!state.startShowClassic && isClassicStartPick(state.startFactionPick)) {
              state.startFactionPick = 'main-galaxy';
              state.startPick = 'main-galaxy';
            }
            syncStartUrl(true);
            renderStartHome();
          });
        }
      }

      // Bind Spoiler-Shield toggle
      const shieldBtn = root.querySelector('#start-spoiler-toggle-btn');
      if (shieldBtn) {
        shieldBtn.addEventListener('click', () => {
          state.spoilerShield = !state.spoilerShield;
          if (state.spoilerShield) {
            state.revealedSpoilers = new Set();
            state.pathRevealedSpoilers = new Set();
          }
          try { localStorage.setItem('w40k_spoiler_shield', state.spoilerShield ? '1' : '0'); } catch (e) {}
          renderStartHome();
        });
      }

      // Bind shared Copy Title & Author + Store Region selector
      bindSharedBuyerStrip(root, () => { renderStartHome(); renderInspector(); });

      // Bind Path Card primary actions
      const openGraphBtn = root.querySelector('#start-open-graph-btn');
      if (openGraphBtn) {
        openGraphBtn.addEventListener('click', () => navigateToGraphSelection(graphJumpTarget));
      }
      root.querySelectorAll('[data-start-prereq]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.startPrereq;
          if (bid && BOOK_MAP[bid]) openPathSlicer(bid, { tab: 'graph', coreOnly: false });
        });
      });
      root.querySelectorAll('[data-start-open-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.startOpenBook;
          if (bid && BOOK_MAP[bid]) navigateToGraphSelection({ book: bid });
        });
      });
      root.querySelectorAll('[data-start-open-omni]').forEach(btn => {
        btn.addEventListener('click', () => {
          const oid = btn.dataset.startOpenOmni;
          if (oid && OMNI_MAP[oid]) navigateToGraphSelection({ omni: oid });
        });
      });
      root.querySelectorAll('[data-start-jump-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          const jm = btn.dataset.startJumpMode === 'vibe' ? 'vibe' : 'faction';
          state.startMode = jm;
          if (jm === 'vibe') {
            const nv = resolveStartVibe(btn.dataset.startJumpPick);
            state.startVibePick = nv;
            state.startPick = nv;
          } else {
            const np = resolveStartPick(btn.dataset.startJumpPick);
            state.startFactionPick = np;
            state.startPick = np;
            if (np !== 'main-galaxy') {
              if (isClassicStartPick(np)) state.startShowClassic = true;
              state.startCat = getStartGroupForFaction(np);
            }
          }
          syncStartUrl(true);
          renderStartHome();
        });
      });

      // Bind Classic & 30k Drawer graph buttons
      const expClassic = root.querySelector('#start-explore-classic-btn');
      if (expClassic) expClassic.addEventListener('click', () => navigateToGraphSelection({ era: 'era4' }));
      const exp30k = root.querySelector('#start-explore-30k-btn');
      if (exp30k) exp30k.addEventListener('click', () => navigateToGraphSelection({ era: 'era1' }));

      // Bind utility footer links
      const openRankedBtn = root.querySelector('#start-open-ranked-btn');
      if (openRankedBtn) {
        openRankedBtn.addEventListener('click', () => {
          state.tierMode = 'ranked';
          switchTab('tiers', { fromHash: true });
          syncTiersUrl(false);
        });
      }
      const openPathsBtn = root.querySelector('#start-open-paths-btn');
      if (openPathsBtn) openPathsBtn.addEventListener('click', () => switchTab('primer'));
      const openShiftsBtn = root.querySelector('#start-open-shifts-btn');
      if (openShiftsBtn) openShiftsBtn.addEventListener('click', () => switchTab('shifts'));
      const vetBtn = root.querySelector('#start-veteran-bypass-btn');
      if (vetBtn) vetBtn.addEventListener('click', () => switchTab('graph'));
    }

function openFactionGuide(factionId, opts) {
      const fg = FACTION_GUIDE_MAP[factionId];
      if (!fg) return;
      const allowToggle = opts && opts.toggle;
      if (allowToggle && state.drawerOpen && !state.selectedId && !state.pinnedOmniId && state.selectedFactionGuideId === factionId) {
        closeDetailDrawer();
        return;
      }
      state.selectedFactionGuideId = factionId;
      state.selectedId = null;
      state.pinnedOmniId = null;
      state.focusedGraphId = null;
      state.activeVibeGlowId = null;
      state.activePathId = null;
      state.factionBackId = null;
      state.planetBackId = null;
      state.factionShowAllBooks = false;
      state.drawerOpen = true;
      resetDrawerKey();
      renderStartHereBanner(false);
      openDetailDrawer();
      applyHighlightClasses();
      if (state.activeTab === 'tiers') renderTierList();
      if (state.activeTab === 'map') renderGalaxyMap();
    }

function renderStartHereBanner(forceRebuild) {
      const btn = document.getElementById('graph-open-start-btn');
      if (btn && !btn.dataset.wired) {
        btn.addEventListener('click', () => switchTab('start'));
        btn.dataset.wired = '1';
      }
      const pBtn = document.getElementById('primer-open-start-btn');
      if (pBtn && !pBtn.dataset.wired) {
        pBtn.addEventListener('click', () => switchTab('start'));
        pBtn.dataset.wired = '1';
      }
      const txt = document.getElementById('graph-start-link-text');
      if (txt) {
        txt.textContent = isZh()
          ? '初入战锤 40,000？前往“新手启程”使用互动阵营、风格与阅读目标选择器。'
          : 'New to Warhammer 40,000? Use the interactive Faction, Vibe & Reading Goal picker on Start.';
      }
    }

function renderPrimerStarters() {
      const pBtn = document.getElementById('primer-open-start-btn');
      if (pBtn && !pBtn.dataset.wired) {
        pBtn.addEventListener('click', () => switchTab('start'));
        pBtn.dataset.wired = '1';
      }
    }

function renderCuePills() {
      const container = document.getElementById('cue-pills');
      if (!container) return;
      const scopePool = getScopePoolBooks();
      let shiftCnt = 0, sequelCnt = 0, crossCnt = 0;
      scopePool.forEach(b => {
        const c = getBookLoreCues(b);
        if (c.isMajorShift) shiftCnt++;
        if (c.hasDirectSequel) sequelCnt++;
        if (c.isCrossFaction) crossCnt++;
      });
      const opts = [
        { key: 'all', label: ui('All', '全部'), count: scopePool.length, color: 'var(--primary)' },
        { key: 'shift', label: ui('✦ Major Shift', '✦ 重大剧变'), count: shiftCnt, color: 'var(--chart-6)' },
        { key: 'sequel', label: ui('→ Direct Sequel', '→ 正传续作'), count: sequelCnt, color: 'var(--link)' },
        { key: 'cross', label: ui('⇄ Cross-Faction', '⇄ 跨阵营'), count: crossCnt, color: 'var(--chart-3)' }
      ];
      container.innerHTML = `
        <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-0.5" title="${ui('Filter by story & universe relationship cues', '按宇宙剧变与关联线索筛选')}">${ui('Lore Cues:', '线索筛选：')}</span>
        ${opts.map(o => {
          const active = state.cueFilter === o.key;
          return `
            <button type="button" data-cue-filter="${o.key}" aria-pressed="${active}"
              class="filter-pill ${active ? 'bg-[var(--card)] text-[var(--foreground)] font-semibold border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--muted-foreground)] font-medium hover:text-[var(--foreground)] hover:border-[var(--border)]'}">
              <span>${o.label}</span>
              <span class="font-mono tabular-nums text-[var(--muted-foreground)]">${o.count}</span>
            </button>
          `;
        }).join('')}
      `;
      container.querySelectorAll('[data-cue-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.cueFilter = btn.dataset.cueFilter;
          updateAllViews();
        });
      });
    }

export { openFactionGuide, renderCuePills, renderPrimerStarters, renderStartHereBanner, renderStartHome };
