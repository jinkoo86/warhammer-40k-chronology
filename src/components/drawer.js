import { FACTION_GUIDES } from '../data/factionGuides';
import * as W40K_SLICER from '../core/prerequisiteSlicer';
import { OMNI_ART_KEY, getOmniArt, getSceneArt } from '../core/art';
import { BOOKS, BOOK_MAP, BOOK_TO_OMNIS, EDGES, ERA_MAP, FACTION_GUIDE_MAP, GALAXY_LOCATIONS, M42_SPINE_STEP_MAP, MAJOR_SHIFTS_DATA, OMNI_MAP, PARALLEL_ENTRY_MAP, TRACKS, TRACK_MAP, ensureMajorShiftsLoaded, getFactionGuideBooks } from '../core/catalog';
import { escapeHtml, pulseElement } from '../core/dom';
import { getFactionGlyph } from '../core/factionTokens';
import { ensureBookVisibleForJump, ensureOmniVisibleForJump, getBookLoreCues, getBookLoreRoles, getCrossEraEdgesForBook, is30kPrequelBook, isZh, jumpToCrossEraBook, renderAudioBadgeHtml, renderCrossEraLinkPillsHtml, renderGatewayBadgeHtml, renderLoreRoleBadgesHtml, renderPreBlBadgeHtml, renderTaxonomyEraTextHtml, renderTaxonomyTierBadgeHtml, tBookField, tBookSeries, tBookTitle, tCaption, tEra, tFaction, tFactionGuide, tFormat, tLoc, tOmniField, tOmniStatus, tOmniTitle, tPubYear, tTrack, ui } from '../core/i18n';
import { buildBookStoryWebHtml, closePathSlicer, getActivePathSlice, getBookCrossConnections, getGuideTargetForBook, getGuideTargetForOmni, navigateToGuideTarget, openBookOnGalaxyMap, openPathSlicer, pushAppUrl, recordNavOrigin, resolveShiftTabForId, returnToNavOrigin, syncMapUrl, syncPathUrl } from '../core/nav';
import { switchTab, updateAllViews } from '../core/shell';
import { ALL_FORMATS, state } from '../core/state';
import { applyHighlightClasses, buildOfficialLinksHtml, getBookFormat, getFilteredBooks, horizLayout, renderFactionTracks, renderHorizontalNodeGraph } from '../views/graph';
import { GALAXY_LOC_MAP, buildPlanetInspectorHtml, getBookGalaxyLocId, getPlanetContextData, hideMapTooltip, matchFactionGuideIdByName, renderGalaxyMap, setMapTimelineEra, togglePlanetSelection } from '../views/map';
import { renderReadingPaths } from '../core/lazyViews';
import { bindSharedBuyerStrip, buildBuyerTipForBook, buildBuyerTipForOmni, buildSharedBuyerStripHtml, getEditionSearchTag, getOmnibusPageTotals, getStartCommitmentMeta, getStoreLinksForItem, parseBookPageRange, renderMajorShifts } from '../views/shifts';
import { openFactionGuide, renderPrimerStarters, renderStartHereBanner, renderStartHome } from '../views/start';
import { openAuthorWorksPage, renderTable } from '../views/table';
import { renderTierList } from '../core/lazyViews';

