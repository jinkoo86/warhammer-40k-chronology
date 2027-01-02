import { FACTION_GUIDES } from '../data/factionGuides';
import { BOOKS, BOOK_MAP, ERA_MAP, FACTION_GUIDE_MAP, GALAXY_LOCATIONS, MAJOR_SHIFTS_DATA, OMNIBUSES, ensureMajorShiftsLoaded } from '../core/catalog';
import { escapeHtml, pulseElement } from '../core/dom';
import { LORE_ROLE_META, getBookLoreRoles, isZh, tBookSeries, tBookTitle, tEra, tFactionGuide, tLoc, tOmniTitle, ui } from '../core/i18n';
import { navigateFromShiftJump, navigateToGraphSelection, pushAppUrl } from '../core/nav';
import { switchTab } from '../core/shell';
import { state } from '../core/state';
import { GALAXY_LOC_MAP } from '../views/map';

let cmdPaletteOpen = false;

let cmdPaletteItems = [];

let cmdPaletteIndex = 0;

function buildCmdPaletteCandidates(query) {
      const q = (query || '').trim().toLowerCase();
      const out = [];
      const addItem = (item) => {
        if (!q || item.hay.includes(q)) out.push(item);
      };

      // Quick starter picks when query is empty
      if (!q) {
        const featured = [
          { type: 'book', id: 'horus-rising' },
          { type: 'book', id: 'xenos' },
          { type: 'book', id: 'fall-of-cadia' },
          { type: 'book', id: 'infinite-and-divine' },
          { type: 'book', id: 'lion-son-of-forest' },
          { type: 'world', id: 'terra' },
          { type: 'world', id: 'cadia' },
          { type: 'shift', id: 'gathering-storm-great-rift' },
          { type: 'shift', id: 'arks-of-omen' },
          { type: 'faction', id: 'necrons' }
        ];
        featured.forEach(f => {
          if (f.type === 'book' && BOOK_MAP[f.id]) {
            const b = BOOK_MAP[f.id];
            out.push({ kind: 'book', id: b.id, group: ui('Books', '书目'), title: tBookTitle(b), sub: `${b.author} · ${b.pubYear}`, badge: getBookLoreRoles(b)[0], hay: '' });
          } else if (f.type === 'world' && GALAXY_LOC_MAP[f.id]) {
            const w = GALAXY_LOC_MAP[f.id];
            out.push({ kind: 'world', id: w.id, group: ui('Galaxy Worlds', '星区世界'), title: tLoc(w, 'name'), sub: tLoc(w, 'seg'), badge: null, hay: '' });
          } else if (f.type === 'shift' && MAJOR_SHIFTS_DATA && MAJOR_SHIFTS_DATA.shifts) {
            const s = MAJOR_SHIFTS_DATA.shifts.find(x => x.id === f.id);
            if (s) out.push({ kind: 'shift', id: s.id, group: ui('Major Shifts', '重大剧变'), title: isZh() ? s.zhTitle : s.title, sub: s.realWorldDate, badge: null, hay: '' });
          } else if (f.type === 'faction' && FACTION_GUIDE_MAP[f.id]) {
            const fg = FACTION_GUIDE_MAP[f.id];
            out.push({ kind: 'faction', id: fg.id, group: ui('Factions', '阵营'), title: tFactionGuide(fg).name, sub: tFactionGuide(fg).vibe, badge: null, hay: '' });
          }
        });
        return out;
      }

      // 1. Books (capped cleanly after ranking)
      const bookHits = [];
      BOOKS.forEach(b => {
        const dt = tBookTitle(b);
        const hay = `${b.title} ${dt} ${b.author} ${b.series} ${tBookSeries(b)} ${b.pubYear} ${b.inUniverseDate} ${b.keyEvent} ${(b.factions || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return;
        const score = (b.title.toLowerCase().startsWith(q) || dt.toLowerCase().startsWith(q)) ? 0 : (b.title.toLowerCase().includes(q) || dt.toLowerCase().includes(q) ? 1 : 2);
        bookHits.push({ score, kind: 'book', id: b.id, group: ui('Books', '书目'), title: dt, sub: `${b.author} · ${b.pubYear} · ${tEra(ERA_MAP[b.era]).short}`, badge: getBookLoreRoles(b)[0], hay });
      });
      bookHits.sort((a, b) => a.score - b.score).slice(0, 10).forEach(h => out.push(h));

      // 2. Omnibuses
      OMNIBUSES.forEach(o => {
        const dt = tOmniTitle(o);
        const hay = `${o.title} ${dt} ${o.author} ${o.pubYear}`.toLowerCase();
        addItem({ kind: 'omni', id: o.id, group: ui('Omnibuses', '合集'), title: dt, sub: `${o.author} · ${o.bookIds.length} ${ui('works', '部')}`, badge: null, hay });
      });

      // 3. Factions
      FACTION_GUIDES.forEach(fg => {
        const tf = tFactionGuide(fg);
        const hay = `${fg.name} ${fg.zhName || ''} ${tf.vibe} ${fg.id}`.toLowerCase();
        addItem({ kind: 'faction', id: fg.id, group: ui('Factions', '阵营'), title: tf.name, sub: tf.vibe, badge: null, hay });
      });

      // 4. Galaxy Worlds
      GALAXY_LOCATIONS.forEach(w => {
        const hay = `${w.name} ${w.short} ${tLoc(w, 'name')} ${tLoc(w, 'homeOf')} ${tLoc(w, 'seg')}`.toLowerCase();
        addItem({ kind: 'world', id: w.id, group: ui('Galaxy Worlds', '星区世界'), title: tLoc(w, 'name'), sub: `${tLoc(w, 'seg')} · ${tLoc(w, 'homeShort')}`, badge: null, hay });
      });

      // 5. Major Shifts, Primarchs & Movers
      if (MAJOR_SHIFTS_DATA) {
        (MAJOR_SHIFTS_DATA.shifts || []).forEach(s => {
          const ttl = isZh() ? s.zhTitle : s.title;
          const hay = `${s.title} ${s.zhTitle} ${s.realWorldDate} ${s.eraLabel} ${s.summary}`.toLowerCase();
          addItem({ kind: 'shift', id: s.id, group: ui('Major Shifts', '重大剧变'), title: ttl, sub: `${s.realWorldDate} · ${isZh() ? s.zhImpactTier : s.impactTier}`, badge: null, hay });
        });
        const pm = MAJOR_SHIFTS_DATA.powerMatrix || {};
        [...(pm.primarchs || []), ...(pm.movers || [])].forEach(p => {
          const nm = isZh() ? (p.zhName || p.name) : p.name;
          const st = isZh() ? (p.zhStatus || p.status || '') : (p.status || '');
          const hay = `${p.name} ${p.zhName || ''} ${p.faction || ''} ${p.zhFaction || ''} ${p.status || ''} ${p.zhStatus || ''}`.toLowerCase();
          addItem({ kind: 'mover', id: p.id, group: ui('M42 Figures', 'M42 人物'), title: nm, sub: `${isZh() ? (p.zhFaction || p.faction) : p.faction} · ${st}`, badge: null, hay });
        });
      }

      return out.slice(0, 28);
    }

function executeCmdPaletteItem(item) {
      if (!item) return;
      closeCmdPalette();
      if (item.kind === 'book') {
        navigateToGraphSelection({ book: item.id });
      } else if (item.kind === 'omni') {
        navigateToGraphSelection({ omni: item.id });
      } else if (item.kind === 'faction') {
        navigateToGraphSelection({ faction: item.id });
      } else if (item.kind === 'world') {
        navigateFromShiftJump({ view: 'map', world: item.id });
      } else if (item.kind === 'shift') {
        state.shiftsMode = 'chain';
        state.shiftsCategory = 'all';
        state.drawerOpen = false;
        switchTab('shifts', { fromHash: true });
        pushAppUrl({ tab: 'shifts', shiftsTab: 'chain' });
        const focusShift = () => {
          if (state.activeTab !== 'shifts') return;
          const el = document.getElementById('shift-card-' + item.id);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            pulseElement(el.querySelector('.shift-card') || el);
          }
        };
        if (MAJOR_SHIFTS_DATA) requestAnimationFrame(focusShift);
        else ensureMajorShiftsLoaded().then(() => requestAnimationFrame(focusShift)).catch(() => {});
      } else if (item.kind === 'mover') {
        state.shiftsMode = 'm42';
        state.powerGroupFilter = 'all';
        state.powerStatusFilter = 'all';
        state.drawerOpen = false;
        switchTab('shifts', { fromHash: true });
        pushAppUrl({ tab: 'shifts', shiftsTab: 'm42' });
        const focusMover = () => {
          if (state.activeTab !== 'shifts') return;
          const el = document.querySelector(`[data-power-card="${item.id}"]`) || document.getElementById('view-shifts');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            pulseElement(el);
          }
        };
        if (MAJOR_SHIFTS_DATA) requestAnimationFrame(focusMover);
        else ensureMajorShiftsLoaded().then(() => requestAnimationFrame(focusMover)).catch(() => {});
      }
    }

function renderCmdPaletteResults() {
      const inp = document.getElementById('cmd-palette-input');
      const listEl = document.getElementById('cmd-palette-results');
      const cntEl = document.getElementById('cmd-palette-count');
      if (!listEl) return;
      cmdPaletteItems = buildCmdPaletteCandidates(inp ? inp.value : '');
      if (cmdPaletteIndex >= cmdPaletteItems.length) cmdPaletteIndex = 0;
      if (cntEl) cntEl.textContent = isZh() ? `${cmdPaletteItems.length} 条结果` : `${cmdPaletteItems.length} results`;

      if (!cmdPaletteItems.length) {
        listEl.innerHTML = `<div class="py-8 px-4 text-center text-xs text-[var(--muted-foreground)]">${ui('No matching books, omnibuses, factions, worlds, or shifts.', '未找到匹配的书目、合集、阵营、星区或剧变。')}</div>`;
        return;
      }

      const kindColor = {
        book: 'var(--primary)',
        omni: 'var(--chart-6)',
        faction: 'var(--chart-2)',
        world: 'var(--warning)',
        shift: 'var(--chart-4)',
        mover: 'var(--chart-3)'
      };
      listEl.innerHTML = cmdPaletteItems.map((it, i) => {
        const badgeMeta = it.badge && LORE_ROLE_META[it.badge];
        const badgeHtml = badgeMeta
          ? `<span class="role-badge ${badgeMeta.cls} shrink-0">${escapeHtml(isZh() ? badgeMeta.zhShort : badgeMeta.shortLabel)}</span>`
          : `<span class="text-[11px] font-mono shrink-0" style="color: ${kindColor[it.kind] || 'var(--muted-foreground)'};">${escapeHtml(it.group)}</span>`;
        return `
          <button type="button" data-cmd-idx="${i}" class="cmd-result-item${i === cmdPaletteIndex ? ' is-active' : ''}">
            <div class="min-w-0 flex items-center gap-2.5">
              <span class="w-2 h-2 rounded-full shrink-0" style="background: ${kindColor[it.kind] || 'var(--primary)'};"></span>
              <div class="min-w-0">
                <div class="text-xs sm:text-sm font-semibold text-[var(--foreground)] truncate">${escapeHtml(it.title)}</div>
                <div class="text-[11px] text-[var(--muted-foreground)] truncate">${escapeHtml(it.sub || '')}</div>
              </div>
            </div>
            ${badgeHtml}
          </button>
        `;
      }).join('');

      listEl.querySelectorAll('[data-cmd-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          executeCmdPaletteItem(cmdPaletteItems[Number(btn.dataset.cmdIdx)]);
        });
      });
    }

let lastCmdOpener = null;

function openCmdPalette() {
      if (!MAJOR_SHIFTS_DATA) {
        ensureMajorShiftsLoaded()
          .then(() => { if (cmdPaletteOpen) renderCmdPaletteResults(); })
          .catch(() => {});
      }
      const bd = document.getElementById('cmd-palette-backdrop');
      const inp = document.getElementById('cmd-palette-input');
      if (!bd || !inp) return;
      if (!cmdPaletteOpen && document.activeElement && document.activeElement !== document.body && !document.activeElement.closest('#cmd-palette-backdrop')) {
        lastCmdOpener = document.activeElement;
      }
      cmdPaletteOpen = true;
      cmdPaletteIndex = 0;
      bd.classList.remove('hidden');
      renderCmdPaletteResults();
      requestAnimationFrame(() => { inp.focus(); inp.select(); });
    }

function closeCmdPalette() {
      const bd = document.getElementById('cmd-palette-backdrop');
      if (!bd) return;
      cmdPaletteOpen = false;
      bd.classList.add('hidden');
      if (lastCmdOpener && typeof lastCmdOpener.focus === 'function' && document.contains(lastCmdOpener)) {
        try { lastCmdOpener.focus(); } catch (e) {}
      }
      lastCmdOpener = null;
    }

function initCommandPalette() {
      const openBtn = document.getElementById('open-cmd-palette-btn');
      const openMobBtn = document.getElementById('open-cmd-palette-btn-mobile');
      const closeBtn = document.getElementById('cmd-palette-close-btn');
      const bd = document.getElementById('cmd-palette-backdrop');
      const inp = document.getElementById('cmd-palette-input');

      if (openBtn) openBtn.addEventListener('click', (ev) => { ev.stopPropagation(); openCmdPalette(); });
      if (openMobBtn) openMobBtn.addEventListener('click', (ev) => { ev.stopPropagation(); openCmdPalette(); });
      if (closeBtn) closeBtn.addEventListener('click', () => closeCmdPalette());
      if (bd) bd.addEventListener('click', (ev) => { if (ev.target === bd) closeCmdPalette(); });

      if (inp) {
        inp.addEventListener('input', () => {
          cmdPaletteIndex = 0;
          renderCmdPaletteResults();
        });
        inp.addEventListener('keydown', (ev) => {
          if (ev.key === 'ArrowDown') {
            ev.preventDefault();
            if (!cmdPaletteItems.length) return;
            cmdPaletteIndex = (cmdPaletteIndex + 1) % cmdPaletteItems.length;
            renderCmdPaletteResults();
          } else if (ev.key === 'ArrowUp') {
            ev.preventDefault();
            if (!cmdPaletteItems.length) return;
            cmdPaletteIndex = (cmdPaletteIndex - 1 + cmdPaletteItems.length) % cmdPaletteItems.length;
            renderCmdPaletteResults();
          } else if (ev.key === 'Enter') {
            ev.preventDefault();
            if (cmdPaletteItems[cmdPaletteIndex]) executeCmdPaletteItem(cmdPaletteItems[cmdPaletteIndex]);
          }
        });
      }

      document.addEventListener('keydown', (ev) => {
        if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
          ev.preventDefault();
          if (cmdPaletteOpen) closeCmdPalette();
          else openCmdPalette();
          return;
        }
        if (cmdPaletteOpen && ev.key === 'Tab') {
          const dlg = document.getElementById('cmd-palette-dialog');
          if (!dlg) return;
          const focusables = [...dlg.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')]
            .filter(el => el.offsetParent !== null);
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (ev.shiftKey && (document.activeElement === first || !dlg.contains(document.activeElement))) {
            ev.preventDefault();
            last.focus();
          } else if (!ev.shiftKey && (document.activeElement === last || !dlg.contains(document.activeElement))) {
            ev.preventDefault();
            first.focus();
          }
        }
      });
    }

document.addEventListener('click', (ev) => {
      const btn = ev.target && ev.target.closest ? ev.target.closest('[data-nav-tab]') : null;
      if (!btn) return;
      const tab = btn.getAttribute('data-nav-tab');
      if (tab && typeof switchTab === 'function') switchTab(tab);
    });

export { closeCmdPalette, cmdPaletteOpen, initCommandPalette, renderCmdPaletteResults };
