import { FACTION_GUIDES } from '../data/factionGuides';
import * as W40K_SLICER from '../core/prerequisiteSlicer';
import { openDetailDrawer, renderInspector, resetDrawerKey } from '../components/drawer';
import { BOOKS, BOOK_MAP, BOOK_TO_OMNIS, ERA_MAP, FACTION_GUIDE_MAP, MAJOR_SHIFTS_DATA, READING_PATHS, STARTER_VIBES, ensureMajorShiftsLoaded, getFactionGuideBooks } from '../core/catalog';
import { escapeHtml, pulseElement } from '../core/dom';
import { getFactionColorVar, getFactionGlyph } from '../core/factionTokens';
import { ensureBookVisibleForJump, isZh, populateMajorShiftBookIndex, syncEraSelectOptions, syncScopeBar, tBookTitle, tFactionGuide, tVibe, ui } from '../core/i18n';
import { VIEW_PARAM_TO_TAB, getPowerStatusAccent, navigateFromShiftJump, navigateToGraphSelection, openPathSlicer, pushAppUrl } from '../core/nav';
import { VALID_TABS, switchTab, updateAllViews, updateStats } from '../core/shell';
import { state } from '../core/state';
import { scheduleDrawConnections } from './graph';
import { GALAXY_LOC_MAP, MAP_SEGMENTUM_MAP, frameMapLocations, frameMapSegmentum } from './map';
import { renderReadingPaths } from '../core/lazyViews';
import { IP_DIRECTION_DATA } from '../data/ipDirectionData';
import { POWER_ARC_PROFILES } from '../data/powerArcsData';
import { renderIpDirection } from './ipDirection';
import { renderPrimerStarters, renderStartHereBanner } from './start';
import { VARIOUS_AUTHORS_BUCKET, parseBookAuthorBuckets } from './table';