function buildInspectorHtml(b) {
      if (!b) {
        return `<div class="text-xs sm:text-sm text-[var(--muted-foreground)] py-8 text-center">${ui('Select any book to inspect its full metadata, synopsis, and universe connections.', '请选择任意作品以查看完整元数据、剧情梗概与宇宙关联。')}</div>`;
      }
      const era = ERA_MAP[b.era];
      const track = TRACK_MAP[b.track];
      const prevSplit = getCrossEraEdgesForBook(b.id, 'in');
      const nextSplit = getCrossEraEdgesForBook(b.id, 'out');
      const prevEdges = prevSplit.visible;
      const nextEdges = nextSplit.visible;
      const hiddenPrevEdges = prevSplit.hidden;
      const hiddenNextEdges = nextSplit.hidden;

      const lEra = tEra(era);
      const lTrack = tTrack(track);
      const renderConnList = (edges, key, arrow) => {
        const valid = (edges || []).filter(e => e && BOOK_MAP[e[key]]);
        if (!valid.length) return '';
        return `<div class="flex flex-wrap gap-2">${valid.map(e => {
          const target = BOOK_MAP[e[key]];
          const badge = e.type === 'solid' ? ui('Series', '正传') : ui('Lore', '背景');
          return `
            <button type="button" data-jump-book="${escapeHtml(target.id)}" class="inspector-jump-btn inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs bg-[var(--content)] hover:bg-[var(--background)] text-[var(--foreground)] border border-transparent hover:border-[var(--primary)] cursor-pointer text-left transition-colors">
              <span class="text-[var(--muted-foreground)]">${arrow}</span>
              <span class="font-medium">${escapeHtml(tBookTitle(target))}</span>
              <span class="text-xs text-[var(--muted-foreground)]">· ${badge}</span>
            </button>
          `;
        }).join('')}</div>`;
      };

      const art = getSceneArt(b);
      const artKey = art.key;
      const dispCaption = tCaption(artKey, art.caption);
      const cues = getBookLoreCues(b);
      const backPlanet = state.planetBackId && GALAXY_LOC_MAP[state.planetBackId] ? GALAXY_LOC_MAP[state.planetBackId] : null;
      const backFaction = !backPlanet && state.factionBackId && FACTION_GUIDE_MAP[state.factionBackId] ? FACTION_GUIDE_MAP[state.factionBackId] : null;
      const dispTitle = tBookTitle(b);

      // Mapped optional decision-first schema fields (100% backward-compatible)
      const dispYear = (typeof b.year === 'number' && Number.isFinite(b.year))
        ? String(b.year)
        : (b.pubYear ? tPubYear(b.pubYear) : '');
      const dispFormat = typeof b.format === 'string' ? b.format.trim() : '';
      const dispHook = (!isZh() && typeof b.hook === 'string' && b.hook.trim())
        ? b.hook.trim()
        : (tBookField(b, 'synopsis') || '').trim();

      const gridCells = [];
      const eraLabel = (era && lEra.short) ? lEra.short : (typeof b.era === 'string' && !/^era\d+$/.test(b.era) ? b.era.trim() : '');
      if (eraLabel) gridCells.push({ label: ui('Era', '所属纪元'), value: eraLabel });
      const entryStatusLabel = (typeof b.entryStatus === 'string' && b.entryStatus.trim())
        ? b.entryStatus.trim()
        : (b.entryPoint ? ui('★ Start Here', '★ 推荐入门') : '');
      if (entryStatusLabel) gridCells.push({ label: ui('Entry Status', '入门状态'), value: entryStatusLabel });
      if (typeof b.scope === 'string' && b.scope.trim()) {
        gridCells.push({ label: ui('Scope', '篇幅'), value: b.scope.trim() });
      }
      if (typeof b.availability === 'string' && b.availability.trim()) {
        gridCells.push({ label: ui('Availability', '版本与渠道'), value: b.availability.trim() });
      }

      const povList = (Array.isArray(b.povFactions) && b.povFactions.length)
        ? b.povFactions.filter(Boolean)
        : (Array.isArray(b.factions) ? b.factions.filter(Boolean) : []);
      const antagonistList = Array.isArray(b.antagonists) ? b.antagonists.filter(Boolean) : [];
      const validPrereqs = Array.isArray(b.prerequisites)
        ? [...new Set(b.prerequisites)].filter(pid => typeof pid === 'string' && Boolean(BOOK_MAP[pid]))
        : [];
      const fallbackLocId = getBookGalaxyLocId(b);
      const validMapAnchors = (Array.isArray(b.mapAnchors) && b.mapAnchors.length)
        ? [...new Set(b.mapAnchors)].filter(wid => typeof wid === 'string' && Boolean(GALAXY_LOC_MAP[wid]))
        : ((fallbackLocId && GALAXY_LOC_MAP[fallbackLocId]) ? [fallbackLocId] : []);
      const vibeList = Array.isArray(b.vibeTags)
        ? b.vibeTags.map(v => String(v || '').trim()).filter(Boolean).slice(0, 3)
        : [];

      const renderFactionChips = (names, isAntag) => names.map(name => {
        const fgId = matchFactionGuideIdByName(name);
        const disp = escapeHtml(tFaction(name));
        if (fgId && !isAntag) {
          return `<button type="button" data-jump-faction="${escapeHtml(fgId)}" class="drawer-conn-chip drawer-conn-chip--clickable">${disp}</button>`;
        }
        return `<span class="drawer-conn-chip${isAntag ? ' drawer-conn-chip--antagonist' : ''}">${disp}</span>`;
      }).join('');

      const connRowsHtml = [
        povList.length ? `
          <div class="drawer-conn-row">
            <div class="ui-section-label">${ui('POV Factions', '视角阵营')}</div>
            <div class="flex flex-wrap gap-1.5">${renderFactionChips(povList, false)}</div>
          </div>
        ` : '',
        antagonistList.length ? `
          <div class="drawer-conn-row">
            <div class="ui-section-label">${ui('Antagonists', '主要对手')}</div>
            <div class="flex flex-wrap gap-1.5">${renderFactionChips(antagonistList, true)}</div>
          </div>
        ` : '',
        validPrereqs.length ? `
          <div class="drawer-conn-row">
            <div class="ui-section-label">${ui('Prerequisites', '前置阅读')}</div>
            <div class="flex flex-wrap gap-1.5">
              ${validPrereqs.map(pid => {
                const pb = BOOK_MAP[pid];
                return `<button type="button" data-prereq-graph="${escapeHtml(pb.id)}" class="drawer-conn-chip drawer-conn-chip--clickable drawer-conn-chip--prereq"><span aria-hidden="true" style="color: var(--warning);">←</span><span>${escapeHtml(tBookTitle(pb))}</span></button>`;
              }).join('')}
            </div>
          </div>
        ` : '',
        validMapAnchors.length ? `
          <div class="drawer-conn-row">
            <div class="ui-section-label">${ui('Map Anchors', '星图坐标')}</div>
            <div class="flex flex-wrap gap-1.5">
              ${validMapAnchors.map(wid => {
                const loc = GALAXY_LOC_MAP[wid];
                return `<button type="button" data-show-on-map="${escapeHtml(loc.id)}" data-map-focus-book="${escapeHtml(b.id)}" class="inspector-map-btn drawer-conn-chip drawer-conn-chip--clickable"><span class="w-2 h-2 rounded-full shrink-0" style="background: ${loc.color};"></span><span>${escapeHtml(tLoc(loc, 'name'))}</span><span aria-hidden="true">→</span></button>`;
              }).join('')}
            </div>
          </div>
        ` : '',
        vibeList.length ? `
          <div class="drawer-conn-row">
            <div class="ui-section-label">${ui('Vibe Tags', '风格标签')}</div>
            <div class="flex flex-wrap gap-1.5">
              ${vibeList.map(tag => `<span class="drawer-vibe-pill">${escapeHtml(tag)}</span>`).join('')}
            </div>
          </div>
        ` : ''
      ].filter(Boolean).join('');

      const loreImpactText = (isZh() && typeof b.zhLoreImpact === 'string' && b.zhLoreImpact.trim())
        ? b.zhLoreImpact.trim()
        : ((typeof b.loreImpact === 'string' && b.loreImpact.trim()) ? b.loreImpact.trim() : '');
      const prevCrossPill = renderCrossEraLinkPillsHtml(hiddenPrevEdges, 'in');
      const nextCrossPill = renderCrossEraLinkPillsHtml(hiddenNextEdges, 'out');
      const prevHtml = [renderConnList(prevEdges, 'from', '←'), prevCrossPill ? `<div class="pt-1">${prevCrossPill}</div>` : ''].filter(Boolean).join('');
      const nextHtml = [renderConnList(nextEdges, 'to', '→'), nextCrossPill ? `<div class="pt-1">${nextCrossPill}</div>` : ''].filter(Boolean).join('');
      const omniList = (BOOK_TO_OMNIS[b.id] && BOOK_TO_OMNIS[b.id].length) ? BOOK_TO_OMNIS[b.id] : [];
      const cxLinks = getBookCrossConnections(b, prevEdges, nextEdges, omniList, validMapAnchors);
      const storyWebHtml = buildBookStoryWebHtml(b, cxLinks);
      const navBackSnap = (Array.isArray(state.navOriginStack) && state.navOriginStack.length) ? state.navOriginStack[state.navOriginStack.length - 1] : null;
      const hasLegacyWhy = Boolean(b.loreSignificance && String(b.loreSignificance).trim());
      const hasKeyEvent = Boolean(b.keyEvent && String(b.keyEvent).trim());

      return `
        <div class="space-y-4">
          ${navBackSnap ? `
            <button type="button" data-return-nav-origin="1" class="cross-view-trail-btn">
              ← ${ui('Return to ', '返回 ')}${escapeHtml(isZh() ? navBackSnap.zhLabel : navBackSnap.label)}
            </button>
          ` : (backPlanet ? `
            <button type="button" data-back-to-planet="${escapeHtml(backPlanet.id)}" class="inspector-back-planet inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
              ← ${ui('Back to ', '返回 ')}${escapeHtml(tLoc(backPlanet, 'name'))}
            </button>
          ` : (backFaction ? `
            <button type="button" data-back-to-faction="${escapeHtml(backFaction.id)}" class="inspector-back-faction inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
              ← ${ui('Back to ', '返回 ')}${escapeHtml(tFactionGuide(backFaction).name)}
            </button>
          ` : ''))}

          <div class="space-y-2">
            <div class="drawer-cover-showcase">
              ${art.src ? `<img src="${art.src}" alt="${escapeHtml(dispCaption)}" width="360" height="144" loading="lazy" decoding="async" class="w-full h-36 object-cover rounded-xl" />` : ''}
              <div class="drawer-cover-details space-y-1.5 text-center">
                <div class="flex flex-wrap items-center justify-center gap-1.5 text-xs text-[var(--muted-foreground)]">
                  ${track ? `<span class="inline-flex items-center gap-1.5 font-medium text-[var(--foreground)]"><span class="w-2 h-2 rounded-full" style="background: ${track.colorVar};"></span>${escapeHtml(lTrack.name)}</span>` : ''}
                  ${b.series ? `<span>·</span><span>${escapeHtml(tBookSeries(b))}</span>` : ''}
                </div>
                <h2 class="text-lg font-bold leading-snug text-[var(--foreground)]">${escapeHtml(dispTitle)}</h2>
                ${isZh() && dispTitle !== b.title ? `<div class="text-xs text-[var(--muted-foreground)]">${escapeHtml(b.title)}</div>` : ''}
                <div class="flex flex-wrap items-center justify-center gap-1.5 pt-0.5">
                  ${b.author ? `<span class="text-xs font-medium text-[var(--muted-foreground)]">${escapeHtml(b.author)}</span>` : ''}
                  ${dispYear ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-mono tabular-nums font-bold" style="background: color-mix(in srgb, var(--primary) 16%, transparent); color: var(--link);">${escapeHtml(dispYear)}</span>` : ''}
                  ${dispFormat ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--card)] text-[var(--foreground)] border border-[var(--card-border)]">${escapeHtml(tFormat(dispFormat))}</span>` : ''}
                  ${b.illustratedAnnotated ? `<span class="ia-edition-badge" title="${escapeHtml(tBookField(b, 'editionNote'))}">✦ ${ui('I&A', '插图注释')} · ${escapeHtml(b.illustratedAnnotated)}</span>` : ''}
                </div>
                ${b.editionNote ? `<div class="text-[11.5px] font-medium" style="color: var(--warning);">${escapeHtml(tBookField(b, 'editionNote'))}</div>` : ''}
              </div>
            </div>
            ${buildOfficialLinksHtml(b.title, b.author)}
          </div>

          ${b.preBlackLibrary === true ? `
            <div class="drawer-pre-bl-callout" role="note" aria-label="${escapeHtml(ui('Pre-Black Library era title', '黑图书馆前时期作品'))}">
              ${renderPreBlBadgeHtml(b, { prominent: true })}
              <span class="drawer-pre-bl-note">${ui('One of the five 1990–1995 pre-Black Library works released before 1999’s Year Zero (First and Only & Space Wolf).', '1999 年黑图书馆“零年”（《首个与唯一》《太空野狼》）之前仅有的五部 1990–1995 早期作品之一。')}</span>
            </div>
          ` : ''}

          ${b.audiobook === true ? `
            <div class="drawer-audio-callout" role="status" aria-label="${escapeHtml(ui('Official audiobook verified', '已核实官方有声书'))}">
              ${renderAudioBadgeHtml(b, { prominent: true })}
              <span class="drawer-audio-narrator">
                ${b.audioNarrator
                  ? (isZh() ? `演播：<strong>${escapeHtml(b.audioNarrator)}</strong> · ` : `Narrated by <strong>${escapeHtml(b.audioNarrator)}</strong> · `)
                  : ''}${ui('Unabridged Black Library / Audible', 'Black Library / Audible 无删减官方版')}
              </span>
            </div>
          ` : ''}

          <!-- 2. THE HOOK: 1-2 sentence spoiler-free premise -->
          ${dispHook ? `<p class="drawer-hook prose-measure">${escapeHtml(dispHook)}</p>` : ''}

          <!-- 3. QUICK-SCAN GRID (2x2 compact; omits empty cells, hides if all empty) -->
          ${gridCells.length ? `
            <dl class="drawer-quick-grid">
              ${gridCells.map(c => `
                <div class="drawer-quick-cell">
                  <dt class="drawer-quick-label">${escapeHtml(c.label)}</dt>
                  <dd class="drawer-quick-value">${escapeHtml(c.value)}</dd>
                </div>
              `).join('')}
            </dl>
          ` : ''}

          <!-- 3.5 INTERACTIVE STORY WEB (cross-view hub SVG) -->
          ${storyWebHtml}

          <!-- 4. LORE CONNECTIONS (strict omission per row & whole section) -->
          ${connRowsHtml ? `
            <div class="space-y-3 pt-1">
              ${connRowsHtml}
            </div>
          ` : ''}

          <!-- 5. LORE IMPACT CALLOUT (subtle single-line muted box; hidden if absent) -->
          ${loreImpactText ? `
            <div class="drawer-impact-callout">
              <strong class="text-[var(--foreground)]">${ui('Lore Impact:', '设定影响：')}</strong> ${escapeHtml(loreImpactText)}
            </div>
          ` : ''}

          <!-- Where to Find & Buyer Tip -->
          <div class="pt-3 border-t border-[var(--card-border)]">
            ${buildSharedBuyerStripHtml({
              tip: buildBuyerTipForBook(b),
              commitment: (typeof b.scope === 'string' && b.scope.trim()) ? b.scope.trim() : (b.format === 'Novel' ? ui('1 standard novel', '1 部标准长篇') : (b.format || '')),
              links: getStoreLinksForItem(b.title, b.author, { editionTag: getEditionSearchTag(b) }),
              compact: true
            })}
          </div>

          <!-- Role Badges & Secondary Context -->
          <div class="bg-[var(--content)] rounded-xl p-3.5 space-y-2.5 text-xs">
            <div class="flex items-center justify-between gap-2">
              <span class="ui-section-label">${ui('Lore Role &amp; Context', '宇宙定位与背景')}</span>
              ${b.inUniverseDate ? `<span class="font-mono tabular-nums text-[var(--muted-foreground)]">${escapeHtml(b.inUniverseDate)}</span>` : ''}
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              ${renderLoreRoleBadgesHtml(b, { max: 2 })}
              ${renderTaxonomyTierBadgeHtml(b)}
              ${renderTaxonomyEraTextHtml(b)}
              ${renderGatewayBadgeHtml(b)}
              ${cues.isMajorShift ? `<span class="lore-cue-badge lore-cue-badge--shift">✦ ${ui('Major Shift', '重大剧变')}</span>` : ''}
              ${cues.hasDirectSequel ? `<span class="lore-cue-badge lore-cue-badge--sequel">→ ${ui('Direct Sequel', '正传续作')} (${cues.sequelCount})</span>` : ''}
              ${cues.isCrossFaction ? `<span class="lore-cue-badge lore-cue-badge--cross">⇄ ${ui('Cross-Faction', '跨阵营联动')}</span>` : ''}
            </div>
            ${getBookLoreRoles(b).includes('pre-retcon') ? `<p class="text-[11px] leading-relaxed" style="color: var(--warning);">${ui('Classic edition lore — key details were overwritten or revised in later Warhammer 40K editions.', '早期经典版本设定 —— 部分关键情节或背景在后续战锤40K版本中被重写或修订。')}</p>` : ''}
            ${hasKeyEvent ? `<div class="pt-1.5 border-t border-[var(--card-border)]"><span class="text-[var(--muted-foreground)]">${ui('Key event:', '关键事件：')}</span> <span class="font-semibold text-[var(--foreground)]">${escapeHtml(tBookField(b, 'keyEvent'))}</span></div>` : ''}
            ${hasLegacyWhy && !loreImpactText ? `<p class="text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(tBookField(b, 'loreSignificance'))}</p>` : ''}
            ${(() => {
              const pt = PARALLEL_ENTRY_MAP[b.id];
              if (pt && BOOK_MAP[pt.entry.anchorBookId]) {
                const ab = BOOK_MAP[pt.entry.anchorBookId];
                return `
                  <div class="pt-2 border-t border-[var(--card-border)] space-y-1.5">
                    <div class="flex flex-wrap items-center justify-between gap-1.5">
                      <span class="parallel-track-pill" style="--track-accent: ${pt.track.accent};">⇢ ${escapeHtml(isZh() ? pt.track.zhTitle : pt.track.title)}</span>
                      <span class="font-mono text-[11px] text-[var(--muted-foreground)]">${escapeHtml(isZh() ? pt.entry.zhTiming : pt.entry.timing)}</span>
                    </div>
                    <button type="button" data-jump-book="${escapeHtml(ab.id)}" class="inspector-jump-btn ui-btn-secondary w-full justify-between text-xs">
                      <span class="truncate">${ui(`Anchor: #${pt.anchorStep} `, `主线锚点：#${pt.anchorStep} `)}${escapeHtml(tBookTitle(ab))}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                `;
              }
              const sp = M42_SPINE_STEP_MAP[b.id];
              if (sp) {
                return `
                  <div class="pt-2 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2">
                    <span class="m42-spine-chip">${ui(`M42 Core Spine · Step #${sp.step} of 8`, `M42 核心主线 · 第 ${sp.step} / 8 步`)}</span>
                    <button type="button" data-nav-tab="primer" class="text-[11px] font-semibold text-[var(--link)] hover:underline cursor-pointer">${ui('View Highway →', '查看主线图 →')}</button>
                  </div>
                `;
              }
              return '';
            })()}
            ${cues.shiftId ? `
              <button type="button" data-open-shift="${escapeHtml(cues.shiftId)}" class="inspector-shift-btn ui-btn-secondary w-full justify-between text-xs">
                <span>✦ ${ui('Inspect linked Major Shift', '查看关联的重大宇宙剧变')}</span>
                <span aria-hidden="true">→</span>
              </button>
            ` : ''}
            ${(cxLinks.paths.length || cxLinks.authorLane || cxLinks.primaryAuthor || cxLinks.tierEntry || cxLinks.pacingHit) ? `
              <div class="pt-2 border-t border-[var(--card-border)] space-y-1.5">
                <div class="ui-section-label">${ui('Across the Site', '全站关联入口')}</div>
                <div class="flex flex-wrap gap-1.5">
                  ${cxLinks.paths.slice(0, 3).map(rp => `<button type="button" data-open-guide-type="path" data-open-guide-id="${escapeHtml(rp.id)}" class="inspector-guide-btn drawer-conn-chip drawer-conn-chip--clickable"><span>⇢ ${escapeHtml(rp.name)}</span></button>`).join('')}
                  ${cxLinks.primaryAuthor ? `<button type="button" data-open-author-works="${escapeHtml(cxLinks.primaryAuthor)}" class="drawer-conn-chip drawer-conn-chip--clickable"><span>${escapeHtml(cxLinks.authorLane ? (isZh() ? cxLinks.authorLane.zhLaneTitle : cxLinks.authorLane.laneTitle) : `${cxLinks.primaryAuthor} (${cxLinks.authorBookCount})`)}</span></button>` : ''}
                  ${cxLinks.tierEntry ? `<button type="button" data-open-tier-book="${escapeHtml(b.id)}" class="drawer-conn-chip drawer-conn-chip--clickable"><span style="color: var(--warning);">★</span><span>${escapeHtml(cxLinks.tierEntry.tier)}-${ui('Tier Consensus', '级口碑榜')}</span></button>` : ''}
                  ${cxLinks.pacingHit ? `<button type="button" data-open-pacing-row="${escapeHtml(cxLinks.pacingHit.id)}" class="drawer-conn-chip drawer-conn-chip--clickable"><span>${escapeHtml(cxLinks.pacingHit.edition)} ${ui('Pacing', '进度')}</span></button>` : ''}
                </div>
              </div>
            ` : ''}
          </div>

          ${omniList.length ? `
            <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
              <div class="ui-section-label">${ui('Collected in Omnibus', '合集收录情况')}</div>
              <div class="space-y-2">${omniList.map(o => `
                <button type="button" data-pin-omni="${escapeHtml(o.id)}" class="inspector-omni-btn w-full text-left px-4 py-2 rounded-lg text-xs bg-[var(--content)] border border-transparent hover:border-[var(--chart-6)] cursor-pointer space-y-1 transition-colors">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-bold text-[var(--foreground)]">${escapeHtml(tOmniTitle(o))}</span>
                    ${o.status === 'Out of Print' ? '' : `<span class="font-semibold" style="color: ${o.status === 'New / Announced' ? 'var(--warning)' : 'var(--chart-6)'};">${escapeHtml(tOmniStatus(o))}</span>`}
                  </div>
                  <div class="text-[var(--muted-foreground)]">${escapeHtml(tPubYear(o.pubYear))}${(() => { const op = getOmnibusPageTotals(o); return op ? ` · <span class="font-mono font-semibold text-[var(--foreground)]" title="${escapeHtml(ui(op.noteEn, op.noteZh))}">${escapeHtml(op.label)}</span>` : ''; })()} · ${escapeHtml(tOmniField(o, 'extraContents'))}</div>
                </button>
              `).join('')}</div>
            </div>
          ` : ''}

          ${(prevHtml || nextHtml) ? `
            <div class="space-y-3 pt-3 border-t border-[var(--card-border)]">
              ${prevHtml ? `
                <div class="space-y-2">
                  <div class="ui-section-label">${ui('Leads Into This', '前置阅读 / 铺垫')}</div>
                  ${prevHtml}
                </div>
              ` : ''}
              ${nextHtml ? `
                <div class="space-y-2">
                  <div class="ui-section-label">${ui('Next & Consequences', '后续阅读 / 影响')}</div>
                  ${nextHtml}
                </div>
              ` : ''}
            </div>
          ` : ''}

          <!-- Primary Actions -->
          <div class="pt-3 border-t border-[var(--card-border)] space-y-2">
            <button type="button" id="open-path-slicer-btn" data-book="${escapeHtml(b.id)}" class="ui-btn-primary w-full">
              ${ui('Path to this book', '查看本书前置阅读路线')}
            </button>
            <button type="button" id="locate-in-graph-btn" data-book="${escapeHtml(b.id)}" class="ui-btn-secondary w-full">
              ${ui('Locate & Trace in Visual Graph', '在编年史图谱中定位并追踪')}
            </button>
            ${(() => {
              const gt = getGuideTargetForBook(b);
              if (!gt) return '';
              return `<button type="button" data-open-guide-type="${escapeHtml(gt.type)}" data-open-guide-id="${escapeHtml(gt.id)}" class="inspector-guide-btn ui-btn-secondary w-full">${ui('View in Reading Guide →', '在阅读导览中查看 →')}</button>`;
            })()}
          </div>
        </div>
      `;
    }

function buildOmniInspectorHtml(o) {
      const era = tEra(ERA_MAP[o.era]);
      const isNew = o.status === 'New / Announced';
      const oArt = getOmniArt(o);
      const oArtKey = OMNI_ART_KEY[o.id] || 'heresy-siege';
      const dispCap = tCaption(oArtKey, oArt.caption);
      const firstBookInOmni = o.bookIds.length ? BOOK_MAP[o.bookIds[0]] : null;
      const omniWorld = firstBookInOmni ? GALAXY_LOC_MAP[getBookGalaxyLocId(firstBookInOmni)] : null;
      const backPlanetOmni = state.planetBackId && GALAXY_LOC_MAP[state.planetBackId] ? GALAXY_LOC_MAP[state.planetBackId] : null;
      const backFactionOmni = !backPlanetOmni && state.factionBackId && FACTION_GUIDE_MAP[state.factionBackId] ? FACTION_GUIDE_MAP[state.factionBackId] : null;
      const dispOmniTitle = tOmniTitle(o);
      const omniPages = getOmnibusPageTotals(o);
      return `
        <div class="space-y-4">
          ${backPlanetOmni ? `
            <button type="button" data-back-to-planet="${escapeHtml(backPlanetOmni.id)}" class="inspector-back-planet inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
              ← ${ui('Back to ', '返回 ')}${escapeHtml(tLoc(backPlanetOmni, 'name'))}
            </button>
          ` : (backFactionOmni ? `
            <button type="button" data-back-to-faction="${escapeHtml(backFactionOmni.id)}" class="inspector-back-faction inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
              ← ${ui('Back to ', '返回 ')}${escapeHtml(tFactionGuide(backFactionOmni).name)}
            </button>
          ` : '')}
          <div class="space-y-2">
            <div class="drawer-cover-showcase">
              ${oArt.src ? `<img src="${oArt.src}" alt="${escapeHtml(dispCap)}" width="360" height="144" loading="lazy" decoding="async" class="w-full h-36 object-cover rounded-xl" />` : ''}
              <div class="drawer-cover-details space-y-1.5 text-center">
                <div class="flex flex-wrap items-center justify-center gap-2 text-xs">
                  <span class="inline-flex items-center gap-1.5 font-medium text-[var(--foreground)]">
                    <span class="w-2 h-2 rounded-full" style="background: ${isNew ? 'var(--warning)' : 'var(--chart-6)'};"></span>
                    ${ui('Omnibus Edition', '合集版本')}
                  </span>
                  ${o.status === 'Out of Print' ? '' : `<span class="text-[var(--muted-foreground)]">·</span>
                  <span class="font-semibold" style="color: ${isNew ? 'var(--warning)' : 'var(--chart-6)'};">${escapeHtml(tOmniStatus(o))}</span>`}
                </div>
                <h2 class="text-lg font-bold leading-snug text-[var(--foreground)]">${escapeHtml(dispOmniTitle)}</h2>
                ${isZh() && dispOmniTitle !== o.title ? `<div class="text-xs text-[var(--muted-foreground)]">${escapeHtml(o.title)}</div>` : ''}
                <div class="flex flex-wrap items-center justify-center gap-1.5 pt-0.5">
                  <span class="text-xs font-medium text-[var(--muted-foreground)]">${escapeHtml(o.author)}</span>
                  <span class="px-2 py-0.5 rounded-full text-[11px] font-mono tabular-nums font-bold" style="background: color-mix(in srgb, ${isNew ? 'var(--warning)' : 'var(--primary)'} 18%, transparent); color: ${isNew ? 'var(--warning)' : 'var(--primary)'};">${escapeHtml(tPubYear(o.pubYear))}</span>
                  <span class="text-xs text-[var(--muted-foreground)]">${escapeHtml(era.short)}</span>
                </div>
              </div>
            </div>
            ${buildOfficialLinksHtml(o.title, o.author)}
          </div>

          ${o.preBlackLibrary === true ? `
            <div class="drawer-pre-bl-callout" role="note" aria-label="${escapeHtml(ui('Pre-Black Library era omnibus', '黑图书馆前时期合集'))}">
              ${renderPreBlBadgeHtml(o, { prominent: true })}
              <span class="drawer-pre-bl-note">${ui('Collects three of the four full-length 1990–1995 novels published before Black Library’s 1999 Year Zero (Draco, Harlequin, Chaos Child).', '收录 1999 年黑图书馆“零年”之前四部全长小说中的三部（《德拉科》《丑角》《混沌之子》）。')}</span>
            </div>
          ` : ''}

          <div class="bg-[var(--content)] rounded-lg p-3.5 space-y-2.5 text-xs">
            <div class="flex items-center justify-between gap-2">
              <span class="font-semibold text-[var(--foreground)]">${ui(`Collected Volume (${o.bookIds.length} ${o.bookIds.length === 1 ? 'work' : 'works'})`, `收录合集（共 ${o.bookIds.length} 部）`)}</span>
              <span class="font-mono tabular-nums text-[var(--muted-foreground)]">${escapeHtml(era.short)}</span>
            </div>
            <p class="text-[var(--muted-foreground)] leading-relaxed">
              ${ui('Bundles multiple connected stories into one edition — click any work below to trace its prequel/sequel chain.', '将多部相互关联的作品合刊装订 —— 点击下方任意篇章即可追踪其前后故事链。')}
            </p>
            ${omniWorld ? `
              <button type="button" data-show-on-map="${escapeHtml(omniWorld.id)}" class="inspector-map-btn ui-btn-secondary w-full justify-between">
                <span>${ui('View on Map: ', '星图查看：')}${escapeHtml(tLoc(omniWorld, 'short'))}</span>
                <span aria-hidden="true">→</span>
              </button>
            ` : ''}
          </div>

          <dl class="grid grid-cols-2 gap-4 bg-[var(--content)] rounded-lg p-4 text-xs">
            <div class="space-y-1">
              <dt class="text-[var(--muted-foreground)]">${ui('Author(s)', '作者')}</dt>
              <dd class="font-semibold text-[var(--foreground)]">${escapeHtml(o.author)}</dd>
            </div>
            <div class="space-y-1">
              <dt class="text-[var(--muted-foreground)]">${ui('Release / Status', '发行与状态')}</dt>
              <dd class="font-semibold font-mono tabular-nums text-[var(--foreground)]">${escapeHtml(tPubYear(o.pubYear))}</dd>
            </div>
            ${omniPages ? `
              <div class="col-span-2 pt-3 border-t border-[var(--card-border)] flex flex-wrap items-baseline justify-between gap-2">
                <dt class="text-[var(--muted-foreground)]">${omniPages.verified ? ui('Paperback Pages', '平装页数') : ui('Combined Pages', '合计页数')}</dt>
                <dd class="text-right">
                  <span class="font-semibold font-mono tabular-nums text-[var(--foreground)]">${escapeHtml(omniPages.label)}</span>
                  <span class="block text-[11px] text-[var(--muted-foreground)]" title="${escapeHtml(ui(omniPages.noteEn, omniPages.noteZh))}">${escapeHtml(ui(omniPages.shortNoteEn, omniPages.shortNoteZh))}</span>
                </dd>
              </div>
            ` : ''}
          </dl>

          <div class="space-y-2">
            <div class="ui-section-label">${ui('Full Omnibus Contents', '合集完整目录')}</div>
            <p class="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed prose-measure">${escapeHtml(tOmniField(o, 'extraContents'))}</p>
          </div>

          <div class="space-y-2">
            <div class="ui-section-label">${ui('Why Pick Up This Omnibus', '入手理由')}</div>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed prose-measure">${escapeHtml(tOmniField(o, 'notes'))}</p>
          </div>

          <div class="space-y-2 pt-4 border-t border-[var(--card-border)]">
            <div class="ui-section-label">${ui(`Highlighted Books (${o.bookIds.length})`, `收录作品清单（${o.bookIds.length}）`)}</div>
            <div class="space-y-2">
              ${o.bookIds.map(bid => {
                const bk = BOOK_MAP[bid];
                const bp = bk && bk.scope ? parseBookPageRange(bk.scope) : null;
                const bpTxt = bp ? (bp.min === bp.max ? `~${bp.min.toLocaleString('en-US')}p` : `~${bp.min.toLocaleString('en-US')}–${bp.max.toLocaleString('en-US')}p`) + (bp.plus ? '+' : '') : '';
                return `
                  <button type="button" data-jump-book="${bk.id}" class="inspector-jump-btn w-full text-left px-4 py-2 rounded-lg text-xs bg-[var(--content)] border border-transparent hover:border-[var(--primary)] cursor-pointer flex items-center justify-between gap-2 transition-colors">
                    <div>
                      <div class="font-semibold text-[var(--foreground)] flex flex-wrap items-center gap-1.5">
                        <span>${escapeHtml(tBookTitle(bk))}</span>
                      </div>
                      <div class="flex flex-wrap items-center gap-1 py-0.5">${renderLoreRoleBadgesHtml(bk, { compact: true, max: 2 })}</div>
                      <div class="text-[var(--muted-foreground)]">${escapeHtml(tBookSeries(bk))} · ${escapeHtml(bk.inUniverseDate)}${bpTxt ? ` · <span class="font-mono text-[var(--foreground)]">${escapeHtml(bpTxt)}</span>` : ''}</div>
                    </div>
                    <span class="text-[var(--link)] font-semibold shrink-0">${ui('Inspect →', '详情 →')}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div class="pt-4 border-t border-[var(--card-border)]">
            ${buildSharedBuyerStripHtml({
              tip: buildBuyerTipForOmni(o),
              commitment: getStartCommitmentMeta({ mode: 'omnibus' }, o, []),
              links: getStoreLinksForItem(o.title, o.author, { editionTag: getEditionSearchTag(o) }),
              compact: true
            })}
          </div>

          <div class="pt-4 border-t border-[var(--card-border)] space-y-2">
            ${(() => {
              const gt = getGuideTargetForOmni(o);
              if (!gt) return '';
              return `<button type="button" data-open-guide-type="${escapeHtml(gt.type)}" data-open-guide-id="${escapeHtml(gt.id)}" class="inspector-guide-btn ui-btn-secondary w-full">${ui('View in Reading Guide →', '在阅读导览中查看 →')}</button>`;
            })()}
            <button type="button" id="unpin-omni-btn" class="ui-btn-secondary w-full">
              ${ui('Clear Omnibus Selection', '取消选中合集')}
            </button>
          </div>
        </div>
      `;
    }

function buildFactionGuideInspectorHtml(factionId) {
      const fg = FACTION_GUIDE_MAP[factionId];
      if (!fg) return buildInspectorEmptyHtml();
      const tf = tFactionGuide(fg);
      const allWorks = getFactionGuideBooks(fg);
      const isFiltered = state.activeFactionGuideId === fg.id;
      const startBook = BOOK_MAP[fg.startId];
      const coreBooks = fg.coreArc.map(id => BOOK_MAP[id]).filter(Boolean);
      const coreSet = new Set([fg.startId, ...fg.coreArc]);
      const extraWorks = allWorks.filter(b => !coreSet.has(b.id));
      const shownExtra = state.factionShowAllBooks ? extraWorks : extraWorks.slice(0, 6);
      const omnis = fg.omniIds.map(id => OMNI_MAP[id]).filter(Boolean);
      const worlds = fg.worldIds.map(id => GALAXY_LOC_MAP[id]).filter(Boolean);
      const rivals = fg.rivals.map(id => FACTION_GUIDE_MAP[id]).filter(Boolean);

      return `
        <div class="space-y-4">
          <!-- Identity -->
          <div class="space-y-2" data-faction="${escapeHtml(fg.id)}">
            <div class="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)]">
              <span class="inline-flex items-center gap-1.5 font-medium text-[var(--foreground)]">
                <span class="faction-glyph-dot shrink-0" aria-hidden="true">${getFactionGlyph(fg.id)}</span>
                ${ui('Faction Deep-Dive', '阵营深度导览')}
              </span>
              <span>·</span>
              <span class="font-mono tabular-nums">${ui(`${allWorks.length} works`, `共 ${allWorks.length} 部作品`)}</span>
            </div>
            <h2 class="text-lg font-bold text-[var(--foreground)] leading-snug">${escapeHtml(tf.name)}</h2>
            ${isZh() && tf.name !== fg.name ? `<div class="text-xs text-[var(--muted-foreground)]">${escapeHtml(fg.name)}</div>` : ''}
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold faction-token-badge">
                ${escapeHtml(tf.vibe)}
              </span>
              ${(fg.parentLineage || fg.lineageLabel) ? `<span class="start-lineage-chip">↳ ${escapeHtml(isZh() ? (fg.zhLineageLabel || fg.lineageLabel) : fg.lineageLabel)}</span>` : ''}
              ${isFiltered ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-semibold" style="background: color-mix(in srgb, var(--primary) 16%, transparent); color: var(--link);">${ui('Filter Active', '已启用筛选')}</span>` : ''}
            </div>
            <p class="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed prose-measure">${escapeHtml(tf.tagline)}</p>
            <p class="text-xs text-[var(--muted-foreground)] leading-relaxed prose-measure">${escapeHtml(tf.overview)}</p>
            ${fg.lowVolume ? `<div class="rounded-lg px-3 py-2 text-xs font-medium" style="background: color-mix(in srgb, var(--warning) 14%, transparent); color: var(--warning);">${escapeHtml(isZh() ? (fg.zhLowVolumeNote || '作品稀少阵营') : (fg.lowVolumeNote || 'Low-volume faction in Black Library fiction.'))}</div>` : ''}
          </div>

          <!-- Faction Lore Snapshot + Primary CTA -->
          <div class="bg-[var(--content)] rounded-lg p-3.5 space-y-2.5 text-xs">
            <dl class="grid grid-cols-4 gap-2 text-center pb-1">
              <div><dt class="text-[11px] text-[var(--muted-foreground)]">${ui('Works', '作品')}</dt><dd class="font-mono font-bold tabular-nums text-[var(--foreground)]">${allWorks.length}</dd></div>
              <div><dt class="text-[11px] text-[var(--muted-foreground)]">${ui('Core', '核心')}</dt><dd class="font-mono font-bold tabular-nums text-[var(--foreground)]">${coreBooks.length}</dd></div>
              <div><dt class="text-[11px] text-[var(--muted-foreground)]">${ui('Omnis', '合集')}</dt><dd class="font-mono font-bold tabular-nums text-[var(--foreground)]">${omnis.length}</dd></div>
              <div><dt class="text-[11px] text-[var(--muted-foreground)]">${ui('Worlds', '星区')}</dt><dd class="font-mono font-bold tabular-nums text-[var(--foreground)]">${worlds.length}</dd></div>
            </dl>
            <button type="button" id="faction-apply-filter-btn" data-faction-filter="${escapeHtml(fg.id)}" class="${isFiltered ? 'ui-btn-secondary' : 'ui-btn-primary'} w-full">
              ${isFiltered
                ? ui(`✓ Filtering ${tf.name} · Clear Filter`, `✓ 正在筛选${tf.name} · 清除筛选`)
                : ui(`Filter Chronology to ${tf.name} (${allWorks.length})`, `仅看${tf.name}相关作品（${allWorks.length}）`)}
            </button>
            <button type="button" data-open-guide-type="faction" data-open-guide-id="${escapeHtml(fg.id)}" class="inspector-guide-btn ui-btn-secondary w-full">
              ${ui('View in Reading Guide →', '在阅读导览中查看 →')}
            </button>
          </div>

          <!-- Step 1: Start Here -->
          ${startBook ? `
            <div class="space-y-2">
              <div class="ui-section-label"><span style="color: var(--warning);">★</span> ${ui('Start Here — Best First Read', '新手首选 · 最佳第一本')}</div>
              <button type="button" data-faction-book="${escapeHtml(startBook.id)}" class="faction-step-card w-full text-left px-3.5 py-2.5 rounded-xl bg-[var(--content)] border border-[var(--border)] hover:border-[var(--primary)] cursor-pointer transition-colors space-y-1">
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0">
                    <div class="text-sm font-bold text-[var(--foreground)] flex flex-wrap items-center gap-1.5">
                      <span>${escapeHtml(tBookTitle(startBook))}</span>
                    </div>
                    <div class="flex flex-wrap items-center gap-1 py-0.5">${renderLoreRoleBadgesHtml(startBook, { compact: true, max: 2 })}</div>
                    <div class="text-xs text-[var(--muted-foreground)]">${escapeHtml(startBook.author)} · <span class="font-mono tabular-nums">${escapeHtml(tPubYear(startBook.pubYear))}</span> · ${escapeHtml(tFormat(getBookFormat(startBook)))}</div>
                  </div>
                  <span class="text-xs text-[var(--link)] font-semibold shrink-0">${ui('Inspect →', '详情 →')}</span>
                </div>
                <div class="text-xs text-[var(--muted-foreground)] leading-snug line-clamp-2">${escapeHtml(tBookField(startBook, 'keyEvent'))}</div>
              </button>
            </div>
          ` : ''}

          <!-- Step 2: Core In-Depth Reading Order -->
          <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
            <div class="ui-section-label">${ui(`Core Reading Order (${coreBooks.length})`, `核心深挖阅读顺序（${coreBooks.length}）`)}</div>
            <div class="space-y-1.5">
              ${coreBooks.map((bk, idx) => `
                <button type="button" data-faction-book="${escapeHtml(bk.id)}" class="faction-step-card w-full text-left px-3 py-2 rounded-lg bg-[var(--content)] border border-transparent hover:border-[var(--primary)] cursor-pointer flex items-center justify-between gap-2 transition-colors">
                  <div class="flex items-start gap-2.5 min-w-0">
                    <span class="w-5 h-5 rounded-full text-xs font-mono tabular-nums font-bold flex items-center justify-center shrink-0 bg-[var(--card)] text-[var(--foreground)] mt-0.5">${idx + 1}</span>
                    <div class="min-w-0">
                      <div class="text-xs font-semibold text-[var(--foreground)] flex flex-wrap items-center gap-1.5">
                        <span>${escapeHtml(tBookTitle(bk))}</span>
                        ${bk.id === fg.startId ? `<span style="color: var(--warning);">★</span>` : ''}
                      </div>
                      <div class="flex flex-wrap items-center gap-1 py-0.5">${renderLoreRoleBadgesHtml(bk, { compact: true, max: 2 })}</div>
                      <div class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(tBookSeries(bk))} · ${escapeHtml(bk.inUniverseDate)}</div>
                    </div>
                  </div>
                  <span class="text-xs text-[var(--link)] font-semibold shrink-0">→</span>
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Step 3: Related Omnibuses -->
          <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
            <div class="ui-section-label">${ui(`Related Omnibuses (${omnis.length})`, `相关合集版本（${omnis.length}）`)}</div>
            ${omnis.length
              ? `<div class="space-y-2">${omnis.map(o => `
                  <button type="button" data-faction-omni="${escapeHtml(o.id)}" class="faction-step-card w-full text-left px-3.5 py-2.5 rounded-lg text-xs bg-[var(--content)] border border-transparent hover:border-[var(--chart-6)] cursor-pointer space-y-1 transition-colors">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-bold text-[var(--foreground)]">${escapeHtml(tOmniTitle(o))}</span>
                      ${o.status === 'Out of Print' ? '' : `<span class="font-semibold shrink-0" style="color: ${o.status === 'New / Announced' ? 'var(--warning)' : 'var(--chart-6)'};">${escapeHtml(tOmniStatus(o))}</span>`}
                    </div>
                    <div class="text-[var(--muted-foreground)] font-mono tabular-nums">${escapeHtml(tPubYear(o.pubYear))} · ${ui(`${o.bookIds.length} works`, `共 ${o.bookIds.length} 部`)}</div>
                  </button>
                `).join('')}</div>`
              : `<div class="text-xs text-[var(--muted-foreground)]">${ui('No faction-wide English omnibus yet — start with the individual novels above.', '暂无该阵营英文通刊合集，建议从上方核心单行本入手。')}</div>`
            }
          </div>

          <!-- Step 4: Key Worlds on the Galaxy Map -->
          ${worlds.length ? `
            <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
              <div class="ui-section-label">${ui('Key Worlds on the Galaxy Map', '星图关键世界')}</div>
              <div class="flex flex-wrap gap-2">
                ${worlds.map(loc => `
                  <button type="button" data-faction-world="${escapeHtml(loc.id)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--foreground)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
                    <span class="w-2 h-2 rounded-full shrink-0" style="background: ${loc.color};"></span>
                    <span>${escapeHtml(tLoc(loc, 'short'))}</span>
                    <span class="text-[var(--link)]">→</span>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Step 5: All Related Works -->
          ${extraWorks.length ? `
            <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
              <div class="flex items-center justify-between gap-2">
                <div class="ui-section-label">${ui(`More Related Works (${extraWorks.length})`, `更多相关作品（${extraWorks.length}）`)}</div>
                ${extraWorks.length > 6 ? `
                  <button type="button" id="faction-toggle-all-books" class="text-xs font-semibold text-[var(--link)] hover:underline cursor-pointer">
                    ${state.factionShowAllBooks ? ui('Show fewer', '收起') : ui(`Show all ${extraWorks.length}`, `展开全部 ${extraWorks.length}`)}
                  </button>
                ` : ''}
              </div>
              <div class="space-y-1.5">
                ${shownExtra.map(bk => `
                  <button type="button" data-faction-book="${escapeHtml(bk.id)}" class="w-full text-left px-3 py-2 rounded-lg text-xs bg-[var(--content)] border border-transparent hover:border-[var(--primary)] cursor-pointer flex items-center justify-between gap-2 transition-colors">
                    <div class="min-w-0">
                      <div class="font-semibold text-[var(--foreground)] truncate flex items-center gap-1.5">
                        <span class="truncate">${escapeHtml(tBookTitle(bk))}</span>
                      </div>
                      <div class="flex flex-wrap items-center gap-1 py-0.5">${renderLoreRoleBadgesHtml(bk, { compact: true, max: 2 })}</div>
                      <div class="text-[var(--muted-foreground)] truncate">${escapeHtml(tFormat(getBookFormat(bk)))} · ${escapeHtml(bk.inUniverseDate)} · ${escapeHtml(tPubYear(bk.pubYear))}</div>
                    </div>
                    <span class="text-[var(--muted-foreground)] shrink-0">→</span>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Step 6: Rival & Allied Factions -->
          ${rivals.length ? `
            <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
              <div class="ui-section-label">${ui('Explore Rival &amp; Allied Factions', '探索相关与宿敌阵营')}</div>
              <div class="flex flex-wrap gap-2">
                ${rivals.map(rf => `
                  <button type="button" data-jump-faction="${escapeHtml(rf.id)}" data-faction="${escapeHtml(rf.id)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium faction-token-badge hover:border-[var(--f-base)] cursor-pointer transition-colors">
                    <span class="faction-glyph-dot shrink-0" aria-hidden="true">${getFactionGlyph(rf.id)}</span>
                    <span>${escapeHtml(tFactionGuide(rf).name)}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

function bindInspectorEvents(rootEl) {
      bindSharedBuyerStrip(rootEl, () => {
        resetDrawerKey();
        renderInspector();
        if (state.activeTab === 'start') renderStartHome();
      });
      rootEl.querySelectorAll('[data-cross-era-jump-book]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          jumpToCrossEraBook(btn.getAttribute('data-cross-era-jump-book'), btn.getAttribute('data-cross-era-jump-scope'));
        });
      });
      rootEl.querySelectorAll('.inspector-jump-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetId = btn.dataset.jumpBook;
          ensureBookVisibleForJump(targetId);
          state.selectedId = targetId;
          state.pinnedOmniId = null;
          state.focusedGraphId = state.activeTab === 'graph' ? targetId : null;
          openDetailDrawer();
          updateAllViews();
          if (state.activeTab === 'graph') requestAnimationFrame(() => scrollToBookInGraph(targetId));
        });
      });

      rootEl.querySelectorAll('.inspector-back-planet').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedMapLocId = btn.dataset.backToPlanet;
          state.selectedId = null;
          state.pinnedOmniId = null;
          state.planetBackId = null;
          resetDrawerKey();
          renderInspector();
          syncDrawerDom();
          renderGalaxyMap();
        });
      });

      rootEl.querySelectorAll('.inspector-back-faction').forEach(btn => {
        btn.addEventListener('click', () => {
          openFactionGuide(btn.dataset.backToFaction, { toggle: false });
        });
      });

      const applyFactionBtn = rootEl.querySelector('#faction-apply-filter-btn');
      if (applyFactionBtn) {
        applyFactionBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const fid = applyFactionBtn.dataset.factionFilter;
          const activating = state.activeFactionGuideId !== fid;
          state.activeFactionGuideId = activating ? fid : null;
          if (activating) {
            state.activePathId = null;
            state.pinnedOmniId = null;
            state.search = '';
            const searchEl = document.getElementById('search-input');
            if (searchEl) searchEl.value = '';
            state.track = 'all';
            state.era = 'all';
            const eraEl = document.getElementById('era-select');
            if (eraEl) eraEl.value = 'all';
            state.entryOnly = false;
            const entryEl = document.getElementById('entry-only-toggle');
            if (entryEl) entryEl.checked = false;
            state.cueFilter = 'all';
            state.formats = new Set(ALL_FORMATS);
            state.scopeMode = 'all';
            state.autoExpandedNotice = { kind: 'faction', id: fid, scope: 'all' };

            if (state.activeTab !== 'graph' && state.activeTab !== 'table') {
              switchTab('graph', { fromHash: true });
            }
            const isOverlayDrawer = window.innerWidth < 1024 || (state.activeTab === 'graph' && state.layoutMode === 'horizontal');
            if (isOverlayDrawer) {
              state.drawerOpen = false;
              syncDrawerDom();
            }
            pushAppUrl({ tab: state.activeTab, faction: fid, scope: 'all' });
          } else {
            pushAppUrl({ tab: state.activeTab });
          }
          resetDrawerKey();
          renderStartHereBanner(false);
          updateAllViews();
          if (activating) {
            requestAnimationFrame(() => requestAnimationFrame(() => scrollToFilteredFactionBooks(fid, { instant: false })));
          }
        });
      }

      const toggleFactionAllBtn = rootEl.querySelector('#faction-toggle-all-books');
      if (toggleFactionAllBtn) {
        toggleFactionAllBtn.addEventListener('click', () => {
          state.factionShowAllBooks = !state.factionShowAllBooks;
          resetDrawerKey();
          renderInspector();
        });
      }

      rootEl.querySelectorAll('[data-faction-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.factionBook;
          ensureBookVisibleForJump(bid);
          state.factionBackId = state.selectedFactionGuideId;
          state.planetBackId = null;
          state.selectedId = bid;
          state.pinnedOmniId = null;
          state.focusedGraphId = state.activeTab === 'graph' ? state.selectedId : null;
          resetDrawerKey();
          openDetailDrawer();
          updateAllViews();
          if (state.activeTab === 'graph') requestAnimationFrame(() => scrollToBookInGraph(bid));
        });
      });

      rootEl.querySelectorAll('[data-faction-omni]').forEach(btn => {
        btn.addEventListener('click', () => {
          const oid = btn.dataset.factionOmni;
          ensureOmniVisibleForJump(oid);
          state.factionBackId = state.selectedFactionGuideId;
          state.planetBackId = null;
          state.pinnedOmniId = oid;
          state.selectedId = null;
          resetDrawerKey();
          openDetailDrawer();
          updateAllViews();
        });
      });

      rootEl.querySelectorAll('[data-faction-world]').forEach(btn => {
        btn.addEventListener('click', () => {
          const wid = btn.dataset.factionWorld;
          openBookOnGalaxyMap(null, wid);
        });
      });

      rootEl.querySelectorAll('[data-jump-faction]').forEach(btn => {
        btn.addEventListener('click', () => {
          openFactionGuide(btn.dataset.jumpFaction, { toggle: false });
        });
      });

      rootEl.querySelectorAll('[data-drawer-vscope]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.mapVisitingScope = btn.getAttribute('data-drawer-vscope') === 'all' ? 'all' : 'timeline';
          resetDrawerKey();
          renderInspector();
          renderGalaxyMap();
        });
      });
      rootEl.querySelectorAll('.planet-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.planetDrawerTab = btn.dataset.planetTab;
          resetDrawerKey();
          renderInspector();
        });
      });

      const browseCta = rootEl.querySelector('#planet-browse-cta');
      if (browseCta && !browseCta.disabled) {
        browseCta.addEventListener('click', () => {
          const data = getPlanetContextData(state.selectedMapLocId);
          if (data && data.matchingBooks.length === 0 && data.allBooks.length > 0) {
            state.mapShowAllBooks = true;
          }
          state.planetDrawerTab = 'books';
          resetDrawerKey();
          renderInspector();
        });
      }

      const toggleShowAll = rootEl.querySelector('#planet-toggle-show-all');
      if (toggleShowAll) {
        toggleShowAll.addEventListener('click', () => {
          state.mapShowAllBooks = !state.mapShowAllBooks;
          resetDrawerKey();
          renderInspector();
        });
      }

      const resetMapEra = rootEl.querySelector('#planet-reset-map-era');
      if (resetMapEra) {
        resetMapEra.addEventListener('click', () => {
          setMapTimelineEra('all');
        });
      }

      const resetGlobal = rootEl.querySelector('#planet-reset-global-filters');
      if (resetGlobal) {
        resetGlobal.addEventListener('click', () => {
          const keepLoc = state.selectedMapLocId;
          document.getElementById('reset-filters-btn').click();
          state.selectedMapLocId = keepLoc;
          state.planetDrawerTab = 'overview';
          state.drawerOpen = true;
          resetDrawerKey();
          renderGalaxyMap();
          renderInspector();
          syncDrawerDom();
        });
      }

      rootEl.querySelectorAll('[data-planet-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.planetBackId = state.selectedMapLocId;
          state.selectedId = btn.dataset.planetBook;
          state.pinnedOmniId = null;
          resetDrawerKey();
          openDetailDrawer();
          renderGalaxyMap();
        });
      });

      rootEl.querySelectorAll('[data-planet-omni]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.planetBackId = state.selectedMapLocId;
          state.pinnedOmniId = btn.dataset.planetOmni;
          state.selectedId = null;
          resetDrawerKey();
          openDetailDrawer();
        });
      });

      rootEl.querySelectorAll('[data-planet-locate]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.planetLocate;
          const expanded = ensureBookVisibleForJump(bid);
          state.planetBackId = null;
          state.selectedId = bid;
          state.focusedGraphId = bid;
          state.pinnedOmniId = null;
          state.activePathId = null;
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', book: bid, scope: expanded ? 'all' : (state.scopeMode !== 'core' ? state.scopeMode : undefined) });
          if (window.innerWidth < 1024) {
            state.drawerOpen = false;
            syncDrawerDom();
          } else {
            openDetailDrawer();
          }
          updateAllViews();
          requestAnimationFrame(() => {
            scrollToBookInGraph(bid);
            pulseElement(document.querySelector(`[data-book-card="${bid}"]`));
          });
        });
      });

      rootEl.querySelectorAll('[data-jump-planet]').forEach(btn => {
        btn.addEventListener('click', () => {
          togglePlanetSelection(btn.dataset.jumpPlanet, 'overview');
        });
      });

      rootEl.querySelectorAll('[data-planet-faction]').forEach(btn => {
        btn.addEventListener('click', () => {
          const fname = btn.dataset.planetFaction;
          state.search = fname;
          const si = document.getElementById('search-input');
          if (si) si.value = fname;
          state.planetDrawerTab = 'books';
          state.mapShowAllBooks = false;
          resetDrawerKey();
          updateAllViews();
        });
      });

      rootEl.querySelectorAll('.inspector-map-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          openBookOnGalaxyMap(btn.getAttribute('data-map-focus-book') || null, btn.dataset.showOnMap);
        });
      });

      rootEl.querySelectorAll('.inspector-omni-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const oid = btn.dataset.pinOmni;
          recordNavOrigin();
          ensureOmniVisibleForJump(oid);
          state.pinnedOmniId = oid;
          state.selectedId = null;
          state.focusedGraphId = null;
          state.activePathId = null;
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', omni: oid, scope: state.scopeMode !== 'core' ? state.scopeMode : undefined });
          openDetailDrawer();
          updateAllViews();
          requestAnimationFrame(() => scrollToOmniInGraph(oid));
        });
      });

      rootEl.querySelectorAll('.inspector-shift-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const sid = btn.dataset.openShift;
          const targetTab = resolveShiftTabForId(sid);
          recordNavOrigin();
          state.shiftsMode = targetTab;
          state.shiftsCategory = 'all';
          state.drawerOpen = false;
          switchTab('shifts', { fromHash: true });
          pushAppUrl({ tab: 'shifts', shiftsTab: targetTab });
          renderMajorShifts();
          syncDrawerDom();
          const focusShift = () => {
            if (state.activeTab !== 'shifts') return;
            const el = sid && (document.getElementById('shift-card-' + sid) || document.querySelector(`[data-shift-id="${sid}"]`) || document.getElementById('edition-pacing-module'));
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              pulseElement(el.querySelector('.shift-card') || el);
            }
          };
          if (MAJOR_SHIFTS_DATA) requestAnimationFrame(focusShift);
          else ensureMajorShiftsLoaded().then(() => requestAnimationFrame(focusShift)).catch(() => {});
        });
      });

      rootEl.querySelectorAll('[data-return-nav-origin]').forEach(btn => {
        btn.addEventListener('click', () => returnToNavOrigin());
      });

      rootEl.querySelectorAll('[data-open-author-works]').forEach(btn => {
        btn.addEventListener('click', () => {
          recordNavOrigin();
          state.drawerOpen = false;
          syncDrawerDom();
          openAuthorWorksPage(btn.getAttribute('data-open-author-works'));
        });
      });

      rootEl.querySelectorAll('[data-open-tier-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.getAttribute('data-open-tier-book');
          recordNavOrigin();
          state.tierMode = 'tiers';
          state.drawerOpen = false;
          switchTab('tiers', { fromHash: true });
          pushAppUrl({ tab: 'tiers' });
          const focusTier = () => {
            if (state.activeTab !== 'tiers') return;
            const omniIds = (BOOK_TO_OMNIS[bid] || []).map(o => o.id);
            const el = document.querySelector(`#view-tiers [data-tier-id="${bid}"]`)
              || omniIds.map(oid => document.querySelector(`#view-tiers [data-tier-id="${oid}"]`)).find(Boolean);
            if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); pulseElement(el); }
          };
          renderTierList(() => requestAnimationFrame(focusTier));
          syncDrawerDom();
        });
      });

      rootEl.querySelectorAll('[data-open-pacing-row]').forEach(btn => {
        btn.addEventListener('click', () => {
          recordNavOrigin();
          state.shiftsMode = 'ip';
          state.drawerOpen = false;
          switchTab('shifts', { fromHash: true });
          pushAppUrl({ tab: 'shifts', shiftsTab: 'ip' });
          renderMajorShifts();
          syncDrawerDom();
          const focusPacing = () => {
            if (state.activeTab !== 'shifts') return;
            const el = document.getElementById('edition-pacing-module') || document.getElementById('ip-flywheel-heading');
            if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); pulseElement(el); }
          };
          if (MAJOR_SHIFTS_DATA) requestAnimationFrame(focusPacing);
          else ensureMajorShiftsLoaded().then(() => requestAnimationFrame(focusPacing)).catch(() => {});
        });
      });

      const handleStoryWebAction = (nodeEl) => {
        const act = nodeEl.getAttribute('data-storyweb-action');
        const bid = nodeEl.getAttribute('data-book');
        const bk = bid ? BOOK_MAP[bid] : null;
        if (!act || !bk) return;
        const omnis = BOOK_TO_OMNIS[bk.id] || [];
        const fallbackLoc = getBookGalaxyLocId(bk);
        const anchors = (Array.isArray(bk.mapAnchors) && bk.mapAnchors.length) ? bk.mapAnchors : (fallbackLoc ? [fallbackLoc] : []);
        const cx = getBookCrossConnections(bk, [], [], omnis, anchors);
        if (act === 'graph') {
          recordNavOrigin();
          ensureBookVisibleForJump(bk.id);
          state.selectedId = bk.id;
          state.focusedGraphId = bk.id;
          state.pinnedOmniId = null;
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', book: bk.id, scope: state.scopeMode !== 'core' ? state.scopeMode : undefined });
          if (window.innerWidth < 1024) state.drawerOpen = false;
          updateAllViews();
          requestAnimationFrame(() => { scrollToBookInGraph(bk.id); pulseElement(document.querySelector(`[data-book-card="${bk.id}"]`)); });
        } else if (act === 'omni' && omnis[0]) {
          recordNavOrigin();
          ensureOmniVisibleForJump(omnis[0].id);
          state.pinnedOmniId = omnis[0].id;
          state.selectedId = null;
          state.focusedGraphId = null;
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', omni: omnis[0].id, scope: state.scopeMode !== 'core' ? state.scopeMode : undefined });
          openDetailDrawer();
          updateAllViews();
          requestAnimationFrame(() => scrollToOmniInGraph(omnis[0].id));
        } else if (act === 'paths') {
          recordNavOrigin();
          if (cx.paths[0]) {
            navigateToGuideTarget({ type: 'path', id: cx.paths[0].id });
          } else {
            state.drawerOpen = false;
            switchTab('primer', { fromHash: true });
            pushAppUrl({ tab: 'primer' });
            renderPrimerStarters();
            renderReadingPaths();
            syncDrawerDom();
          }
        } else if (act === 'map') {
          openBookOnGalaxyMap(bk.id, cx.mapIds[0] || fallbackLoc);
        } else if (act === 'author' && cx.primaryAuthor) {
          recordNavOrigin();
          state.drawerOpen = false;
          syncDrawerDom();
          openAuthorWorksPage(cx.primaryAuthor);
        } else if (act === 'rank') {
          recordNavOrigin();
          if (cx.shiftId) {
            state.shiftsMode = cx.shiftTab;
            state.drawerOpen = false;
            switchTab('shifts', { fromHash: true });
            pushAppUrl({ tab: 'shifts', shiftsTab: cx.shiftTab });
            renderMajorShifts();
            syncDrawerDom();
            const focusSwShift = () => {
              if (state.activeTab !== 'shifts') return;
              const el = document.getElementById('shift-card-' + cx.shiftId);
              if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); pulseElement(el.querySelector('.shift-card') || el); }
            };
            if (MAJOR_SHIFTS_DATA) requestAnimationFrame(focusSwShift);
            else ensureMajorShiftsLoaded().then(() => requestAnimationFrame(focusSwShift)).catch(() => {});
          } else if (cx.pacingHit) {
            state.shiftsMode = 'ip';
            state.drawerOpen = false;
            switchTab('shifts', { fromHash: true });
            pushAppUrl({ tab: 'shifts', shiftsTab: 'ip' });
            renderMajorShifts();
            syncDrawerDom();
            const focusSwPacing = () => {
              if (state.activeTab !== 'shifts') return;
              const el = document.getElementById('edition-pacing-module') || document.getElementById('ip-flywheel-heading');
              if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); pulseElement(el); }
            };
            if (MAJOR_SHIFTS_DATA) requestAnimationFrame(focusSwPacing);
            else ensureMajorShiftsLoaded().then(() => requestAnimationFrame(focusSwPacing)).catch(() => {});
          } else if (cx.tierEntry) {
            const targetTierId = cx.tierEntry.id;
            state.tierMode = 'tiers';
            state.drawerOpen = false;
            switchTab('tiers', { fromHash: true });
            pushAppUrl({ tab: 'tiers' });
            renderTierList(() => requestAnimationFrame(() => {
              if (state.activeTab !== 'tiers') return;
              const el = document.querySelector(`#view-tiers [data-tier-id="${targetTierId}"]`);
              if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); pulseElement(el); }
            }));
            syncDrawerDom();
          }
        }
      };
      rootEl.querySelectorAll('[data-storyweb-action]').forEach(el => {
        el.addEventListener('click', () => handleStoryWebAction(el));
        el.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); handleStoryWebAction(el); }
        });
      });

      rootEl.querySelectorAll('.inspector-empty-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.drawerOpen = false;
          switchTab(btn.dataset.openTab);
        });
      });

      const unpinBtn = rootEl.querySelector('#unpin-omni-btn');
      if (unpinBtn) {
        unpinBtn.addEventListener('click', () => {
          closeDetailDrawer();
        });
      }

      rootEl.querySelectorAll('.inspector-guide-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          recordNavOrigin();
          navigateToGuideTarget({
            type: btn.dataset.openGuideType,
            id: btn.dataset.openGuideId
          });
        });
      });

      const openPathBtn = rootEl.querySelector('#open-path-slicer-btn');
      if (openPathBtn) {
        openPathBtn.addEventListener('click', () => {
          openPathSlicer(openPathBtn.dataset.book, { tab: state.activeTab === 'table' ? 'table' : 'graph' });
        });
      }

      const pathBackBookBtn = rootEl.querySelector('#path-back-book-btn');
      if (pathBackBookBtn) {
        pathBackBookBtn.addEventListener('click', () => {
          closePathSlicer({ keepBook: true });
        });
      }

      const pathClearBtn = rootEl.querySelector('#path-clear-btn');
      if (pathClearBtn) {
        pathClearBtn.addEventListener('click', () => {
          closePathSlicer({ keepBook: false });
        });
      }

      rootEl.querySelectorAll('[data-path-depth]').forEach(btn => {
        btn.addEventListener('click', () => {
          const next = btn.dataset.pathDepth === 'direct' ? 'direct' : 'full';
          if (state.pathDepth === next) return;
          state.pathDepth = next;
          resetDrawerKey();
          syncPathUrl(true);
          renderInspector();
          applyHighlightClasses();
        });
      });

      const pathCtxBtn = rootEl.querySelector('#path-toggle-ctx');
      if (pathCtxBtn) {
        pathCtxBtn.addEventListener('click', () => {
          state.pathIncludeContext = !state.pathIncludeContext;
          resetDrawerKey();
          syncPathUrl(true);
          renderInspector();
          applyHighlightClasses();
        });
      }

      const pathCoreBtn = rootEl.querySelector('#path-toggle-core');
      if (pathCoreBtn) {
        pathCoreBtn.addEventListener('click', () => {
          state.pathCoreOnly = !state.pathCoreOnly;
          if (!state.pathCoreOnly && state.scopeMode !== 'all') state.scopeMode = 'all';
          resetDrawerKey();
          syncPathUrl(true);
          updateAllViews();
        });
      }

      const pathShowHiddenBtn = rootEl.querySelector('#path-show-hidden-btn');
      if (pathShowHiddenBtn) {
        pathShowHiddenBtn.addEventListener('click', () => {
          state.pathCoreOnly = false;
          if (state.scopeMode !== 'all') state.scopeMode = 'all';
          resetDrawerKey();
          syncPathUrl(true);
          updateAllViews();
        });
      }

      const pathSpoilerBtn = rootEl.querySelector('#path-toggle-spoiler');
      if (pathSpoilerBtn) {
        pathSpoilerBtn.addEventListener('click', () => {
          state.spoilerShield = !state.spoilerShield;
          if (state.spoilerShield) state.pathRevealedSpoilers = new Set();
          try { localStorage.setItem('w40k_spoiler_shield', state.spoilerShield ? '1' : '0'); } catch (e) {}
          resetDrawerKey();
          syncPathUrl(true);
          renderInspector();
        });
      }

      rootEl.querySelectorAll('[data-path-reveal]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const key = btn.dataset.pathReveal;
          if (!key) return;
          if (!state.pathRevealedSpoilers) state.pathRevealedSpoilers = new Set();
          state.pathRevealedSpoilers.add(key);
          resetDrawerKey();
          renderInspector();
        });
      });

      rootEl.querySelectorAll('[data-path-jump-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.pathJumpBook;
          if (!BOOK_MAP[bid]) return;
          ensureBookVisibleForJump(bid);
          if (state.activeTab === 'graph') {
            scrollToBookInGraph(bid);
            pulseElement(document.querySelector(`[data-book-card="${bid}"]`));
          } else {
            openPathSlicer(bid, { tab: state.activeTab });
          }
        });
      });

      const copyLinkBtn = rootEl.querySelector('#path-copy-link-btn');
      if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', () => {
          syncPathUrl(true);
          const url = window.location.href;
          const markCopied = () => {
            copyLinkBtn.textContent = ui('✓ Link Copied', '✓ 已复制链接');
            window.setTimeout(() => { copyLinkBtn.textContent = ui('Copy Path Link', '复制路线链接'); }, 1800);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(markCopied).catch(markCopied);
          } else {
            markCopied();
          }
        });
      }

      const copyMdBtn = rootEl.querySelector('#path-copy-md-btn');
      if (copyMdBtn) {
        copyMdBtn.addEventListener('click', () => {
          const sl = getActivePathSlice();
          if (!sl || !W40K_SLICER) return;
          syncPathUrl(true);
          const md = W40K_SLICER.formatPathAsMarkdown(sl, BOOKS, {
            spoilerSafe: Boolean(state.spoilerShield),
            url: window.location.href
          });
          const markCopied = () => {
            copyMdBtn.textContent = ui('✓ Markdown Copied', '✓ 已复制 Markdown');
            window.setTimeout(() => { copyMdBtn.textContent = ui('Copy Markdown List', '复制 Markdown 清单'); }, 1800);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(md).then(markCopied).catch(markCopied);
          } else {
            markCopied();
          }
        });
      }

      rootEl.querySelectorAll('[data-prereq-graph]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.prereqGraph;
          if (!bid || !BOOK_MAP[bid]) return;
          const expanded = ensureBookVisibleForJump(bid);
          state.selectedId = bid;
          state.focusedGraphId = bid;
          state.activePathId = null;
          state.pinnedOmniId = null;
          state.selectedFactionGuideId = null;
          state.pathTargetId = null;
          resetDrawerKey();
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', book: bid, scope: expanded ? 'all' : (state.scopeMode !== 'core' ? state.scopeMode : undefined) });
          openDetailDrawer();
          updateAllViews();
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              scrollToBookInGraph(bid, true);
              pulseElement(document.querySelector(`[data-book-card="${bid}"]`));
            });
          });
        });
      });

      const locateBtn = rootEl.querySelector('#locate-in-graph-btn');
      if (locateBtn) {
        locateBtn.addEventListener('click', () => {
          const bid = locateBtn.dataset.book;
          recordNavOrigin();
          const expanded = ensureBookVisibleForJump(bid);
          state.selectedId = bid;
          state.focusedGraphId = bid;
          state.activePathId = null;
          state.pinnedOmniId = null;
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', book: bid, scope: expanded ? 'all' : (state.scopeMode !== 'core' ? state.scopeMode : undefined) });
          if (window.innerWidth < 1024) {
            state.drawerOpen = false;
            syncDrawerDom();
          } else {
            openDetailDrawer();
          }
          updateAllViews();
          requestAnimationFrame(() => {
            scrollToBookInGraph(bid);
            pulseElement(document.querySelector(`[data-book-card="${bid}"]`));
          });
        });
      }
    }

