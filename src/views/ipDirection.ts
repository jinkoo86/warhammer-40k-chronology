import { escapeHtml } from '../core/dom';
import { getFactionToken } from '../core/factionTokens';
import {
  IP_DIRECTION_DATA,
  type EditionStatus,
  type EditionTrackerEntry,
  type FlywheelForecastRow,
  type FlywheelNode,
  type FlywheelStageId,
  type IpEra,
  type IpEraId,
} from '../data/ipDirectionData';

let selectedEraId: IpEraId = 'era4';
let selectedFlywheelId: FlywheelStageId = 'stage1';
let trackerFilter: 'ALL' | EditionStatus = 'ALL';

function renderEraDetailHtml(era: IpEra): string {
  return `
    <div class="ip-era-detail" data-accent="${escapeHtml(era.accentToken)}">
      <div class="ip-era-detail-head">
        <div class="ip-era-detail-titles">
          <div class="ip-era-kicker">
            <span class="ip-era-num">ERA ${escapeHtml(era.numeral)}</span>
            <span class="ip-era-years-pill">${escapeHtml(era.years)}</span>
            <span class="ip-era-phase">${escapeHtml(era.phaseTag)}</span>
          </div>
          <h3 class="ip-era-detail-title">${escapeHtml(era.title)}</h3>
        </div>
        <div class="ip-era-canon-badge" title="Continuity & canon posture during this era">
          <span class="ip-era-canon-label">Canon Posture</span>
          <span class="ip-era-canon-value">${escapeHtml(era.canonPosture)}</span>
        </div>
      </div>

      <p class="ip-era-approach">${escapeHtml(era.approachSummary)}</p>

      <div class="ip-era-detail-grid">
        <div class="ip-subpanel">
          <h4 class="ip-subpanel-label">Key Drivers &amp; Authors</h4>
          <p class="ip-drivers-summary">${escapeHtml(era.keyDriversSummary)}</p>
          <ul class="ip-driver-list">
            ${era.drivers
              .map(
                (d) => `
                <li class="ip-driver-item">
                  <div class="ip-driver-name">${escapeHtml(d.name)}</div>
                  <div class="ip-driver-role">${escapeHtml(d.role)}${d.works ? ` <span class="ip-driver-works">— <em>${escapeHtml(d.works)}</em></span>` : ''}</div>
                </li>`
              )
              .join('')}
          </ul>
        </div>
        <div class="ip-subpanel">
          <h4 class="ip-subpanel-label">Narrative Approach &amp; Pillars</h4>
          <ul class="ip-pillar-list">
            ${era.narrativePillars.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;
}

function renderFlywheelReadoutHtml(node: FlywheelNode): string {
  return `
    <div class="ip-fw-readout" data-stage="${node.stageNumber}">
      <div class="ip-fw-readout-top">
        <span class="ip-fw-stage-pill">STAGE ${node.stageNumber} OF 4</span>
        <span class="ip-fw-horizon-pill">${escapeHtml(node.horizon)}</span>
      </div>
      <h3 class="ip-fw-readout-title">${escapeHtml(node.title)}</h3>
      <p class="ip-fw-readout-summary">${escapeHtml(node.summary)}</p>
      <div class="ip-fw-why">
        <div class="ip-subpanel-label">Why This Stage Exists</div>
        <p>${escapeHtml(node.whyItExists)}</p>
      </div>
      <div class="ip-fw-outputs">
        <div class="ip-subpanel-label">Primary Outputs</div>
        <div class="ip-fw-output-chips">
          ${node.outputs.map((out) => `<span class="ip-fw-chip">${escapeHtml(out)}</span>`).join('')}
        </div>
      </div>
      <div class="ip-fw-next">${escapeHtml(node.feedsIntoLabel)}</div>
    </div>
  `;
}

function renderTrackerRowsHtml(entries: EditionTrackerEntry[]): string {
  if (!entries.length) {
    return `<tr><td colspan="4" class="ip-tracker-empty">No confirmed entries match this filter.</td></tr>`;
  }
  return entries
    .map((entry) => {
      const fMeta = getFactionToken(entry.factionSlug);
      const statusCls = entry.status === 'RELEASED' ? 'is-released' : 'is-confirmed';
      return `
        <tr class="ip-tracker-row">
          <td class="ip-td-faction">
            <span class="ip-faction-pill" data-faction="${escapeHtml(fMeta.slug)}">
              <span class="faction-glyph-dot" aria-hidden="true">${fMeta.glyph}</span>
              <span>${escapeHtml(entry.faction)}</span>
            </span>
          </td>
          <td class="ip-td-status">
            <span class="ip-status-pill ${statusCls}">${escapeHtml(entry.status)}</span>
          </td>
          <td class="ip-td-date">${escapeHtml(entry.releaseDate)}</td>
          <td class="ip-td-notes">${escapeHtml(entry.keyNotes)}</td>
        </tr>
      `;
    })
    .join('');
}

function renderTrackerCardsHtml(entries: EditionTrackerEntry[]): string {
  return entries
    .map((entry) => {
      const fMeta = getFactionToken(entry.factionSlug);
      const statusCls = entry.status === 'RELEASED' ? 'is-released' : 'is-confirmed';
      return `
        <article class="ip-tracker-card">
          <div class="ip-tracker-card-top">
            <span class="ip-faction-pill" data-faction="${escapeHtml(fMeta.slug)}">
              <span class="faction-glyph-dot" aria-hidden="true">${fMeta.glyph}</span>
              <span>${escapeHtml(entry.faction)}</span>
            </span>
            <span class="ip-status-pill ${statusCls}">${escapeHtml(entry.status)}</span>
          </div>
          <div class="ip-tracker-card-date">${escapeHtml(entry.releaseDate)}</div>
          <p class="ip-tracker-card-notes">${escapeHtml(entry.keyNotes)}</p>
        </article>
      `;
    })
    .join('');
}

function buildFlywheelNodeButton(node: FlywheelNode, posClass: string): string {
  const isAct = node.id === selectedFlywheelId;
  return `
    <button
      type="button"
      class="ip-fw-node ${posClass}${isAct ? ' is-active' : ''}"
      data-ip-fw="${escapeHtml(node.id)}"
      aria-pressed="${isAct ? 'true' : 'false'}"
    >
      <span class="ip-fw-node-meta">
        <span class="ip-fw-node-num">0${node.stageNumber}</span>
        <span class="ip-fw-node-time">${escapeHtml(node.horizon)}</span>
      </span>
      <span class="ip-fw-node-title">${escapeHtml(node.shortTitle)}</span>
      <span class="ip-fw-node-desc">${escapeHtml(node.summary)}</span>
    </button>
  `;
}

function renderForecastRowsHtml(rows: FlywheelForecastRow[], activeStage: FlywheelStageId): string {
  return rows
    .map((row) => {
      const matched = row.stageIds.includes(activeStage);
      return `
        <tr class="ip-fc-row${matched ? ' is-fw-match' : ''}" data-fc-stages="${escapeHtml(row.stageIds.join(','))}">
          <td class="ip-fc-ed">
            <div class="ip-fc-ed-name">${escapeHtml(row.edition)}</div>
            <div class="ip-fc-ed-years">${escapeHtml(row.tabletopYears)}</div>
          </td>
          <td class="ip-fc-focus">${escapeHtml(row.campaignFocus)}</td>
          <td class="ip-fc-progress">
            <div class="ip-fc-status">${escapeHtml(row.statusLabel)}</div>
            <div class="ip-fc-bar" aria-hidden="true">
              <span class="ip-fc-bar-fill${row.isPrediction ? ' is-forecast' : ''}" data-pct="${row.progressPct}"></span>
            </div>
          </td>
          <td class="ip-fc-window">
            <span class="ip-fc-window-pill${row.isPrediction ? ' is-forecast' : ''}">${escapeHtml(row.novelWindow)}</span>
            <div class="ip-fc-read">${escapeHtml(row.flywheelRead)}</div>
          </td>
        </tr>
      `;
    })
    .join('');
}

export function renderIpDirection(
  targetEl?: HTMLElement | null,
  opts?: { pacingModuleHtml?: string }
): void {
  const root = targetEl || document.getElementById('shifts-ip-host');
  if (!root) return;

  const data = IP_DIRECTION_DATA;
  const activeEra = data.eras.find((e) => e.id === selectedEraId) || data.eras[data.eras.length - 1];
  const activeNode = data.flywheelNodes.find((n) => n.id === selectedFlywheelId) || data.flywheelNodes[0];

  const releasedCount = data.trackerEntries.filter((e) => e.status === 'RELEASED').length;
  const confirmedCount = data.trackerEntries.filter((e) => e.status === 'CONFIRMED').length;
  const visibleEntries =
    trackerFilter === 'ALL'
      ? data.trackerEntries
      : data.trackerEntries.filter((e) => e.status === trackerFilter);

  const [s1, s2, s3, s4] = data.flywheelNodes;

  root.innerHTML = `
    <!-- SECTION 1: Hero Header & Core Premise Callout -->
    <section class="ui-panel ip-hero">
      <div class="ip-hero-header">
        <div class="ip-kicker">${escapeHtml(data.hero.kicker)}</div>
        <h2 class="ip-hero-title">${escapeHtml(data.hero.title)}</h2>
        <p class="ip-hero-subtitle">${escapeHtml(data.hero.subtitle)}</p>
      </div>

      <figure class="ip-dataslate" aria-label="Games Workshop business model quote">
        <div class="ip-dataslate-chrome">
          <span>DATA-SLATE // CORP-MODEL-GW</span>
          <span>PRIMARY DIRECTIVE</span>
        </div>
        <blockquote class="ip-dataslate-quote">&ldquo;${escapeHtml(data.hero.quote)}&rdquo;</blockquote>
        <figcaption class="ip-dataslate-source">— <em>${escapeHtml(data.hero.quoteSource)}</em></figcaption>
      </figure>

      <div class="ip-compare-grid">
        ${data.comparisons
          .map((c) => {
            const fm = getFactionToken(c.factionSlug);
            return `
              <article class="ip-compare-card" data-faction="${escapeHtml(fm.slug)}">
                <div class="ip-compare-top">
                  <span class="ip-compare-glyph" aria-hidden="true">${fm.glyph}</span>
                  <span class="ip-compare-tag">${escapeHtml(c.eraTag)}</span>
                </div>
                <h3 class="ip-compare-title">${escapeHtml(c.label)}</h3>
                <p class="ip-compare-summary">${escapeHtml(c.summary)}</p>
                <p class="ip-compare-role">${escapeHtml(c.role)}</p>
              </article>
            `;
          })
          .join('')}
      </div>
    </section>

    <!-- SECTION 2: The 4-Era Leadership & Narrative Timeline -->
    <section class="ui-panel ip-section" aria-labelledby="ip-eras-heading">
      <div class="ip-section-head">
        <div>
          <div class="ip-section-kicker">SECTION 02 // 1987 – PRESENT</div>
          <h2 id="ip-eras-heading" class="ip-section-title">The 4-Era Leadership &amp; Narrative Timeline</h2>
          <p class="ip-section-sub">Select any era node to inspect its leadership, key authors, and canon posture.</p>
        </div>
      </div>

      <div class="ip-timeline-wrap">
        <div class="ip-timeline-rail" aria-hidden="true"></div>
        <div class="ip-timeline-nodes" role="group" aria-label="4-Era timeline selector">
          ${data.eras
            .map((era) => {
              const isAct = era.id === activeEra.id;
              return `
                <button
                  type="button"
                  class="ip-era-node${isAct ? ' is-active' : ''}"
                  data-ip-era="${escapeHtml(era.id)}"
                  data-accent="${escapeHtml(era.accentToken)}"
                  aria-pressed="${isAct ? 'true' : 'false'}"
                >
                  <span class="ip-era-dot-row">
                    <span class="ip-era-dot" aria-hidden="true"></span>
                    <span class="ip-era-node-num">ERA ${escapeHtml(era.numeral)}</span>
                  </span>
                  <span class="ip-era-node-years">${escapeHtml(era.years)}</span>
                  <span class="ip-era-node-title">${escapeHtml(era.shortTitle)}</span>
                  <span class="ip-era-node-tag">${escapeHtml(era.phaseTag)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>

      <div id="ip-era-detail-host">${renderEraDetailHtml(activeEra)}</div>
    </section>

    <!-- SECTION 3: The "Plastic-First" Flywheel Diagram -->
    <section class="ui-panel ip-section" aria-labelledby="ip-flywheel-heading">
      <div class="ip-section-head">
        <div>
          <div class="ip-section-kicker">SECTION 03 // PRODUCTION CYCLE</div>
          <h2 id="ip-flywheel-heading" class="ip-section-title">The &ldquo;Plastic-First&rdquo; Flywheel</h2>
          <p class="ip-section-sub">Hover or click any stage to see why each step sits where it does in the release cycle.</p>
        </div>
      </div>

      <div class="ip-fw-layout">
        <div class="ip-fw-diagram" aria-label="4-stage Plastic-First cyclic flywheel diagram">
          <svg class="ip-fw-svg" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <marker id="ip-fw-arrow" viewBox="0 0 12 12" refX="9.5" refY="6" markerWidth="10" markerHeight="10" orient="auto">
                <path d="M 1 1.5 L 11 6 L 1 10.5 z" fill="var(--primary)" />
              </marker>
            </defs>
            <!-- Outer subtle guide track -->
            <rect x="135" y="75" width="330" height="270" rx="135" ry="135" class="ip-fw-track" />
            <!-- 4 directional cycle arcs: 1 → 2 → 3 → 4 → 1 -->
            <path d="M 248 64 Q 300 40 352 64" class="ip-fw-arc" marker-end="url(#ip-fw-arrow)" />
            <path d="M 480 156 Q 512 210 480 264" class="ip-fw-arc" marker-end="url(#ip-fw-arrow)" />
            <path d="M 352 356 Q 300 380 248 356" class="ip-fw-arc" marker-end="url(#ip-fw-arrow)" />
            <path d="M 120 264 Q 88 210 120 156" class="ip-fw-arc" marker-end="url(#ip-fw-arrow)" />
          </svg>

          <div class="ip-fw-hub" aria-hidden="true">
            <span class="ip-fw-hub-kicker">CYCLE</span>
            <span class="ip-fw-hub-title">Plastic-First<br />Engine</span>
            <span class="ip-fw-hub-sub">18–36 mo lead</span>
          </div>

          <div class="ip-fw-grid">
            ${buildFlywheelNodeButton(s1, 'pos-tl')}
            <div class="ip-fw-mobile-arrow" aria-hidden="true">↓</div>
            ${buildFlywheelNodeButton(s2, 'pos-tr')}
            <div class="ip-fw-mobile-arrow" aria-hidden="true">↓</div>
            ${buildFlywheelNodeButton(s4, 'pos-bl')}
            <div class="ip-fw-mobile-arrow ip-fw-mobile-arrow--swap" aria-hidden="true">↓</div>
            ${buildFlywheelNodeButton(s3, 'pos-br')}
          </div>
          <div class="ip-fw-mobile-loop" aria-hidden="true">↺ Stage 4 feeds new players back into Stage 1</div>
        </div>

        <div id="ip-fw-readout-host">${renderFlywheelReadoutHtml(activeNode)}</div>
      </div>

      ${opts?.pacingModuleHtml
        ? `<div class="ip-fc-embedded">${opts.pacingModuleHtml}</div>`
        : `<div class="ip-fc-panel" aria-labelledby="ip-fc-heading">
            <div class="ip-fc-head">
              <div class="ip-fc-head-left">
                <div class="ip-tracker-kicker-row">
                  <span class="ip-section-kicker">TEMPORAL LAG → FLYWHEEL FORECAST</span>
                  <span class="ip-fc-model-badge">${escapeHtml(data.forecastBadge)}</span>
                </div>
                <h3 id="ip-fc-heading" class="ip-fc-title">Edition vs. Novel Pacing (Predicting the Flywheel)</h3>
                <p class="ip-section-sub">${escapeHtml(data.forecastNote)}</p>
              </div>
            </div>
            <div class="ip-fc-table-wrap">
              <table class="ip-fc-table">
                <thead>
                  <tr>
                    <th scope="col">Edition</th>
                    <th scope="col">Tabletop Front</th>
                    <th scope="col">BL Completion</th>
                    <th scope="col">Novel Wave Window &amp; Flywheel Stage</th>
                  </tr>
                </thead>
                <tbody id="ip-fc-tbody">${renderForecastRowsHtml(data.flywheelForecasts, activeNode.id)}</tbody>
              </table>
            </div>
          </div>`}
    </section>

    <!-- SECTION 4: Confirmed 11th Edition Tracker (As of January 2027) -->
    <section class="ui-panel ip-section" aria-labelledby="ip-tracker-heading">
      <div class="ip-section-head ip-section-head--split">
        <div>
          <div class="ip-tracker-kicker-row">
            <span class="ip-section-kicker">SECTION 04 // ${escapeHtml(data.trackerAsOf.toUpperCase())}</span>
            <span class="ip-confirmed-only-badge">${escapeHtml(data.trackerBadge)}</span>
          </div>
          <h2 id="ip-tracker-heading" class="ip-section-title">Confirmed 11th Edition Tracker</h2>
          <p class="ip-section-sub">${escapeHtml(data.trackerNote)}</p>
        </div>

        <div class="ui-seg-group ip-tracker-filters" role="group" aria-label="Filter 11th Edition codex status">
          <button type="button" class="ui-seg-btn${trackerFilter === 'ALL' ? ' is-active' : ''}" data-ip-filter="ALL" aria-pressed="${trackerFilter === 'ALL' ? 'true' : 'false'}">All (${data.trackerEntries.length})</button>
          <button type="button" class="ui-seg-btn${trackerFilter === 'RELEASED' ? ' is-active' : ''}" data-ip-filter="RELEASED" aria-pressed="${trackerFilter === 'RELEASED' ? 'true' : 'false'}">Released (${releasedCount})</button>
          <button type="button" class="ui-seg-btn${trackerFilter === 'CONFIRMED' ? ' is-active' : ''}" data-ip-filter="CONFIRMED" aria-pressed="${trackerFilter === 'CONFIRMED' ? 'true' : 'false'}">Confirmed (${confirmedCount})</button>
        </div>
      </div>

      <div class="ip-tracker-layout">
        <div class="ip-tracker-main">
          <div class="ip-tracker-table-wrap">
            <table class="ip-tracker-table">
              <thead>
                <tr>
                  <th scope="col">Faction</th>
                  <th scope="col">Status</th>
                  <th scope="col">Date</th>
                  <th scope="col">Key Notes</th>
                </tr>
              </thead>
              <tbody id="ip-tracker-tbody">${renderTrackerRowsHtml(visibleEntries)}</tbody>
            </table>
          </div>
          <div id="ip-tracker-cards" class="ip-tracker-cards">${renderTrackerCardsHtml(visibleEntries)}</div>
        </div>

        <aside class="ip-front-card" aria-label="Current Narrative Front: 11th Edition Armageddon">
          <div class="ip-front-kicker">${escapeHtml(data.currentFront.editionLabel)}</div>
          <h3 class="ip-front-title">${escapeHtml(data.currentFront.title)}</h3>
          <div class="ip-front-op">${escapeHtml(data.currentFront.operation)}</div>
          <p class="ip-front-summary">${escapeHtml(data.currentFront.summary)}</p>
          <div class="ip-front-combatants">
            ${data.currentFront.combatants
              .map((cb) => {
                const fm = getFactionToken(cb.factionSlug);
                return `
                  <span class="ip-faction-pill" data-faction="${escapeHtml(fm.slug)}">
                    <span class="faction-glyph-dot" aria-hidden="true">${fm.glyph}</span>
                    <span>${escapeHtml(cb.name)}</span>
                  </span>
                `;
              })
              .join('')}
          </div>
        </aside>
      </div>
    </section>
  `;

  // Wire Era Timeline buttons
  const eraHost = document.getElementById('ip-era-detail-host');
  root.querySelectorAll<HTMLButtonElement>('[data-ip-era]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextId = btn.dataset.ipEra as IpEraId;
      const found = data.eras.find((e) => e.id === nextId);
      if (!found) return;
      selectedEraId = nextId;
      root.querySelectorAll<HTMLButtonElement>('[data-ip-era]').forEach((b) => {
        const isAct = b.dataset.ipEra === nextId;
        b.classList.toggle('is-active', isAct);
        b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
      });
      if (eraHost) eraHost.innerHTML = renderEraDetailHtml(found);
    });
  });

  // Wire Flywheel node buttons (click + hover) — also highlights matching Temporal Lag forecast rows!
  const fwHost = document.getElementById('ip-fw-readout-host');
  const syncForecastHighlight = (stageId: FlywheelStageId) => {
    root.querySelectorAll<HTMLTableRowElement>('[data-fc-stages]').forEach((tr) => {
      const stages = (tr.dataset.fcStages || '').split(',');
      tr.classList.toggle('is-fw-match', stages.includes(stageId));
    });
  };
  const activateFlywheel = (nextId: FlywheelStageId) => {
    const found = data.flywheelNodes.find((n) => n.id === nextId);
    if (!found) return;
    selectedFlywheelId = nextId;
    root.querySelectorAll<HTMLButtonElement>('[data-ip-fw]').forEach((b) => {
      const isAct = b.dataset.ipFw === nextId;
      b.classList.toggle('is-active', isAct);
      b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
    if (fwHost) fwHost.innerHTML = renderFlywheelReadoutHtml(found);
    syncForecastHighlight(nextId);
  };
  root.querySelectorAll<HTMLButtonElement>('[data-ip-fw]').forEach((btn) => {
    const id = btn.dataset.ipFw as FlywheelStageId;
    btn.addEventListener('click', () => activateFlywheel(id));
    btn.addEventListener('mouseenter', () => activateFlywheel(id));
    btn.addEventListener('focus', () => activateFlywheel(id));
  });
  syncForecastHighlight(selectedFlywheelId);

  // Wire 11th Edition Tracker filter buttons
  const tbody = document.getElementById('ip-tracker-tbody');
  const cards = document.getElementById('ip-tracker-cards');
  root.querySelectorAll<HTMLButtonElement>('[data-ip-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = (btn.dataset.ipFilter || 'ALL') as 'ALL' | EditionStatus;
      trackerFilter = f;
      root.querySelectorAll<HTMLButtonElement>('[data-ip-filter]').forEach((b) => {
        const isAct = b.dataset.ipFilter === f;
        b.classList.toggle('is-active', isAct);
        b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
      });
      const nextEntries =
        f === 'ALL' ? data.trackerEntries : data.trackerEntries.filter((e) => e.status === f);
      if (tbody) tbody.innerHTML = renderTrackerRowsHtml(nextEntries);
      if (cards) cards.innerHTML = renderTrackerCardsHtml(nextEntries);
    });
  });
}