function renderMajorShifts() {
      const root = document.getElementById('view-shifts');
      if (!root) return;
      if (!MAJOR_SHIFTS_DATA) {
        if (!root.dataset.msLoading) {
          root.dataset.msLoading = '1';
          root.innerHTML = '<div class="ui-panel p-6 text-sm text-[var(--muted-foreground)]">Loading Lore Changes…</div>';
        }
        ensureMajorShiftsLoaded()
          .then((loaded) => {
            delete root.dataset.msLoading;
            populateMajorShiftBookIndex(loaded);
            if (state.activeTab === 'shifts') {
              renderMajorShifts();
              if (state.drawerOpen) renderInspector();
            }
          })
          .catch((err) => {
            delete root.dataset.msLoading;
            console.error('[W40K] Failed to load Lore & IP data:', err);
            if (state.activeTab !== 'shifts') return;
            root.innerHTML = `<div class="ui-panel p-6 flex flex-wrap items-center justify-between gap-3 text-sm"><span class="text-[var(--muted-foreground)]">${ui('Could not load Lore & IP archive. Please retry.', '设定与 IP 数据加载失败，请重试。')}</span><button type="button" id="shifts-retry-btn" class="ui-btn-secondary">${ui('Retry', '重试')}</button></div>`;
            const retryBtn = document.getElementById('shifts-retry-btn');
            if (retryBtn) retryBtn.addEventListener('click', () => renderMajorShifts());
          });
        return;
      }
      const data = MAJOR_SHIFTS_DATA || {};
      const cats = data.categories || [];
      const dominoChain = data.dominoChain || [];
      const allShifts = (data.shifts || []).slice().sort((a, b) => a.order - b.order);
      const nonShifts = data.nonShifts || [];
      const pm = data.powerMatrix || { primarchs: [], movers: [] };
      const mysteries = data.mysteries || [];
      const retcons = data.retcons || [];
      const mode = (state.shiftsMode === 'canon' || state.shiftsMode === 'm42' || state.shiftsMode === 'ip') ? state.shiftsMode : 'chain';
      const activeCat = state.shiftsCategory || 'all';
      const activeCanon = state.shiftsCanonFilter || 'all';
      const shieldOn = Boolean(state.spoilerShield);
      const zh = isZh();

      const isRevealed = (key) => !shieldOn || (state.revealedSpoilers && state.revealedSpoilers.has(key));

      const catCount = (cid) => cid === 'all'
        ? allShifts.length
        : allShifts.filter(s => Array.isArray(s.categories) && s.categories.includes(cid)).length;

      // Compact intro header
      const headerHtml = `
        <div class="ui-panel p-5 sm:p-6 space-y-2">
          <div class="space-y-1.5 prose-measure">
            <div class="inline-flex flex-wrap items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider" style="color: var(--warning);">
              <span>${ui('Lore & IP Archive · 1987 – 2027', '设定与 IP 档案 · 1987 – 2027')}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-medium normal-case tracking-normal bg-[var(--content)] text-[var(--muted-foreground)]">${ui('10th-Ed Canon + Confirmed 11th-Ed Tracker', '第10版正史 + 已官宣第11版追踪')}</span>
            </div>
            <h2 class="text-lg sm:text-2xl font-bold tracking-tight text-[var(--foreground)]">
              ${ui('Lore & IP — Beginner’s Guide', '设定与 IP — 新手速览指南')}
            </h2>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
              ${ui(
                'Four simple lenses, zero repeat: what changed in the story, what got rewritten, who matters right now, and how GW’s releases drive the books.',
                '四个清晰视角、零重复：故事发生了什么剧变、哪些设定被重写、当下谁在主导，以及 GW 产品节奏如何驱动小说。'
              )}
            </p>
          </div>
        </div>
      `;

      // Sticky 4-sub-tab bar with persistent Spoiler-Shield on the right
      const subTabBarHtml = `
        <div class="shifts-subtab-bar" role="region" aria-label="${ui('Lore & IP navigation', '设定与 IP 子标签导航')}">
          <div class="shifts-mode-group ui-seg-group shrink-0" role="tablist" aria-label="${ui('Lore & IP sub-tabs', '设定与 IP 子视图')}">
            <button type="button" role="tab" id="shifts-mode-chain" data-shifts-mode="chain" aria-selected="${mode === 'chain'}" class="ui-seg-btn px-3 ${mode === 'chain' ? 'is-active' : ''}">
              ${ui('How We Got Here', '事件脉络')}
            </button>
            <button type="button" role="tab" id="shifts-mode-canon" data-shifts-mode="canon" aria-selected="${mode === 'canon'}" class="ui-seg-btn px-3 ${mode === 'canon' ? 'is-active' : ''}">
              ${ui('Canon vs. Retcon', '正史 vs. 吃书')}
            </button>
            <button type="button" role="tab" id="shifts-mode-m42" data-shifts-mode="m42" aria-selected="${mode === 'm42'}" class="ui-seg-btn px-3 ${mode === 'm42' ? 'is-active' : ''}">
              ${ui('30K & M42', '30K 与 M42')}
            </button>
            <button type="button" role="tab" id="shifts-mode-ip" data-shifts-mode="ip" aria-selected="${mode === 'ip'}" class="ui-seg-btn px-3 ${mode === 'ip' ? 'is-active' : ''}">
              ${ui('Behind the Lore', '幕后与版本')}
            </button>
          </div>
          <button type="button" id="shifts-spoiler-btn" aria-pressed="${shieldOn}" class="spoiler-shield-btn${shieldOn ? ' is-active' : ''}" title="${ui('Blur end-state outcomes & M42 twists (click any blurred block to reveal)', '模糊隐藏结局与 M42 剧透（点击任意模糊区块即可单独揭晓）')}">
            <span aria-hidden="true">🛡</span>
            <span>${shieldOn ? ui('Spoiler-Shield: ON', '剧透护盾：已开启') : ui('Spoiler-Shield: OFF', '剧透护盾：关闭')}</span>
          </button>
        </div>
        ${shieldOn ? `
          <div class="flex flex-wrap items-center gap-2 px-3 py-2 rounded-xl text-xs" style="background: color-mix(in srgb, var(--warning) 12%, var(--content)); border: 1px solid color-mix(in srgb, var(--warning) 35%, transparent); color: var(--foreground);">
            <span class="font-semibold" style="color: var(--warning);">🛡 ${ui('Spoiler-Shield Active:', '剧透护盾生效中：')}</span>
            <span class="text-[var(--muted-foreground)]">${ui('End-state outcomes and M42 twists are blurred across all 4 sub-tabs. Click any blurred card to reveal it individually.', '结局与 M42 关键反转已在全部 4 个子标签中模糊隐藏，点击任意模糊区块即可单独查看。')}</span>
          </div>
        ` : ''}
      `;

      // Unified Edition vs. Novel Pacing (The Temporal Lag) — 40K & 30K side-by-side inside one collapsible card

      const buildHeresyStatusHtml = () => {
        const phases = IP_DIRECTION_DATA.heresyPhases || [];
        if (!phases.length) return '';
        const cardsHtml = phases.map(ph => {
          const sKey = 'hh-phase:' + ph.id;
          const blurSp = Boolean(ph.spoilerText) && !isRevealed(sKey);
          const anchorPills = ph.anchorBookIds.map(bid => {
            const bk = BOOK_MAP[bid];
            if (!bk) return '';
            if (blurSp && bid === 'end-and-the-death') {
              return `<button type="button" data-reveal-spoiler="${escapeHtml(sKey)}" class="pacing-book-pill spoiler-pill is-blurred">${escapeHtml(tBookTitle(bk))}</button>`;
            }
            return `<button type="button" data-pacing-book="${escapeHtml(bk.id)}" class="pacing-book-pill" title="${escapeHtml(bk.author)} · ${escapeHtml(bk.pubYear)}"><span class="truncate">📖 ${escapeHtml(tBookTitle(bk))}</span></button>`;
          }).join('');
          const spoilerHtml = ph.spoilerText
            ? (blurSp
                ? `<div class="spoiler-wrap spoiler-shielded"><p class="spoiler-content text-xs text-[var(--foreground)] leading-relaxed">${escapeHtml(ph.spoilerText)}</p><button type="button" data-reveal-spoiler="${escapeHtml(sKey)}" class="spoiler-overlay-btn"><span class="spoiler-overlay-pill">👁 ${ui('Reveal Siege ending', '查看围攻结局')}</span></button></div>`
                : `<p class="text-xs text-[var(--foreground)] leading-relaxed">${escapeHtml(ph.spoilerText)}</p>`)
            : '';
          return `
            <article class="hh-phase-card${ph.isComplete ? '' : ' is-active'}">
              <div class="hh-phase-top">
                <span class="hh-phase-step">${escapeHtml(ph.step)} · ${escapeHtml(ph.years)}</span>
                <span class="hh-status-pill${ph.isComplete ? ' is-complete' : ' is-active'}">${escapeHtml(ph.statusLabel)}</span>
              </div>
              <h4 class="hh-phase-title">${escapeHtml(ph.title)}</h4>
              <p class="hh-phase-summary">${escapeHtml(ph.summary)}</p>
              ${spoilerHtml}
              <div class="flex flex-wrap gap-1.5 mt-auto pt-2">${anchorPills}</div>
            </article>
          `;
        }).join('');
        return `
          <section id="hh-status-module" class="ui-panel p-5 sm:p-6 space-y-4" aria-labelledby="hh-status-title">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div class="space-y-1 prose-measure">
                <div class="ui-section-label">${ui('30K Origins · Horus Heresy & The Scouring', '30K 起源 · 荷鲁斯之乱与大清洗')}</div>
                <h3 id="hh-status-title" class="text-base sm:text-lg font-bold text-[var(--foreground)]">${ui('Horus Heresy Arc → How the 18 Primarchs Reached M42', '荷鲁斯之乱主线 → 18 位原体如何进入 M42')}</h3>
                <p class="text-xs text-[var(--muted-foreground)]">${ui('Every “Dead”, “Daemon Ascendant”, or “Missing” Primarch in the matrix below traces straight back to these four 30K phases.', '下方矩阵中每一位「阵亡 / 升魔 / 失踪」原体的命运，都直接源自这四个 30K 阶段。')}</p>
              </div>
              <button type="button" data-goto-shifts-mode="ip" class="ui-btn-secondary text-xs shrink-0">${ui('30K & 40K Edition Pacing →', '查看 30K & 40K 版本滞后 →')}</button>
            </div>
            <div class="hh-phases-grid">${cardsHtml}</div>
          </section>
        `;
      };

      // Single source of truth for Edition vs. Novel Pacing (Temporal Lag) + Flywheel stage matching
      const buildUnifiedPacingModuleHtml = () => {
        const pacingGap = data.editionPacingGap || null;
        const pacingEditions = (pacingGap && Array.isArray(pacingGap.editions)) ? pacingGap.editions : [];
        const hhRows = IP_DIRECTION_DATA.heresyPacingRows || [];
        if (!pacingEditions.length && !hhRows.length) return '';
        const stageMap = {
          ed8: { stages: 'stage3,stage4', window: ui('2017–2025 (Observed)', '2017–2025（已观察）'), forecast: false },
          ed9: { stages: 'stage3', window: ui('2023–2027+ (Active Peak)', '2023–2027+（推进高峰）'), forecast: false },
          ed10: { stages: 'stage2,stage3', window: ui('Est. 2026–2029 (Forecast)', '预计 2026–2029（预测）'), forecast: true },
          ed11: { stages: 'stage1,stage2', window: ui('Est. 2029–2032 (Forecast)', '预计 2029–2032（预测）'), forecast: true }
        };
        const pacingAccentFor = (st) => {
          if (st === 'wrapping_up' || st === 'complete') return 'var(--chart-2)';
          if (st === 'in_progress' || st === 'active') return 'var(--warning)';
          if (st === 'early_tie_in' || st === 'bridge') return 'var(--chart-3)';
          return 'var(--muted-foreground)';
        };
        const colLblEdition = ui('Edition & Years', '版本与年份');
        const colLblCampaign = ui('Tabletop Front', '桌面核心战役');
        const colLblStatus = ui('Novel Status & Window', '小说进度与窗口');
        const colLblNovels = ui('Anchor Books & Lag Note', '锚点小说与滞后说明');

        const rows40kHtml = pacingEditions.map(ed => {
          const pacingKey = 'pacing:' + ed.id;
          const blurRow = Boolean(ed.spoilerSensitive) && !isRevealed(pacingKey);
          const pAccent = pacingAccentFor(ed.novelStatus);
          const pct = Number.isFinite(ed.progressPct) ? Math.max(0, Math.min(100, ed.progressPct)) : 0;
          const meta = stageMap[ed.id] || { stages: 'stage2', window: '', forecast: false };
          const campaignMain = escapeHtml(zh ? ed.zhCampaignFocus : ed.campaignFocus);
          const campaignSpoilerText = zh ? (ed.zhCampaignFocusSpoiler || '') : (ed.campaignFocusSpoiler || '');
          const campaignHtml = campaignSpoilerText
            ? (blurRow
                ? `${campaignMain}<button type="button" data-reveal-spoiler="${escapeHtml(pacingKey)}" class="pacing-spoiler-inline" aria-label="${escapeHtml(ui('Click to reveal M42 spoilers', '点击显示 M42 剧透'))}">${escapeHtml(campaignSpoilerText)}</button>`
                : `${campaignMain}${escapeHtml(campaignSpoilerText)}`)
            : campaignMain;
          const summaryText = escapeHtml(zh ? ed.zhStatusSummary : ed.statusSummary);
          const summaryHtml = blurRow
            ? `<div class="spoiler-wrap spoiler-shielded"><p class="spoiler-content text-xs text-[var(--muted-foreground)] leading-relaxed">${summaryText}</p><button type="button" data-reveal-spoiler="${escapeHtml(pacingKey)}" class="spoiler-overlay-btn"><span class="spoiler-overlay-pill">👁 ${ui('Click to reveal M42 spoilers', '点击显示 M42 剧透')}</span></button></div>`
            : `<p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${summaryText}</p>`;
          const anchors = Array.isArray(ed.anchorBooks) ? ed.anchorBooks : [];
          let anchorsHtml = '';
          if (anchors.length > 0) {
            anchorsHtml = anchors.map(ab => {
              const book = ab && ab.id ? BOOK_MAP[ab.id] : null;
              const prefix = zh ? (ab.zhPrefix || '') : (ab.prefix || '');
              const label = book ? (prefix + tBookTitle(book)) : (zh ? (ab.zhFallbackTitle || ab.fallbackTitle || '') : (ab.fallbackTitle || ''));
              if (blurRow && ab.spoiler) {
                return `<button type="button" data-reveal-spoiler="${escapeHtml(pacingKey)}" class="pacing-book-pill spoiler-pill is-blurred">${escapeHtml(label)}</button>`;
              }
              if (book) {
                return `<button type="button" data-pacing-book="${escapeHtml(book.id)}" class="pacing-book-pill" title="${escapeHtml(book.author)} · ${escapeHtml(book.pubYear)}"><span class="truncate">📖 ${escapeHtml(label)}</span><span aria-hidden="true">→</span></button>`;
              }
              return `<span class="pacing-book-fallback">${escapeHtml(label)}</span>`;
            }).join('');
          } else {
            const emptyLbl = zh ? (ed.zhEmptyAnchorLabel || '等待重大 M42 主线小说') : (ed.emptyAnchorLabel || 'Pending major M42 novels');
            anchorsHtml = `<span class="pacing-book-fallback">${escapeHtml(emptyLbl)}</span>`;
          }
          return `
            <tr data-pacing-row="${escapeHtml(ed.id)}" data-pacing-group="40k" data-fc-stages="${escapeHtml(meta.stages)}" style="--pacing-accent: ${pAccent};">
              <td data-label="${escapeHtml(colLblEdition)}">
                <div class="font-bold text-[var(--foreground)] leading-snug">${escapeHtml(zh ? ed.zhEdition : ed.edition)}</div>
                <div class="mt-1 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold text-[var(--muted-foreground)] bg-[var(--content)] border border-[var(--card-border)]">${escapeHtml(ed.years)}</div>
              </td>
              <td data-label="${escapeHtml(colLblCampaign)}">
                <div class="text-xs sm:text-[13px] text-[var(--foreground)] leading-relaxed">${campaignHtml}</div>
              </td>
              <td data-label="${escapeHtml(colLblStatus)}">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="pacing-status-badge" style="color: ${pAccent}; border-color: color-mix(in srgb, ${pAccent} 45%, transparent); background: color-mix(in srgb, ${pAccent} 12%, var(--card));">
                    <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${pAccent};"></span>
                    ${escapeHtml(zh ? ed.zhStatusLabel : ed.statusLabel)}
                  </span>
                  ${meta.window ? `<span class="ip-fc-window-pill${meta.forecast ? ' is-forecast' : ''}">${escapeHtml(meta.window)}</span>` : ''}
                </div>
                <div class="pacing-progress-row" role="progressbar" aria-label="${escapeHtml(zh ? ed.zhStatusLabel : ed.statusLabel)}" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
                  <div class="pacing-progress-track">
                    <div class="pacing-progress-fill" style="width: ${pct}%; background: ${pAccent};"></div>
                  </div>
                  <span class="text-[11px] font-mono font-semibold tabular-nums text-[var(--muted-foreground)]">~${pct}%</span>
                </div>
                ${summaryHtml}
              </td>
              <td data-label="${escapeHtml(colLblNovels)}">
                <div class="flex flex-wrap gap-1.5 mb-2">${anchorsHtml}</div>
                <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(zh ? ed.zhLagNote : ed.lagNote)}</p>
              </td>
            </tr>
          `;
        }).join('');

        const rows30kHtml = hhRows.map(r => {
          const pAccent = pacingAccentFor(r.novelStatusKey);
          const pKey = 'pacing:' + r.id;
          const blurRow = Boolean(r.spoilerSensitive) && !isRevealed(pKey);
          const anchorsHtml = r.anchorBookIds.map(bid => {
            const book = BOOK_MAP[bid];
            if (!book) return '';
            if (blurRow && bid === 'end-and-the-death') {
              return `<button type="button" data-reveal-spoiler="${escapeHtml(pKey)}" class="pacing-book-pill spoiler-pill is-blurred">${escapeHtml(tBookTitle(book))}</button>`;
            }
            return `<button type="button" data-pacing-book="${escapeHtml(book.id)}" class="pacing-book-pill" title="${escapeHtml(book.author)} · ${escapeHtml(book.pubYear)}"><span class="truncate">📖 ${escapeHtml(tBookTitle(book))}</span><span aria-hidden="true">→</span></button>`;
          }).join('');
          return `
            <tr data-hh-pacing-row="${escapeHtml(r.id)}" data-pacing-group="30k" data-fc-stages="${escapeHtml(r.stageIds.join(','))}" style="--pacing-accent: ${pAccent};">
              <td data-label="${escapeHtml(colLblEdition)}">
                <div class="font-bold text-[var(--foreground)] leading-snug">${escapeHtml(r.edition)}</div>
                <div class="mt-1 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold text-[var(--muted-foreground)] bg-[var(--content)] border border-[var(--card-border)]">${escapeHtml(r.years)}</div>
              </td>
              <td data-label="${escapeHtml(colLblCampaign)}">
                <div class="text-xs sm:text-[13px] text-[var(--foreground)] leading-relaxed">${escapeHtml(r.tabletopFront)}</div>
              </td>
              <td data-label="${escapeHtml(colLblStatus)}">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="pacing-status-badge" style="color: ${pAccent}; border-color: color-mix(in srgb, ${pAccent} 45%, transparent); background: color-mix(in srgb, ${pAccent} 12%, var(--card));">
                    <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${pAccent};"></span>
                    ${escapeHtml(r.novelStatusLabel)}
                  </span>
                  <span class="ip-fc-window-pill${r.isForecast ? ' is-forecast' : ''}">${escapeHtml(r.windowLabel)}</span>
                </div>
                <div class="pacing-progress-row" role="progressbar" aria-label="${escapeHtml(r.novelStatusLabel)}" aria-valuenow="${r.progressPct}" aria-valuemin="0" aria-valuemax="100">
                  <div class="pacing-progress-track">
                    <div class="pacing-progress-fill" style="width: ${r.progressPct}%; background: ${pAccent};"></div>
                  </div>
                  <span class="text-[11px] font-mono font-semibold tabular-nums text-[var(--muted-foreground)]">${r.progressPct}%</span>
                </div>
                <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(r.novelWaveSummary)}</p>
              </td>
              <td data-label="${escapeHtml(colLblNovels)}">
                <div class="flex flex-wrap gap-1.5 mb-2">${anchorsHtml}</div>
                <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(r.lagNote)}</p>
              </td>
            </tr>
          `;
        }).join('');

        return `
          <section id="edition-pacing-module" class="ip-fc-panel space-y-3" aria-labelledby="edition-pacing-title">
            <div class="space-y-2">
              <div class="ip-tracker-kicker-row">
                <span class="ip-section-kicker">${ui('40K & 30K · Temporal Lag → Flywheel Forecast', '40K 与 30K · 叙事时间差 → 飞轮预测')}</span>
                <span class="ip-fc-model-badge">${ui('MODELLED FROM HISTORICAL LAG — NOT RUMORS', '基于历史滞后模型 — 非传闻')}</span>
              </div>
              <div class="pacing-unified-controls">
                <h3 id="edition-pacing-title" class="ip-fc-title">${ui('Edition vs. Novel Pacing (The Temporal Lag)', '版本周期 vs. 小说进度（叙事时间差）')}</h3>
                <button type="button" id="pacing-collapse-toggle" class="pacing-collapse-btn" aria-expanded="true" aria-controls="edition-pacing-body">${ui('Collapse ▴', '收起 ▴')}</button>
              </div>
              <p class="ip-section-sub">${ui('Same framework, opposite clocks: in 40K tabletop editions lead and novels follow 3–6+ yrs later; in 30K novels led first (2006–2024) and plastic editions followed. Hover a Flywheel stage above to highlight matching rows.', '同一框架、反向时钟：40K 是桌面领先、小说滞后 3–6+ 年；30K 则是小说率先完结（2006–2024），塑胶桌面版随后跟进。悬停上方飞轮阶段可高亮对应行。')}</p>
            </div>
            <div id="edition-pacing-body" class="space-y-3">
              <div class="ui-seg-group" role="group" aria-label="${ui('Filter pacing table by setting', '按设定筛选进度表')}">
                <button type="button" class="ui-seg-btn is-active" data-pacing-filter="all" aria-pressed="true">${ui('All', '全部')} (${pacingEditions.length + hhRows.length})</button>
                <button type="button" class="ui-seg-btn" data-pacing-filter="40k" aria-pressed="false">40K · M42 (${pacingEditions.length})</button>
                <button type="button" class="ui-seg-btn" data-pacing-filter="30k" aria-pressed="false">30K · Heresy (${hhRows.length})</button>
              </div>
              <div class="pacing-gap-wrap">
                <table class="pacing-gap-table">
                  <caption class="sr-only">${ui('Unified comparison of Warhammer 40,000 and Horus Heresy tabletop editions against Black Library novel pacing', '战锤 40,000 与荷鲁斯之乱桌面版本与黑图书馆小说进度统一对比表')}</caption>
                  <colgroup>
                    <col style="width: 16%;" />
                    <col style="width: 23%;" />
                    <col style="width: 34%;" />
                    <col style="width: 27%;" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">${escapeHtml(colLblEdition)}</th>
                      <th scope="col">${escapeHtml(colLblCampaign)}</th>
                      <th scope="col">${escapeHtml(colLblStatus)}</th>
                      <th scope="col">${escapeHtml(colLblNovels)}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="pacing-group-row" data-pacing-group="40k">
                      <td colspan="4">
                        <div class="pacing-group-inner">
                          <span class="pacing-group-title">${ui('Warhammer 40,000 (M42)', '战锤 40,000（M42）')}</span>
                          <span class="ip-fc-model-badge">${ui('TABLETOP LED → NOVELS FOLLOWED (+3–6 YR LAG)', '桌面领先 → 小说跟进（+3–6 年滞后）')}</span>
                        </div>
                      </td>
                    </tr>
                    ${rows40kHtml}
                    <tr class="pacing-group-row is-hh" data-pacing-group="30k">
                      <td colspan="4">
                        <div class="pacing-group-inner">
                          <span class="pacing-group-title">${ui('Horus Heresy (30K)', '荷鲁斯之乱（30K）')}</span>
                          <span class="hh-reverse-lag-badge">${ui('NOVELS LED → TABLETOP FOLLOWED (REVERSE LAG)', '小说领先 → 桌面跟进（反向滞后）')}</span>
                        </div>
                      </td>
                    </tr>
                    ${rows30kHtml}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        `;
      };

      let bodyHtml = '';

      if (mode === 'chain') {
        const visibleShifts = activeCat === 'all'
          ? allShifts
          : allShifts.filter(s => Array.isArray(s.categories) && s.categories.includes(activeCat));

        const dominoHtml = dominoChain.map((d, idx) => `
          <button type="button" data-domino-id="${escapeHtml(d.id)}" class="domino-node">
            <span class="font-mono text-[11px] opacity-65">${idx + 1}</span>
            <span>${escapeHtml(zh ? d.zhLabel : d.label)}</span>
          </button>
          ${idx < dominoChain.length - 1 ? '<span class="domino-arrow" aria-hidden="true">→</span>' : ''}
        `).join('');

        const filterBtnsHtml = cats.map(c => {
          const isAct = activeCat === c.id;
          const cnt = catCount(c.id);
          return `
            <button type="button" role="tab" aria-selected="${isAct}" data-shift-cat="${escapeHtml(c.id)}"
              class="shift-filter-btn ui-seg-btn shrink-0 px-3 ${isAct ? 'is-active' : ''}">
              <span>${escapeHtml(zh ? c.zhLabel : c.label)}</span>
              <span class="ml-1.5 font-mono text-[11px] tabular-nums opacity-75">${cnt}</span>
            </button>
          `;
        }).join('');

        const cardsHtml = visibleShifts.map(s => {
          const cardKey = 'shift:' + s.id;
          const rev = isRevealed(cardKey);
          const eraTxt = zh ? s.zhEraLabel : s.eraLabel;
          const titleTxt = zh ? s.zhTitle : s.title;
          const tierTxt = zh ? s.zhImpactTier : s.impactTier;
          const summaryTxt = zh ? s.zhSummary : s.summary;
          const beforeTxt = zh ? s.zhBefore : s.before;
          const afterTxt = zh ? s.zhAfter : s.after;
          const twistHtml = (s.twistPills || []).map(tp =>
            `<span class="spoiler-pill${rev ? '' : ' is-blurred'}"${rev ? '' : ` data-reveal-spoiler="${escapeHtml(cardKey)}" title="${escapeHtml(ui('Click to reveal twist', '点击查看剧透'))}"`}>${escapeHtml(zh ? tp.zh : tp.en)}</span>`
          ).join('');
          const figsHtml = (s.figures || []).map(f =>
            `<span class="shift-figure-chip">${escapeHtml(zh ? f.zh : f.en)}</span>`
          ).join('');

          const br = s.bridge || {};
          const bridgeTiers = [
            { tag: ui('1-Book Shortcut', '1 本速通'), item: br.shortcut },
            { tag: ui('Core Arc', '核心路线'), item: br.coreArc },
            { tag: ui('Full Era', '完整纪元'), item: br.fullEra }
          ].filter(x => x.item);

          const bridgeHtml = bridgeTiers.length ? `
            <details class="shift-bridge" data-bridge-shift="${escapeHtml(s.id)}">
              <summary>
                <span class="inline-flex items-center gap-2">
                  <span style="color: ${s.accent};">▸</span>
                  <span>${ui('Minimum Reading Bridge', '最小阅读桥接')}</span>
                  <span class="hidden sm:inline text-[11px] font-normal text-[var(--muted-foreground)]">(${ui('1-Book Shortcut · Core Arc · Full Era', '单本速通 · 核心路线 · 完整纪元')})</span>
                </span>
                <span class="bridge-chev" aria-hidden="true">▼</span>
              </summary>
              <div class="shift-bridge-grid">
                ${bridgeTiers.map((bt, tIdx) => {
                  const it = bt.item;
                  const destHint = it.jump.view === 'map'
                    ? ui('Map', '星图')
                    : (it.jump.view === 'table' ? ui('Table', '表格') : ui('Graph', '图谱'));
                  return `
                    <div class="shift-bridge-tier">
                      <div class="space-y-1">
                        <div class="text-[11px] font-bold uppercase tracking-wider" style="color: ${s.accent};">${escapeHtml(bt.tag)}</div>
                        <div class="text-xs font-bold text-[var(--foreground)]">${escapeHtml(zh ? it.zhLabel : it.label)}</div>
                        <p class="text-[11.5px] text-[var(--muted-foreground)] leading-snug">${escapeHtml(zh ? it.zhNote : it.note)}</p>
                      </div>
                      <button type="button" data-bridge-jump="${escapeHtml(s.id)}:${tIdx}" class="shift-jump-btn ui-btn-secondary text-xs w-full justify-between">
                        <span>${ui('Open in', '打开')} ${escapeHtml(destHint)}</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  `;
                }).join('')}
              </div>
              ${br.mapJump ? `
                <div class="px-3.5 pb-3.5">
                  <button type="button" data-bridge-map="${escapeHtml(s.id)}" class="shift-jump-btn ui-btn-ghost text-xs">
                    <span>✦ ${escapeHtml(zh ? br.mapJump.zhLabel : br.mapJump.label)}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              ` : ''}
            </details>
          ` : '';

          const jumpsHtml = (s.jumps || []).map((j, idx) => {
            const jLabel = zh ? j.zhLabel : j.label;
            const destHint = j.view === 'map'
              ? ui('Map', '星图')
              : (j.view === 'table' ? ui('Table', '表格') : ui('Graph', '图谱'));
            return `
              <button type="button" data-shift-jump="${escapeHtml(s.id)}:${idx}" class="shift-jump-btn ui-btn-secondary text-xs">
                <span>${escapeHtml(jLabel)}</span>
                <span class="text-[11px] font-mono opacity-75">· ${escapeHtml(destHint)} →</span>
              </button>
            `;
          }).join('');

          return `
            <article id="shift-card-${escapeHtml(s.id)}" class="shift-item" style="--shift-accent: ${s.accent};">
              <span class="shift-node-dot" aria-hidden="true"></span>
              <div class="shift-card space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-2 text-xs">
                    <span class="px-2.5 py-0.5 rounded-full font-mono font-bold tabular-nums bg-[var(--content)] text-[var(--foreground)] border border-[var(--card-border)]">${escapeHtml(s.realWorldDate)}</span>
                    <span class="font-medium text-[var(--muted-foreground)]">${escapeHtml(eraTxt)}</span>
                  </div>
                  <span class="shift-tier-badge">
                    <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${s.accent};"></span>
                    ${escapeHtml(tierTxt)}
                  </span>
                </div>

                <div class="space-y-2">
                  <h3 class="text-base sm:text-xl font-bold tracking-tight text-[var(--foreground)]">${escapeHtml(titleTxt)}</h3>
                  <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed prose-measure">${escapeHtml(summaryTxt)}</p>
                  ${twistHtml ? `<div class="flex flex-wrap items-center gap-1.5 pt-0.5">${twistHtml}</div>` : ''}
                </div>

                <div class="shift-compare-grid">
                  <div class="shift-compare-before space-y-1">
                    <div class="text-[11px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">${ui('Before', '剧变之前')}</div>
                    <p class="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed">${escapeHtml(beforeTxt)}</p>
                  </div>
                  <div class="shift-compare-after space-y-1">
                    <div class="text-[11px] font-bold uppercase tracking-wider" style="color: ${s.accent};">→ ${ui('After', '剧变之后')}</div>
                    <div class="spoiler-wrap${rev ? '' : ' spoiler-shielded'}" data-spoiler-key="${escapeHtml(cardKey)}">
                      <p class="spoiler-content text-xs sm:text-sm text-[var(--foreground)] leading-relaxed">${escapeHtml(afterTxt)}</p>
                      ${rev ? '' : `
                        <button type="button" data-reveal-spoiler="${escapeHtml(cardKey)}" class="spoiler-overlay-btn" aria-label="${escapeHtml(ui('Reveal end-state outcome for ' + titleTxt, '显示 ' + titleTxt + ' 的剧透结局'))}">
                          <span class="spoiler-overlay-pill">👁 ${ui('Click to reveal twist', '点击查看剧透')}</span>
                        </button>
                      `}
                    </div>
                  </div>
                </div>

                ${bridgeHtml}

                <div class="space-y-2">
                  <div class="text-[11px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">${ui('Key Figures & Factions', '关键人物与阵营')}</div>
                  <div class="flex flex-wrap gap-1.5">${figsHtml}</div>
                </div>

                ${jumpsHtml ? `
                  <div class="pt-3 border-t border-[var(--card-border)] flex flex-wrap items-center gap-2">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-[var(--muted-foreground)] mr-1">${ui('Quick Jump:', '快捷直达：')}</span>
                    ${jumpsHtml}
                  </div>
                ` : ''}
              </div>
            </article>
          `;
        }).join('');

        bodyHtml = `
          <div class="ui-panel p-4 sm:p-5 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="space-y-0.5">
                <span class="ui-section-label">${ui('Story Shifts · Start Here for Lore Basics', '故事剧变 · 新手先看这里')}</span>
                <p class="text-xs text-[var(--muted-foreground)]">${ui('Only the 7 big turning points that permanently reshaped the galaxy, in order.', '按顺序只列出 7 个永久改变银河格局的大事件。')}</p>
              </div>
              <button type="button" data-goto-shifts-mode="canon" class="ui-btn-secondary text-xs shrink-0">${ui('What got retconned? →', '哪些设定被吃书？→')}</button>
            </div>
            <div class="domino-strip" role="navigation" aria-label="${ui('Causal chain of major Warhammer 40k shifts', '重大剧变因果链')}">
              ${dominoHtml}
            </div>
            <div class="shifts-filter-strip pt-2 border-t border-[var(--card-border)]" role="tablist" aria-label="${ui('Filter structural shifts', '筛选重大剧变分类')}">
              <div class="ui-seg-group shrink-0">
                ${filterBtnsHtml}
              </div>
            </div>
          </div>

          <div class="shifts-timeline" role="list" aria-label="${ui('Chronological structural shifts timeline', '重大结构剧变时间线')}">
            ${cardsHtml}
          </div>
        `;
      } else if (mode === 'canon') {
        // SUB-TAB 2: CANON VS. RETCON (Unified comparison cards: True Shift, Retcon, Non-Shift)
        const canonItems = [
          ...allShifts.map(s => ({
            kind: 'true-shift',
            kindLabel: ui('True Shift', '真正剧变'),
            accent: s.accent || 'var(--primary)',
            id: 'shift:' + s.id,
            title: zh ? s.zhTitle : s.title,
            date: s.realWorldDate,
            sub: zh ? s.zhEraLabel : s.eraLabel,
            leftLabel: ui('Before', '剧变之前'),
            leftText: zh ? s.zhBefore : s.before,
            rightLabel: ui('After (Canon)', '剧变之后（正史）'),
            rightText: zh ? s.zhAfter : s.after,
            spoilerKey: 'shift:' + s.id,
            badge: zh ? s.zhImpactTier : s.impactTier,
            jumpType: 'shift',
            jumpId: s.id,
            jumpLabel: (s.jumps && s.jumps[0]) ? (zh ? s.jumps[0].zhLabel : s.jumps[0].label) : null
          })),
          ...retcons.map(rc => ({
            kind: 'retcon',
            kindLabel: ui('Retcon', '设定吃书'),
            accent: 'var(--warning)',
            id: 'retcon:' + rc.id,
            title: zh ? rc.zhTopic : rc.topic,
            date: rc.eraTag,
            sub: ui('Overwritten Canon', '旧版设定更迭'),
            leftLabel: ui('Old Lore (Overwritten)', '旧版设定（已覆盖）'),
            leftText: zh ? rc.zhOldLore : rc.oldLore,
            rightLabel: ui('Current Canon', '现行正史'),
            rightText: zh ? rc.zhCurrentCanon : rc.currentCanon,
            spoilerKey: null,
            badge: ui('Canon Revision', '正史修订'),
            jumpType: 'retcon',
            jumpId: rc.id,
            jumpLabel: rc.jump ? (zh ? rc.jump.zhLabel : rc.jump.label) : null
          })),
          ...nonShifts.map(ns => ({
            kind: 'non-shift',
            kindLabel: ui('Non-Shift', '非剧变'),
            accent: 'var(--muted-foreground)',
            id: 'nonshift:' + ns.id,
            title: zh ? ns.zhCampaign : ns.campaign,
            date: ns.year,
            sub: ui('Local / Reset Campaign', '局部或重置战役'),
            leftLabel: ui('Apparent Stakes (At Launch)', '当时宣传格局'),
            leftText: zh ? ns.zhApparentStakes : ns.apparentStakes,
            rightLabel: ui('Actual Outcome', '实际结果'),
            rightText: zh ? ns.zhOutcome : ns.outcome,
            spoilerKey: null,
            badge: zh ? ns.zhVerdict : ns.verdict,
            jumpType: null,
            jumpId: null,
            jumpLabel: null
          }))
        ];

        const canonFilters = [
          { id: 'all', label: ui('All', '全部'), cnt: canonItems.length },
          { id: 'true-shift', label: ui('Kept Canon', '保留正史'), cnt: allShifts.length },
          { id: 'retcon', label: ui('Rewritten', '吃书重写'), cnt: retcons.length },
          { id: 'non-shift', label: ui('Local / Reset', '局部 / 重置'), cnt: nonShifts.length }
        ];

        const visibleCanon = activeCanon === 'all'
          ? canonItems
          : canonItems.filter(it => it.kind === activeCanon);

        const canonCardsHtml = visibleCanon.map(it => {
          const rev = !it.spoilerKey || isRevealed(it.spoilerKey);
          return `
            <article class="canon-compare-card" style="--canon-accent: ${it.accent};">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2 text-xs">
                  <span class="canon-kind-badge">
                    <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${it.accent};"></span>
                    ${escapeHtml(it.kindLabel)}
                  </span>
                  <span class="px-2 py-0.5 rounded-full font-mono tabular-nums text-[11px] bg-[var(--content)] text-[var(--foreground)] border border-[var(--card-border)]">${escapeHtml(it.date)}</span>
                  <span class="text-[var(--muted-foreground)]">${escapeHtml(it.sub)}</span>
                </div>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[var(--content)] text-[var(--muted-foreground)] border border-[var(--card-border)]">${escapeHtml(it.badge)}</span>
              </div>
              <h3 class="text-base font-bold text-[var(--foreground)]">${escapeHtml(it.title)}</h3>
              <div class="shift-compare-grid">
                <div class="shift-compare-before space-y-1">
                  <div class="text-[11px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">${escapeHtml(it.leftLabel)}</div>
                  <p class="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed">${escapeHtml(it.leftText)}</p>
                </div>
                <div class="shift-compare-after space-y-1">
                  <div class="text-[11px] font-bold uppercase tracking-wider" style="color: ${it.accent};">→ ${escapeHtml(it.rightLabel)}</div>
                  ${it.spoilerKey ? `
                    <div class="spoiler-wrap${rev ? '' : ' spoiler-shielded'}" data-spoiler-key="${escapeHtml(it.spoilerKey)}">
                      <p class="spoiler-content text-xs sm:text-sm text-[var(--foreground)] leading-relaxed">${escapeHtml(it.rightText)}</p>
                      ${rev ? '' : `
                        <button type="button" data-reveal-spoiler="${escapeHtml(it.spoilerKey)}" class="spoiler-overlay-btn" aria-label="${escapeHtml(ui('Reveal outcome for ' + it.title, '显示 ' + it.title + ' 的结果'))}">
                          <span class="spoiler-overlay-pill">👁 ${ui('Click to reveal twist', '点击查看剧透')}</span>
                        </button>
                      `}
                    </div>
                  ` : `<p class="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed">${escapeHtml(it.rightText)}</p>`}
                </div>
              </div>
              ${it.jumpLabel ? `
                <div class="pt-2 border-t border-[var(--card-border)] flex flex-wrap items-center gap-2">
                  ${it.jumpType === 'retcon'
                    ? `<button type="button" data-retcon-jump="${escapeHtml(it.jumpId)}" class="shift-jump-btn ui-btn-secondary text-xs"><span>${escapeHtml(it.jumpLabel)} →</span></button>`
                    : `<button type="button" data-shift-jump="${escapeHtml(it.jumpId)}:0" class="shift-jump-btn ui-btn-secondary text-xs"><span>${escapeHtml(it.jumpLabel)} →</span></button>`}
                </div>
              ` : ''}
            </article>
          `;
        }).join('');

        bodyHtml = `
          <div class="ui-panel p-4 sm:p-5 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="space-y-0.5 prose-measure">
                <div class="ui-section-label">${ui('Canon vs. Overwritten Lore', '正史 vs. 旧版与非剧变')}</div>
                <p class="text-xs text-[var(--muted-foreground)]">${ui('Compare permanent status-quo shifts, explicit retcons, and famous campaigns that stayed local or reset.', '统一对比永久剧变、明确吃书更迭以及局部沙盒/重置的知名战役。')}</p>
              </div>
              <div class="shifts-filter-strip" role="tablist" aria-label="${ui('Filter canon comparison type', '筛选正史对比类型')}">
                <div class="ui-seg-group shrink-0">
                  ${canonFilters.map(cf => `
                    <button type="button" role="tab" aria-selected="${activeCanon === cf.id}" data-canon-filter="${cf.id}" class="canon-filter-btn ui-seg-btn shrink-0 px-3 ${activeCanon === cf.id ? 'is-active' : ''}">
                      <span>${escapeHtml(cf.label)}</span>
                      <span class="ml-1.5 font-mono text-[11px] tabular-nums opacity-75">${cf.cnt}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
          <div class="grid grid-cols-1 gap-3">
            ${canonCardsHtml}
          </div>
        `;
      } else if (mode === 'm42') {
        // SUB-TAB 3: M42 FRONTLINES (Power Matrix at top + Open Threads ledger grouped by status)
        const pGroup = state.powerGroupFilter || 'all';
        const pStatus = state.powerStatusFilter || 'all';
        const loyalists = (pm.primarchs || []).filter(p => p.group === 'loyalist');
        const traitors = (pm.primarchs || []).filter(p => p.group === 'traitor');
        const movers = pm.movers || [];

        const matchesStatus = (item) => {
          if (pStatus === 'all') return true;
          if (pStatus === 'active') return item.statusKey === 'sanctus' || item.statusKey === 'nihilus' || item.statusKey === 'active' || item.statusKey === 'mystery';
          return item.statusKey === pStatus;
        };

        const renderPowerCard = (item, kindPrefix) => {
          const accent = getPowerStatusAccent(item.statusKey);
          const cardKey = kindPrefix + ':' + item.id;
          const blurThis = Boolean(item.spoiler) && !isRevealed(cardKey);
          const arc = POWER_ARC_PROFILES[item.id] || null;
          const fSlug = arc ? arc.factionSlug : 'default';
          const fGlyph = getFactionGlyph(fSlug);
          const jumpsHtml = (item.jumps || []).map((j, idx) => `
            <button type="button" data-power-jump="${escapeHtml(kindPrefix)}:${escapeHtml(item.id)}:${idx}" class="shift-jump-btn ui-btn-ghost text-xs px-2.5 py-1">
              <span>${escapeHtml(zh ? j.zhLabel : j.label)}</span>
              <span aria-hidden="true">→</span>
            </button>
          `).join('');

          const railHtml = arc ? `
            <div class="parc-rail" aria-label="${escapeHtml(ui('30K to M42 progression', '30K 至 M42 演变脉络'))}">
              ${arc.steps.map((st, idx) => {
                const isMaskedStep = blurThis && idx === 3;
                const tone = isMaskedStep ? 'stasis' : st.tone;
                const glyph = tone === 'dead' ? '×' : (tone === 'daemon' ? '◆' : (tone === 'missing' ? '?' : ''));
                const titleTxt = isMaskedStep
                  ? ui('Hidden by Spoiler-Shield — click card to reveal', '剧透护盾已隐藏 — 点击卡片揭晓')
                  : `${st.eraLabel}: ${st.detail}`;
                return `
                  <div class="parc-step is-${tone}" title="${escapeHtml(titleTxt)}">
                    <span class="parc-dot" aria-hidden="true">${glyph}</span>
                    <span class="parc-era">${escapeHtml(st.eraLabel)}</span>
                    <span class="parc-tag">${isMaskedStep ? '•••' : escapeHtml(st.tag)}</span>
                  </div>
                `;
              }).join('')}
            </div>
          ` : '';

          const bioHtml = arc ? `
            <div class="parc-bio">
              <div class="parc-bio-row is-then">
                <span class="parc-bio-label">${escapeHtml(arc.thenLabel)}</span>
                <p class="parc-bio-text">${escapeHtml(arc.usedToBe)}</p>
              </div>
              <div class="parc-bio-row is-now">
                <span class="parc-bio-label">${escapeHtml(ui('Now (M42)', '现况（M42）'))}</span>
                <div class="spoiler-wrap${blurThis ? ' spoiler-shielded' : ''}">
                  <p class="spoiler-content parc-bio-text">${escapeHtml(arc.nowSummary)}</p>
                  ${blurThis ? `
                    <button type="button" data-reveal-spoiler="${escapeHtml(cardKey)}" class="spoiler-overlay-btn">
                      <span class="spoiler-overlay-pill">👁 ${ui('Reveal M42 status', '查看 M42 现况')}</span>
                    </button>
                  ` : ''}
                </div>
              </div>
            </div>
          ` : `
            <div class="spoiler-wrap${blurThis ? ' spoiler-shielded' : ''}">
              <p class="spoiler-content text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(zh ? item.zhNote : item.note)}</p>
              ${blurThis ? `
                <button type="button" data-reveal-spoiler="${escapeHtml(cardKey)}" class="spoiler-overlay-btn">
                  <span class="spoiler-overlay-pill">👁 ${ui('Reveal M42 status', '查看 M42 现况')}</span>
                </button>
              ` : ''}
            </div>
          `;

          return `
            <article class="power-card parc-card" data-power-card="${escapeHtml(item.id)}" data-faction="${escapeHtml(fSlug)}" style="--status-accent: ${accent};">
              <div class="parc-head">
                <div class="parc-id">
                  <span class="parc-glyph" aria-hidden="true">${fGlyph}</span>
                  <div class="min-w-0">
                    <h4 class="text-sm font-extrabold text-[var(--foreground)] leading-snug">${escapeHtml(zh ? item.zhName : item.name)}</h4>
                    <div class="text-[11.5px] text-[var(--muted-foreground)] truncate">${escapeHtml(zh ? item.zhFaction : item.faction)}</div>
                  </div>
                </div>
                <span class="status-pill${blurThis ? ' spoiler-pill is-blurred' : ''}"${blurThis ? ` data-reveal-spoiler="${escapeHtml(cardKey)}"` : ''}>
                  <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${accent};"></span>
                  ${escapeHtml(zh ? item.zhStatus : item.status)}
                </span>
              </div>
              ${railHtml}
              ${bioHtml}
              ${jumpsHtml ? `<div class="parc-footer">${jumpsHtml}</div>` : ''}
            </article>
          `;
        };

        const sections = [];
        if (pGroup === 'all' || pGroup === 'loyalist') {
          const list = loyalists.filter(matchesStatus);
          sections.push({
            title: ui('Loyalist Primarchs', '忠诚派基因原体'),
            count: list.length,
            html: list.map(p => renderPowerCard(p, 'primarch')).join('')
          });
        }
        if (pGroup === 'all' || pGroup === 'traitor') {
          const list = traitors.filter(matchesStatus);
          sections.push({
            title: ui('Traitor Primarchs', '叛乱派基因原体'),
            count: list.length,
            html: list.map(p => renderPowerCard(p, 'primarch')).join('')
          });
        }
        if (pGroup === 'all' || pGroup === 'movers') {
          const list = movers.filter(matchesStatus);
          sections.push({
            title: ui('Key Non-Primarch Movers', '非原体核心推手'),
            count: list.length,
            html: list.map(m => renderPowerCard(m, 'mover')).join('')
          });
        }

        const powerGroups = [
          { id: 'all', label: ui('All', '全部'), cnt: loyalists.length + traitors.length + movers.length },
          { id: 'loyalist', label: ui('Loyalist Primarchs', '忠诚原体'), cnt: loyalists.length },
          { id: 'traitor', label: ui('Traitor Primarchs', '叛乱原体'), cnt: traitors.length },
          { id: 'movers', label: ui('Non-Primarch Movers', '核心推手'), cnt: movers.length }
        ];
        const statusFilters = [
          { id: 'all', label: ui('All Statuses', '全部状态') },
          { id: 'active', label: ui('Active / Mystery', '活跃 / 谜团') },
          { id: 'daemon', label: ui('Daemon Ascendant', '升魔原体') },
          { id: 'missing', label: ui('Missing / Myth', '失踪 / 传说') },
          { id: 'dead', label: ui('Dead', '已陨落') }
        ];

        const mysteryGroups = [
          { key: 'active', label: ui('Active Setup', '正在推进'), items: mysteries.filter(m => m.statusKey === 'active') },
          { key: 'partial', label: ui('Partially Paid Off', '部分兑现'), items: mysteries.filter(m => m.statusKey === 'partial') },
          { key: 'stalled', label: ui('Stalled', '长期悬置'), items: mysteries.filter(m => m.statusKey !== 'active' && m.statusKey !== 'partial') }
        ].filter(g => g.items.length > 0);

        const renderMysteryCard = (my) => {
          const accent = getPowerStatusAccent(my.statusKey);
          const cardKey = 'mystery:' + my.id;
          const blurThis = !isRevealed(cardKey);
          return `
            <div class="mystery-card" style="--status-accent: ${accent};">
              <div class="space-y-2">
                <div class="flex flex-wrap items-start justify-between gap-2">
                  <h4 class="text-sm font-bold text-[var(--foreground)] leading-snug">${escapeHtml(zh ? my.zhTitle : my.title)}</h4>
                  <span class="status-pill">
                    <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${accent};"></span>
                    ${escapeHtml(zh ? my.zhStatus : my.status)}
                  </span>
                </div>
                <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(zh ? my.zhSummary : my.summary)}</p>
                <div class="spoiler-wrap${blurThis ? ' spoiler-shielded' : ''}">
                  <p class="spoiler-content text-xs text-[var(--foreground)] leading-relaxed p-2.5 rounded-lg bg-[var(--content)] border border-[var(--card-border)]">${escapeHtml(zh ? my.zhSpoilerNote : my.spoilerNote)}</p>
                  ${blurThis ? `
                    <button type="button" data-reveal-spoiler="${escapeHtml(cardKey)}" class="spoiler-overlay-btn">
                      <span class="spoiler-overlay-pill">👁 ${ui('Reveal twist detail', '点击查看线索剧透')}</span>
                    </button>
                  ` : ''}
                </div>
              </div>
              ${my.jump ? `
                <div class="pt-2 border-t border-[var(--card-border)]">
                  <button type="button" data-mystery-jump="${escapeHtml(my.id)}" class="shift-jump-btn ui-btn-secondary text-xs">
                    <span>${escapeHtml(zh ? my.jump.zhLabel : my.jump.label)}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              ` : ''}
            </div>
          `;
        };

        const mysteryGroupsHtml = mysteryGroups.map(g => `
          <div class="space-y-3 pt-2 border-t border-[var(--card-border)]">
            <div class="flex items-center justify-between gap-2">
              <h4 class="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">${escapeHtml(g.label)}</h4>
              <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${g.items.length}</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              ${g.items.map(renderMysteryCard).join('')}
            </div>
          </div>
        `).join('');

        bodyHtml = `
          ${buildHeresyStatusHtml()}
          <div class="ui-panel p-5 sm:p-6 space-y-5">
            <div class="space-y-3">
              <div class="space-y-1 prose-measure">
                <div class="ui-section-label">${ui('30K → M42 Power Matrix', '30K → M42 银河权力矩阵')}</div>
                <h3 class="text-base sm:text-lg font-bold text-[var(--foreground)]">${ui('Primarchs (30K Fates → M42 Status) & Key Galactic Movers', '基因原体（30K 结局 → M42 现况）与核心推手')}</h3>
              </div>
              <div class="shifts-filter-strip" role="tablist" aria-label="${ui('Filter power matrix group', '筛选权力矩阵阵营组')}">
                <div class="ui-seg-group shrink-0">
                  ${powerGroups.map(g => `
                    <button type="button" role="tab" aria-selected="${pGroup === g.id}" data-power-group="${g.id}" class="power-filter-btn ui-seg-btn shrink-0 px-3 ${pGroup === g.id ? 'is-active' : ''}">
                      <span>${escapeHtml(g.label)}</span>
                      <span class="ml-1.5 font-mono text-[11px] tabular-nums opacity-75">${g.cnt}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-1.5">
                ${statusFilters.map(sf => `
                  <button type="button" data-power-status="${sf.id}" aria-pressed="${pStatus === sf.id}" class="power-filter-btn px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer border transition-colors ${pStatus === sf.id ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--content)] text-[var(--muted-foreground)] border-[var(--card-border)] hover:text-[var(--foreground)]'}">
                    ${escapeHtml(sf.label)}
                  </button>
                `).join('')}
              </div>
              <div class="parc-legend" aria-label="${escapeHtml(ui('Era progression dot legend', '阶段节点图例'))}">
                <span class="parc-leg-item is-active"><span class="parc-leg-dot"></span>${ui('Active', '活跃')}</span>
                <span class="parc-leg-item is-turned"><span class="parc-leg-dot"></span>${ui('Turned / Changed', '转变 / 堕落')}</span>
                <span class="parc-leg-item is-daemon"><span class="parc-leg-dot">◆</span>${ui('Daemon / Warp', '升魔 / 亚空间')}</span>
                <span class="parc-leg-item is-stasis"><span class="parc-leg-dot"></span>${ui('Stasis / Sleep', '沉睡 / 静滞')}</span>
                <span class="parc-leg-item is-missing"><span class="parc-leg-dot">?</span>${ui('Missing / Myth', '失踪 / 传说')}</span>
                <span class="parc-leg-item is-dead"><span class="parc-leg-dot">×</span>${ui('Dead', '阵亡')}</span>
                <span class="parc-leg-hint">${ui('Hover any era dot for details', '悬停节点查看详情')}</span>
              </div>
            </div>

            ${sections.map(sec => `
              <div class="space-y-3 pt-2 border-t border-[var(--card-border)]">
                <div class="flex items-center justify-between gap-2">
                  <h4 class="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">${escapeHtml(sec.title)}</h4>
                  <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${sec.count}</span>
                </div>
                ${sec.count ? `<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">${sec.html}</div>`
                  : `<div class="py-4 text-center text-xs text-[var(--muted-foreground)]">${ui('No figures match the selected status filter.', '当前状态筛选下暂无匹配人物。')}</div>`}
              </div>
            `).join('')}
          </div>

          <div class="ui-panel p-5 sm:p-6 space-y-4">
            <div class="space-y-1 prose-measure">
              <div class="ui-section-label">${ui('Open Threads Ledger · M42', '未解悬念账本 · M42')}</div>
              <h3 class="text-base sm:text-lg font-bold text-[var(--foreground)]">${ui('Unresolved Mysteries Grouped by Status', '按状态分组的未解谜团与主线')}</h3>
              <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                ${ui('Big unanswered questions from recent books, grouped by whether GW is actively answering them.', '近期小说里留下的重大未解悬念，按 GW 是否正在推进解答分组。')}
              </p>
            </div>
            ${mysteryGroupsHtml}
          </div>
        `;
      } else if (mode === 'ip') {
        bodyHtml = `<div id="shifts-ip-host" class="space-y-6"></div>`;
      }

      root.innerHTML = headerHtml + subTabBarHtml + bodyHtml;

      if (mode === 'ip') {
        const ipHost = document.getElementById('shifts-ip-host');
        renderIpDirection(ipHost, {
          pacingModuleHtml: buildUnifiedPacingModuleHtml()
        });
        const collapseBtn = document.getElementById('pacing-collapse-toggle');
        const pacingBody = document.getElementById('edition-pacing-body');
        if (collapseBtn && pacingBody) {
          collapseBtn.addEventListener('click', () => {
            const nextOpen = pacingBody.hidden;
            pacingBody.hidden = !nextOpen;
            collapseBtn.setAttribute('aria-expanded', String(nextOpen));
            collapseBtn.textContent = nextOpen ? ui('Collapse ▴', '收起 ▴') : ui('Expand ▾', '展开 ▾');
          });
        }
        root.querySelectorAll('[data-pacing-filter]').forEach(btn => {
          btn.addEventListener('click', () => {
            const f = btn.dataset.pacingFilter || 'all';
            root.querySelectorAll('[data-pacing-filter]').forEach(b => {
              const isAct = b.dataset.pacingFilter === f;
              b.classList.toggle('is-active', isAct);
              b.setAttribute('aria-pressed', String(isAct));
            });
            root.querySelectorAll('#edition-pacing-body [data-pacing-group]').forEach(tr => {
              const grp = tr.dataset.pacingGroup;
              tr.classList.toggle('is-hidden-group', f !== 'all' && grp !== f);
            });
          });
        });
      }

      root.querySelectorAll('[data-goto-shifts-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetMode = btn.dataset.gotoShiftsMode;
          if (!targetMode) return;
          state.shiftsMode = targetMode;
          pushAppUrl({ tab: 'shifts', shiftsTab: targetMode });
          renderMajorShifts();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });

      const openFwBtn = document.getElementById('pacing-open-flywheel-btn');
      if (openFwBtn) {
        openFwBtn.addEventListener('click', () => {
          state.shiftsMode = 'ip';
          pushAppUrl({ tab: 'shifts', shiftsTab: 'ip' });
          renderMajorShifts();
          requestAnimationFrame(() => {
            const el = document.getElementById('edition-pacing-module') || document.getElementById('ip-flywheel-heading');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        });
      }

      // Wire Spoiler-Shield toggle
      const shieldBtn = document.getElementById('shifts-spoiler-btn');
      if (shieldBtn) {
        shieldBtn.addEventListener('click', () => {
          state.spoilerShield = !state.spoilerShield;
          if (state.spoilerShield) state.revealedSpoilers = new Set();
          try { localStorage.setItem('w40k_spoiler_shield', state.spoilerShield ? '1' : '0'); } catch (e) {}
          renderMajorShifts();
        });
      }

      // Wire per-card Spoiler reveal (in-place without scroll jump)
      root.querySelectorAll('[data-reveal-spoiler]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const key = btn.dataset.revealSpoiler;
          if (!key) return;
          if (!state.revealedSpoilers) state.revealedSpoilers = new Set();
          state.revealedSpoilers.add(key);
          const scrollY = window.scrollY;
          renderMajorShifts();
          window.scrollTo({ top: scrollY, behavior: 'auto' });
        });
      });

      // Wire 3-sub-tab pill toggle
      root.querySelectorAll('[data-shifts-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          const raw = btn.dataset.shiftsMode;
          const nextMode = (raw === 'canon' || raw === 'm42' || raw === 'ip') ? raw : 'chain';
          if (state.shiftsMode === nextMode) return;
          const restoreFocus = document.activeElement === btn;
          state.shiftsMode = nextMode;
          pushAppUrl({ tab: 'shifts', shiftsTab: nextMode });
          renderMajorShifts();
          if (restoreFocus) {
            const nextBtn = document.getElementById('shifts-mode-' + nextMode);
            if (nextBtn) nextBtn.focus();
          }
        });
      });

      // Wire Canon vs. Retcon filter bar
      root.querySelectorAll('[data-canon-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.shiftsCanonFilter = btn.dataset.canonFilter || 'all';
          renderMajorShifts();
        });
      });

      // Wire Mode 1 controls
      const dominoMap = Object.fromEntries(dominoChain.map(d => [d.id, d]));
      root.querySelectorAll('[data-domino-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const d = dominoMap[btn.dataset.dominoId];
          if (!d) return;
          const needsReset = state.shiftsCategory !== 'all' && !document.getElementById('shift-card-' + d.targetShiftId);
          if (needsReset) {
            state.shiftsCategory = 'all';
            renderMajorShifts();
          }
          requestAnimationFrame(() => {
            const targetEl = document.getElementById('shift-card-' + d.targetShiftId);
            if (targetEl) {
              if (d.openBridge) {
                const det = targetEl.querySelector('details.shift-bridge');
                if (det) det.open = true;
              }
              targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
              const cardBox = targetEl.querySelector('.shift-card') || targetEl;
              pulseElement(cardBox);
            }
            if (d.alsoPulseShiftId) {
              const extraEl = document.getElementById('shift-card-' + d.alsoPulseShiftId);
              if (extraEl) pulseElement(extraEl.querySelector('.shift-card') || extraEl);
            }
          });
        });
      });

      root.querySelectorAll('[data-shift-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.shiftsCategory = btn.dataset.shiftCat || 'all';
          renderMajorShifts();
        });
      });

      const shiftMap = Object.fromEntries(allShifts.map(s => [s.id, s]));
      root.querySelectorAll('[data-shift-jump]').forEach(btn => {
        btn.addEventListener('click', () => {
          const parts = (btn.dataset.shiftJump || '').split(':');
          const s = shiftMap[parts[0]];
          const j = s && s.jumps && s.jumps[Number(parts[1])];
          if (j) navigateFromShiftJump(j);
        });
      });

      root.querySelectorAll('[data-bridge-jump]').forEach(btn => {
        btn.addEventListener('click', () => {
          const parts = (btn.dataset.bridgeJump || '').split(':');
          const s = shiftMap[parts[0]];
          if (!s || !s.bridge) return;
          const tiers = [s.bridge.shortcut, s.bridge.coreArc, s.bridge.fullEra].filter(Boolean);
          const item = tiers[Number(parts[1])];
          if (item && item.jump) navigateFromShiftJump(item.jump);
        });
      });

      root.querySelectorAll('[data-bridge-map]').forEach(btn => {
        btn.addEventListener('click', () => {
          const s = shiftMap[btn.dataset.bridgeMap];
          if (s && s.bridge && s.bridge.mapJump && s.bridge.mapJump.jump) {
            navigateFromShiftJump(s.bridge.mapJump.jump);
          }
        });
      });

      // Wire Mode 2 controls
      root.querySelectorAll('[data-power-group]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.powerGroupFilter = btn.dataset.powerGroup || 'all';
          renderMajorShifts();
        });
      });
      root.querySelectorAll('[data-power-status]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.powerStatusFilter = btn.dataset.powerStatus || 'all';
          renderMajorShifts();
        });
      });

      const primarchMap = Object.fromEntries((pm.primarchs || []).map(p => [p.id, p]));
      const moverMap = Object.fromEntries((pm.movers || []).map(m => [m.id, m]));
      root.querySelectorAll('[data-power-jump]').forEach(btn => {
        btn.addEventListener('click', () => {
          const parts = (btn.dataset.powerJump || '').split(':');
          const rec = parts[0] === 'primarch' ? primarchMap[parts[1]] : moverMap[parts[1]];
          const j = rec && rec.jumps && rec.jumps[Number(parts[2])];
          if (j) navigateFromShiftJump(j);
        });
      });

      const mysteryMap = Object.fromEntries(mysteries.map(m => [m.id, m]));
      root.querySelectorAll('[data-mystery-jump]').forEach(btn => {
        btn.addEventListener('click', () => {
          const my = mysteryMap[btn.dataset.mysteryJump];
          if (my && my.jump) navigateFromShiftJump(my.jump);
        });
      });

      const retconMap = Object.fromEntries(retcons.map(r => [r.id, r]));
      root.querySelectorAll('[data-retcon-jump]').forEach(btn => {
        btn.addEventListener('click', () => {
          const rc = retconMap[btn.dataset.retconJump];
          if (rc && rc.jump) navigateFromShiftJump(rc.jump);
        });
      });

      root.querySelectorAll('[data-pacing-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bookId = btn.dataset.pacingBook;
          if (!bookId || !BOOK_MAP[bookId]) return;
          state.selectedId = bookId;
          state.pinnedOmniId = null;
          state.selectedFactionGuideId = null;
          state.selectedMapLocId = null;
          state.pathTargetId = null;
          resetDrawerKey();
          openDetailDrawer();
        });
      });
    }