function buildInspectorEmptyHtml() {
      const fmtCounts = { Novel: 0, Anthology: 0, Novella: 0, 'Short Story': 0 };
      BOOKS.forEach(b => { fmtCounts[getBookFormat(b)] = (fmtCounts[getBookFormat(b)] || 0) + 1; });
      const starterOmni = OMNI_MAP['omni-lords-of-blood'];
      const starters = [
        BOOK_MAP['xenos'] ? { type: 'book', id: 'xenos', title: tBookTitle(BOOK_MAP['xenos']), meta: ui('Noir Detective · Entry Point', '黑色侦探 · 新手入坑首选') } : null,
        BOOK_MAP['horus-rising'] ? { type: 'book', id: 'horus-rising', title: tBookTitle(BOOK_MAP['horus-rising']), meta: ui('Epic Tragedy · Horus Heresy #1', '史诗悲剧 · 荷鲁斯之乱 #1') } : null,
        BOOK_MAP['infinite-and-divine'] ? { type: 'book', id: 'infinite-and-divine', title: tBookTitle(BOOK_MAP['infinite-and-divine']), meta: ui('Alien Feud · Standalone comedy', '异形宿敌 · 独立爆笑神作') } : null,
        starterOmni ? { type: 'omni', id: starterOmni.id, title: tOmniTitle(starterOmni), meta: ui(`Blood Angels Omnibus · ${starterOmni.bookIds.length} works`, `圣血天使合集 · 共${starterOmni.bookIds.length}部`) } : null
      ].filter(Boolean);
      return `
        <div class="space-y-5">
          <div class="space-y-2">
            <div class="text-xs font-medium text-[var(--muted-foreground)]">${ui('Overview &amp; Quick Start', '总览与快速开始')}</div>
            <h2 class="text-lg font-bold text-[var(--foreground)] leading-snug">${ui('Select a work or omnibus', '请选择一部作品或合集')}</h2>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
              ${ui('Pick any card to inspect its synopsis, official store & wiki links, story connections, and galactic map location.', '点击任意卡片即可查看剧情简介、官方页面与维基百科链接、关联阅读顺序及银河星图坐标。')}
            </p>
          </div>

          <div class="bg-[var(--content)] rounded-xl p-3.5 space-y-2.5 text-xs">
            <div class="ui-section-label">${ui('Universe Lore Snapshot', '宇宙设定全貌')}</div>
            <dl class="grid grid-cols-2 gap-2.5 font-mono tabular-nums">
              <div><dt class="font-sans text-[var(--muted-foreground)]">${ui('Connections', '故事关联')}</dt><dd class="text-sm font-bold" style="color: var(--link);">${EDGES.length}</dd></div>
              <div><dt class="font-sans text-[var(--muted-foreground)]">${ui('Factions', '阵营导览')}</dt><dd class="text-sm font-bold text-[var(--foreground)]">${FACTION_GUIDES.length}</dd></div>
              <div><dt class="font-sans text-[var(--muted-foreground)]">${ui('Map Worlds', '星图星区')}</dt><dd class="text-sm font-bold text-[var(--foreground)]">${GALAXY_LOCATIONS.length}</dd></div>
              <div><dt class="font-sans text-[var(--muted-foreground)]">${ui('Major Shifts', '重大剧变')}</dt><dd class="text-sm font-bold" style="color: var(--warning);">${((MAJOR_SHIFTS_DATA && MAJOR_SHIFTS_DATA.shifts) ? MAJOR_SHIFTS_DATA.shifts.length : 7)}</dd></div>
            </dl>
            <div class="flex flex-wrap gap-2 pt-1">
              <button type="button" data-open-tab="map" class="inspector-empty-tab-btn ui-btn-secondary flex-1 text-xs">${ui('Galaxy Map →', '银河星图 →')}</button>
              <button type="button" data-open-tab="shifts" class="inspector-empty-tab-btn ui-btn-secondary flex-1 text-xs">${ui('Major Shifts →', '重大剧变 →')}</button>
            </div>
          </div>

          <dl class="grid grid-cols-2 gap-3 bg-[var(--content)] rounded-xl p-4 text-xs">
            <div class="space-y-0.5">
              <dt class="text-[var(--muted-foreground)]">${ui('Novels', '长篇小说')}</dt>
              <dd class="text-sm font-bold font-mono tabular-nums text-[var(--foreground)]">${fmtCounts.Novel}</dd>
            </div>
            <div class="space-y-0.5">
              <dt class="text-[var(--muted-foreground)]">${ui('Anthologies', '故事集')}</dt>
              <dd class="text-sm font-bold font-mono tabular-nums text-[var(--foreground)]">${fmtCounts.Anthology}</dd>
            </div>
            <div class="space-y-0.5">
              <dt class="text-[var(--muted-foreground)]">${ui('Novellas', '中篇小说')}</dt>
              <dd class="text-sm font-bold font-mono tabular-nums text-[var(--foreground)]">${fmtCounts.Novella}</dd>
            </div>
            <div class="space-y-0.5">
              <dt class="text-[var(--muted-foreground)]">${ui('Short Stories', '短篇小说')}</dt>
              <dd class="text-sm font-bold font-mono tabular-nums text-[var(--foreground)]">${fmtCounts['Short Story']}</dd>
            </div>
          </dl>

          <div class="space-y-2">
            <div class="ui-section-label">${ui('Quick Picks', '快速推荐入口')}</div>
            <div class="space-y-2">
              ${starters.map(s => s.type === 'omni'
                ? `<button type="button" data-pin-omni="${s.id}" class="inspector-omni-btn w-full text-left px-3 py-2.5 rounded-xl bg-[var(--content)] border border-transparent hover:border-[var(--chart-6)] cursor-pointer flex items-center justify-between gap-2 transition-colors">
                    <div class="min-w-0">
                      <div class="text-xs font-semibold text-[var(--foreground)] truncate">${escapeHtml(s.title)}</div>
                      <div class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(s.meta)}</div>
                    </div>
                    <span class="text-xs font-semibold shrink-0" style="color: var(--chart-6);">${ui('Open →', '打开 →')}</span>
                  </button>`
                : `<button type="button" data-jump-book="${s.id}" class="inspector-jump-btn w-full text-left px-3 py-2.5 rounded-xl bg-[var(--content)] border border-transparent hover:border-[var(--primary)] cursor-pointer flex items-center justify-between gap-2 transition-colors">
                    <div class="min-w-0">
                      <div class="text-xs font-semibold text-[var(--foreground)] truncate">${escapeHtml(s.title)}</div>
                      <div class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(s.meta)}</div>
                    </div>
                    <span class="text-xs font-semibold text-[var(--link)] shrink-0">${ui('Open →', '打开 →')}</span>
                  </button>`
              ).join('')}
            </div>
          </div>

          <div class="pt-4 border-t border-[var(--card-border)] space-y-1.5 text-xs text-[var(--muted-foreground)]">
            <div class="font-semibold text-[var(--foreground)]">${ui('Tips', '使用提示')}</div>
            <div>• ${ui('Hover an omnibus to preview included works', '悬停合集卡片即可高亮预览其收录作品')}</div>
            <div>• ${ui('Click an omnibus to isolate its Era timeline', '点击合集卡片可单独聚焦展示其年代分布')}</div>
            <div>• ${ui('Click again, press <span class="font-mono text-[var(--foreground)]">Esc</span>, or click blank space to reset', '再次点击卡片、按 <span class="font-mono text-[var(--foreground)]">Esc</span> 或点击空白处即可重置')}</div>
          </div>
        </div>
      `;
    }

function buildPathSlicerInspectorHtml(targetId) {
      const slice = getActivePathSlice();
      const target = BOOK_MAP[targetId];
      if (!slice || !target) return buildInspectorEmptyHtml();
      const shieldOn = Boolean(state.spoilerShield);
      const confMap = {
        fixed: { label: ui('Fixed', '确定时间线'), cls: 'path-conf-badge--fixed' },
        overlapping: { label: ui('Overlapping', '时间线重叠'), cls: 'path-conf-badge--overlapping' },
        warp_dilated: { label: ui('Warp-Dilated', '亚空间时差'), cls: 'path-conf-badge--warp_dilated' }
      };

      const renderRow = (bid, idx, tierKind) => {
        const b = BOOK_MAP[bid];
        if (!b) return '';
        const meta = (slice.edgeMeta && slice.edgeMeta[bid]) || {};
        const confKey = meta.chronologyConfidence || 'fixed';
        const conf = confMap[confKey] || confMap.fixed;
        const safeText = meta.spoilerSafeRationale || ui('Prerequisite narrative link.', '前置剧情关联。');
        const spoilerText = meta.spoilerRationale || '';
        const revKey = `${targetId}:${bid}`;
        const isRev = !shieldOn || (state.pathRevealedSpoilers && state.pathRevealedSpoilers.has(revKey));
        return `
          <div class="path-slicer-row space-y-1.5" data-path-row="${escapeHtml(bid)}" data-path-tier="${tierKind}">
            <div class="flex items-start justify-between gap-2">
              <button type="button" data-path-jump-book="${escapeHtml(bid)}" class="text-left min-w-0 flex-1 cursor-pointer group">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="font-mono text-[11px] font-bold tabular-nums px-1.5 py-0.5 rounded bg-[var(--card)] text-[var(--foreground)]">${idx + 1}</span>
                  <span class="text-xs sm:text-sm font-bold text-[var(--foreground)] group-hover:text-[var(--link)] leading-snug">${escapeHtml(tBookTitle(b))}</span>
                </div>
                <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5">${escapeHtml(b.author)} · <span class="font-mono tabular-nums">${escapeHtml(tPubYear(b.pubYear))}</span></div>
              </button>
              <span class="path-conf-badge ${conf.cls} shrink-0">${escapeHtml(conf.label)}</span>
            </div>
            <div class="flex flex-wrap items-center gap-1">${renderLoreRoleBadgesHtml(b, { compact: true, max: 2, micro: true })}${is30kPrequelBook(b) ? `<span class="era-badge era-badge--30k">${ui('30K Prequel', '30K 前传')}</span>` : ''}</div>
            <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(safeText)}</p>
            ${spoilerText ? (isRev
              ? `<p class="text-xs text-[var(--foreground)] leading-relaxed px-2 py-1.5 rounded bg-[var(--card)] border border-[var(--card-border)]">${escapeHtml(spoilerText)}</p>`
              : `<button type="button" data-path-reveal="${escapeHtml(revKey)}" class="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-semibold bg-[var(--card)] text-[var(--warning)] border border-[var(--card-border)] hover:border-[var(--warning)] cursor-pointer">👁 ${ui('Reveal spoiler detail', '点击查看剧透说明')}</button>`
            ) : ''}
          </div>
        `;
      };

      return `
        <div class="space-y-4">
          <div class="flex items-center justify-between gap-2">
            <button type="button" id="path-back-book-btn" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--primary)] cursor-pointer">
              ← ${ui('Book Details', '返回书目详情')}
            </button>
            <button type="button" id="path-clear-btn" class="text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">
              ${ui('Clear Path', '清除路线')}
            </button>
          </div>

          <div class="space-y-1">
            <div class="ui-section-label">${ui('Path to this book', '前置阅读路线切片')}</div>
            <h2 class="text-base sm:text-lg font-bold text-[var(--foreground)] leading-snug">${escapeHtml(tBookTitle(target))}</h2>
            <div class="text-xs text-[var(--muted-foreground)]">${escapeHtml(target.author)} · <span class="font-mono tabular-nums">${escapeHtml(tPubYear(target.pubYear))}</span> · ${escapeHtml(target.inUniverseDate)}</div>
          </div>

          <!-- Filter & Spoiler Controls -->
          <div class="bg-[var(--content)] rounded-xl p-3 space-y-2.5 border border-[var(--card-border)]">
            <div class="flex flex-wrap items-center gap-1.5">
              <div class="ui-seg-group" role="group" aria-label="${ui('Path depth', '路线深度')}">
                <button type="button" data-path-depth="full" aria-pressed="${state.pathDepth !== 'direct'}" class="ui-seg-btn px-2.5 text-xs ${state.pathDepth !== 'direct' ? 'is-active' : ''}">${ui('Full', '完整链路')}</button>
                <button type="button" data-path-depth="direct" aria-pressed="${state.pathDepth === 'direct'}" class="ui-seg-btn px-2.5 text-xs ${state.pathDepth === 'direct' ? 'is-active' : ''}">${ui('Direct', '仅直连')}</button>
              </div>
              <button type="button" id="path-toggle-ctx" aria-pressed="${Boolean(state.pathIncludeContext)}" class="px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer border transition-colors ${state.pathIncludeContext ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--card-border)]'}">
                ${ui('Context', '含选读背景')}
              </button>
              <button type="button" id="path-toggle-core" aria-pressed="${Boolean(state.pathCoreOnly)}" class="px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer border transition-colors ${state.pathCoreOnly ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--card-border)]'}">
                ${ui('Core Only', '仅核心主线')}
              </button>
              <button type="button" id="path-toggle-spoiler" aria-pressed="${shieldOn}" class="px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer border transition-colors ${shieldOn ? 'bg-[var(--warning)] text-black border-[var(--warning)]' : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--card-border)]'}">
                🛡 ${shieldOn ? ui('Spoiler-Shield: ON', '剧透护盾：开') : ui('Spoiler-Shield: OFF', '剧透护盾：关')}
              </button>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <button type="button" id="path-copy-link-btn" class="ui-btn-secondary text-xs w-full">${ui('Copy Path Link', '复制路线链接')}</button>
              <button type="button" id="path-copy-md-btn" class="ui-btn-secondary text-xs w-full">${ui('Copy Markdown List', '复制 Markdown 清单')}</button>
            </div>
          </div>

          ${slice.hiddenByCoreFilter > 0 ? `
            <button type="button" id="path-show-hidden-btn" class="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer border transition-colors flex items-center justify-between gap-2" style="background: color-mix(in srgb, var(--warning) 12%, var(--content)); border-color: color-mix(in srgb, var(--warning) 40%, transparent); color: var(--foreground);">
              <span>${isZh() ? `已隐藏 ${slice.hiddenByCoreFilter} 本非核心作品（点击显示全部）` : `${slice.hiddenByCoreFilter} non-core ${slice.hiddenByCoreFilter === 1 ? 'book' : 'books'} hidden (Show all)`}</span>
              <span style="color: var(--warning);">→</span>
            </button>
          ` : ''}

          ${slice.cycleIds && slice.cycleIds.length ? `
            <div class="px-3 py-2 rounded-lg text-xs border" style="background: color-mix(in srgb, var(--warning) 14%, var(--content)); border-color: var(--warning); color: var(--foreground);">
              <strong>${ui('Cycle detected:', '检测到循环依赖：')}</strong> ${escapeHtml(slice.cycleIds.join(', '))}
            </div>
          ` : ''}

          <!-- REQUIRED -->
          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <div class="ui-section-label" style="color: var(--link);">${ui('REQUIRED', '必读前置')}</div>
              <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${slice.required.length}</span>
            </div>
            ${slice.required.length
              ? `<div class="space-y-2">${slice.required.map((id, i) => renderRow(id, i, 'required')).join('')}</div>`
              : `<div class="text-xs text-[var(--muted-foreground)] bg-[var(--content)] rounded-lg px-3 py-2.5">${ui('No hard prerequisites — you can start directly here.', '无强制前置读物，可直接从此书开始。')}</div>`
            }
          </div>

          <!-- OPTIONAL CONTEXT -->
          ${state.pathIncludeContext ? `
            <div class="space-y-2 pt-2 border-t border-[var(--card-border)]">
              <div class="flex items-center justify-between">
                <div class="ui-section-label" style="color: var(--warning);">${ui('OPTIONAL CONTEXT', '选读背景')}</div>
                <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${slice.context.length}</span>
              </div>
              ${slice.context.length
                ? `<div class="space-y-2">${slice.context.map((id, i) => renderRow(id, i, 'context')).join('')}</div>`
                : `<div class="text-xs text-[var(--muted-foreground)] bg-[var(--content)] rounded-lg px-3 py-2.5">${ui('No optional context books in current slice.', '当前切片下无额外背景书目。')}</div>`
              }
            </div>
          ` : ''}

          <!-- TARGET BOOK -->
          <div class="space-y-1.5 pt-2 border-t border-[var(--card-border)]">
            <div class="ui-section-label">${ui('TARGET BOOK', '目标书目')}</div>
            <div class="path-slicer-row" style="border-color: var(--link);">
              <div class="text-xs sm:text-sm font-bold text-[var(--foreground)]">${escapeHtml(tBookTitle(target))}</div>
              <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5">${escapeHtml(target.author)} · <span class="font-mono tabular-nums">${escapeHtml(tPubYear(target.pubYear))}</span></div>
              <div class="flex flex-wrap items-center gap-1 mt-1.5">${renderLoreRoleBadgesHtml(target, { compact: true, max: 2, micro: true })}${is30kPrequelBook(target) ? `<span class="era-badge era-badge--30k">${ui('30K Prequel', '30K 前传')}</span>` : ''}</div>
            </div>
          </div>
        </div>
      `;
    }