function applyUrlState() {
      const rawHashFull = (window.location.hash || '').replace(/^#/, '').trim();
      const hqIdx = rawHashFull.indexOf('?');
      const rawHash = (hqIdx >= 0 ? rawHashFull.slice(0, hqIdx) : rawHashFull).trim();
      const hashQueryStr = hqIdx >= 0 ? rawHashFull.slice(hqIdx + 1) : '';
      const sp = new URLSearchParams(window.location.search || '');
      if (hashQueryStr) {
        const hsp = new URLSearchParams(hashQueryStr);
        hsp.forEach((v, k) => sp.set(k, v));
      }
      const viewParam = (sp.get('view') || '').toLowerCase();
      const hasTargetParam = Boolean((sp.get('target') || '').trim());
      const hasExplicitRoute = Boolean(viewParam || hasTargetParam || VALID_TABS.includes(rawHash));
      const tab = VIEW_PARAM_TO_TAB[viewParam] || (VALID_TABS.includes(rawHash) ? rawHash : (hasTargetParam ? 'graph' : 'start'));
      const faction = sp.get('faction') || '';
      const vibe = sp.get('vibe') || '';
      const pathId = sp.get('path') || '';
      const book = sp.get('book') || '';
      const omni = sp.get('omni') || '';
      const era = sp.get('era') || '';
      const world = sp.get('world') || '';
      const cleanInvalidParam = (keys) => {
        try {
          const cleanSp = new URLSearchParams(sp.toString());
          keys.forEach(k => cleanSp.delete(k));
          const cq = cleanSp.toString();
          history.replaceState(null, '', '#' + (rawHash || tab) + (cq ? '?' + cq : ''));
        } catch (e) {}
      };
      if (book && !BOOK_MAP[book]) {
        state.pathNotice = ui(`Unknown book "${book}" — cleared from URL.`, `未找到书目“${book}”，已清除无效参数。`);
        cleanInvalidParam(['book']);
      } else if (omni && !OMNI_MAP[omni]) {
        state.pathNotice = ui(`Unknown omnibus "${omni}" — cleared from URL.`, `未找到合集“${omni}”，已清除无效参数。`);
        cleanInvalidParam(['omni']);
      } else if (world && !GALAXY_LOC_MAP[world]) {
        state.pathNotice = ui(`Unknown world "${world}" — cleared from URL.`, `未找到星球“${world}”，已清除无效参数。`);
        cleanInvalidParam(['world']);
      } else if (faction && !FACTION_GUIDE_MAP[faction]) {
        state.pathNotice = ui(`Unknown faction "${faction}" — cleared from URL.`, `未找到阵营“${faction}”，已清除无效参数。`);
        cleanInvalidParam(['faction']);
      }
      const modeParam = (sp.get('mode') || '').toLowerCase();
      const shiftsTabParam = (sp.get('tab') || '').toLowerCase();
      const scopeParam = (sp.get('scope') || '').toLowerCase();
      const eraLower = era.toLowerCase();
      if (tab === 'graph' || tab === 'table' || tab === 'primer') {
        if (eraLower === '30k' || eraLower === '30k_prequel') {
          state.eraScope = '30k';
          state.subEra30k = 'all';
        } else if (eraLower === 'all') {
          state.eraScope = 'all';
          state.subEra30k = 'all';
        } else if (eraLower === '40k') {
          state.eraScope = '40k';
          state.subEra30k = 'all';
        } else if (era === 'era1' || era === 'era2') {
          state.eraScope = '30k';
          state.subEra30k = 'all';
        } else if (era === 'era3') {
          state.eraScope = '40k';
          state.subEra30k = 'all';
        } else if (era && ERA_MAP[era]) {
          state.eraScope = '40k';
          state.subEra30k = 'all';
        } else {
          state.eraScope = '40k';
          state.subEra30k = 'all';
        }
        syncEraSelectOptions();
      }
      const effectiveSearch = sp.toString() ? ('?' + sp.toString()) : '';
      const parsedPath = W40K_SLICER.parsePathUrlParams(effectiveSearch, rawHash ? ('#' + rawHash) : '', BOOKS);

      if (parsedPath && parsedPath.spoiler === 'safe') state.spoilerShield = true;
      else if (parsedPath && parsedPath.spoiler === 'full') state.spoilerShield = false;
      if (scopeParam === 'all') state.showParallelTracks = true;
      else if (scopeParam === 'core' || scopeParam === 'essential') state.showParallelTracks = false;

      if (tab === 'start' && !hasExplicitRoute) {
        state.startMode = 'vibe';
        state.startPick = 'detective-noir';
        state.startVibePick = 'detective-noir';
        state.startFactionPick = 'main-galaxy';
        state.startCat = 'imperium';
        state.startShowClassic = false;
        state.selectedId = null;
        state.pinnedOmniId = null;
        state.selectedFactionGuideId = null;
        state.pathTargetId = null;
        state.drawerOpen = false;
        switchTab('start', { fromHash: true });
        return;
      }
      if (tab === 'start') {
        const pParam = (sp.get('pick') || '').trim();
        const mParam = (sp.get('mode') || '').toLowerCase();
        const classicParam = sp.get('classic') === '1';
        const isExplicitFaction = mParam === 'faction' || classicParam || (Boolean(pParam) && mParam !== 'vibe');
        if (!isExplicitFaction) {
          const resolvedVibe = resolveStartVibe(pParam);
          state.startMode = 'vibe';
          state.startVibePick = resolvedVibe;
          state.startPick = resolvedVibe;
        } else {
          const resolved = resolveStartPick(pParam);
          state.startMode = 'faction';
          state.startShowClassic = classicParam || isClassicStartPick(resolved);
          state.startFactionPick = resolved;
          state.startPick = resolved;
          if (resolved !== 'main-galaxy') {
            state.startCat = getStartGroupForFaction(resolved);
          }
        }
        state.selectedId = null;
        state.pinnedOmniId = null;
        state.selectedFactionGuideId = null;
        state.pathTargetId = null;
        state.drawerOpen = false;
        switchTab('start', { fromHash: true });
        return;
      }

      const rawCoreParam = sp.get('core');
      const isAuthorsSub = tab === 'table' && (sp.get('sub') || '').toLowerCase() === 'authors';
      if (scopeParam === 'all' || scopeParam === 'core' || scopeParam === 'essential') {
        state.scopeMode = scopeParam;
        state.autoExpandedNotice = null;
      } else if (rawCoreParam === '0' && !isAuthorsSub) {
        state.scopeMode = 'all';
        state.autoExpandedNotice = null;
      } else if (rawCoreParam === '1' && !isAuthorsSub) {
        state.scopeMode = 'core';
      }

      if (parsedPath && parsedPath.invalidTarget) {
        state.pathTargetId = null;
        state.pathNotice = ui(
          `Unknown book target "${parsedPath.invalidTarget}" — cleared from URL.`,
          `未找到目标书目“${parsedPath.invalidTarget}”，已自动清除无效链接参数。`
        );
        try {
          const cleanSp = new URLSearchParams(sp.toString());
          cleanSp.delete('target');
          cleanSp.delete('depth');
          cleanSp.delete('ctx');
          cleanSp.delete('core');
          const cq = cleanSp.toString();
          const cleanHash = '#' + (rawHash || 'graph') + (cq ? '?' + cq : '');
          history.replaceState(null, '', cleanHash);
        } catch (e) {}
      } else if (parsedPath && parsedPath.targetId) {
        state.pathNotice = null;
        const pathTab = (tab === 'table' || tab === 'graph') ? tab : 'graph';
        openPathSlicer(parsedPath.targetId, {
          tab: pathTab,
          depth: parsedPath.depth,
          includeContext: parsedPath.includeContext,
          coreOnly: parsedPath.coreOnly,
          skipUrl: true,
          instant: true
        });
        return;
      } else {
        state.pathTargetId = null;
      }

      if (tab === 'tiers') {
        state.tierMode = modeParam === 'ranked' ? 'ranked' : 'tiers';
        const realmParam = (sp.get('realm') || '').toLowerCase();
        state.tierRealm = (realmParam === '40k' || realmParam === 'hh') ? realmParam : 'all';
        const erasParam = (sp.get('eras') || '').trim().toLowerCase();
        if (erasParam === 'none') {
          state.tier40kEras = new Set();
        } else if (erasParam) {
          const validSet = new Set(['era3', 'era4', 'era5', 'era6', 'era7']);
          const picked = erasParam.split(',').map(s => s.trim()).filter(id => validSet.has(id));
          state.tier40kEras = picked.length ? new Set(picked) : new Set(['era3', 'era4', 'era5', 'era6', 'era7']);
        } else {
          state.tier40kEras = new Set(['era3', 'era4', 'era5', 'era6', 'era7']);
        }
      }

      if (tab === 'shifts') {
        if (viewParam === 'ip-direction' || viewParam === 'ip' || shiftsTabParam === 'ip' || shiftsTabParam === 'ip-direction') {
          state.shiftsMode = 'ip';
        } else if (shiftsTabParam === 'chain' || shiftsTabParam === 'canon' || shiftsTabParam === 'm42') {
          state.shiftsMode = shiftsTabParam;
        } else {
          state.shiftsMode = modeParam === 'state' ? 'm42' : 'chain';
        }
      }

      if (tab === 'primer') {
        syncScopeBar();
        if (!faction) state.activeFactionGuideId = null;
        if (!pathId) state.activePathId = null;
        state.selectedFactionGuideId = null;
        state.activeVibeGlowId = null;
        state.selectedId = null;
        state.pinnedOmniId = null;
        state.focusedGraphId = null;
        state.drawerOpen = false;
        switchTab('primer', { fromHash: true });
        renderStartHereBanner(false);
        renderPrimerStarters();
        renderReadingPaths();
        updateStats();
        let elId = null;
        if (faction && FACTION_GUIDE_MAP[faction]) { state.factionGuideCategory = FACTION_GUIDE_MAP[faction].category || 'all'; state.factionGuideSearch = ''; renderPrimerStarters(); elId = 'guide-faction-' + faction; }
        else if (vibe && BOOK_MAP[vibe]) elId = 'guide-vibe-' + vibe;
        else if (pathId && READING_PATHS.some(p => p.id === pathId)) elId = 'guide-path-' + pathId;
        if (elId) {
          requestAnimationFrame(() => {
            const el = document.getElementById(elId);
            if (el) {
              el.scrollIntoView({ behavior: 'auto', block: 'center' });
              pulseElement(el);
            }
          });
        }
        return;
      }

      if (tab === 'graph' && (faction || vibe || pathId || book || omni || (era && ERA_MAP[era]))) {
        navigateToGraphSelection({ faction, vibe, path: pathId, book, omni, era: ERA_MAP[era] ? era : '', eraScope: state.eraScope, scope: scopeParam || undefined, skipUrl: true });
        return;
      }

      if (tab === 'table') {
        const subParam = (sp.get('sub') || '').toLowerCase();
        const authorParam = (sp.get('author') || '').trim();
        const filterAuthorParam = (sp.get('filterAuthor') || '').trim();
        const filterSeriesParam = (sp.get('filterSeries') || '').trim();
        const authorStatusParam = (sp.get('authorStatus') || '').toLowerCase();
        const coreParam = sp.get('core');
        const resolveAuthorBucket = (rawName) => {
          if (!rawName) return null;
          const allBuckets = new Set([VARIOUS_AUTHORS_BUCKET]);
          BOOKS.forEach(bk => parseBookAuthorBuckets(bk.author).forEach(n => allBuckets.add(n)));
          const lower = rawName.toLowerCase();
          return [...allBuckets].find(n => n.toLowerCase() === lower) || null;
        };
        if (authorParam) {
          const matched = resolveAuthorBucket(authorParam);
          if (matched) {
            state.tableSubTab = 'author';
            state.tableAuthorName = matched;
            state.selectedId = (book && BOOK_MAP[book]) ? book : null;
            state.drawerOpen = Boolean(state.selectedId);
            switchTab('table', { fromHash: true });
            renderStartHereBanner(false);
            updateAllViews();
            return;
          }
        }
        if (subParam === 'author-lanes' || subParam === 'lanes') {
          const tierParam = (sp.get('tier') || '').toLowerCase();
          state.tableSubTab = 'author-lanes';
          state.authorLaneTier = ['active', 'core_pillar', 'modern_regular', 'specialized_contributor', 'legacy'].includes(tierParam) ? tierParam : 'active';
          state.tableAuthorName = null;
          state.selectedId = null;
          state.drawerOpen = false;
          switchTab('table', { fromHash: true });
          renderStartHereBanner(false);
          updateAllViews();
          return;
        }
        if (subParam === 'authors') {
          state.tableSubTab = 'authors';
          state.tableAuthorName = null;
          state.authorStatusFilter = ['active', 'quiet', 'legacy', 'legacy_quiet'].includes(authorStatusParam) ? authorStatusParam : 'all';
          state.authorCoreOnly = coreParam === '1';
          state.selectedId = null;
          state.drawerOpen = false;
          switchTab('table', { fromHash: true });
          renderStartHereBanner(false);
          updateAllViews();
          return;
        }
        state.tableSubTab = 'books';
        state.tableAuthorFilter = resolveAuthorBucket(filterAuthorParam);
        state.tableAuthorFilterNotice = null;
        state.tableSeriesFilter = filterSeriesParam || null;
        if (state.tableSeriesFilter && !scopeParam) state.scopeMode = 'all';
      }

      if (tab === 'table' && (era || faction || book)) {
        state.era = (era && ERA_MAP[era]) ? era : 'all';
        syncEraSelectOptions();
        state.activeFactionGuideId = (faction && FACTION_GUIDE_MAP[faction]) ? faction : null;
        if (book && BOOK_MAP[book]) ensureBookVisibleForJump(book);
        else if (state.activeFactionGuideId) {
          state.scopeMode = 'all';
          state.autoExpandedNotice = { kind: 'faction', id: state.activeFactionGuideId, scope: 'all' };
        }
        state.selectedFactionGuideId = null;
        state.activeVibeGlowId = null;
        state.activePathId = null;
        state.selectedId = (book && BOOK_MAP[book]) ? book : null;
        state.pinnedOmniId = null;
        state.focusedGraphId = null;
        state.drawerOpen = Boolean(state.selectedId);
        switchTab('table', { fromHash: true });
        renderStartHereBanner(false);
        updateAllViews();
        return;
      }

      if (tab === 'map') {
        const segParam = (sp.get('seg') || '').toLowerCase();
        const tmodeParam = (sp.get('tmode') || '').toLowerCase();
        const locsParam = (sp.get('locs') || '').split(',').map(s => s.trim()).filter(id => Boolean(GALAXY_LOC_MAP[id]));
        state.activeFactionGuideId = null;
        state.selectedFactionGuideId = null;
        state.activeVibeGlowId = null;
        state.activePathId = null;
        state.selectedId = null;
        state.pinnedOmniId = null;
        state.focusedGraphId = null;
        if (locsParam.length > 1) {
          const uniq = Array.from(new Set(locsParam));
          state.selectedMapLocIds = uniq;
          state.selectedMapLocId = uniq[0];
          state.drawerOpen = false;
        } else if (world && GALAXY_LOC_MAP[world]) {
          state.selectedMapLocIds = [world];
          state.selectedMapLocId = world;
          state.drawerOpen = true;
        } else if (locsParam.length === 1) {
          state.selectedMapLocIds = [locsParam[0]];
          state.selectedMapLocId = locsParam[0];
          state.drawerOpen = true;
        } else {
          state.selectedMapLocIds = [];
          state.selectedMapLocId = null;
          state.drawerOpen = false;
        }
        const mapEraLower = (era || '').toLowerCase();
        state.mapTimelineEra = mapEraLower === 'all' ? 'all' : ((era && ERA_MAP[era]) ? era : 'era6');
        state.mapTimelineMode = tmodeParam === 'upto' ? 'upto' : 'only';
        state.mapSegmentum = (segParam && MAP_SEGMENTUM_MAP[segParam]) ? segParam : 'all';
        state.planetDrawerTab = 'overview';
        state.planetBackId = null;
        resetDrawerKey();
        switchTab('map', { fromHash: true });
        renderStartHereBanner(false);
        updateAllViews();
        if (state.mapSegmentum !== 'all') frameMapSegmentum(state.mapSegmentum);
        else if (state.selectedMapLocIds.length > 1) frameMapLocations(state.selectedMapLocIds, { maxZoom: 2.0 });
        return;
      }

      state.activeFactionGuideId = null;
      state.selectedFactionGuideId = null;
      state.activeVibeGlowId = null;
      state.activePathId = null;
      state.selectedId = null;
      state.pinnedOmniId = null;
      state.focusedGraphId = null;
      state.drawerOpen = false;
      switchTab(tab, { fromHash: true });
      renderStartHereBanner(true);
      updateAllViews();
    }

const FACTION_GUIDE_CATEGORIES = [
      { id: 'loyalist', label: 'Loyalist', zhLabel: '忠诚派' },
      { id: 'chaos', label: 'Chaos / Renegade', zhLabel: '混沌 / 叛军' },
      { id: 'imperium', label: 'Imperium', zhLabel: '帝国势力' },
      { id: 'xenos', label: 'Xenos', zhLabel: '异形' },
      { id: 'all', label: 'All', zhLabel: '全部' }
    ];

function getFilteredFactionGuides() {
      const q = (state.factionGuideSearch || '').trim().toLowerCase();
      const cat = state.factionGuideCategory || 'loyalist';
      return FACTION_GUIDES.filter(fg => {
        if (q) {
          const hay = [fg.name, fg.zhName, fg.vibe, fg.zhVibe, fg.tagline, fg.zhTagline, fg.id, fg.lowVolume ? 'low volume' : ''].join(' ').toLowerCase();
          return hay.includes(q);
        }
        return cat === 'all' || fg.category === cat;
      });
    }

function ensureFactionPickerToolbar(containerId, ctx) {
      const el = document.getElementById(containerId);
      if (!el) return;
      const inputId = ctx + '-fg-search';
      if (!el.dataset.mounted) {
        el.innerHTML = `
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Faction categories"></div>
            <div class="relative w-full sm:w-56 shrink-0">
              <input id="${inputId}" type="search" placeholder="" class="w-full px-3 py-1.5 rounded-lg text-xs bg-[var(--content)] text-[var(--foreground)] placeholder:text-[var(--placeholder)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]" />
            </div>
          </div>
        `;
        const inp = document.getElementById(inputId);
        if (inp) {
          inp.addEventListener('input', (ev) => {
            state.factionGuideSearch = ev.target.value;
            // Sync sibling search input without stealing focus from active input
            const otherId = ctx === 'graph' ? 'primer-fg-search' : 'graph-fg-search';
            const other = document.getElementById(otherId);
            if (other && other.value !== state.factionGuideSearch) other.value = state.factionGuideSearch;
            renderStartHereBanner(true);
            renderPrimerStarters();
          });
        }
        el.dataset.mounted = '1';
      }
      const tabRow = el.querySelector('[role="tablist"]');
      if (tabRow) {
        const activeCat = state.factionGuideCategory || 'loyalist';
        tabRow.innerHTML = FACTION_GUIDE_CATEGORIES.map(c => {
          const cnt = c.id === 'all' ? FACTION_GUIDES.length : FACTION_GUIDES.filter(f => f.category === c.id).length;
          const act = !state.factionGuideSearch.trim() && activeCat === c.id;
          return `
            <button type="button" role="tab" aria-selected="${act}" data-fg-cat="${c.id}"
              class="fg-cat-btn px-2.5 py-1 rounded-full text-xs cursor-pointer transition-colors ${act ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium border border-[var(--border)] hover:border-[var(--primary)]'}">
              <span>${escapeHtml(isZh() ? c.zhLabel : c.label)}</span>
              <span class="font-mono tabular-nums opacity-85 ml-1">${cnt}</span>
            </button>
          `;
        }).join('');
        tabRow.querySelectorAll('[data-fg-cat]').forEach(btn => {
          btn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            state.factionGuideCategory = btn.dataset.fgCat;
            state.factionGuideSearch = '';
            const gi = document.getElementById('graph-fg-search');
            const pi = document.getElementById('primer-fg-search');
            if (gi) gi.value = '';
            if (pi) pi.value = '';
            renderStartHereBanner(true);
            renderPrimerStarters();
            scheduleDrawConnections();
          });
        });
      }
      const inp = document.getElementById(inputId);
      if (inp) {
        inp.placeholder = isZh() ? '搜索34个阵营…' : 'Search 34 factions…';
        inp.setAttribute('aria-label', isZh() ? '搜索阵营' : 'Search factions');
        if (document.activeElement !== inp && inp.value !== (state.factionGuideSearch || '')) {
          inp.value = state.factionGuideSearch || '';
        }
      }
    }