let lastDrawerKey = null;

function renderInspector() {
      const contentEl = document.getElementById('detail-drawer-content');
      const titleEl = document.getElementById('drawer-header-title');
      const closeBtn = document.getElementById('close-drawer-btn');
      if (!contentEl) return;

      const isPathSlice = Boolean(state.pathTargetId && BOOK_MAP[state.pathTargetId]);
      const isOmni = Boolean(!isPathSlice && state.pinnedOmniId && OMNI_MAP[state.pinnedOmniId]);
      const isBook = Boolean(!isPathSlice && !isOmni && state.selectedId && BOOK_MAP[state.selectedId]);
      const isFaction = Boolean(!isPathSlice && !isOmni && !isBook && state.selectedFactionGuideId && FACTION_GUIDE_MAP[state.selectedFactionGuideId]);
      const isPlanet = Boolean(!isPathSlice && !isOmni && !isBook && !isFaction && state.activeTab === 'map' && state.selectedMapLocId && GALAXY_LOC_MAP[state.selectedMapLocId]);
      const backKey = (state.planetBackId || '') + ':' + (state.factionBackId || '');
      const curKey = isPathSlice
        ? `path:${state.pathTargetId}:${state.pathDepth}:${state.pathIncludeContext ? 1 : 0}:${state.pathCoreOnly ? 1 : 0}:${state.spoilerShield ? 1 : 0}:${state.pathRevealedSpoilers ? state.pathRevealedSpoilers.size : 0}:${state.lang}`
        : (isOmni
          ? 'omni:' + state.pinnedOmniId + ':back:' + backKey + ':' + state.storeRegion + ':' + state.lang
          : (isBook
            ? 'book:' + state.selectedId + ':back:' + backKey + ':' + state.storeRegion + ':' + state.lang
            : (isFaction
              ? `faction:${state.selectedFactionGuideId}:${state.activeFactionGuideId === state.selectedFactionGuideId ? 'filt' : 'idle'}:${state.factionShowAllBooks ? 'all' : 'cap'}:${state.lang}`
              : (isPlanet
                ? `planet:${state.selectedMapLocId}:${state.planetDrawerTab}:${state.mapShowAllBooks ? 'all' : 'filt'}:${state.mapTimelineEra}:${state.mapTimelineMode}:${state.mapVisitingScope}:${state.search}:${state.track}:${state.lang}`
                : 'empty:' + state.lang))));

      if (titleEl) {
        titleEl.textContent = curKey.startsWith('empty')
          ? ui('Overview & Quick Start', '总览与快速开始')
          : (isPathSlice
            ? ui('Path to This Book', '前置阅读路线')
            : (isOmni
              ? ui('Omnibus Edition', '合集版本详情')
              : (isFaction
                ? ui('Faction Deep-Dive', '阵营深度导览')
                : (isPlanet ? ui('World & Sector Details', '世界与星区详情') : ui('Book & Lore Details', '书目与设定详情')))));
      }
      if (closeBtn) {
        // Always show X button in overlay modes (Horizontal Graph & Galaxy Map) and mobile, hide only when docked empty overview is shown
        const isOverlayMode = (state.activeTab === 'graph' && state.layoutMode === 'horizontal') || state.activeTab === 'map';
        const hideXOnDesktop = !isOverlayMode && curKey.startsWith('empty');
        closeBtn.classList.toggle('lg:invisible', hideXOnDesktop);
      }

      const html = curKey.startsWith('empty')
        ? buildInspectorEmptyHtml()
        : (isPathSlice
          ? buildPathSlicerInspectorHtml(state.pathTargetId)
          : (isOmni
            ? buildOmniInspectorHtml(OMNI_MAP[state.pinnedOmniId])
            : (isFaction
              ? buildFactionGuideInspectorHtml(state.selectedFactionGuideId)
              : (isPlanet
                ? buildPlanetInspectorHtml(state.selectedMapLocId)
                : buildInspectorHtml(BOOK_MAP[state.selectedId])))));
      if (curKey !== lastDrawerKey) {
        contentEl.innerHTML = `<div class="inspector-fade">${html}</div>`;
        contentEl.scrollTop = 0;
        lastDrawerKey = curKey;
        bindInspectorEvents(contentEl);
      }
    }

function syncOverlayDrawerOffset() {
      const shell = document.getElementById('workspace-shell');
      if (!shell || !shell.classList.contains('horiz-mode') || window.innerWidth < 1024) return;
      const hdr = document.getElementById('app-header');
      const topPx = hdr ? Math.max(16, Math.round(hdr.getBoundingClientRect().bottom + 12)) : 16;
      shell.style.setProperty('--overlay-drawer-top', topPx + 'px');
    }

function syncDrawerDom() {
      const shell = document.getElementById('workspace-shell');
      const root = document.getElementById('detail-drawer-root');
      const backdrop = document.getElementById('drawer-backdrop');
      const drawer = document.getElementById('detail-drawer');
      if (!root || !backdrop || !drawer) return;
      const isOverlay = state.activeTab === 'start' || (state.activeTab === 'graph' && state.layoutMode === 'horizontal') || state.activeTab === 'map';
      if (shell) {
        shell.classList.toggle('horiz-mode', isOverlay);
        shell.classList.toggle('has-drawer', state.drawerOpen);
      }
      if (isOverlay) syncOverlayDrawerOffset();
      backdrop.classList.toggle('is-open', state.drawerOpen);
      drawer.classList.toggle('is-open', state.drawerOpen);
      const hiddenAttr = (isOverlay || window.innerWidth < 1024) ? !state.drawerOpen : false;
      root.setAttribute('aria-hidden', String(hiddenAttr));
    }