function buildStarterCardsHtml(mode, ctx) {
      const isPrimer = ctx === 'primer';
      if (mode === 'faction') {
        const list = getFilteredFactionGuides();
        if (!list.length) {
          return `<div class="col-span-full py-6 text-center text-xs text-[var(--muted-foreground)]">${ui('No factions match your search.', '未找到匹配的阵营。')}</div>`;
        }
        return list.map(fg => {
          const tf = tFactionGuide(fg);
          const totalWorks = getFactionGuideBooks(fg).length;
          const omniCnt = fg.omniIds.length;
          const isSel = !isPrimer && state.selectedFactionGuideId === fg.id && state.drawerOpen && !state.selectedId && !state.pinnedOmniId;
          const isFilt = state.activeFactionGuideId === fg.id;
          const countText = omniCnt
            ? ui(`${totalWorks} works · ${omniCnt} omni`, `${totalWorks} 部 · ${omniCnt} 合集`)
            : ui(`${totalWorks} works`, `${totalWorks} 部`);
          const idAttr = isPrimer ? ` id="guide-faction-${escapeHtml(fg.id)}"` : '';
          const dataAttr = isPrimer ? `data-guide-faction="${escapeHtml(fg.id)}"` : `data-faction-guide="${escapeHtml(fg.id)}"`;
          return `
            <button type="button"${idAttr} ${dataAttr} data-faction="${escapeHtml(fg.id)}" aria-pressed="${isSel}" class="faction-card${isSel || isFilt ? ' is-active' : ''}">
              <div class="w-full space-y-1 min-w-0">
                <span class="inline-flex items-center gap-1.5 text-xs font-bold leading-tight w-full min-w-0">
                  <span class="faction-glyph-dot shrink-0" aria-hidden="true">${getFactionGlyph(fg.id)}</span>
                  <span class="truncate text-[var(--foreground)]">${escapeHtml(tf.name)}</span>
                </span>
                <span class="flex items-center gap-1.5 text-xs text-[var(--muted-foreground)] leading-tight w-full min-w-0">
                  <span class="truncate">${escapeHtml(tf.vibe)}</span>
                  ${fg.lowVolume ? `<span class="shrink-0 px-1.5 py-0.5 rounded text-[11px] font-semibold" style="background: color-mix(in srgb, var(--warning) 18%, transparent); color: var(--warning);">${ui('Low Vol', '稀少')}</span>` : ''}
                </span>
              </div>
              <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)] w-full flex items-center justify-between gap-1">
                <span class="truncate">${escapeHtml(countText)}</span>
                ${isFilt ? `<span class="shrink-0 font-sans font-semibold" style="color: var(--link);">${ui('Filtered', '已筛选')}</span>` : '<span class="shrink-0 opacity-70">→</span>'}
              </span>
            </button>
          `;
        }).join('');
      }
      return STARTER_VIBES.map(v => {
        const bk = BOOK_MAP[v.id];
        if (!bk) return '';
        const tv = tVibe(v);
        const cleanTitle = tBookTitle(bk, true);
        const idAttr = isPrimer ? ` id="guide-vibe-${escapeHtml(bk.id)}"` : '';
        const dataAttr = isPrimer ? `data-guide-vibe="${escapeHtml(bk.id)}"` : `data-starter-book="${escapeHtml(bk.id)}"`;
        return `
          <button type="button"${idAttr} ${dataAttr} class="mood-card">
            <span class="inline-flex items-center gap-1.5 text-xs font-bold leading-tight" style="color: ${v.color};">
              <span class="w-2 h-2 rounded-full shrink-0" style="background: ${v.color};"></span>
              ${escapeHtml(tv.vibe)}
            </span>
            <span class="text-xs font-semibold text-[var(--foreground)] leading-snug line-clamp-1 w-full">${escapeHtml(cleanTitle)}</span>
            <span class="text-xs text-[var(--muted-foreground)] leading-tight line-clamp-1 w-full">${escapeHtml(tv.hook)}</span>
          </button>
        `;
      }).join('');
    }

const START_PICK_ALIASES = {
      'main': 'main-galaxy',
      'galaxy': 'main-galaxy',
      'terra': 'inquisition',
      'custodes': 'custodes-terra',
      'terra-palace': 'custodes-terra',
      'tau': 'tau-empire',
      'guard': 'astra-militarum',
      'mechanicus': 'adeptus-mechanicus',
      'sisters': 'adepta-sororitas',
      'votann': 'leagues-of-votann'
    };

const START_ACCENTS = {};

const START_GROUPS = [
      {
        id: 'imperium',
        label: 'Imperium',
        subLabel: 'Humanity',
        zhLabel: '人类帝国',
        zhSubLabel: '人类阵营',
        ids: [
          'ultramarines', 'blood-angels', 'dark-angels', 'black-templars', 'space-wolves',
          'inquisition', 'custodes-terra', 'astra-militarum', 'adeptus-mechanicus', 'adepta-sororitas',
          'imperial-fists', 'crimson-fists', 'white-scars', 'raven-guard', 'salamanders',
          'iron-hands', 'imperial-knights', 'grey-knights', 'deathwatch', 'soul-drinkers'
        ]
      },
      {
        id: 'chaos',
        label: 'Chaos',
        subLabel: 'Traitors',
        zhLabel: '混沌势力',
        zhSubLabel: '恶魔与叛军',
        ids: [
          'death-guard', 'black-legion', 'night-lords', 'thousand-sons', 'world-eaters',
          'emperors-children', 'alpha-legion', 'red-corsairs', 'fabius-bile', 'iron-warriors',
          'word-bearers', 'sons-of-horus'
        ]
      },
      {
        id: 'xenos',
        label: 'Xenos',
        subLabel: 'Aliens',
        zhLabel: '异形势力',
        zhSubLabel: '外星种族',
        ids: [
          'necrons', 'orks', 'tyranids', 'aeldari', 'tau-empire',
          'drukhari', 'ynnari', 'genestealer-cults', 'leagues-of-votann'
        ]
      }
    ];

function getStartGroupForFaction(fid) {
      for (const g of START_GROUPS) {
        if (g.ids.includes(fid)) return g.id;
      }
      return 'imperium';
    }

function resolveStartPick(raw) {
      const clean = (raw || '').trim().toLowerCase();
      if (!clean) return 'main-galaxy';
      const mapped = START_PICK_ALIASES[clean] || clean;
      if (mapped === 'main-galaxy' || FACTION_GUIDE_MAP[mapped]) return mapped;
      return 'main-galaxy';
    }