let lastDrawerOpener = null;

function openDetailDrawer() {
      if (!state.drawerOpen && document.activeElement && document.activeElement !== document.body && !document.activeElement.closest('#detail-drawer')) {
        lastDrawerOpener = document.activeElement;
      }
      hideMapTooltip();
      state.drawerOpen = true;
      renderInspector();
      syncDrawerDom();
    }

function closeDetailDrawer() {
      const hadOmni = Boolean(state.pinnedOmniId);
      const hadFaction = Boolean(state.selectedFactionGuideId);
      const hadAnything = state.drawerOpen || state.selectedId || state.pinnedOmniId || state.selectedFactionGuideId || state.focusedGraphId || state.activePathId || state.selectedMapLocId || state.pathTargetId;
      state.drawerOpen = false;
      state.pathTargetId = null;
      state.selectedId = null;
      state.pinnedOmniId = null;
      state.selectedFactionGuideId = null;
      state.activeVibeGlowId = null;
      state.factionBackId = null;
      state.factionShowAllBooks = false;
      state.focusedGraphId = null;
      state.activePathId = null;
      state.hoveredBookId = null;
      state.hoveredOmniId = null;
      if (state.activeTab === 'map') {
        state.selectedMapLocId = null;
        state.selectedMapLocIds = [];
        state.planetBackId = null;
        state.planetDrawerTab = 'overview';
        state.mapShowAllBooks = false;
        syncMapUrl(true);
      }
      renderInspector();
      syncDrawerDom();
      if (hadFaction) renderStartHereBanner(false);
      if (lastDrawerOpener && typeof lastDrawerOpener.focus === 'function' && document.contains(lastDrawerOpener)) {
        try { lastDrawerOpener.focus({ preventScroll: true }); } catch (e) {}
      }
      lastDrawerOpener = null;
      if (hadOmni) {
        if (state.layoutMode === 'horizontal') renderHorizontalNodeGraph();
        else renderFactionTracks();
      }
      if (hadAnything) {
        document.querySelectorAll('#m42-spine-parallel-section .m42-braid-node.is-selected, #m42-spine-parallel-section .m42-braid-node.is-select-pop, #m42-spine-parallel-section [data-m42-omni].is-selected, #m42-spine-parallel-section [data-30k-omni].is-selected').forEach(el => {
          el.classList.remove('is-selected', 'is-select-pop');
        });
        applyHighlightClasses();
        renderTable();
        if (state.activeTab === 'tiers') renderTierList();
        if (state.activeTab === 'map') renderGalaxyMap();
      }
    }

function toggleBookSelection(bookId) {
      if (state.drawerOpen && !state.pinnedOmniId && state.selectedId === bookId) {
        closeDetailDrawer();
        return;
      }
      const expanded = (state.activeTab === 'graph' || state.activeTab === 'table') ? ensureBookVisibleForJump(bookId) : false;
      const hadOmni = Boolean(state.pinnedOmniId);
      state.selectedId = bookId;
      state.pathTargetId = null;
      state.pinnedOmniId = null;
      state.selectedFactionGuideId = null;
      state.factionBackId = null;
      if (state.activeVibeGlowId !== bookId) state.activeVibeGlowId = null;
      state.focusedGraphId = state.activeTab === 'graph' ? bookId : null;
      openDetailDrawer();
      if (expanded || hadOmni) {
        updateAllViews();
        return;
      }
      applyHighlightClasses();
      renderTable();
      if (state.activeTab === 'tiers') renderTierList();
      if (state.activeTab === 'map') renderGalaxyMap();
    }