const START_M42_PATHS = {
      'main-galaxy': {
        mode: 'arc',
        author: 'Guy Haley',
        bookIds: ['dark-imperium', 'plague-war', 'godblight'],
        formatLabel: '3-Book Trilogy',
        zhFormatLabel: '三部曲',
        statusM42: 'Roboute Guilliman has returned to lead the Indomitus Crusade across a galaxy split in two by the Great Rift.',
        zhStatusM42: '罗伯特·基里曼苏醒并率领不屈远征，试图挽救被大裂隙劈成两半的人类帝国。',
        statusSafe: 'A legendary Imperial commander returns to launch a galaxy-wide crusade right after the Great Rift opens.',
        zhStatusSafe: '大裂隙撕裂银河后，一位传奇帝国统帅回归并发起横跨星海的反攻远征。',
        pitch: 'The single cleanest front door into modern M42: introduces Guilliman, Primaris Space Marines, Mortarion’s Death Guard, and the Indomitus Crusade in one continuous trilogy.',
        zhPitch: '踏入现代 M42 剧情最直接的主线入口：一部完整三部曲讲清基里曼回归、原铸星际战士与瘟疫战争。',
        bookPitches: {
          'dark-imperium': ['Sets the entire modern M42 baseline: Guilliman’s return, Primaris Marines, and the Plague Wars erupting in Ultramar.', '确立现代 M42 全部基调：基里曼回归、原铸星际战士亮相与瘟疫战争爆发。'],
          'plague-war': ['Escalates the Ultramar front as faith, imperial politics, and Mortarion’s plague hosts collide head-on.', '极限星域战局升级，信仰、帝国政治与莫塔里安的瘟疫军团正面碰撞。'],
          'godblight': ['Brings the Indomitus opening trilogy to a galaxy-shaking climax between two demigod brothers.', '为不屈远征开篇三部曲画下震撼银河的兄弟决战高潮。']
        }
      },
      'ultramarines': {
        mode: 'arc',
        author: 'Guy Haley',
        bookIds: ['dark-imperium', 'plague-war', 'godblight'],
        formatLabel: '3-Book Trilogy',
        zhFormatLabel: '三部曲',
        statusM42: 'With Primarch Roboute Guilliman back at their head, the Ultramarines anchor the Indomitus Crusade and defend Ultramar from Nurgle’s Plague Wars.',
        zhStatusM42: '在原体基里曼亲率之下，极限战士成为不屈远征中流砥柱，在极限星域抵御纳垢瘟疫战争。',
        statusSafe: 'Ultramarines lead the Imperium’s massive M42 counter-offensive while defending their home realm from a creeping Chaos invasion.',
        zhStatusSafe: '极限战士引领帝国 M42 反攻大业，同时保卫家园星域抵御混沌入侵。',
        pitch: 'One continuous Guy Haley trilogy covering Ultramar, Guilliman, Primaris Space Marines, and the flagship M42 frontline.',
        zhPitch: '盖伊·哈利单人执笔的完整三部曲，一站式看懂极限星域、基里曼与现代 M42 主战线。',
        bookPitches: {
          'dark-imperium': ['Introduces Guilliman, the Primaris reinforcements, and the opening blow of the Plague Wars in Ultramar.', '介绍基里曼、原铸星际战士增援以及极限星域瘟疫战争的第一击。'],
          'plague-war': ['Ultramar’s defenders strain under Nurgle’s assault while Guilliman wrestles with the Emperor’s rising cult.', '极限星域在纳垢攻势下苦苦支撑，基里曼同时直面帝皇国教的剧烈冲突。'],
          'godblight': ['The decisive finale of the Plague Wars and the springboard for Ultramar’s ongoing M42 campaigns.', '瘟疫战争的决战终章，直接引出后续极限星域的现代战役。']
        }
      },
      'blood-angels': {
        mode: 'omnibus',
        author: 'Guy Haley',
        omniId: 'omni-lords-of-blood',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        statusM42: 'Commander Dante has been named Regent of Imperium Nihilus after surviving the Tyranid siege of Baal and the opening of the Great Rift.',
        zhStatusM42: '在巴尔惨烈血战与大裂隙爆发后，但丁战团长被任命为暗面帝国摄政，独撑半壁江山。',
        statusSafe: 'The Blood Angels face an existential swarm invasion on their desert homeworld right as the galaxy tears apart.',
        zhStatusSafe: '就在银河撕裂之际，圣血天使在赤红母星上迎来关乎存亡的虫群大军。',
        pitch: 'Buy 1 book and get the entire modern Blood Angels M42 saga — from Dante’s origins to the siege of Baal and the Primaris era.',
        zhPitch: '一本合集打包整个现代 M42 圣血天使主线：从但丁崛起、巴尔毁灭战一直读到原铸纪元。'
      },
      'inquisition': {
        mode: 'omnibus',
        author: 'Chris Wraight',
        omniId: 'omni-vaults-of-terra',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        statusM42: 'On Holy Terra itself, Inquisitor Erasmus Crowl uncovers a conspiracy tied to the failing Golden Throne as the Great Rift plunges Earth into darkness.',
        zhStatusM42: '在神圣泰拉本地，审判官伊拉斯谟·克劳尔在大裂隙笼罩地球之际，揭开直指黄金王座衰竭的惊天阴谋。',
        statusSafe: 'A street-level Terra Inquisitor pulls on a hidden conspiracy inside the Imperial Palace just as catastrophe strikes the galaxy.',
        zhStatusSafe: '一名扎根泰拉的审判官在银河剧变前夕，顺藤摸瓜挖出深藏皇宫的致命阴谋。',
        pitch: 'Chris Wraight’s complete 2026 omnibus collects all three Vaults of Terra novels plus companion stories — noir Inquisition mystery right at the M42 turning point.',
        zhPitch: '克里斯·赖特 2026 完整合集一次收录《泰拉宝库》三部曲与配套短篇，在 M42 转折点上演冷硬审判庭悬疑大戏。',
        nextByAuthor: {
          pick: 'custodes-terra',
          en: 'Next by Chris Wraight: Watchers of the Throne (parallel Terra storyline from the Custodes & High Lords POV) →',
          zh: '克里斯·赖特同作者续读：《王座守望者》（禁军与高领主视角的泰拉平行主线） →'
        }
      },
      'custodes-terra': {
        mode: 'arc',
        author: 'Chris Wraight',
        bookIds: ['emperors-legion', 'regents-shadow'],
        formatLabel: '2-Book Arc',
        zhFormatLabel: '2 部曲',
        statusM42: 'For the first time in 10,000 years, the Adeptus Custodes step beyond the Imperial Palace walls to defend Terra and enforce Guilliman’s reforms.',
        zhStatusM42: '万年来首次走出皇宫高墙的黄金禁军，在泰拉内乱与恶魔入侵中守护帝国心脏。',
        statusSafe: 'As the skies over Earth break open, the Emperor’s golden bodyguards are forced to leave the Palace and intervene in galactic war.',
        zhStatusSafe: '地球上空剧变爆发，帝皇的黄金亲卫被迫打破万年铁律，踏出皇宫介入银河战局。',
        pitch: 'Chris Wraight’s razor-sharp duology shows the exact moment the Great Rift hits Earth through Custodes, Sisters of Silence, and High Lords politics.',
        zhPitch: '克里斯·赖特紧凑双部曲，从禁军、寂静修女与泰拉权谋视角直击大裂隙降临地球的关键时刻。',
        bookPitches: {
          'emperors-legion': ['Chronicles the night the Great Rift strikes Holy Terra and the Custodes march to war again.', '直击大裂隙撕裂神圣泰拉之夜，见证黄金禁军万年后再赴战场。'],
          'regents-shadow': ['Follows the political coup on Terra as traditionalist High Lords move against the Indomitus reforms.', '紧接泰拉宫廷政变暗流，看禁军如何在不屈远征启程后稳住帝国中枢。']
        }
      },
      'dark-angels': {
        mode: 'arc',
        author: 'Mike Brooks',
        bookIds: ['lion-son-of-forest'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'Primarch Lion El’Jonson has awoken in Imperium Nihilus, forgiving repentant Fallen as the Risen and rallying fractured worlds.',
        zhStatusM42: '原体莱恩·艾尔庄森在暗面帝国苏醒，宽恕悔悟的堕落天使并重塑暗黑天使的命运。',
        statusSafe: 'An ancient, legendary knight awakens alone in a darkened half of the galaxy with only fragments of memory and a mission to protect the weak.',
        zhStatusSafe: '一位古老的传奇骑士在陷入黑暗的半片银河中独自苏醒，踏上守护弱者与寻找故人的旅程。',
        pitch: 'Zero prior Dark Angels homework required — Mike Brooks delivers the modern M42 return of Lion El’Jonson in one crisp standalone.',
        zhPitch: '零前置门槛——迈克·布鲁克斯用一本精彩单行本完整呈现狮王莱恩的现代 M42 归来。',
        bookPitches: {
          'lion-son-of-forest': ['A clean, self-contained M42 milestone: Lion El’Jonson wakes up in Imperium Nihilus and redefines his sons.', '干净利落的 M42 里程碑单行本：见证狮王在暗面帝国苏醒并重塑子嗣。']
        }
      },
      'death-guard': {
        mode: 'arc',
        author: 'Chris Wraight',
        bookIds: ['lords-of-silence', 'realm-of-silence'],
        formatLabel: '2-Book Arc',
        zhFormatLabel: '2 部曲',
        statusM42: 'Following the Fall of Cadia, Death Guard warbands carve out sprawling plague realms across Imperium Nihilus while Mortarion wars in Ultramar.',
        zhStatusM42: '卡迪亚陷落后，死亡守卫战团在暗面帝国开辟瘟疫领地，成为现代 M42 最具压迫感的混沌劲敌之一。',
        statusSafe: 'A patient, eerie Death Guard warband navigates the chaotic aftermath of the Great Rift aboard a living plague warship.',
        zhStatusSafe: '在大裂隙后的混乱星海间，一支诡谲而沉稳的瘟疫战团乘着活体战舰缓缓锁定猎物。',
        pitch: 'Chris Wraight’s direct two-book chronicle of Warlord Vorx — widely praised as the definitive modern Chaos Space Marine POV.',
        zhPitch: '克里斯·赖特执笔的沃克斯领主直系双部曲，被公认为现代 M42 混沌星际战士视角的巅峰之作。',
        bookPitches: {
          'lords-of-silence': ['Follows Warlord Vorx’s vectorium right after Cadia’s fall — hypnotic, unsettling, and zero prior lore needed.', '紧接卡迪亚陷落后的沃克斯战团故事——氛围诡秘入魂，零前置即可入坑。'],
          'realm-of-silence': ['Direct 2026 sequel continuing Vorx and Dragan’s struggle to hold and expand their M42 plague domain.', '2026 年正统续作，延续沃克斯与德拉甘在现代 M42 经营瘟疫领地的权力博弈。']
        }
      },
      'necrons': {
        mode: 'omnibus',
        author: 'Nate Crowley',
        omniId: 'omni-twice-dead-king',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        statusM42: 'Awakening tomb worlds expand the Pariah Nexus under the Silent King while fractured dynasties fight imperial crusades and their own ancient curses.',
        zhStatusM42: '苏醒的墓穴世界在寂静王率领下扩张贱民星域，而各大家族同时对抗帝国远征与自身古老诅咒。',
        statusSafe: 'An exiled Necron lord must save his crumbling dynasty from an oncoming Imperial crusade and a terrifying curse of flesh.',
        zhStatusSafe: '流亡的太空死灵领主必须面对逼近的帝国远征与吞噬理智的血肉诅咒，力挽家族狂澜。',
        pitch: 'Nate Crowley’s 2025 omnibus bundles Ruin, Reign, and 4 companion stories into one complete, emotionally unforgettable Necron saga.',
        zhPitch: '内特·克劳利 2025 合集一次打包《倾覆》《统治》与 4 篇配套故事，呈现震撼人心的现代死灵史诗。'
      },
      'orks': {
        mode: 'arc',
        author: 'Mike Brooks',
        bookIds: ['brutal-kunnin', 'da-big-dakka'],
        formatLabel: '2-Book Arc',
        zhFormatLabel: '2 部曲',
        statusM42: 'Empowered by the Great Rift’s endless war, Ork Waaaghs! smash into forge worlds and Drukhari arenas alike under rising warbosses.',
        zhStatusM42: '大裂隙带来的无休战火让绿皮 Waaagh! 空前壮大，从帝国铸造世界一路砸进暗灵族竞技场。',
        statusSafe: 'An ambitious, hilariously reckless Ork upstart loots his way across M42 warzones in a gloriously chaotic rise to power.',
        zhStatusSafe: '一名脑回路清奇又狂野爆笑的绿皮新星在 M42 战场一路抢掠，掀起停不下来的混乱狂潮。',
        pitch: 'Mike Brooks’s direct Ufthak Blackhawk M42 two-book arc — laugh-out-loud Ork mayhem with zero homework required.',
        zhPitch: '迈克·布鲁克斯执笔的乌夫萨克双部曲，从头笑到尾的现代 M42 绿皮爆爽入坑路线。',
        bookPitches: {
          'brutal-kunnin': ['Ufthak Blackhawk crashes an Adeptus Mechanicus forge world in the funniest modern 40K opener.', '乌夫萨克大闹机械修会铸造世界，现代 40K 最爆笑爽快的开局。'],
          'da-big-dakka': ['Direct sequel throwing Ufthak’s mob straight into the neon nightmare city of Commorragh.', '正统续作，把乌夫萨克帮派直接丢进暗灵族魔都科摩罗大闹天宫。']
        }
      },
      'black-templars': {
        mode: 'arc',
        author: 'Marc Collins',
        bookIds: ['helbrecht-knight-of-the-throne'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'High Marshal Helbrecht crosses the Rubicon Primaris and leads the Black Templars’ eternal crusades across the burning fronts of Era Indomitus.',
        zhStatusM42: '大元帅海尔布雷希特跨越原铸手术，率领黑色圣堂在不屈纪元的烽火前线永不停歇地圣战。',
        statusSafe: 'The Black Templars’ fanatical supreme commander embarks on a high-stakes pilgrimage to recover a sacred relic in M42.',
        zhStatusSafe: '黑色圣堂狂热的最高统帅在 M42 踏上一场孤注一掷的圣物夺回圣战。',
        pitch: 'Marc Collins’s standalone M42 character spotlight puts you straight inside the zealotry and chainsword fury of the modern Black Templars.',
        zhPitch: '马克·柯林斯的现代 M42 单行本，直接体验原铸时代黑色圣堂的极致狂热与链锯热血。',
        bookPitches: {
          'helbrecht-knight-of-the-throne': ['Follows High Marshal Helbrecht in Era Indomitus — pure Black Templars crusade energy in one self-contained read.', '聚焦原铸纪元的大元帅海尔布雷希特，一本独立成篇、战意拉满。']
        }
      },
      'space-wolves': {
        mode: 'omnibus',
        author: 'Chris Wraight',
        omniId: 'omni-legends-of-the-wolf',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        statusM42: 'Rebuilding after catastrophic wars on Fenris, the Space Wolves welcome Primaris Greyshields and strike out into the Great Rift.',
        zhStatusM42: '经历芬里斯浩劫后，太空野狼接纳原铸增援并再度挥斧杀入大裂隙战区。',
        statusSafe: 'A tight-knit pack of Space Wolves fights across three connected campaigns bridging the old era straight into M42.',
        zhStatusSafe: '一支羁绊深厚的太空野狼战群历经三场相连战役，无缝串联旧纪元与现代 M42。',
        pitch: 'Chris Wraight’s 2025 omnibus collects Blood of Asaheim, Stormcaller, and The Helwinter Gate — one unbroken saga carrying straight into Era Indomitus.',
        zhPitch: '克里斯·赖特 2025 完整合集收录《阿萨海姆之血》三部曲，一条连贯主线直接跨入现代 M42。'
      },
      'imperial-fists': {
        mode: 'arc',
        author: 'Andy Clark',
        bookIds: ['fist-of-the-imperium'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'Fortifying Holy Terra and the Indomitus frontlines, the Imperial Fists deploy Primaris strike forces to break entrenched rebellions.',
        zhStatusM42: '帝国之拳在固守神圣泰拉的同时，派遣原铸打击部队奔赴不屈远征前线镇压叛乱。',
        statusSafe: 'An Imperial Fists strike force lands on a vital hive world to crush a hidden uprising with unyielding siege discipline.',
        zhStatusSafe: '帝国之拳打击部队降临关键巢都世界，以钢铁般的纪律镇压潜伏叛乱。',
        pitch: 'Clean, modern M42 Primaris Imperial Fists standalone by Andy Clark — stoic siege warfare with zero baggage.',
        zhPitch: '安迪·克拉克执笔的现代 M42 原铸帝国之拳单行本，零门槛体验坚不可摧的钢铁意志。',
        bookPitches: {
          'fist-of-the-imperium': ['Modern M42 Imperial Fists in action against an escalating hive-world insurgency.', '现代 M42 帝国之拳正面迎战失控巢都起义的硬派实战。']
        }
      },
      'crimson-fists': {
        mode: 'arc',
        author: 'Steve Parker',
        bookIds: ['rynns-world'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        preRift: true,
        statusM42: 'Rebuilt by Guilliman’s Primaris reinforcements after surviving near-extinction, the Crimson Fists remain the Imperium’s ultimate underdog defenders.',
        zhStatusM42: '在濒临灭团的绝境中幸存并获基里曼原铸增援后，猩红之拳依然是帝国最顽强的孤军传奇。',
        statusSafe: 'When catastrophe wipes out almost the entire chapter overnight, a handful of Crimson Fists veterans fight to save their homeworld.',
        zhStatusSafe: '一夜之间几近全灭的猩红之拳残部，在焦土废墟中为保卫母星展开绝地反击。',
        pitch: 'The iconic single-author Crimson Fists novel — still canon, zero prerequisites, and unmatched last-stand tension.',
        zhPitch: '猩红之拳无可替代的单人经典之作——完全正史、零前置，孤城死守的张力拉满。',
        bookPitches: {
          'rynns-world': ['Pedro Kantor and his shattered chapter hold New Rynn City against an overwhelming Ork invasion.', '佩德罗·坎托率领残存战友在绿皮狂潮下死守新林恩城。']
        }
      },
      'soul-drinkers': {
        mode: 'omnibus',
        author: 'Ben Counter',
        omniId: 'omni-soul-drinkers-1',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        preRift: true,
        statusM42: 'Refounded with Primaris Marines in M42, the Soul Drinkers’ name still echoes from their legendary outlaw rebellion against Imperial corruption.',
        zhStatusM42: '尽管在 M42 获原铸重建，饮魂者最传奇的篇章依然是当年反抗帝国腐败却拒绝混沌的亡命史诗。',
        statusSafe: 'Branded renegades by the Imperium they bled for, a proud chapter refuses Chaos and fights on its own defiant terms.',
        zhStatusSafe: '被效忠的帝国斥为叛徒，却断然拒绝混沌——一支孤高战团走出自己的叛逆之路。',
        pitch: 'Ben Counter’s classic omnibus collects the first three Soul Drinkers novels in one unbroken renegade-loyalist arc.',
        zhPitch: '本·康特合集一次收录饮魂者前三部曲，完整呈现最独特的“反帝国不反帝皇”传奇。'
      },
      'white-scars': {
        mode: 'arc',
        author: 'Robbie MacNiven',
        bookIds: ['the-last-hunt'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'With Chogoris under relentless threat in the Era Indomitus, the White Scars strike at lightning speed across the Eastern Fringe.',
        zhStatusM42: '面对不屈纪元对巧高里斯的威胁，白色疤痕以闪电奇袭驰骋于东部星域战线。',
        statusSafe: 'A White Scars brotherhood races to defend a vital world from a relentless alien swarm with speed and cunning.',
        zhStatusSafe: '白色疤痕战团以极速与智谋迎战席卷而来的异形巨潮。',
        pitch: 'Robbie MacNiven’s modern M42 White Scars standalone — fast-paced jetbike warfare right as the Great Rift opens.',
        zhPitch: '罗比·麦克尼文执笔的现代 M42 白色疤痕单行本，大裂隙开启之际的极速奇袭战。',
        bookPitches: {
          'the-last-hunt': ['High-velocity M42 White Scars warfare against Tyranids with zero prior series baggage.', '零前置门槛的 M42 白色疤痕对抗泰伦虫族极速大战。']
        }
      },
      'raven-guard': {
        mode: 'arc',
        author: 'George Mann',
        bookIds: ['shrike'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'Led into the Era Indomitus by Chapter Master Kayvaan Shrike, the Raven Guard wage shadow wars behind enemy lines.',
        zhStatusM42: '在凯万·施莱克带领下，暗鸦守卫于不屈纪元深入敌后展开暗影游击战。',
        statusSafe: 'Follow the rise of the Raven Guard’s stealthiest commander through brutal guerrilla campaigns.',
        zhStatusSafe: '跟随暗鸦守卫最具传奇色彩的暗影统帅，亲历敌后特种作战的惊险征程。',
        pitch: 'George Mann’s standalone spotlight on Kayvaan Shrike — crisp, stealth-focused Space Marine fiction with no prerequisites.',
        zhPitch: '乔治·曼执笔的凯万·施莱克单行本，干净利落的暗影特种作战入坑作。',
        bookPitches: {
          'shrike': ['Tracks Kayvaan Shrike’s guerrilla tactics and leadership philosophy in one focused novel.', '一本读懂凯万·施莱克的暗影战术与暗鸦守卫战团精神。']
        }
      },
      'salamanders': {
        mode: 'omnibus',
        author: 'Nick Kyme',
        omniId: 'omni-lords-of-nocturne',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        preRift: true,
        statusM42: 'Reinforced by Primaris battle-brothers in M42, the Salamanders remain the rare Space Marines who put human lives above cold tactics.',
        zhStatusM42: '在 M42 获得原铸增援的火蜥蜴，依然是银河中罕见肯为凡人性命拼死相护的火焰工匠。',
        statusSafe: 'Follow the volcanic forge-warriors of Nocturne across their complete flagship trilogy and companion tales.',
        zhStatusSafe: '走进夜曲星的火山锻造战士，一口气读完火蜥蜴最经典的完整三部曲与短篇集。',
        pitch: 'Nick Kyme’s 2024 modern omnibus edition bundles the complete Tome of Fire trilogy plus 10 short stories in one volume.',
        zhPitch: '尼克·凯姆 2024 现代合集版一次打包《火焰之书》完整三部曲外加 10 篇短篇。'
      },
      'iron-hands': {
        mode: 'arc',
        author: 'Chris Wraight',
        bookIds: ['wrath-of-iron'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        preRift: true,
        statusM42: 'Cold, cybernetic, and ruthlessly logical, the Iron Hands wage unyielding wars of attrition across the darkest M42 fronts.',
        zhStatusM42: '冰冷、机械化且冷酷理性的钢铁之手，在现代 M42 最黑暗的前线执行毫不动摇的消耗战。',
        statusSafe: 'An Iron Hands strike force descends on a corrupted hive world where mercy is treated as a tactical flaw.',
        zhStatusSafe: '钢铁之手降临腐化巢都世界，将冷酷算学推向极致。',
        pitch: 'Chris Wraight’s acclaimed standalone captures the chilling essence of the Iron Hands better than any other single book.',
        zhPitch: '克里斯·赖特广受好评的单行本，一本书将钢铁之手的冰冷美学与震撼尺度刻画到极致。',
        bookPitches: {
          'wrath-of-iron': ['Unflinching, self-contained showcase of Iron Hands doctrine and industrial grimdark warfare.', '毫不留情的独立佳作，完美展现钢铁之手的冷酷教义。']
        }
      },
      'astra-militarum': {
        mode: 'arc',
        author: 'Justin D. Hill',
        bookIds: ['cadia-stands', 'cadian-honour', 'traitor-rock'],
        formatLabel: '3-Book Trilogy',
        zhFormatLabel: '三部曲',
        statusM42: 'Cadia broke before the Guard did — surviving Cadian regiments now fight across Era Indomitus carrying their shattered homeworld’s defiance.',
        zhStatusM42: '卡迪亚碎裂，但星界军永不屈服——幸存卡迪亚军团在不屈纪元各条战线延续不灭荣光。',
        statusSafe: 'Follow ordinary Cadian soldiers from the apocalyptic fall of their homeworld into the brutal campaigns of the new era.',
        zhStatusSafe: '追随卡迪亚凡人士兵从母星末日死战一路迈入全新纪元的残酷征程。',
        pitch: 'Justin D. Hill’s continuous Minka Lesk M42 trilogy takes you straight from Cadia’s fall into the modern Imperial Guard frontline.',
        zhPitch: '贾斯汀·D·希尔执笔的明卡·莱斯克三部曲，从卡迪亚陷落一路无缝衔接现代 M42 星界军前线。',
        bookPitches: {
          'cadia-stands': ['Witness the Fall of Cadia from the muddy boots of ordinary Imperial Guard defenders.', '从普通凡人士兵的视角亲历卡迪亚陷落的末日血战。'],
          'cadian-honour': ['Surviving Cadians fight to keep their identity alive in the chaotic aftermath of the Great Rift.', '幸存卡迪亚战士在大裂隙后的混乱战场中捍卫军团荣光。'],
          'traitor-rock': ['Minka Lesk’s regiment faces a brutal fortress assault in the Era Indomitus.', '明卡·莱斯克率部在不屈纪元向绝险要塞发起硬仗攻坚。']
        }
      },
      'adeptus-mechanicus': {
        mode: 'arc',
        author: 'Guy Haley',
        bookIds: ['cawl-great-work', 'genefather', 'archmagos'],
        formatLabel: '3-Book Trilogy',
        zhFormatLabel: '三部曲',
        statusM42: 'Archmagos Belisarius Cawl — creator of the Primaris Marines — hunts ancient Necron blackstone secrets to seal the Great Rift itself.',
        zhStatusM42: '原铸计划缔造者贝利撒留·考尔奔走于星海，追寻远古黑石秘辛以求修补大裂隙。',
        statusSafe: 'The Imperium’s most brilliant and controversial tech-priest embarks on daring expeditions into dead worlds and ancient alien tech.',
        zhStatusSafe: '帝国最具天才与争议的大贤者踏上深入死寂星球与远古异形科技的惊险远征。',
        pitch: 'Guy Haley’s continuous Belisarius Cawl M42 trilogy — essential modern Mechanicus lore that directly advances the main galactic plot.',
        zhPitch: '盖伊·哈利执笔的贝利撒留·考尔完整三部曲，既读懂现代机械修会，又直击银河主线推进。',
        bookPitches: {
          'cawl-great-work': ['Cawl leads an expedition to the ruined world of Sotha, blending ancient mysteries with witty Mechanicus banter.', '考尔率队探索毁灭的索萨星，兼具宏大秘辛与毒舌机油佬幽默。'],
          'genefather': ['Cawl’s grand scientific conclave collides with Chaos’s most infamous mad scientist, Fabius Bile.', '考尔的学术盛会撞上混沌最著名的疯狂科学家法比乌斯·拜尔。'],
          'archmagos': ['The 2025 continuation pushing Cawl’s blackstone crusade deeper into the M42 endgame.', '2025 年最新续作，将考尔的黑石远征推向更深层的 M42 主线。']
        }
      },
      'adepta-sororitas': {
        mode: 'arc',
        author: 'Jude Reid',
        bookIds: ['morvenn-vahl-spear-of-faith'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'Led by Abbess Sanctorum Morvenn Vahl — a High Lord of Terra — the Adepta Sororitas blaze across Era Indomitus in wars of living faith.',
        zhStatusM42: '在泰拉高领主、圣女大修女长莫雯·瓦尔率领下，战斗修女于不屈纪元燃起炽烈信仰圣火。',
        statusSafe: 'The supreme leader of the Sisters of Battle rides to break a terrifying siege in a blazing showcase of modern Sororitas warfare.',
        zhStatusSafe: '战斗修女最高领袖亲赴危城，在炽烈圣火与重甲冲锋中正面击碎强敌。',
        pitch: 'Jude Reid’s 2024 M42 standalone puts Morvenn Vahl front and center — zero prerequisites, maximum gothic grandeur.',
        zhPitch: '裘德·里德 2024 现代 M42 单行本，聚焦最高领袖莫雯·瓦尔，零门槛感受极致哥特震撼。',
        bookPitches: {
          'morvenn-vahl-spear-of-faith': ['High-stakes M42 siege warfare starring the Abbess Sanctorum in her Paragon Warsuit.', '大修女长驾驭圣范战甲出阵的高燃现代 M42 围城大战。']
        }
      },
      'imperial-knights': {
        mode: 'arc',
        author: 'Robert Rath',
        bookIds: ['assassinorum-kingmaker'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'Feudal Knight Houses hold vital warp routes across a fractured Imperium, balancing aristocratic politics with 40-foot war-walker duels.',
        zhStatusM42: '封建骑士家族驾驭巨型战争机甲守护破碎帝国的航道，在宫廷权谋与机甲决斗间维系荣耀。',
        statusSafe: 'An elite team of Imperial assassins infiltrates a proud Knight World’s royal tournament to prevent a civil war.',
        zhStatusSafe: '精锐帝国刺客潜入骑士世界的盛大皇家比武，试图在暗流涌动的宫廷中阻止内战。',
        pitch: 'Robert Rath’s wildly acclaimed M42 spy-thriller doubles as the single best introduction to Imperial Knight culture.',
        zhPitch: '罗伯特·拉斯口碑炸裂的 M42 谍战神作，同时也是了解帝国骑士贵族与机甲决斗的最佳入口。',
        bookPitches: {
          'assassinorum-kingmaker': ['Espionage, succession intrigue, and towering Knight duels in one razor-sharp standalone.', '谍战权谋、王位继承与巨甲决斗融为一炉的独立神作。']
        }
      },
      'grey-knights': {
        mode: 'arc',
        author: 'Aaron Dembski-Bowden',
        bookIds: ['emperors-gift'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        preRift: true,
        statusM42: 'With daemonic incursions surging through the Great Rift, the secretive silver-armored Grey Knights fight an endless shadow war.',
        zhStatusM42: '大裂隙引发恶魔入侵潮，绝密的白银恶魔猎人灰骑士在暗影中打响永无止境的驱魔之战。',
        statusSafe: 'A young Grey Knight psyker confronts both a terrifying daemonic invasion and the ruthless secrecy of the Imperium itself.',
        zhStatusSafe: '一名年轻灰骑士灵能者直面恐怖恶魔入侵与帝国最冷酷的保密铁律。',
        pitch: 'Aaron Dembski-Bowden’s standalone masterpiece remains the undisputed best entry into Grey Knights lore.',
        zhPitch: '亚伦·登布斯基-鲍登执笔的独立神作，至今仍是灰骑士入坑无可争议的第一选择。',
        bookPitches: {
          'emperors-gift': ['Combines cosmic daemon-hunting with the explosive clash between Grey Knights and Space Wolves.', '兼具震撼驱魔大战与灰骑士、太空野狼的激烈碰撞。']
        }
      },
      'deathwatch': {
        mode: 'arc',
        author: 'Ed. Christian Dunn',
        bookIds: ['deathwatch-xenos-hunters'],
        formatLabel: '1 Anthology',
        zhFormatLabel: '1 本短篇集',
        preRift: true,
        statusM42: 'Elite kill-teams drawn from rival Space Marine Chapters stand watch over alien-infested sectors across the fractured galaxy.',
        zhStatusM42: '由各战团精锐组成的黑甲死亡守望杀戮小队，在破碎银河各处执行高危异形猎杀任务。',
        statusSafe: 'Black-armored special-forces Space Marines from rival chapters must overcome distrust to hunt the galaxy’s deadliest aliens.',
        zhStatusSafe: '来自不同战团的黑甲特种战士被迫放下成见，深入绝境猎杀最致命的异形。',
        pitch: 'Our catalog’s cleanest entry into Deathwatch kill-team missions — compact self-contained alien-hunting ops.',
        zhPitch: '目录中最直接的死亡守望入坑选集，紧凑独立的异形猎杀特种任务。',
        bookPitches: {
          'deathwatch-xenos-hunters': ['Fast-moving kill-team missions showcasing how rival Space Marine chapters fight as one squad.', '节奏紧凑的杀戮小队任务，展现不同战团战士如何磨合成一体。']
        }
      },
      'black-legion': {
        mode: 'arc',
        author: 'Aaron Dembski-Bowden',
        bookIds: ['talon-of-horus', 'black-legion'],
        formatLabel: '2-Book Arc',
        zhFormatLabel: '2 部曲',
        preRift: true,
        statusM42: 'Abaddon the Despoiler shattered Cadia to open the Great Rift and now allies with Vashtorr the Arkifane to reshape the galaxy.',
        zhStatusM42: '掠夺者阿巴顿击碎卡迪亚撕开大裂隙，如今更与瓦什托尔联手重塑银河格局。',
        statusSafe: 'Witness how broken exiles inside the Eye of Terror forged the most feared Chaos Legion in the galaxy.',
        zhStatusSafe: '见证流亡恐惧之眼的败军残部如何重铸银河最令人生畏的混沌军团。',
        pitch: 'Aaron Dembski-Bowden’s definitive two-book arc — still canon and by far the best way to understand Abaddon and modern Chaos.',
        zhPitch: '亚伦·登布斯基-鲍登执笔的巅峰双部曲——正史必读，理解阿巴顿与现代混沌阵营的最佳起点。',
        bookPitches: {
          'talon-of-horus': ['Introduces Iskandar Khayon and the birth of the Black Legion inside the surreal Eye of Terror.', '通过伊斯坎达尔·卡扬的视角见证黑色军团在恐惧之眼中的诞生。'],
          'black-legion': ['Follows the Legion’s explosive breakout from the Eye in the First Black Crusade.', '紧接黑色军团冲破恐惧之眼、掀起第一次黑色远征的震撼篇章。']
        }
      },
      'night-lords': {
        mode: 'omnibus',
        author: 'Aaron Dembski-Bowden',
        omniId: 'omni-night-lords',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        preRift: true,
        statusM42: 'Fractured into pirate warbands stalking Imperium Nihilus, the Night Lords remain 40K’s sharpest dark-comedy villain POV.',
        zhStatusM42: '化整为零潜行于暗面帝国的午夜领主，至今仍是战锤 40K 最富人味的毒舌反派群像。',
        statusSafe: 'Follow a battered squad of bitter, darkly funny traitor Space Marines scraping by aboard a dying cruiser.',
        zhStatusSafe: '追随一支毒舌、悲情又冷酷的叛徒小队，在破旧巡洋舰上挣扎求生。',
        pitch: 'Widely ranked as one of the greatest omnibuses Black Library ever published — 3 novels + shorts by one author, zero homework needed.',
        zhPitch: '公认黑图书馆史上最佳合集之一——单作者完整三部曲加短篇，零门槛入坑神作。'
      },
      'iron-warriors': {
        mode: 'omnibus',
        author: 'Graham McNeill',
        omniId: 'omni-iron-warriors',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        preRift: true,
        statusM42: 'Bitter industrial siege-masters of the Iron Warriors continue grinding Imperial fortresses to dust across the Great Rift’s warzones.',
        zhStatusM42: '冷血的钢铁勇士攻城大师在大裂隙各条战线持续以重炮与算学碾碎帝国要塞。',
        statusSafe: 'An Iron Warriors warband descends on a mighty Imperial fortress world in an unrelenting industrial siege.',
        zhStatusSafe: '钢铁勇士军团逼近固若金汤的帝国要塞，展开令人窒息的工业级绞肉围城战。',
        pitch: 'Graham McNeill’s complete Honsou omnibus anchors the Iron Warriors with Storm of Iron and 7 connected follow-ups.',
        zhPitch: '格雷厄姆·麦克尼尔执笔的洪索完整合集，以《钢铁风暴》领衔收录全部连贯续篇。'
      },
      'world-eaters': {
        mode: 'arc',
        author: 'David Guymer',
        bookIds: ['angron-red-angel'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'Daemon Primarch Angron has returned to realspace in M42, carving bloody trails across Era Indomitus warzones.',
        zhStatusM42: '恶魔原体安格隆在 M42 重返现实宇宙，于不屈纪元战场掀起猩红狂潮。',
        statusSafe: 'As a terrifying crimson tide gathers in M42, rival World Eaters warbands converge on the return of their unstoppable primarch.',
        zhStatusSafe: '猩红狂潮在 M42 汇聚，各路吞世者战帮迎向不可阻挡的血神化身回归。',
        pitch: 'David Guymer’s modern M42 standalone brings the World Eaters’ current-era fury straight to the page.',
        zhPitch: '大卫·盖默执笔的现代 M42 单行本，直接感受吞世者军团在当代战场的狂暴血战。',
        bookPitches: {
          'angron-red-angel': ['Modern M42 World Eaters spotlight following the Legion’s shattering return under Angron.', '现代 M42 吞世者独立力作，直击安格隆回归后的血腥风暴。']
        }
      },
      'thousand-sons': {
        mode: 'omnibus',
        author: 'John French',
        omniId: 'omni-ahriman',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        preRift: true,
        statusM42: 'Magnus the Red rules a psychic empire from the Planet of the Sorcerers while exiled arch-sorcerer Ahriman hunts forbidden power in M42.',
        zhStatusM42: '马格努斯在巫师之星建立灵能国度，而流亡首席巫师阿里曼在 M42 继续追寻改写命运的禁忌力量。',
        statusSafe: 'An exiled sorcerer-lord schemes to undo an ancient curse that turned his entire Legion into armored dust.',
        zhStatusSafe: '流亡的千子巫师领主步步为营，企图逆转将整个军团化为尘埃的古老诅咒。',
        pitch: 'John French’s Ahriman omnibus bundles Exile, Sorcerer, and Unchanged into one gripping arcane saga that feeds directly into his M42 sequels.',
        zhPitch: '约翰·法兰奇的《阿里曼合集》收录前三部曲，直接衔接他在 M42 的最新续作。',
        nextByAuthor: {
          bookId: 'ahriman-eternal',
          en: 'Next by John French (M42): Ahriman: Eternal → Ahriman: Undying →',
          zh: '约翰·法兰奇同作者 M42 续作：《阿里曼：永恒》→《阿里曼：不死》 →'
        }
      },
      'emperors-children': {
        mode: 'arc',
        author: 'Jude Reid',
        bookIds: ['fulgrim-the-perfect-son'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'Daemon Primarch Fulgrim has stepped back onto the M42 stage, challenging his fractured Emperor’s Children champions in a deadly contest.',
        zhStatusM42: '恶魔原体福格瑞姆于 M42 再度登台，向四分五裂的帝皇之子冠军们抛出致命试炼。',
        statusSafe: 'Obsessive Chaos duellists and warlords vie for their returned Primarch’s favor on a besieged Imperial world.',
        zhStatusSafe: '痴迷完美的混沌剑术大师与军阀在被围攻的帝国世界上竞逐原体青睐。',
        pitch: 'Jude Reid’s 2025 M42 standalone brings Fulgrim and the modern Emperor’s Children into sharp focus with zero homework.',
        zhPitch: '裘德·里德 2025 现代 M42 单行本，零前置直击福格瑞姆与帝皇之子的华丽回归。',
        bookPitches: {
          'fulgrim-the-perfect-son': ['Flagship 2025 M42 Emperor’s Children novel spotlighting Fulgrim’s modern return.', '2025 旗舰级 M42 帝皇之子单行本，聚焦福格瑞姆的当代回归。']
        }
      },
      'fabius-bile': {
        mode: 'omnibus',
        author: 'Josh Reynolds',
        omniId: 'omni-fabius-bile',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        preRift: true,
        statusM42: 'Now clashing directly with Belisarius Cawl in M42 (Genefather), Fabius Bile remains Chaos’s most razor-witted atheist mad scientist.',
        zhStatusM42: '如今已在 M42 与考尔正面交锋（《基因之父》），法比乌斯·拜尔依然是混沌中最毒舌的无神论疯狂科学家。',
        statusSafe: 'A brilliant renegade geneticist strolls through the Eye of Terror refusing to bow to gods or daemons.',
        zhStatusSafe: '一名才华横溢的叛徒基因科学家漫步恐惧之眼，既不信神明也不向恶魔低头。',
        pitch: 'Josh Reynolds’s complete 3-novel omnibus is darkly hilarious, self-contained, and the ultimate setup for Bile’s M42 appearances.',
        zhPitch: '乔什·雷诺兹完整三部曲合集，冷嘲幽默又独立完整，是理解拜尔现代 M42 登场的完美基石。'
      },
      'alpha-legion': {
        mode: 'arc',
        author: 'Mike Brooks',
        bookIds: ['renegades-harrowmaster'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'Splintered into dozens of rival spy-cells across Era Indomitus, the Alpha Legion tests whether any warlord can unite the Hydra.',
        zhStatusM42: '在不屈纪元分裂为数十支互相算计的特工战帮，阿尔法军团正面临能否重聚九头蛇的权谋博弈。',
        statusSafe: 'A sharp Alpha Legion commander plays Imperial defenders and rival traitor cells against each other in a brilliant M42 heist-war.',
        zhStatusSafe: '精明的阿尔法军团指挥官在 M42 同时操弄帝国守军与敌对叛徒，上演烧脑谍战大戏。',
        pitch: 'Mike Brooks’s standalone M42 Alpha Legion thriller — clever, funny, and completely accessible to newcomers.',
        zhPitch: '迈克·布鲁克斯执笔的现代 M42 阿尔法军团烧脑单行本，机智过瘾、零门槛入坑。',
        bookPitches: {
          'renegades-harrowmaster': ['Modern M42 Alpha Legion spycraft, double-crosses, and warband politics in one crisp book.', '一本囊括现代 M42 阿尔法军团谍战、反水与战帮权谋的精彩单行本。']
        }
      },
      'word-bearers': {
        mode: 'omnibus',
        author: 'Anthony Reynolds',
        omniId: 'omni-word-bearers',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        preRift: true,
        statusM42: 'Fanatical Dark Apostles preach Chaos across Imperium Nihilus while pursuing sinister schemes against the Indomitus Crusade.',
        zhStatusM42: '狂热的黑暗使徒在暗面帝国散播混沌福音，暗中阻击不屈远征。',
        statusSafe: 'Step inside the ruthless dark theology and internal power struggles of a Word Bearers warhost.',
        zhStatusSafe: '深入怀言者军团冷酷的黑暗神学与步步惊心的内部权力斗争。',
        pitch: 'Anthony Reynolds’s complete 3-novel omnibus gives you the full, unvarnished Word Bearers villain experience in one purchase.',
        zhPitch: '安东尼·雷诺兹完整三部曲合集，一本读透怀言者狂信徒的黑暗史诗。'
      },
      'red-corsairs': {
        mode: 'arc',
        author: 'Mike Brooks',
        bookIds: ['huron-blackheart-maelstrom'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'From his pirate empire inside the Maelstrom, Huron Blackheart commands the largest non-Legion Chaos fleet in M42.',
        zhStatusM42: '盘踞大漩涡的休伦·黑心统领着现代 M42 规模最庞大的非军团混沌海盗帝国。',
        statusSafe: 'A charismatic space-pirate tyrant juggles mutinous lieutenants and rival raids inside a raging warp storm.',
        zhStatusSafe: '魅力十足的星际海盗暴君在狂暴大漩涡内周旋于各怀鬼胎的副官与敌对劫掠者之间。',
        pitch: 'Mike Brooks’s standalone M42 pirate-cartel thriller puts Huron Blackheart’s swagger and cunning front and center.',
        zhPitch: '迈克·布鲁克斯执笔的现代 M42 星际海盗枭雄单行本，尽显休伦·黑心的嚣张权谋。',
        bookPitches: {
          'huron-blackheart-maelstrom': ['Fast, punchy M42 Chaos pirate intrigue with zero prior reading required.', '节奏凌厉的现代 M42 混沌海盗权谋佳作，零前置即可畅读。']
        }
      },
      'sons-of-horus': {
        mode: 'arc',
        author: 'Dan Abnett',
        bookIds: ['horus-rising'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        origin30k: true,
        statusM42: 'The Sons of Horus belong to 30K — their fall sparked the Horus Heresy and eventually gave birth to M42’s Black Legion.',
        zhStatusM42: '荷鲁斯之子属于 30K 起源纪元——他们的堕落点燃了荷鲁斯之乱，并最终演化为 M42 的黑色军团。',
        statusSafe: 'Meet the galaxy’s brightest, proudest Space Marine Legion at the height of humanity’s golden crusade — right before everything cracks.',
        zhStatusSafe: '在人类大远征最辉煌的巅峰时刻，结识最耀眼的星际战士军团——就在一切裂变爆发前夜。',
        pitch: 'Because the Sons of Horus are a 30K Legion, Dan Abnett’s iconic Horus Rising is their one true front door.',
        zhPitch: '荷鲁斯之子为 30K 专属军团，丹·阿布内特的传奇开山作《荷鲁斯崛起》是唯一正统入口。',
        bookPitches: {
          'horus-rising': ['The legendary opener of the Horus Heresy — sharp character drama before the galaxy burns.', '荷鲁斯之乱的传奇开篇，在银河焚毁前夜展现扣人心弦的人物群像。']
        }
      },
      'tyranids': {
        mode: 'arc',
        author: 'Darius Hinks',
        bookIds: ['leviathan-hinks'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'Hive Fleet Leviathan has erupted into the galactic west, launching the catastrophic Fourth Tyrannic War of 10th Edition M42.',
        zhStatusM42: '利维坦虫巢舰队突袭银河西部，掀起现代 M42 第十版核心战线“第四次泰伦战争”。',
        statusSafe: 'An Ultramarines veteran force races to save an unsuspecting Imperial world as a massive Tyranid hive fleet blots out the sky.',
        zhStatusSafe: '当遮天蔽日的泰伦虫巢舰队降临，极限战士精锐部队必须在绝望虫潮中守住关键世界。',
        pitch: 'Darius Hinks’s official 10th Edition tie-in standalone drops you straight into the active Fourth Tyrannic War.',
        zhPitch: '达柳斯·辛克斯执笔的十版官方主线单行本，直接空降现代第四次泰伦战争前线。',
        bookPitches: {
          'leviathan-hinks': ['Direct M42 Fourth Tyrannic War survival horror — zero homework needed.', '直击 M42 第四次泰伦战争的末日求生硬仗，零前置入坑。']
        }
      },
      'aeldari': {
        mode: 'arc',
        author: 'Mike Brooks',
        bookIds: ['voidscarred'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'Navigating a galaxy torn open by the Great Rift, Craftworld Aeldari and Corsair fleets fight to outmaneuver Chaos and survive extinction.',
        zhStatusM42: '在大裂隙撕裂的银河中，方舟艾达与海盗舰队凭灵巧机动与预言在灭绝边缘周旋。',
        statusSafe: 'A daring band of Aeldari Corsairs plunges into high-stakes M42 void-raiding and faction intrigue.',
        zhStatusSafe: '大胆桀骜的艾达星际海盗在现代 M42 掀起高风险虚空劫掠与阵营博弈。',
        pitch: 'Mike Brooks’s 2025 standalone delivers sleek, modern M42 Aeldari action with zero multi-book baggage.',
        zhPitch: '迈克·布鲁克斯 2025 现代单行本，轻快犀利地呈现 M42 艾达星灵冒险，零前置门槛。',
        bookPitches: {
          'voidscarred': ['Fresh 2025 M42 Aeldari standalone packed with pirate swagger and sharp character work.', '2025 年最新 M42 艾达独立力作，兼具星际海盗洒脱与鲜活群像。']
        }
      },
      'ynnari': {
        mode: 'arc',
        author: 'Gav Thorpe',
        bookIds: ['ghost-warrior', 'wild-rider'],
        formatLabel: '2-Book Arc',
        zhFormatLabel: '2 部曲',
        statusM42: 'Born from the Gathering Storm, the Ynnari unite Craftworlders, Drukhari, and Harlequins in a desperate quest to awaken the God of the Dead.',
        zhStatusM42: '诞生于风暴聚集的死神军联合方舟、暗灵与丑角，孤注一掷试图唤醒死神打破诅咒。',
        statusSafe: 'A fragile alliance of rival Aeldari factions hunts ancient relics across the newly fractured galaxy.',
        zhStatusSafe: '昔日敌对的艾达各派结成脆弱同盟，在撕裂的银河中追寻古老圣物。',
        pitch: 'Gav Thorpe’s Rise of the Ynnari duology is the complete, self-contained M42 chronicle of the faction.',
        zhPitch: '加夫·索普执笔的《死神军崛起》双部曲，完整涵盖死神军的现代 M42 核心故事。',
        bookPitches: {
          'ghost-warrior': ['Introduces Yvraine, the Visarch, and the Ynnari’s perilous mission to a lost Craftworld.', '介绍伊芙蕾妮与死神军深入失落方舟世界的惊险启程。'],
          'wild-rider': ['Direct sequel diving into Saim-Hann and ancient Aeldari–Necron history.', '正统续作，深入赛姆汉方舟与远古艾达—死灵秘辛。']
        }
      },
      'drukhari': {
        mode: 'arc',
        author: 'Mike Brooks',
        bookIds: ['lelith-hesperax-queen-of-knives'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'Inside the twilight metropolis of Commorragh, Supreme Overlord Vect’s lethal politics collide with Ynnari plots and arena legends.',
        zhStatusM42: '在暮色魔都科摩罗中，霸主维克特的致命权谋与竞技场传奇人物激烈交锋。',
        statusSafe: 'The deadliest gladiator in the Dark City returns to Commorragh and walks straight into a deadly palace trap.',
        zhStatusSafe: '暗黑之城最致命的女角斗士重返科摩罗，一脚踏入步步杀机的宫廷陷阱。',
        pitch: 'Mike Brooks’s 2024 M42 standalone puts Drukhari blade-artistry and Commorragh intrigue into one razor-sharp read.',
        zhPitch: '迈克·布鲁克斯 2024 现代 M42 单行本，一本尽享暗灵族刀锋美学与科摩罗黑吃黑权谋。',
        bookPitches: {
          'lelith-hesperax-queen-of-knives': ['Lelith Hesperax returns to Commorragh in a fast, lethal M42 standalone.', '莉莉丝·赫斯佩拉克斯重返科摩罗的凌厉现代 M42 单行本。']
        }
      },
      'tau-empire': {
        mode: 'arc',
        author: 'Noah Van Nguyen',
        bookIds: ['elemental-council'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'Expanding into the Fifth Sphere across the Startide Nexus, the T’au Empire confronts Space Marine insurgents and grimdark realities.',
        zhStatusM42: '穿越星潮裂隙推进第五球体扩张的钛帝国，在边境正面遭遇星际战士与黑暗银河现实。',
        statusSafe: 'A five-caste T’au council must outthink a deadly guerrilla threat on a newly annexed Imperial world.',
        zhStatusSafe: '由五大种姓组成的钛族议会团队必须在刚接管的边境星球上智斗致命游击强敌。',
        pitch: 'Noah Van Nguyen’s acclaimed 2024 M42 standalone showcases every T’au caste at its sharpest — zero prior lore needed.',
        zhPitch: '诺亚·范·阮 2024 高分现代单行本，零门槛全面展现钛帝国五大种姓的智慧碰撞。',
        bookPitches: {
          'elemental-council': ['Smart, tense M42 counter-insurgency thriller widely praised as the best modern T’au novel.', '广受赞誉的现代 M42 钛帝国反游击智斗佳作。']
        }
      },
      'genestealer-cults': {
        mode: 'arc',
        author: 'Adrian Tchaikovsky',
        bookIds: ['day-of-ascension'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'Hidden beneath Imperial forge worlds and hives across M42, Genestealer Cults spark desperate worker uprisings to herald the Star Children.',
        zhStatusM42: '潜伏于帝国铸造世界与巢都底层的基因窃取者教派，在 M42 频频点燃底层起义暗火。',
        statusSafe: 'Oppressed factory workers on a brutal Mechanicus world plan a secret revolution — with a haunting alien twist.',
        zhStatusSafe: '在冷酷机械修会世界饱受压迫的底层工人秘密筹划起义，却藏着令人脊背发凉的异形真相。',
        pitch: 'Hugo-winner Adrian Tchaikovsky’s tight, empathetic M42 standalone is one of Black Library’s best single-book intros.',
        zhPitch: '雨果奖得主阿德里安·柴可夫斯基执笔的 M42 独立神作，共情与寒意拉满的绝佳单本入口。',
        bookPitches: {
          'day-of-ascension': ['Class-war suspense meets cosmic horror on a grimdark Mechanicus forge world.', '阶级起义悬疑与宇宙级寒意在铸造世界激烈碰撞。']
        }
      },
      'leagues-of-votann': {
        mode: 'arc',
        author: 'Gav Thorpe',
        bookIds: ['the-high-kahls-oath'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        statusM42: 'Emerging from the volatile Galactic Core as the Great Rift destabilizes their Ancestor Cores, the Kin strike lucrative deals and fierce grudges.',
        zhStatusM42: '随着大裂隙动摇银河核心的先祖核心，沃坦联盟的族人走出星核，在星海展开契约远征。',
        statusSafe: 'A newly minted Kin commander leads her crew on a high-stakes salvage expedition into a lethal cosmic frontier.',
        zhStatusSafe: '新任族人指挥官率领船员驶入危机四伏的深空边疆，执行一单高风险打捞契约。',
        pitch: 'Gav Thorpe’s 2024 debut novel is the first-ever Leagues of Votann book — zero homework and pure frontier grit.',
        zhPitch: '加夫·索普 2024 首部沃坦联盟官方长篇小说——零前置、硬朗边疆科幻风味十足。',
        bookPitches: {
          'the-high-kahls-oath': ['The official M42 introduction to Kin culture, Ironkin companions, and high-stakes core salvage.', '官方 M42 沃坦联盟入门首作，带你认识族人文化与铁人同伴。']
        }
      }
    };

const START_VIBE_ORDER = [
      'detective-noir',
      'dark-comedy',
      'immortal-rivalry',
      'villain-pov',
      'boots-on-ground',
      'arthurian-myth',
      'last-stand',
      'existential-tragedy',
      'cosmic-horror',
      'mad-scientist',
      'star-odyssey',
      'trench-dread',
      'political-scifi',
      'underdog-rebellion'
    ];

const START_VIBE_ALIASES = {
      'xenos': 'detective-noir',
      'detective': 'detective-noir',
      'noir': 'detective-noir',
      'for-the-emperor': 'dark-comedy',
      'comedy': 'dark-comedy',
      'satire': 'dark-comedy',
      'infinite-and-divine': 'immortal-rivalry',
      'rivalry': 'immortal-rivalry',
      'alien-feud': 'immortal-rivalry',
      'soul-hunter': 'villain-pov',
      'villain': 'villain-pov',
      'chaos': 'villain-pov',
      'first-and-only': 'boots-on-ground',
      'military': 'boots-on-ground',
      'war': 'boots-on-ground',
      'lone-hero': 'arthurian-myth',
      'hero': 'arthurian-myth',
      'tragedy': 'existential-tragedy',
      'epic-tragedy': 'horus-rising',
      'horror': 'cosmic-horror',
      'fire-caste': 'cosmic-horror',
      'fabius-bile': 'mad-scientist',
      'forges-of-mars': 'star-odyssey',
      'odyssey': 'star-odyssey',
      'dead-men-walking': 'trench-dread',
      'krieg': 'trench-dread',
      'elemental-council': 'political-scifi',
      'tau': 'political-scifi',
      'day-of-ascension': 'underdog-rebellion',
      'rebellion': 'underdog-rebellion'
    };

const START_VIBE_PATHS = {
      'detective-noir': {
        id: 'detective-noir',
        label: 'Grimdark Detective Noir',
        zhLabel: '冷硬侦探与审判庭阴谋',
        accent: '#D97706',
        eraPill: 'Classic 40k',
        zhEraPill: '经典 40K',
        mode: 'omnibus',
        author: 'Dan Abnett',
        omniId: 'omni-eisenhorn',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        feelsLike: 'Blade Runner × True Detective',
        zhFeelsLike: '《银翼杀手》×《真探》',
        tone: 'Noir mystery · Slow burn',
        zhTone: '黑色悬疑 · 慢热入魂',
        statusM42: 'Rain-slicked hive cities, hidden cults, and morally gray detectives peeling back conspiracies across Imperial worlds.',
        zhStatusM42: '雨夜巢都、秘密邪教与亦正亦邪的调查官，层层剥开横跨星球的惊天阴谋。',
        statusSafe: 'A sharp Imperial investigator chases a seemingly routine case that spirals across alien ruins and corrupt nobles.',
        zhStatusSafe: '一名敏锐的帝国调查官追查例行案件，却一步步卷入跨越异形遗迹与腐败贵族的漩涡。',
        pitch: 'Dan Abnett’s complete Eisenhorn omnibus is the gold-standard 40K onboarding read — noir mystery, razor-sharp pacing, zero homework.',
        zhPitch: '丹·阿布内特《艾森霍恩完整合集》是战锤 40K 公认的黄金入坑作——冷硬悬疑、节奏利落、零前置门槛。',
        altNote: {
          mode: 'faction',
          pick: 'inquisition',
          en: 'Prefer modern M42 noir on Holy Terra? See Vaults of Terra (Chris Wraight) →',
          zh: '想看发生在神圣泰拉的现代 M42 悬疑？查看《泰拉宝库》（克里斯·赖特） →'
        }
      },
      'dark-comedy': {
        id: 'dark-comedy',
        label: 'Dark Comedy & Satire',
        zhLabel: '黑色幽默与辛辣讽刺',
        accent: '#EAB308',
        eraPill: 'Classic 40k',
        zhEraPill: '经典 40K',
        mode: 'omnibus',
        author: 'Sandy Mitchell',
        omniId: 'omni-cain-hero',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        feelsLike: 'Blackadder × Catch-22 in space',
        zhFeelsLike: '《黑爵士》×《第22条军规》',
        tone: 'Sharp satire · Breezy fun',
        zhTone: '辛辣讽刺 · 轻松上头',
        statusM42: 'A charming, self-declared coward desperate to stay out of danger keeps accidentally stumbling into galaxy-sized heroism.',
        zhStatusM42: '一心只想保命摸鱼的迷人胆小鬼，偏偏阴差阳错屡屡立下震动银河的不世奇功。',
        statusSafe: 'Imperial propaganda paints Commissar Ciaphas Cain as a fearless saint — his private memoirs tell a much funnier story.',
        zhStatusSafe: '帝国宣传将政委凯恩塑造成无畏圣徒——而他私下的回忆录却爆笑得完全不是一回事。',
        pitch: 'Sandy Mitchell’s first Ciaphas Cain omnibus bundles 3 hilarious novels and 3 shorts — the lightest, easiest way to fall in love with 40K.',
        zhPitch: '桑迪·米切尔首部《西亚法斯·凯恩合集》收录 3 部爆笑长篇与 3 篇短篇，最轻松上头的战锤入坑体验。'
      },
      'immortal-rivalry': {
        id: 'immortal-rivalry',
        label: 'Petty Immortal Rivalry',
        zhLabel: '万年冤家与古老讽刺',
        accent: '#10B981',
        eraPill: 'Classic 40k',
        zhEraPill: '经典 40K',
        mode: 'arc',
        author: 'Robert Rath',
        bookIds: ['infinite-and-divine'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        feelsLike: 'Museum heist × Ancient cosmic comedy',
        zhFeelsLike: '博物馆窃宝 × 远古宇宙喜剧',
        tone: 'Witty · Oddly poignant',
        zhTone: '机智幽默 · 余韵悠长',
        statusM42: 'Two petty, immortal Necron aristocrats turn ten thousand years of galactic history into the funniest prank war in sci-fi.',
        zhStatusM42: '两位小气又永恒的太空死灵贵族，硬是把一万年银河史打成了科幻史上最爆笑的宿敌恶作剧。',
        statusSafe: 'A cosmic museum archivist and a grumpy chronomancer spend millennia ruining each other’s schemes over one hidden relic.',
        zhStatusSafe: '宇宙级收藏馆长与暴躁时空术士围绕一件神秘圣物互相拆台数千年，窗外文明起落如尘。',
        pitch: 'Widely hailed as one of Black Library’s sharpest standalones — witty, deeply human despite robotic leads, and completely self-contained.',
        zhPitch: '公认黑图书馆最惊艳的独立神作之一——妙趣横生、虽为金属主角却极具人性温度，完全独立成篇。',
        bookPitches: {
          'infinite-and-divine': ['Trazyn the Infinite vs. Orikan the Diviner across ten millennia of thefts, trials, and absurdly petty escalation.', '无尽者塔拉辛与占星者奥瑞坎跨越一万年的偷窃、审判与离谱升级恶作剧大战。']
        }
      },
      'villain-pov': {
        id: 'villain-pov',
        label: 'Villain POV',
        zhLabel: '反派视角与亡徒情谊',
        accent: '#7C3AED',
        eraPill: 'Classic 40k',
        zhEraPill: '经典 40K',
        mode: 'omnibus',
        author: 'Aaron Dembski-Bowden',
        omniId: 'omni-night-lords',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        feelsLike: 'The Sopranos × Rogue pirate thriller',
        zhFeelsLike: '《黑道家族》× 亡命海盗惊悚',
        tone: 'Dark wit · Reluctant brotherhood',
        zhTone: '毒舌冷幽默 · 残缺情谊',
        statusM42: 'Ride shotgun with bitter, darkly funny traitor Space Marines scraping by aboard a broken cruiser on the losing side of a brutal galaxy.',
        zhStatusM42: '跟着黑暗宇宙中注定败北的毒舌叛徒小队同行——不知不觉竟替这群怪物揪起心来。',
        statusSafe: 'A fractured squad of Night Lords raiders struggles to stay loyal to each other while preying on a merciless Imperium.',
        zhStatusSafe: '一支残破的午夜领主劫掠小队在冷酷帝国的追猎下挣扎求生，彼此毒舌却生死相托。',
        pitch: 'Aaron Dembski-Bowden’s complete trilogy + shorts is widely ranked the best Chaos omnibus ever published — villains you genuinely care about.',
        zhPitch: '亚伦·登布斯基-鲍登完整三部曲加短篇，公认史上最佳混沌合集——让你真正牵挂反派命运的神作。'
      },
      'boots-on-ground': {
        id: 'boots-on-ground',
        label: 'Boots-on-the-Ground War',
        zhLabel: '铁血步兵与凡人战争',
        accent: '#64748B',
        eraPill: 'Classic 40k',
        zhEraPill: '经典 40K',
        mode: 'omnibus',
        author: 'Dan Abnett',
        omniId: 'omni-gaunts-founding',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        feelsLike: 'Band of Brothers in space',
        zhFeelsLike: '太空版《兄弟连》',
        tone: 'Muddy grit · Found family',
        zhTone: '泥泞硬核 · 战友羁绊',
        statusM42: 'No superhuman power armor — just muddy boots, flashlights, hard loyalty, and ordinary soldiers staring down unimaginable war.',
        zhStatusM42: '没有超人动力甲——只有泥泞军靴、激光手电与钢铁情谊，看凡人士兵直面难以想象的宏大战场。',
        statusSafe: 'Commissar Ibram Gaunt leads the orphaned Tanith First-and-Only regiment through desperate sieges across the Sabbat Worlds.',
        zhStatusSafe: '政委冈特率领痛失故土的塔尼斯第一团，在萨巴特星域的残酷围城战中杀出血路。',
        pitch: 'Collects First and Only, Ghostmaker, and Necropolis — iconic military sci-fi that turns 40K into visceral human drama.',
        zhPitch: '收录《第一且唯一》《造鬼者》与《死灵之城》——把战锤化作震撼凡人战争群像的经典开篇。'
      },
      'arthurian-myth': {
        id: 'arthurian-myth',
        label: 'Arthurian Myth / Lone Hero',
        zhLabel: '亚瑟王神话与孤胆王者',
        accent: '#15803D',
        eraPill: 'M42',
        zhEraPill: 'M42',
        mode: 'arc',
        author: 'Mike Brooks',
        bookIds: ['lion-son-of-forest'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        feelsLike: 'Arthurian knight waking in a dark future',
        zhFeelsLike: '亚瑟王骑士于黑暗未来苏醒',
        tone: 'Mythic · Quiet redemption',
        zhTone: '神话质感 · 沉静救赎',
        statusM42: 'Primarch Lion El’Jonson awakens alone in Imperium Nihilus, wrestling with age, regret, and a fractured galaxy that forgot mercy.',
        zhStatusM42: '原体莱恩·艾尔庄森在暗面帝国独自苏醒，直面岁月、悔恨与遗忘怜悯的破碎银河。',
        statusSafe: 'An ancient, wandering knight wakes into a broken future with only fragments of memory and a quiet vow to protect the weak.',
        zhStatusSafe: '一位古老的游荡骑士踏入支离破碎的未来，带着残缺记忆重拾守护弱者的沉静誓言。',
        pitch: 'One crisp, deeply moving M42 standalone with zero prerequisites — epic myth stripped down to character, duty, and forgiveness.',
        zhPitch: '零前置门槛的 M42 独立力作——剥离繁琐设定，只留厚重神话感、责任与宽恕。',
        bookPitches: {
          'lion-son-of-forest': ['A solitary legend steps out of myth to gather scattered sons across the darkened half of the galaxy.', '孤身传奇自神话中苏醒，在陷入黑暗的半片银河里重新凝聚失散子嗣。']
        }
      },
      'last-stand': {
        id: 'last-stand',
        label: 'Desperate Last Stand',
        zhLabel: '绝境死守与悲壮史诗',
        accent: '#DC2626',
        eraPill: 'M42',
        zhEraPill: 'M42',
        mode: 'omnibus',
        author: 'Guy Haley',
        omniId: 'omni-lords-of-blood',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        feelsLike: '300 × Operatic gothic siege',
        zhFeelsLike: '《斯巴达300》× 歌剧式哥特围城',
        tone: 'High stakes · Heroic sorrow',
        zhTone: '生死一线 · 悲壮史诗',
        statusM42: 'Exhausted angelic warriors face an overwhelming hive fleet on their red desert homeworld as the galaxy splits apart.',
        zhStatusM42: '疲惫的黄金天使军团在赤红荒漠母星上迎战蔽日虫群，恰逢银河裂变前夕的绝境血战。',
        statusSafe: 'Follow Commander Dante and the Blood Angels from humble trials to the most desperate defensive siege in their history.',
        zhStatusSafe: '跟随但丁战团长与圣血天使，从最初试炼一路走向战团史上最绝望的母星保卫战。',
        pitch: 'Guy Haley’s 5-work omnibus collects Dante, The Devastation of Baal, and Darkness in the Blood — peak modern 40K siege spectacle.',
        zhPitch: '盖伊·哈利 5 篇合集打包《但丁》《巴尔毁灭战》与《血中暗影》，现代 40K 最燃绝境围城史诗。'
      },
      'existential-tragedy': {
        id: 'existential-tragedy',
        label: 'Existential Sci-Fi Tragedy',
        zhLabel: '存在主义科幻悲剧',
        accent: '#06B6D4',
        eraPill: 'Classic 40k',
        zhEraPill: '经典 40K',
        mode: 'omnibus',
        author: 'Nate Crowley',
        omniId: 'omni-twice-dead-king',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        feelsLike: 'Dying dynasty × Haunted cosmic horror',
        zhFeelsLike: '没落王朝 × 幽邃宇宙寒意',
        tone: 'Poignant · Unforgettable dread',
        zhTone: '苍凉动人 · 窒息压迫',
        statusM42: 'An exiled Necron lord battles Imperial crusaders, political ruin, and a horrifying curse eroding what remains of his immortal mind.',
        zhStatusM42: '流亡的太空死灵领主同时面对帝国远征、家族倾覆，以及不断侵蚀不朽心智的恐怖诅咒。',
        statusSafe: 'Follow Oltyx’s haunting journey to salvage honor and survival as his ancient dynasty collapses around him.',
        zhStatusSafe: '跟随奥尔提克斯在古老王朝崩塌之际，于绝境中挽救尊严与残存族人的宿命旅程。',
        pitch: 'Nate Crowley’s complete omnibus delivers Ruin, Reign, and 4 companion tales — haunting, poetic sci-fi tragedy unlike anything else in 40K.',
        zhPitch: '内特·克劳利完整合集打包《倾覆》《统治》与 4 篇配套故事，战锤中绝无仅有的诗意科幻悲剧。'
      },
      'cosmic-horror': {
        id: 'cosmic-horror',
        label: 'Surreal Jungle Horror',
        zhLabel: '诡谲丛林心理惊悚',
        accent: '#A855F7',
        eraPill: 'Classic 40k',
        zhEraPill: '经典 40K',
        mode: 'arc',
        author: 'Peter Fehervari',
        bookIds: ['fire-caste'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        feelsLike: 'Apocalypse Now × Heart of Darkness',
        zhFeelsLike: '《现代启示录》×《黑暗之心》',
        tone: 'Fever-dream dread · Slow burn',
        zhTone: '迷幻恐惧 · 心理沉沦',
        statusM42: 'A doomed Imperial regiment marches deeper into a rotting jungle world where the real enemy may be the planet — and their own sanity.',
        zhStatusM42: '一支注定覆灭的帝国兵团深入腐烂丛林世界，真正的敌人或许是这颗星球——以及他们渐失的理智。',
        statusSafe: 'Peter Fehervari’s cult-classic standalone drops weary soldiers into a surreal frontier war against T’au forces and creeping madness.',
        zhStatusSafe: '彼得·费赫瓦里广受推崇的冷门神作，将疲惫士兵抛入直面钛帝国与蔓延疯狂的诡谲边疆战争。',
        pitch: 'Zero sequels required — widely praised as Black Library’s most literary, unsettling psychological horror novel.',
        zhPitch: '无需追看任何续作——被公认为黑图书馆最具文学性与窒息感的心理惊悚杰作。',
        bookPitches: {
          'fire-caste': ['The gateway to Peter Fehervari’s eerie “Dark Coil” — dense, poetic, and utterly unlike typical war fiction.', '通往费赫瓦里“黑暗之环”的绝佳入口——诗意冷冽、独树一帜。']
        }
      },
      'mad-scientist': {
        id: 'mad-scientist',
        label: 'Mad Scientist Chaos',
        zhLabel: '疯科学家与黑暗美学',
        accent: '#EC4899',
        eraPill: 'Classic 40k',
        zhEraPill: '经典 40K',
        mode: 'omnibus',
        author: 'Josh Reynolds',
        omniId: 'omni-fabius-bile',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        feelsLike: 'Frankenstein × Gothic dark comedy',
        zhFeelsLike: '《弗兰肯斯坦》× 哥特暗黑讽刺',
        tone: 'Witty ego · Macabre charm',
        zhTone: '傲慢毒舌 · 怪诞魅力',
        statusM42: 'A brilliant, arrogant surgical genius walks among monsters and demons while stubbornly insisting none of them actually exist.',
        zhStatusM42: '一位傲慢天才的外科狂人穿行于怪物与恶魔之间，却顽固地坚称“神明根本不存在”。',
        statusSafe: 'Exiled apothecary Fabius Bile pursues forbidden creations across the galaxy, flanked by bizarre rivals and reluctant apprentices.',
        zhStatusSafe: '流亡药剂师法比乌斯·拜尔在各色古怪劲敌与学徒环绕下，执拗地追寻超越凡俗的禁忌造物。',
        pitch: 'Josh Reynolds’ complete 3-novel + 3-short omnibus (800p) — sharp dialogue, theatrical villains, and zero boredom.',
        zhPitch: '乔希·雷诺兹完整三部曲加 3 篇短篇（800 页）——机锋锐利、戏剧张力拉满。'
      },
      'star-odyssey': {
        id: 'star-odyssey',
        label: 'Star-Spanning Odyssey',
        zhLabel: '跨越星海的远古探险',
        accent: '#3B82F6',
        eraPill: 'Classic 40k',
        zhEraPill: '经典 40K',
        mode: 'omnibus',
        author: 'Graham McNeill',
        omniId: 'omni-forges-mars',
        formatLabel: '1 Omnibus',
        zhFormatLabel: '1 本合集',
        feelsLike: 'Treasure Island × Hard sci-fi voyage',
        zhFeelsLike: '《金银岛》× 巨舰深空远航',
        tone: 'Grand adventure · Huge cast',
        zhTone: '宏大冒险 · 群像史诗',
        statusM42: 'An eclectic fleet led by a continent-sized Ark Mechanicus sails beyond the edge of Imperial maps chasing an ancient lost expedition.',
        zhStatusM42: '由大陆级机械方舟领衔的庞杂舰队驶出帝国星图尽头，追寻一支失落千年的远古探险队。',
        statusSafe: 'Tech-priests, rogue traders, Titans, and pressed dockworkers cross uncharted space where awe and peril sit side by side.',
        zhStatusSafe: '技术神甫、行商浪人、泰坦巨械与底层船员共赴未知星域，奇观与危机并存。',
        pitch: 'Graham McNeill’s self-contained Forges of Mars omnibus (944p) packs blockbuster scale, ensemble chemistry, and pure sci-fi wonder.',
        zhPitch: '格雷厄姆·麦克尼尔《火星锻炉合集》（944 页），独立成篇的宏大群像太空奇旅。'
      },
      'trench-dread': {
        id: 'trench-dread',
        label: 'Bleak Trench Survival',
        zhLabel: '绝望堑壕与末日求生',
        accent: '#94A3B8',
        eraPill: 'Classic 40k',
        zhEraPill: '经典 40K',
        mode: 'arc',
        author: 'Steve Lyons',
        bookIds: ['dead-men-walking'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        feelsLike: 'All Quiet on the Western Front × Sci-fi dread',
        zhFeelsLike: '《西线无战事》× 机械死神压迫',
        tone: 'Stark · Emotionally raw',
        zhTone: '冷峻残酷 · 直击人心',
        statusM42: 'An ordinary miner fights to hold onto humanity when his hive world becomes a cold war of attrition between faceless Krieg soldiers and waking machines.',
        zhStatusM42: '一名普通矿工在巢都化作克里格死士与苏醒机械之间冰冷消耗战的熔炉里，拼死守住最后一丝人性。',
        statusSafe: 'Steve Lyons’ stark standalone shows the devastating human toll of total war when neither side knows how to retreat.',
        zhStatusSafe: '史蒂夫·莱昂斯的冷峻独立作，刻画双方皆不知撤退为何物时最令人窒息的人性代价。',
        pitch: 'Tight, unforgettable single novel — the iconic introduction to the Death Korps of Krieg and classic grimdark atmosphere.',
        zhPitch: '紧凑难忘的独立单本——了解克里格死亡军团与经典冷酷氛围的教科书级入门。',
        bookPitches: {
          'dead-men-walking': ['Stripped-back, bleakly moving disaster drama contrasting stoic Krieg troopers with terrified civilians.', '极简冷峻的末日灾难剧，将沉默如铁的克里格士兵与惊恐平民强烈对照。']
        }
      },
      'political-scifi': {
        id: 'political-scifi',
        label: 'Political Sci-Fi Intrigue',
        zhLabel: '政治博弈与异形谍战',
        accent: '#0EA5E9',
        eraPill: 'M42',
        zhEraPill: 'M42',
        mode: 'arc',
        author: 'Noah Van Nguyen',
        bookIds: ['elemental-council'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        feelsLike: 'Andor × Smart diplomatic thriller',
        zhFeelsLike: '《安多》× 烧脑阵营权谋',
        tone: 'Sharp politics · Modern M42',
        zhTone: '锋利权谋 · 现代质感',
        statusM42: 'A newly formed T’au elemental council struggles to hold a fragile conquered world together under covert Imperial pressure and internal mistrust.',
        zhStatusM42: '新成立的钛帝国元素议会在帝国暗中施压与内部猜忌之间，竭力维系一颗摇摇欲坠的占领星球。',
        statusSafe: 'Smart, character-driven alien politics spanning T’au castes, human collaborators, and an elusive shadow adversary.',
        zhStatusSafe: '精妙细腻的异形政治群像，横跨钛星阶层、人类合作者与神出鬼没的幕后劲敌。',
        pitch: 'One of the highest-praised modern 40K debuts — tight, thoughtful sci-fi diplomacy with zero prior T’au lore needed.',
        zhPitch: '近年口碑最亮眼的现代 40K 独立新作之一——零门槛体验高水准异形政治惊悚。',
        bookPitches: {
          'elemental-council': ['Brings sharp caste politics and nuanced human-alien tension to the modern M42 frontier.', '为现代 M42 边疆注入锐利的阶层政治与微妙的跨物种张力。']
        }
      },
      'underdog-rebellion': {
        id: 'underdog-rebellion',
        label: 'Underdog Sci-Fi Rebellion',
        zhLabel: '底层反抗与暗流反转',
        accent: '#8B5CF6',
        eraPill: 'M42',
        zhEraPill: 'M42',
        mode: 'arc',
        author: 'Adrian Tchaikovsky',
        bookIds: ['day-of-ascension'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        feelsLike: 'Cyberpunk factory uprising × Alien twist',
        zhFeelsLike: '赛博工厂起义 × 异形暗涌',
        tone: 'Crisp pacing · Fast weekend read',
        zhTone: '短小精悍 · 一口气读完',
        statusM42: 'On a brutal Mechanicus forge world, exploited workers dream of liberation — unaware what quiet miracles their underground faith actually serves.',
        zhStatusM42: '在残酷的机械教铸造世界里，被压榨的工人们渴望解放——却不知地下信仰究竟侍奉着何种力量。',
        statusSafe: 'Hugo-winning sci-fi author Adrian Tchaikovsky crafts a tight, gripping tale of desperate workers vs. cold industrial masters.',
        zhStatusSafe: '雨果奖得主阿德里安·柴可夫斯基执笔，描绘绝望劳工对抗冰冷工业霸主的紧凑故事。',
        pitch: 'Short, brilliantly written standalone with zero homework — ideal if you want a fast taste of 40K from an outside SF master.',
        zhPitch: '篇幅轻快、文笔惊艳的零门槛单本——由主流科幻大师带你用一晚读懂战锤底色。',
        bookPitches: {
          'day-of-ascension': ['Told from both oppressed rebels and cold Mechanicus overseers with taut, unforgettable momentum.', '双重视角交织受压迫反抗者与冷漠机械教监工，节奏凌厉、余味十足。']
        }
      },
      'horus-rising': {
        id: 'horus-rising',
        label: 'Epic Tragedy (30K)',
        zhLabel: '30K 史诗悲剧起源',
        accent: '#F59E0B',
        eraPill: '30K Origin',
        zhEraPill: '30K 起源',
        mode: 'arc',
        author: 'Dan Abnett',
        bookIds: ['horus-rising'],
        formatLabel: '1 Standalone',
        zhFormatLabel: '1 本单行本',
        feelsLike: 'Golden empire on the eve of civil war',
        zhFeelsLike: '黄金帝国崩溃前夜',
        tone: 'Sweeping myth · Looming doom',
        zhTone: '宏大神话 · 宿命暗涌',
        statusM42: 'The legendary opening novel of the Horus Heresy — preserved here from our original Vibe lineup for direct links.',
        zhStatusM42: '《荷鲁斯之乱》传奇开篇——保留旧版风格直链入口。',
        statusSafe: 'Meet the brightest, proudest Space Marine Legion at the height of humanity’s golden crusade before everything cracks.',
        zhStatusSafe: '在人类大远征最辉煌的巅峰时刻结识最耀眼的星际战士军团，就在一切裂变前夜。',
        pitch: 'Dan Abnett’s iconic series starter remains the single best door into the 30K prequel era.',
        zhPitch: '丹·阿布内特的传奇开山作，至今仍是踏入 30K 前传纪元的唯一正统入口。',
        bookPitches: {
          'horus-rising': ['Sharp brotherhood drama and gleaming optimism on the brink of galaxy-shattering tragedy.', '银河焚毁前夜的手足情谊与辉煌理想，史诗张力拉满。']
        }
      }
    };

function resolveStartVibe(raw) {
      const clean = (raw || '').trim().toLowerCase();
      if (!clean) return START_VIBE_ORDER[0];
      const mapped = START_VIBE_ALIASES[clean] || clean;
      if (START_VIBE_PATHS[mapped]) return mapped;
      return START_VIBE_ORDER[0];
    }

function isClassicStartPick(fid) {
      const cfg = START_M42_PATHS[fid];
      return Boolean(cfg && (cfg.preRift || cfg.origin30k));
    }

const START_FACTION_HINTS = {
      'ultramarines': ['Roman tacticians', '理性战术军团'],
      'blood-angels': ['Angelic vampires', '血咒天使战士'],
      'dark-angels': ['Secretive knights', '隐秘苦修骑士'],
      'black-templars': ['Zealot crusaders', '狂热圣战骑士'],
      'space-wolves': ['Viking wolves', '维京霜狼战士'],
      'inquisition': ['Noir detectives', '黑色悬疑侦探'],
      'custodes-terra': ['Golden guards', '黄金皇宫亲卫'],
      'astra-militarum': ['Ordinary soldiers', '凡人堑壕士兵'],
      'adeptus-mechanicus': ['Cyber-monks', '红袍机械修士'],
      'adepta-sororitas': ['Battle nuns', '重甲战斗修女'],
      'imperial-fists': ['Siege defenders', '黄金城墙守军'],
      'crimson-fists': ['Underdog survivors', '孤军幸存战团'],
      'soul-drinkers': ['Outlaw loyalists', '亡命忠诚战团'],
      'white-scars': ['Jetbike nomads', '极速草原骑手'],
      'raven-guard': ['Stealth ops', '暗影特种作战'],
      'salamanders': ['Fire smiths', '火山慈悲工匠'],
      'iron-hands': ['Cyborg logic', '冷酷机械改造'],
      'imperial-knights': ['Feudal mechs', '封建骑士机甲'],
      'grey-knights': ['Daemon hunters', '白银恶魔猎人'],
      'deathwatch': ['Alien hunters', '黑甲异形猎队'],
      'death-guard': ['Plague titans', '纳垢瘟疫战士'],
      'black-legion': ['Chaos overlords', '混沌霸主军团'],
      'night-lords': ['Terror pirates', '毒舌恐怖海盗'],
      'thousand-sons': ['Dust sorcerers', '埃及风巫师团'],
      'world-eaters': ['Rage berserkers', '狂怒角斗士'],
      'emperors-children': ['Dark perfection', '颓靡剑术疯子'],
      'alpha-legion': ['Spy cells', '谍中谍特工'],
      'red-corsairs': ['Space pirates', '大漩涡海盗'],
      'fabius-bile': ['Mad scientist', '疯狂基因学者'],
      'iron-warriors': ['Siege artillery', '冷血重炮攻城'],
      'word-bearers': ['Dark zealots', '黑暗神学狂信'],
      'sons-of-horus': ['30K fallen', '30K 堕落英雄'],
      'necrons': ['Metal pharaohs', '金属星际法老'],
      'orks': ['Chaotic hooligans', '爆笑绿皮狂徒'],
      'tyranids': ['Bug swarm', '吞星虫族巨潮'],
      'aeldari': ['Star elves', '方舟星灵苦修'],
      'tau-empire': ['Mecha idealists', '磁轨机甲理想派'],
      'drukhari': ['Dark raiders', '魔都暗灵贵族'],
      'ynnari': ['Death-god sect', '死神觉醒教派'],
      'genestealer-cults': ['Rebel sleepers', '潜伏底层起义'],
      'leagues-of-votann': ['Space dwarves', '深空契约矮人']
    };

const START_BUYER_TIPS = {
      'main-galaxy': ['Buy the 2021 Revised editions — the original 2017–2018 printings were retconned forward by 100 years.', '务必购买 2021 修订版——2017–2018 初版时间线已被官方后移 100 年。'],
      'ultramarines': ['Buy the 2021 Revised editions — the original 2017–2018 printings were retconned forward by 100 years.', '务必购买 2021 修订版——2017–2018 初版时间线已被官方后移 100 年。'],
      'blood-angels': ['Bundle saves vs. buying all 5 works separately; Black Library prints rotate, so ebook/audio are safest if out of stock.', '合集比单买 5 部更划算；实体印刷轮换快，缺货时电子书/有声书最稳。'],
      'last-stand': ['Bundle saves vs. buying all 5 works separately; Black Library prints rotate, so ebook/audio are safest if out of stock.', '合集比单买 5 部更划算；实体印刷轮换快，缺货时电子书/有声书最稳。'],
      'inquisition': ['Jan 2026 omnibus — bundles all 3 novels + 3 short stories into one buy instead of hunting out-of-print singles.', '2026 年 1 月新合集——打包三部曲与 3 篇短篇，避免高价淘旧单本。'],
      'death-guard': ['Start with The Lords of Silence (2018); Realm of Silence (Dec 2026) is brand new — expect hardback/digital before paperback.', '先读《寂静领主》（2018）；《寂静之域》（2026 年 12 月）为全新发行，通常先出精装与电子版。'],
      'necrons': ['Late 2025 omnibus — best single buy instead of tracking Ruin & Reign separately.', '2025 年末合集——比单独凑齐《倾覆》《统治》更省心划算。'],
      'existential-tragedy': ['Late 2025 omnibus — best single buy instead of tracking Ruin & Reign separately.', '2025 年末合集——比单独凑齐《倾覆》《统治》更省心划算。'],
      'detective-noir': ['Get the 4-in-1 omnibus (Xenos + Malleus + Hereticus + Magos); physical copies reprint periodically, ebook/audio always stocked.', '认准四合一合集版（收录全部 4 部长篇）；实体定期再版，电子/有声常年有货。'],
      'villain-pov': ['2024 reprint omnibus — widely stocked paperback/ebook, much better value than 3 separate novels.', '2024 再版合集——平装/电子库存稳定，比单买三部曲划算得多。'],
      'night-lords': ['2024 reprint omnibus — widely stocked paperback/ebook, much better value than 3 separate novels.', '2024 再版合集——平装/电子库存稳定，比单买三部曲划算得多。'],
      'boots-on-ground': ['Classic omnibus bundling novels #1–3; ebook & audio are always in stock if paperbacks rotate out.', '经典合集打包第 1–3 部；实体轮换缺货时电子书/有声书常年可购。'],
      'dark-comedy': ['First 3 Cain novels + 3 short stories in one omnibus; widely loved on audio too.', '收录凯恩前三部曲与 3 篇短篇；有声书同样口碑极佳。'],
      'immortal-rivalry': ['Single self-contained novel — usually easy to find in paperback, ebook, and audio.', '独立完结单本——平装、电子书与有声书均容易买到。'],
      'arthurian-myth': ['Modern M42 standalone — zero prior reading needed; paperback, ebook & audio widely available.', '现代 M42 独立单本——零前置门槛，多格式容易买到。'],
      'dark-angels': ['Modern M42 standalone — zero prior reading needed; paperback, ebook & audio widely available.', '现代 M42 独立单本——零前置门槛，多格式容易买到。'],
      'cosmic-horror': ['Single standalone novel — best on ebook/audio since paperback print runs rotate frequently.', '独立单行本——实体印刷轮换频繁，电子书与有声书最稳。'],
      'mad-scientist': ['800p omnibus bundling all 3 novels + 3 short stories — far better value than hunting individual singles.', '800 页合集打包三部曲与 3 篇短篇，比单独淘单本划算得多。'],
      'star-odyssey': ['944p complete omnibus trilogy — check ebook/audio if physical stock rotates out.', '944 页完整三部曲合集；实体缺货时可选电子书/有声书。'],
      'trench-dread': ['Classic standalone novel — easy digital/audio pick to sample Krieg & Necron dread in one buy.', '经典独立单本，电子/有声随时可买，一本领略克里格与死灵压迫感。'],
      'political-scifi': ['Recent 2024 standalone — widely stocked in paperback, ebook, and audio.', '2024 年独立新作，平装、电子与有声均易购得。'],
      'underdog-rebellion': ['Compact standalone — quick, low-commitment weekend read in paperback, ebook, or audio.', '篇幅轻快的独立单本，适合周末一口气读完。']
    };

function parseBookPageRange(scopeStr) {
      if (!scopeStr) return null;
      const m = String(scopeStr).match(/~?(\d[\d,]*)(?:\s*[–-]\s*(\d[\d,]*))?\s*p(\+)?/i);
      if (!m) return null;
      const min = parseInt(m[1].replace(/,/g, ''), 10);
      const max = m[2] ? parseInt(m[2].replace(/,/g, ''), 10) : min;
      if (!Number.isFinite(min) || min <= 0) return null;
      return { min, max: Math.max(min, max), plus: Boolean(m[3]) };
    }

function getOmnibusPageTotals(omni) {
      if (!omni) return null;
      const fmtNum = n => n.toLocaleString('en-US');
      if (typeof omni.pages === 'number' && omni.pages > 0) {
        const min = omni.pagesMin || omni.pages;
        const max = omni.pagesMax || omni.pages;
        const labelEn = omni.pagesLabel || (min === max ? `${fmtNum(min)}p` : `${fmtNum(min)}–${fmtNum(max)}p`);
        const labelZh = omni.pagesLabelZh || (min === max ? `${fmtNum(min)} 页` : `${fmtNum(min)}–${fmtNum(max)} 页`);
        const label = isZh() ? labelZh : labelEn;
        const noteEn = omni.pagesNoteEn || `Published paperback omnibus (${labelEn})`;
        const noteZh = omni.pagesNoteZh || `已出版平装合集（${labelZh}）`;
        const counted = Array.isArray(omni.bookIds) ? omni.bookIds.length : 0;
        return {
          min, max, counted, uncounted: 0, total: counted,
          hasPlus: false, partial: false, verified: true,
          label, noteEn, noteZh,
          shortNoteEn: 'Published paperback ed.',
          shortNoteZh: '平装合集实测页数'
        };
      }
      if (!Array.isArray(omni.bookIds)) return null;
      let min = 0;
      let max = 0;
      let counted = 0;
      let uncounted = 0;
      let hasPlus = false;
      omni.bookIds.forEach(bid => {
        const bk = BOOK_MAP[bid];
        const pr = bk ? parseBookPageRange(bk.scope) : null;
        if (pr) {
          min += pr.min;
          max += pr.max;
          if (pr.plus) hasPlus = true;
          counted++;
        } else if (bk) {
          uncounted++;
        }
      });
      if (counted === 0) return null;
      const partial = uncounted > 0 || hasPlus;
      const rangeText = min === max ? `~${fmtNum(min)}p` : `~${fmtNum(min)}–${fmtNum(max)}p`;
      const label = `${rangeText}${partial ? '+' : ''}`;
      const noteEn = uncounted > 0
        ? `Sum of ${counted} counted ${counted === 1 ? 'title' : 'titles'} (+${uncounted} uncounted short/novella/anthology)`
        : (hasPlus
          ? `Sum of ${counted} counted ${counted === 1 ? 'title' : 'titles'} (lower-bound total)`
          : `Combined from all ${counted} collected ${counted === 1 ? 'title' : 'titles'}`);
      const noteZh = uncounted > 0
        ? `按 ${counted} 部已知页数作品合计（另含 ${uncounted} 篇未统计短篇/中篇/故事集）`
        : (hasPlus
          ? `按 ${counted} 部已知页数作品下限合计`
          : `按全部 ${counted} 部收录作品页数合计`);
      const shortNoteEn = uncounted > 0
        ? `${counted} of ${counted + uncounted} titles counted`
        : (hasPlus
          ? `${counted} titles (lower bound)`
          : `All ${counted} titles combined`);
      const shortNoteZh = uncounted > 0
        ? `已计 ${counted}/${counted + uncounted} 部`
        : (hasPlus
          ? `${counted} 部下限合计`
          : `全部 ${counted} 部合计`);
      return { min, max, counted, uncounted, total: counted + uncounted, hasPlus, partial, label, noteEn, noteZh, shortNoteEn, shortNoteZh };
    }

function getStartCommitmentMeta(cfg, omni, books) {
      if (cfg.mode === 'omnibus' && omni) {
        const inc = (omni.bookIds || []).map(id => BOOK_MAP[id]).filter(Boolean);
        const nNovels = inc.filter(b => b.format === 'Novel').length;
        const nOther = Math.max(0, inc.length - nNovels);
        const enParts = nNovels ? [`${nNovels} ${nNovels === 1 ? 'novel' : 'novels'}`] : [];
        if (nOther) enParts.push(`${nOther} ${nOther === 1 ? 'short/novella' : 'shorts/novellas'}`);
        const zhParts = nNovels ? [`${nNovels} 部长篇`] : [];
        if (nOther) zhParts.push(`${nOther} 篇中短篇`);
        const heftEn = nNovels >= 4 ? 'Thick brick omnibus' : (nNovels === 3 ? 'Chunky omnibus' : 'Compact omnibus');
        const heftZh = nNovels >= 4 ? '大部头合集' : (nNovels === 3 ? '厚实合集' : '精巧合集');
        const omniPages = getOmnibusPageTotals(omni);
        const pgSuffix = omniPages ? ` · ${omniPages.label}` : '';
        return ui(
          `${enParts.length ? enParts.join(' + ') + ' · ' : ''}${heftEn}${pgSuffix}`,
          `${zhParts.length ? zhParts.join(' + ') + ' · ' : ''}${heftZh}${pgSuffix}`
        );
      }
      const list = books || [];
      if (list.length === 1) {
        return list[0].format === 'Anthology'
          ? ui('Story collection · Dip-in read', '短篇选集 · 随翻随读')
          : ui('1 standard novel · Easy first buy', '1 部标准长篇 · 轻松首购');
      }
      if (list.length === 2) return ui('2 standard novels · Connected duology', '2 部标准长篇 · 连贯双部曲');
      return ui(`${list.length} standard novels · Complete arc`, `${list.length} 部标准长篇 · 完整篇章`);
    }

function getStartBuyerTip(pickKey, cfg, omni, books) {
      const tip = START_BUYER_TIPS[pickKey];
      if (tip) return isZh() ? tip[1] : tip[0];
      if (cfg.mode === 'omnibus' && omni) {
        return ui(
          'Omnibus bundle saves money vs. buying each novel separately; check ebook/audio if physical print is between runs.',
          '合集打包通常比单买更划算；若实体书暂时断货，可优先选择电子书或有声书。'
        );
      }
      const has2026 = (books || []).some(b => String(b.pubYear || '').includes('2026'));
      if (has2026) {
        return ui(
          'Includes a 2026 release — expect hardback or digital/audio first before standard paperback.',
          '包含 2026 新书——通常先发售精装版、电子书与有声书，平装版稍后推出。'
        );
      }
      if (cfg.preRift || cfg.origin30k) {
        return ui(
          'Older Black Library print runs rotate out often — check ebook or Audible if used paperbacks look overpriced.',
          '较早出版的实体书经常绝版轮换——若二手纸书溢价过高，建议选电子书或有声书。'
        );
      }
      return ui(
        'Check paperback stock first; ebook and Audible versions stay permanently in print.',
        '可先查平装现货；电子书与有声书版本通常长期在售。'
      );
    }

const STORE_REGIONS = {
      us: { label: 'US', wh: 'https://www.warhammer.com/en-US/shop/black-library', amz: 'www.amazon.com', aud: 'www.audible.com' },
      uk: { label: 'UK', wh: 'https://www.warhammer.com/en-GB/shop/black-library', amz: 'www.amazon.co.uk', aud: 'www.audible.co.uk' },
      au: { label: 'AU', wh: 'https://www.warhammer.com/en-AU/shop/black-library', amz: 'www.amazon.com.au', aud: 'www.audible.com.au' },
      eu: { label: 'EU', wh: 'https://www.warhammer.com/en-EU/shop/black-library', amz: 'www.amazon.de', aud: 'www.audible.de' },
      jp: { label: 'JP', wh: 'https://www.warhammer.com/en-JP/shop/black-library', amz: 'www.amazon.co.jp', aud: 'www.audible.co.jp' }
    };

function getActiveStoreRegion() {
      const r = state.storeRegion;
      return STORE_REGIONS[r] ? r : 'us';
    }

function getEditionSearchTag(bookOrOmni) {
      if (!bookOrOmni) return '';
      if (bookOrOmni.id === 'omni-eisenhorn') return '2022';
      if (bookOrOmni.id === 'dark-imperium' || bookOrOmni.id === 'plague-war' || /Rev.s*2021/i.test(String(bookOrOmni.pubYear || ''))) {
        return '2021 Revised';
      }
      return '';
    }

function getStoreLinksForItem(title, author, opts) {
      const o = opts || {};
      const regKey = getActiveStoreRegion();
      const reg = STORE_REGIONS[regKey];
      const baseQuery = `${title || ''} ${author || ''}`.trim();
      const edTag = o.editionTag || '';
      const amzQuery = encodeURIComponent(edTag ? `${title || ''} ${edTag} ${author || ''}`.trim() : baseQuery);
      const cleanEnc = encodeURIComponent(baseQuery);
      return {
        region: regKey,
        warhammer: reg.wh,
        amazon: `https://${reg.amz}/s?k=${amzQuery}`,
        audible: `https://${reg.aud}/search?keywords=${cleanEnc}`,
        goodreads: `https://www.goodreads.com/search?q=${cleanEnc}`,
        copyText: o.copyText || `${title || ''} — ${author || ''}`.trim()
      };
    }

function getStartStoreLinks(cfg, omni, books) {
      const leadObj = (cfg.mode === 'omnibus' && omni) ? omni : (books && books[0] ? books[0] : null);
      const leadTitle = leadObj ? leadObj.title : '';
      const leadAuthor = cfg.author || (leadObj ? leadObj.author : '');
      const copyText = (cfg.mode === 'omnibus' && omni)
        ? `${omni.title} — ${leadAuthor}`
        : (books || []).map((b, i) => (books.length > 1 ? `${i + 1}. ` : '') + `${b.title} — ${b.author}`).join('\n');
      return getStoreLinksForItem(leadTitle, leadAuthor, {
        editionTag: getEditionSearchTag(leadObj),
        copyText
      });
    }

function buildBuyerTipForBook(b) {
      if (!b) return '';
      if (b.id === 'dark-imperium' || b.id === 'plague-war') {
        return ui('Buy the 2021 Revised edition — the original printing was retconned forward by 100 years.', '务必购买 2021 修订版——初版时间线已被官方后移 100 年。');
      }
      if (b.gwStatus === 'pre-retcon') {
        return ui('Classic Pre-Retcon edition — treat as historical lore; digital copies are easiest to find.', '早期设定修订前经典——推荐当作历史旧作阅读，电子版最易入手。');
      }
      if (String(b.pubYear || '').includes('2026')) {
        return ui('2026 release — expect hardback or digital/audio first before standard paperback.', '2026 新书——通常先发售精装版、电子书与有声书。');
      }
      const omnis = BOOK_TO_OMNIS[b.id] || [];
      if (omnis.length) {
        return ui(`Also bundled inside "${omnis[0].title}" — buying the omnibus usually saves money.`, `已收录于《${omnis[0].title}》合集——买合集通常更划算。`);
      }
      const py = Number(b.pubYearNum || 0);
      if (py && py < 2017) {
        return ui('Older Black Library print runs rotate out often — check ebook or Audible if paperbacks look overpriced.', '较早实体印刷常轮换缺货——二手溢价高时可选电子书或有声书。');
      }
      return ui('Check paperback stock first; ebook and Audible stay permanently in print.', '可先查平装现货；电子书与有声书长期在售。');
    }

function buildBuyerTipForOmni(o) {
      if (!o) return '';
      if (o.id === 'omni-eisenhorn') {
        return ui('Look for the 2022 4-in-1 omnibus (includes The Magos); physical copies reprint periodically.', '认准 2022 四合一合集版（含《魔导士》）；实体定期再版，电子/有声常年有货。');
      }
      if (o.id === 'omni-night-lords') {
        return ui('2024 reprint omnibus — widely stocked paperback/ebook, better value than 3 separate novels.', '2024 再版合集——平装/电子库存稳定，比单买三部曲划算得多。');
      }
      if (o.id === 'omni-vaults-of-terra') {
        return ui('Jan 2026 omnibus — bundles all 3 novels + 3 short stories into one buy.', '2026 年 1 月新合集——打包三部曲与 3 篇短篇。');
      }
      if (o.id === 'omni-twice-dead-king') {
        return ui('Late 2025 omnibus — best single buy instead of tracking Ruin & Reign separately.', '2025 年末合集——比单独凑齐《倾覆》《统治》更省心划算。');
      }
      return ui('Omnibus bundle usually saves money vs. buying each novel individually; ebook/audio are safest if print is out of stock.', '合集打包通常比单买更划算；实体缺货时可选电子书或有声书。');
    }

function buildSharedBuyerStripHtml(opts) {
      const o = opts || {};
      const links = o.links;
      if (!links) return '';
      const activeReg = getActiveStoreRegion();
      const regionBtns = Object.entries(STORE_REGIONS).map(([rk, rv]) =>
        `<button type="button" data-store-region="${rk}" aria-pressed="${activeReg === rk}" class="store-region-btn ${activeReg === rk ? 'is-active' : ''}">${rv.label}</button>`
      ).join('');
      return `
        <div class="start-buyer-strip ${o.compact ? 'p-2.5' : ''}">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-xs text-[var(--muted-foreground)] leading-snug">
              <strong class="text-[var(--foreground)]">${ui('Buyer tip:', '购书提示：')}</strong> ${escapeHtml(o.tip || '')}
            </div>
            ${o.commitment ? `<span class="text-[11px] font-mono text-[var(--muted-foreground)] shrink-0">${escapeHtml(o.commitment)}</span>` : ''}
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[11px] font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('Where to find:', '购买与检索：')}</span>
              <a href="${escapeHtml(links.warhammer)}" target="_blank" rel="noopener noreferrer" class="start-store-link">${ui('Warhammer ↗', 'Warhammer ↗')}</a>
              <a href="${escapeHtml(links.amazon)}" target="_blank" rel="noopener noreferrer" class="start-store-link">Amazon ↗</a>
              <a href="${escapeHtml(links.audible)}" target="_blank" rel="noopener noreferrer" class="start-store-link">${ui('Audible ↗', 'Audible ↗')}</a>
              <a href="${escapeHtml(links.goodreads)}" target="_blank" rel="noopener noreferrer" class="start-store-link">Goodreads ↗</a>
              <button type="button" data-copy-buy-btn="1" data-copy-text="${escapeHtml(links.copyText)}" class="start-store-link">
                ${ui('📋 Copy Title & Author', '📋 复制书名与作者')}
              </button>
            </div>
            <div class="store-region-group shrink-0" role="group" aria-label="${ui('Store region', '商店地区')}">${regionBtns}</div>
          </div>
        </div>
      `;
    }

function bindSharedBuyerStrip(rootEl, onRegionChanged) {
      if (!rootEl) return;
      rootEl.querySelectorAll('[data-copy-buy-btn]').forEach(btn => {
        btn.addEventListener('click', () => {
          const text = btn.dataset.copyText || '';
          if (!text) return;
          const markCopied = () => {
            btn.classList.add('is-copied');
            btn.textContent = ui('✓ Copied!', '✓ 已复制！');
            window.setTimeout(() => {
              btn.classList.remove('is-copied');
              btn.textContent = ui('📋 Copy Title & Author', '📋 复制书名与作者');
            }, 1800);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(markCopied).catch(() => {
              const ta = document.createElement('textarea');
              ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
              document.body.appendChild(ta); ta.select();
              try { document.execCommand('copy'); } catch (e) {}
              document.body.removeChild(ta); markCopied();
            });
          } else {
            const ta = document.createElement('textarea');
            ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); } catch (e) {}
            document.body.removeChild(ta); markCopied();
          }
        });
      });
      rootEl.querySelectorAll('[data-store-region]').forEach(btn => {
        btn.addEventListener('click', () => {
          const next = btn.dataset.storeRegion;
          if (!STORE_REGIONS[next] || state.storeRegion === next) return;
          state.storeRegion = next;
          try { localStorage.setItem('w40k_store_region', next); } catch (e) {}
          if (typeof onRegionChanged === 'function') onRegionChanged();
        });
      });
    }

function getStartGroupVisibleIds(groupId) {
      const grp = START_GROUPS.find(g => g.id === groupId) || START_GROUPS[0];
      return grp.ids.filter(fid => Boolean(FACTION_GUIDE_MAP[fid]) && (state.startShowClassic || !isClassicStartPick(fid)));
    }

function getStartAccent(pick) {
      return getFactionColorVar(pick || 'main-galaxy');
    }

function syncStartUrl(replace) {
      const sp = new URLSearchParams();
      const mode = state.startMode === 'faction' ? 'faction' : 'vibe';
      if (mode === 'vibe') {
        const vPick = resolveStartVibe(state.startVibePick || state.startPick);
        if (vPick !== 'detective-noir') {
          sp.set('view', 'start');
          sp.set('mode', 'vibe');
          sp.set('pick', vPick);
        }
      } else {
        const pick = resolveStartPick(state.startFactionPick || state.startPick);
        const showClassic = Boolean(state.startShowClassic);
        sp.set('view', 'start');
        if (pick !== 'main-galaxy') sp.set('pick', pick);
        else sp.set('mode', 'faction');
        if (showClassic) sp.set('classic', '1');
      }
      const curFullHash = (window.location.hash || '').replace(/^#/, '');
      const curHq = curFullHash.includes('?') ? curFullHash.slice(curFullHash.indexOf('?') + 1) : '';
      const curSp = new URLSearchParams(curHq || window.location.search || '');
      const curSpoiler = curSp.get('spoiler');
      if (curSpoiler === 'safe' || curSpoiler === 'full') {
        sp.set('view', 'start');
        sp.set('spoiler', curSpoiler);
      }
      const q = sp.toString();
      const nextHash = '#start' + (q ? '?' + q : '');
      try {
        if (window.location.hash === nextHash) return;
        if (replace) history.replaceState(null, '', nextHash);
        else history.pushState(null, '', nextHash);
      } catch (e) {
        try { window.location.hash = nextHash; } catch (e2) {}
      }
    }

export { START_FACTION_HINTS, START_GROUPS, START_M42_PATHS, START_VIBE_ORDER, START_VIBE_PATHS, applyUrlState, bindSharedBuyerStrip, buildBuyerTipForBook, buildBuyerTipForOmni, buildSharedBuyerStripHtml, getEditionSearchTag, getOmnibusPageTotals, getStartAccent, getStartBuyerTip, getStartCommitmentMeta, getStartGroupForFaction, getStartGroupVisibleIds, getStartStoreLinks, getStoreLinksForItem, isClassicStartPick, parseBookPageRange, renderMajorShifts, resolveStartPick, resolveStartVibe, syncStartUrl };