function toggleOmniSelection(omniId) {
      if (state.drawerOpen && state.pinnedOmniId === omniId) {
        closeDetailDrawer();
        return;
      }
      state.pinnedOmniId = omniId;
      state.selectedId = null;
      state.selectedFactionGuideId = null;
      state.activeVibeGlowId = null;
      state.factionBackId = null;
      state.focusedGraphId = null;
      state.activePathId = null;
      state.hoveredBookId = null;
      state.hoveredOmniId = null;
      openDetailDrawer();
      if (state.layoutMode === 'horizontal') renderHorizontalNodeGraph();
      else renderFactionTracks();
      applyHighlightClasses();
      if (state.activeTab === 'tiers') renderTierList();
    }

function openMobileInspectorIfNeeded() {
      openDetailDrawer();
    }

function closeMobileInspector() {
      closeDetailDrawer();
    }

function scrollToBookInGraph(bookId, instant) {
      const behavior = instant ? 'auto' : 'smooth';
      if (state.layoutMode === 'horizontal') {
        const scroller = document.getElementById('horiz-node-scroll');
        const canvas = document.getElementById('horiz-canvas');
        const pos = horizLayout.nodePos && horizLayout.nodePos[bookId];
        if (scroller && canvas && pos) {
          const sRect = scroller.getBoundingClientRect();
          window.scrollTo({ top: Math.max(0, window.scrollY + sRect.top - 16), behavior });
          const hz = parseFloat(getComputedStyle(canvas).zoom) || 1;
          const drawerInset = (window.innerWidth >= 1024 && state.drawerOpen) ? 408 : 0;
          const visibleW = Math.max(240, scroller.clientWidth - drawerInset);
          const maxLeft = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
          const maxTop = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
          const rawLeft = (pos.x + pos.w / 2) * hz - (visibleW / 2);
          const rawTop = (pos.y + pos.h / 2) * hz - (scroller.clientHeight / 2);
          scroller.scrollTo({
            left: Math.min(maxLeft, Math.max(0, rawLeft)),
            top: Math.min(maxTop, Math.max(0, rawTop)),
            behavior
          });
          const hCard = canvas.querySelector(`[data-book-card="${bookId}"]`);
          if (hCard) pulseElement(hCard);
          return;
        }
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[W40K] Target node missing from Horizontal Chronology Graph:', bookId);
        }
        return;
      }

      const card = document.querySelector(`#view-graph [data-book-card="${bookId}"]`)
        || document.querySelector(`[data-book-card="${bookId}"]`);
      if (!card) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[W40K] Target node missing from Vertical Chronology Graph:', bookId);
        }
        const bk = BOOK_MAP[bookId];
        const fallbackTrack = bk ? document.getElementById('track-section-' + bk.track) : null;
        if (fallbackTrack) {
          const tRect = fallbackTrack.getBoundingClientRect();
          window.scrollTo({ top: Math.max(0, window.scrollY + tRect.top - 18), behavior });
          pulseElement(fallbackTrack);
        }
        return;
      }

      // If any inner container overflows horizontally, center X inside it first
      let parent = card.parentElement;
      while (parent && parent !== document.body && parent !== document.documentElement) {
        if (parent.scrollWidth > parent.clientWidth + 4) {
          const ox = getComputedStyle(parent).overflowX;
          if (ox === 'auto' || ox === 'scroll') {
            const pRect = parent.getBoundingClientRect();
            const cRect = card.getBoundingClientRect();
            const nextLeft = parent.scrollLeft + (cRect.left - pRect.left) - (parent.clientWidth / 2) + (cRect.width / 2);
            parent.scrollTo({ left: Math.max(0, nextLeft), behavior });
          }
        }
        parent = parent.parentElement;
      }

      const rect = card.getBoundingClientRect();
      const maxWinTop = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const maxWinLeft = Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
      const targetTop = Math.min(maxWinTop, Math.max(0, window.scrollY + rect.top - (window.innerHeight / 2) + (rect.height / 2)));
      const targetLeft = Math.min(maxWinLeft, Math.max(0, window.scrollX + rect.left - (window.innerWidth / 2) + (rect.width / 2)));
      window.scrollTo({ top: targetTop, left: targetLeft, behavior });
      pulseElement(card);
    }

function scrollToOmniInGraph(omniId, instant) {
      const behavior = instant ? 'auto' : 'smooth';
      if (state.layoutMode === 'horizontal') {
        const scroller = document.getElementById('horiz-node-scroll');
        const canvas = document.getElementById('horiz-canvas');
        const pos = horizLayout.omniPos && horizLayout.omniPos[omniId];
        if (scroller && canvas && pos) {
          const sRect = scroller.getBoundingClientRect();
          window.scrollTo({ top: Math.max(0, window.scrollY + sRect.top - 16), behavior });
          const hz = parseFloat(getComputedStyle(canvas).zoom) || 1;
          const drawerInset = (window.innerWidth >= 1024 && state.drawerOpen) ? 408 : 0;
          const visibleW = Math.max(240, scroller.clientWidth - drawerInset);
          const maxLeft = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
          const maxTop = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
          const rawLeft = (pos.x + pos.w / 2) * hz - (visibleW / 2);
          const rawTop = (pos.y + pos.h / 2) * hz - (scroller.clientHeight / 2);
          scroller.scrollTo({
            left: Math.min(maxLeft, Math.max(0, rawLeft)),
            top: Math.min(maxTop, Math.max(0, rawTop)),
            behavior
          });
          const hCard = canvas.querySelector(`[data-omni-card="${omniId}"]`);
          if (hCard) pulseElement(hCard);
          return;
        }
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[W40K] Omnibus node missing from Horizontal Chronology Graph:', omniId);
        }
        return;
      }
      const card = document.querySelector(`#view-graph [data-omni-card="${omniId}"]`)
        || document.querySelector(`[data-omni-card="${omniId}"]`);
      if (!card) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[W40K] Omnibus node missing from Vertical Chronology Graph:', omniId);
        }
        const shelf = document.getElementById('omnibus-shelf');
        if (shelf) {
          const sr = shelf.getBoundingClientRect();
          window.scrollTo({ top: Math.max(0, window.scrollY + sr.top - 18), behavior });
          pulseElement(shelf);
        }
        return;
      }
      const rect = card.getBoundingClientRect();
      const maxWinTop = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const maxWinLeft = Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
      const targetTop = Math.min(maxWinTop, Math.max(0, window.scrollY + rect.top - (window.innerHeight / 2) + (rect.height / 2)));
      const targetLeft = Math.min(maxWinLeft, Math.max(0, window.scrollX + rect.left - (window.innerWidth / 2) + (rect.width / 2)));
      window.scrollTo({ top: targetTop, left: targetLeft, behavior });
      pulseElement(card);
    }

function scrollToTrack(trackId) {
      if (state.layoutMode === 'horizontal') {
        const scroller = document.getElementById('horiz-node-scroll');
        const canvas = document.getElementById('horiz-canvas');
        const ty = horizLayout.trackY && horizLayout.trackY[trackId];
        const hz = canvas ? (parseFloat(getComputedStyle(canvas).zoom) || 1) : 1;
        if (scroller && ty) scroller.scrollTo({ top: Math.max(0, (ty.y - 76) * hz), behavior: 'smooth' });
        return;
      }
      const el = document.getElementById('track-section-' + trackId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

function scrollToEra(eraId) {
      if (state.layoutMode === 'horizontal') {
        const scroller = document.getElementById('horiz-node-scroll');
        const canvas = document.getElementById('horiz-canvas');
        const ex = horizLayout.eraX && horizLayout.eraX[eraId];
        const hz = canvas ? (parseFloat(getComputedStyle(canvas).zoom) || 1) : 1;
        if (scroller && ex) scroller.scrollTo({ left: Math.max(0, (ex.x - 170) * hz), behavior: 'smooth' });
        return;
      }
      const first = document.querySelector(`[data-track-era$="-${eraId}"]`);
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

function scrollToFilteredFactionBooks(factionId, opts) {
      const instant = Boolean(opts && opts.instant);
      const behavior = instant ? 'auto' : 'smooth';
      const fg = factionId ? FACTION_GUIDE_MAP[factionId] : null;

      if (state.activeTab === 'table') {
        const tbl = document.getElementById('view-table');
        if (tbl) {
          const rect = tbl.getBoundingClientRect();
          window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - 16), behavior });
          const wrap = tbl.querySelector('.table-scroll-wrap');
          if (wrap) wrap.scrollTop = 0;
          pulseElement(tbl);
        }
        return;
      }

      if (state.activeTab !== 'graph') return;

      if (state.layoutMode === 'horizontal') {
        const scroller = document.getElementById('horiz-node-scroll');
        const canvas = document.getElementById('horiz-canvas');
        if (!scroller || !canvas) return;
        const sRect = scroller.getBoundingClientRect();
        window.scrollTo({ top: Math.max(0, window.scrollY + sRect.top - 16), behavior });

        const matching = getFilteredBooks().filter(b => horizLayout.nodePos && horizLayout.nodePos[b.id]);
        if (!matching.length) return;
        const hz = parseFloat(getComputedStyle(canvas).zoom) || 1;

        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        matching.forEach(b => {
          const p = horizLayout.nodePos[b.id];
          if (p.x < minX) minX = p.x;
          if (p.x + p.w > maxX) maxX = p.x + p.w;
          if (p.y < minY) minY = p.y;
          if (p.y + p.h > maxY) maxY = p.y + p.h;
        });
        const spanW = (maxX - minX) * hz;
        const spanH = (maxY - minY) * hz;
        let targetLeft = 0;
        let targetTop = 0;
        if (spanW <= scroller.clientWidth * 0.92 && spanH <= scroller.clientHeight * 0.9) {
          targetLeft = ((minX + maxX) / 2) * hz - scroller.clientWidth / 2;
          targetTop = ((minY + maxY) / 2) * hz - scroller.clientHeight / 2;
        } else {
          const byTrack = {};
          matching.forEach(b => {
            if (!byTrack[b.track]) byTrack[b.track] = [];
            byTrack[b.track].push(b);
          });
          const startTrack = fg && BOOK_MAP[fg.startId] ? BOOK_MAP[fg.startId].track : null;
          let bestTrack = null;
          let bestList = [];
          TRACKS.forEach(t => {
            const list = byTrack[t.id] || [];
            if (!list.length) return;
            if (list.length > bestList.length || (list.length === bestList.length && t.id === startTrack)) {
              bestTrack = t.id;
              bestList = list;
            }
          });
          const focusList = bestList.length ? bestList : matching;
          let tMinX = Infinity, tMaxX = -Infinity, tMinY = Infinity, tMaxY = -Infinity;
          focusList.forEach(b => {
            const p = horizLayout.nodePos[b.id];
            if (p.x < tMinX) tMinX = p.x;
            if (p.x + p.w > tMaxX) tMaxX = p.x + p.w;
            if (p.y < tMinY) tMinY = p.y;
            if (p.y + p.h > tMaxY) tMaxY = p.y + p.h;
          });
          const tSpanW = (tMaxX - tMinX) * hz;
          targetLeft = tSpanW <= scroller.clientWidth * 0.85
            ? ((tMinX + tMaxX) / 2) * hz - scroller.clientWidth / 2
            : tMinX * hz - 190;
          targetTop = ((tMinY + tMaxY) / 2) * hz - scroller.clientHeight / 2;
        }
        scroller.scrollTo({
          left: Math.max(0, targetLeft),
          top: Math.max(0, targetTop),
          behavior
        });
        const pulseNode = (fg && canvas.querySelector(`[data-book-card="${fg.startId}"]`))
          || canvas.querySelector(`[data-book-card="${matching[0].id}"]`);
        pulseElement(pulseNode || scroller);
        return;
      }

      if (state.catalogSort && state.catalogSort !== 'chronological') {
        const sortedSec = document.getElementById('sorted-catalog-section');
        if (sortedSec) {
          const rect = sortedSec.getBoundingClientRect();
          window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - 18), behavior });
          pulseElement(sortedSec);
        }
        return;
      }

      const sections = Array.from(document.querySelectorAll('#faction-tracks-container > section[id^="track-section-"]'));
      if (!sections.length) {
        const fallback = document.getElementById('faction-tracks-container');
        if (fallback) {
          const rect = fallback.getBoundingClientRect();
          window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - 18), behavior });
        }
        return;
      }

      const measured = sections.map(el => ({
        el,
        count: el.querySelectorAll('[data-book-card]').length,
        rect: el.getBoundingClientRect(),
        hasStart: Boolean(fg && el.querySelector(`[data-book-card="${fg.startId}"]`))
      }));
      const first = measured[0];
      const last = measured[measured.length - 1];
      const largest = measured.reduce((best, item) => {
        if (item.count > best.count) return item;
        if (item.count === best.count && item.hasStart && !best.hasStart) return item;
        return best;
      }, measured[0]);

      const totalSpan = last.rect.bottom - first.rect.top;
      const offsetToLargest = largest.rect.top - first.rect.top;
      let target = first;
      let targetTop = window.scrollY + first.rect.top - 18;

      if (totalSpan <= window.innerHeight * 0.92) {
        target = first;
        targetTop = totalSpan < window.innerHeight * 0.55
          ? window.scrollY + first.rect.top - Math.min(80, (window.innerHeight - totalSpan) * 0.25)
          : window.scrollY + first.rect.top - 18;
      } else if (largest.el === first.el || offsetToLargest <= window.innerHeight * 0.42) {
        target = first;
        targetTop = window.scrollY + first.rect.top - 18;
      } else {
        target = largest;
        targetTop = window.scrollY + largest.rect.top - 18;
      }

      window.scrollTo({ top: Math.max(0, targetTop), behavior });
      pulseElement(target.el);
    }

export function resetDrawerKey() { lastDrawerKey = null; }

export { buildInspectorEmptyHtml, closeDetailDrawer, openDetailDrawer, renderInspector, scrollToBookInGraph, scrollToFilteredFactionBooks, scrollToOmniInGraph, scrollToTrack, syncDrawerDom, syncOverlayDrawerOffset, toggleBookSelection, toggleOmniSelection };
