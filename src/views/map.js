import { FACTION_GUIDES } from '../data/factionGuides';
import { buildInspectorEmptyHtml, closeDetailDrawer, renderInspector, resetDrawerKey, syncDrawerDom, toggleBookSelection } from '../components/drawer';
import { BOOKS, BOOK_GALAXY_MAP, BOOK_MAP, BOOK_TO_OMNIS, ERAS, ERA_MAP, FACTION_GUIDE_MAP, GALAXY_LOCATIONS, OMNIBUSES, TRACK_MAP, bookMatchesActiveFaction } from '../core/catalog';
import { escapeHtml } from '../core/dom';
import { getSceneArt } from '../core/art';
import { getFactionGlyph, resolveFactionSlug } from '../core/factionTokens';
import { ZH_SEG_MAP, bookMatchesCueFilter, getBookLoreCues, getBookSearchHaystack, isZh, renderLoreRoleBadgesHtml, tBookField, tBookTitle, tEra, tFaction, tFormat, tLoc, tOmniTitle, tPubYear, tTimelineMeta, tTrack, ui } from '../core/i18n';
import { navigateFromShiftJump, navigateToGraphSelection, recordNavOrigin, syncMapUrl } from '../core/nav';
import { ALL_FORMATS, state } from '../core/state';
import { getBookFormat, normalizeSearchText } from './graph';

const GALAXY_LOC_MAP = Object.fromEntries(GALAXY_LOCATIONS.map(l => [l.id, l]));

const MAP_SEGMENTUMS = [
      { id: 'solar', short: 'Solar', name: 'Segmentum Solar', zhName: '太阳星域', color: '#f59e0b', desc: 'Inner core anchored on Terra, the Golden Throne, and the Astronomican.', zhDesc: '以泰拉、黄金王座与星炬为核心的帝国中枢星域。' },
      { id: 'obscurus', short: 'Obscurus', name: 'Segmentum Obscurus', zhName: '朦胧星域', color: '#f43f5e', desc: 'Northern-west frontier torn open by the Eye of Terror, Cadia, and Caliban.', zhDesc: '受恐惧之眼、卡迪亚与卡利班撕裂的西北边疆。' },
      { id: 'pacificus', short: 'Pacificus', name: 'Segmentum Pacificus', zhName: '太平星域', color: '#38bdf8', desc: 'Western galactic arm hosting the Sabbat Worlds, Varangantua, and Halo Scar.', zhDesc: '涵盖萨巴特世界、瓦兰甘图亚与光环裂隙的西方星域。' },
      { id: 'tempestus', short: 'Tempestus', name: 'Segmentum Tempestus', zhName: '风暴星域', color: '#22c55e', desc: 'Southern warzones of Rynn’s World, Krieg/Catachan fronts, and Nocturne.', zhDesc: '涵盖莱恩世界、克里格/卡塔昌战线与夜曲星的南方星域。' },
      { id: 'ultima', short: 'Ultima', name: 'Ultima Segmentum', zhName: '极限星域', color: '#818cf8', desc: 'Vast eastern realm of Ultramar, Baal, Pariah Nexus, T’au, and the Eastern Fringe.', zhDesc: '涵盖奥特拉玛、巴尔、静滞星域、钛帝国与东方边缘的辽阔星域。' },
      { id: 'other', short: 'Webway & Void', name: 'Webway & Multi-Sector', zhName: '网道与跨星区', color: '#a855f7', desc: 'Commorragh inside the Webway and multi-sector anthologies.', zhDesc: '网道中的科摩罗及横跨多星区的故事集。' }
    ];

const MAP_SEGMENTUM_MAP = Object.fromEntries(MAP_SEGMENTUMS.map(s => [s.id, s]));

function getLocSegmentumId(loc) {
      if (!loc) return 'other';
      const s = String(loc.seg || '').toLowerCase();
      if (s.includes('webway') || s.includes('all segmenta')) return 'other';
      if (s.includes('solar')) return 'solar';
      if (s.includes('obscurus')) return 'obscurus';
      if (s.includes('pacificus')) return 'pacificus';
      if (s.includes('tempestus')) return 'tempestus';
      if (s.includes('ultima')) return 'ultima';
      return 'other';
    }

function tSegmentum(seg) {
      if (!seg) return null;
      return {
        ...seg,
        label: isZh() ? seg.zhName : seg.name,
        shortLabel: isZh() ? seg.zhName : seg.short,
        descLabel: isZh() ? seg.zhDesc : seg.desc
      };
    }

function setMapSegmentum(segId) {
      const next = (segId && segId !== 'all' && MAP_SEGMENTUM_MAP[segId]) ? segId : 'all';
      state.mapSegmentum = (state.mapSegmentum === next && next !== 'all') ? 'all' : next;
      // Clear selected planet only if it lies outside the newly picked Segmentum
      if (state.mapSegmentum !== 'all') {
        const curList = (Array.isArray(state.selectedMapLocIds) && state.selectedMapLocIds.length)
          ? state.selectedMapLocIds
          : (state.selectedMapLocId ? [state.selectedMapLocId] : []);
        const kept = curList.filter(id => {
          const cl = GALAXY_LOC_MAP[id];
          return cl && getLocSegmentumId(cl) === state.mapSegmentum;
        });
        state.selectedMapLocIds = kept;
        state.selectedMapLocId = kept[0] || null;
        if (!kept.length && !state.selectedId && !state.pinnedOmniId) {
          state.planetBackId = null;
          state.drawerOpen = false;
        }
      }
      renderGalaxyMap();
      renderInspector();
      syncDrawerDom();
      syncMapUrl(true);
      if (typeof frameMapSegmentum === 'function') frameMapSegmentum(state.mapSegmentum);
    }

function renderMapSegmentumBar(byLoc, totalByLoc) {
      const bar = document.getElementById('map-segmentum-bar');
      if (!bar) return;
      const curSeg = state.mapSegmentum || 'all';
      const curEra = state.mapTimelineEra || 'all';
      const eraMeta = tTimelineMeta(curEra);
      const totalBooks = Object.values(byLoc).reduce((sum, list) => sum + (list ? list.length : 0), 0);
      const segCounts = {};
      const segTotals = {};
      const segWorlds = {};
      MAP_SEGMENTUMS.forEach(s => { segCounts[s.id] = 0; segTotals[s.id] = 0; segWorlds[s.id] = 0; });
      GALAXY_LOCATIONS.forEach(l => {
        const sid = getLocSegmentumId(l);
        segWorlds[sid] = (segWorlds[sid] || 0) + 1;
        segCounts[sid] = (segCounts[sid] || 0) + ((byLoc[l.id] || []).length);
        segTotals[sid] = (segTotals[sid] || 0) + (((totalByLoc && totalByLoc[l.id]) || []).length);
      });
      const sparseHintHtml = (curSeg !== 'all' && curEra !== 'all' && segCounts[curSeg] <= 1 && segTotals[curSeg] > segCounts[curSeg])
        ? `<span class="map-seg-hint"><span>${isZh()
            ? `${eraMeta.short} 仅 ${segCounts[curSeg]} 部（全部纪元 ${segTotals[curSeg]} 部）`
            : `${segCounts[curSeg]} in ${eraMeta.short} (${segTotals[curSeg]} across All Eras)`}</span><button type="button" id="map-seg-all-eras-btn" class="map-seg-hint-btn">${ui('View All Eras', '查看全部纪元')}</button></span>`
        : '';
      bar.innerHTML = [
        `<span class="text-xs font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('Segmentum:', '星域划分：')}</span>`,
        `<button type="button" data-map-seg-btn="all" aria-pressed="${curSeg === 'all'}" class="map-seg-pill ${curSeg === 'all' ? 'is-active' : ''}" style="--seg-color: var(--primary);"><span>${ui('All', '全部')}</span><span class="font-mono tabular-nums text-[var(--muted-foreground)]">${totalBooks}</span></button>`,
        ...MAP_SEGMENTUMS.map(seg => {
          const ts = tSegmentum(seg);
          const act = curSeg === seg.id;
          return `<button type="button" data-map-seg-btn="${seg.id}" aria-pressed="${act}" title="${escapeHtml(ts.label + ' — ' + ts.descLabel + ' (' + segWorlds[seg.id] + ' ' + ui('sectors', '个星区') + ')')}" class="map-seg-pill ${act ? 'is-active' : ''}" style="--seg-color: ${seg.color};"><span class="w-2 h-2 rounded-full shrink-0" style="background: ${seg.color};"></span><span>${escapeHtml(ts.shortLabel)}</span><span class="font-mono tabular-nums opacity-75">${segCounts[seg.id] || 0}</span></button>`;
        }),
        sparseHintHtml
      ].join('');
      bar.querySelectorAll('[data-map-seg-btn]').forEach(btn => {
        btn.addEventListener('click', () => setMapSegmentum(btn.getAttribute('data-map-seg-btn')));
      });
      const allErasBtn = document.getElementById('map-seg-all-eras-btn');
      if (allErasBtn) allErasBtn.addEventListener('click', () => setMapTimelineEra('all'));
    }

const LOC_HOME_FACTION_RX = {
      'terra': /^(imperium|terra|adeptus custodes|imperial fists|high lords of terra|sisters of silence)\b/i,
      'armageddon': /^(armageddon steel legion|steel legion)\b/i,
      'cadia': /^(astra militarum \(cadian|cadian)/i,
      'eye-of-terror': /^(chaos$|chaos space marines|black legion|iron warriors|thousand sons|tzeentch|emperor's children|word bearers|death guard|world eaters|night lords|alpha legion)/i,
      'fenris': /^(space wolves|vlka fenryka)/i,
      'caliban': /^(dark angels|the fallen)/i,
      'scarus': /^(inquisition)/i,
      'sabbat': /^(astra militarum|tanith|living saint sabbat)/i,
      'macharia': /^(adeptus mechanicus|mechanicum|lord solar macharius)/i,
      'hydraphur': /^(adeptus arbites|imperial navy|varangantua|enforcers|imperium \(civilians\)|imperium \(agri-world\))/i,
      'rynns-world': /^(crimson fists|death korps of krieg|catachan|pdf)/i,
      'isstvan': /^(sons of horus|luna wolves|word bearers|emperor's children|death guard|world eaters)/i,
      'prospero': /^(thousand sons|tzeentch)/i,
      'ullanor': /^(orks)/i,
      'maelstrom': /^(red corsairs|night lords|chaos space marines)/i,
      'baal': /^(blood angels|flesh tearers|red wings)/i,
      'macragge': /^(ultramarines|primaris marines)/i,
      'perlia': /^(astra militarum \(valhallan|valhallan)/i,
      'pariah-nexus': /^(necrons)/i,
      'tau-damocles': /^(t'au empire|farsight)/i,
      'nihilus-veil': /^(emperor's spears)/i,
      'commorragh': /^(drukhari|commorragh)/i,
      'alaitoc': /^(aeldari|ynnari|saim-hann)/i,
      'nostramo': /^(night lords)/i,
      'tsagualsa': /^(night lords)/i,
      'nocturne': /^(salamanders)/i,
      'chogoris': /^(white scars)/i
    };

const GENERIC_FACTION_UMBRELLA_RX = /^(imperium|chaos|xenos|space marines|imperium nihilus|abhumans|outcasts|imperium \(civilians\)|imperium \(agri-world\))$/i;

function isHomeFactionForLoc(locId, factionName) {
      const rx = LOC_HOME_FACTION_RX[locId];
      if (!rx || !factionName) return false;
      return rx.test(String(factionName).trim());
    }

function isUmbrellaFactionName(factionName) {
      return GENERIC_FACTION_UMBRELLA_RX.test(String(factionName || '').trim());
    }

function getMapVisitingBooks(scopeMode) {
      return scopeMode === 'all' ? getMapFilteredBooks(true) : getMapFilteredBooks(false);
    }

function getPlanetFactionBreakdown(locId, booksPool) {
      const loc = GALAXY_LOC_MAP[locId];
      if (!loc) return { loc: null, books: [], homeFactions: [], visitingSpecific: [], visitingUmbrellas: [], visitingAll: [] };
      const locBooks = (booksPool || []).filter(b => getBookGalaxyLocId(b) === locId).sort((a, b) => a.order - b.order);
      const homeMap = new Map();
      const visitMap = new Map();

      locBooks.forEach(b => {
        const rawFacs = Array.isArray(b.factions) ? b.factions : [];
        const seenInBook = new Set();
        rawFacs.forEach(raw => {
          const name = String(raw || '').trim();
          if (!name || seenInBook.has(name.toLowerCase())) return;
          seenInBook.add(name.toLowerCase());
          const isHome = locId !== 'galaxy-wide' && isHomeFactionForLoc(locId, name);
          const bucket = isHome ? homeMap : visitMap;
          if (!bucket.has(name)) {
            bucket.set(name, { name, count: 0, isUmbrella: isUmbrellaFactionName(name), events: [] });
          }
          const rec = bucket.get(name);
          rec.count += 1;
          rec.events.push({
            bookId: b.id,
            title: b.title,
            date: b.inUniverseDate || '',
            era: b.era,
            event: b.keyEvent || '',
            track: b.track,
            format: getBookFormat(b)
          });
        });
      });

      const sorter = (a, b) => b.count - a.count || a.name.localeCompare(b.name);
      const homeFactions = [...homeMap.values()].sort(sorter);
      const allVisitors = [...visitMap.values()];
      const visitingSpecific = allVisitors.filter(v => !v.isUmbrella).sort(sorter);
      const visitingUmbrellas = allVisitors.filter(v => v.isUmbrella).sort(sorter);
      return {
        loc,
        books: locBooks,
        homeFactions,
        visitingSpecific,
        visitingUmbrellas,
        visitingAll: [...visitingSpecific, ...visitingUmbrellas]
      };
    }

function getGalaxyVisitingByFaction(booksPool) {
      const facIndex = new Map();
      GALAXY_LOCATIONS.forEach(loc => {
        if (loc.id === 'galaxy-wide') return;
        const brk = getPlanetFactionBreakdown(loc.id, booksPool);
        brk.visitingSpecific.forEach(v => {
          if (!facIndex.has(v.name)) {
            facIndex.set(v.name, { name: v.name, totalAppearances: 0, planets: [] });
          }
          const entry = facIndex.get(v.name);
          entry.totalAppearances += v.count;
          entry.planets.push({
            loc,
            count: v.count,
            events: v.events
          });
        });
      });
      return [...facIndex.values()]
        .map(f => ({
          ...f,
          planets: f.planets.sort((a, b) => b.count - a.count || a.loc.name.localeCompare(b.loc.name))
        }))
        .sort((a, b) => b.planets.length - a.planets.length || b.totalAppearances - a.totalAppearances || a.name.localeCompare(b.name));
    }

function getBookGalaxyLocId(b) {
      return (b && BOOK_GALAXY_MAP[b.id]) || 'galaxy-wide';
    }

const GALAXY_LINKS = {
      'terra': ['cadia', 'armageddon', 'macragge', 'commorragh'],
      'armageddon': ['terra', 'rynns-world', 'ullanor', 'baal'],
      'cadia': ['eye-of-terror', 'terra', 'fenris', 'caliban'],
      'eye-of-terror': ['cadia', 'maelstrom', 'prospero', 'macragge'],
      'fenris': ['cadia', 'prospero', 'terra', 'armageddon'],
      'caliban': ['cadia', 'scarus', 'terra', 'nihilus-veil'],
      'scarus': ['caliban', 'sabbat', 'hydraphur', 'terra'],
      'sabbat': ['scarus', 'macharia', 'hydraphur', 'alaitoc'],
      'macharia': ['sabbat', 'hydraphur', 'alaitoc', 'rynns-world'],
      'hydraphur': ['scarus', 'sabbat', 'macharia', 'rynns-world'],
      'rynns-world': ['armageddon', 'hydraphur', 'macharia', 'perlia'],
      'isstvan': ['terra', 'prospero', 'cadia', 'macragge'],
      'prospero': ['isstvan', 'fenris', 'eye-of-terror', 'ullanor'],
      'ullanor': ['prospero', 'armageddon', 'baal', 'terra'],
      'maelstrom': ['eye-of-terror', 'macragge', 'baal', 'armageddon'],
      'baal': ['macragge', 'nihilus-veil', 'armageddon', 'pariah-nexus'],
      'macragge': ['terra', 'pariah-nexus', 'tau-damocles', 'baal'],
      'perlia': ['macragge', 'tau-damocles', 'rynns-world', 'armageddon'],
      'pariah-nexus': ['macragge', 'tau-damocles', 'baal', 'nihilus-veil'],
      'tau-damocles': ['macragge', 'perlia', 'pariah-nexus', 'baal'],
      'nihilus-veil': ['baal', 'pariah-nexus', 'commorragh', 'caliban'],
      'commorragh': ['terra', 'alaitoc', 'nihilus-veil', 'tau-damocles'],
      'alaitoc': ['sabbat', 'macharia', 'commorragh', 'pariah-nexus'],
      'nostramo': ['tsagualsa', 'maelstrom', 'macragge', 'eye-of-terror'],
      'tsagualsa': ['nostramo', 'maelstrom', 'alaitoc', 'nihilus-veil'],
      'nocturne': ['armageddon', 'rynns-world', 'terra', 'isstvan'],
      'chogoris': ['baal', 'ullanor', 'terra', 'prospero'],
      'galaxy-wide': ['terra', 'armageddon', 'macragge', 'cadia']
    };

const GALAXY_TIMELINE_META = {
      all: {
        short: 'All Eras',
        label: 'All Eras (M30 – M42+)',
        range: 'M29 – 012+.M42',
        galaxyState: 'Full 10,000-year view — pick any milestone above or press Play to step from M30 to M42+. Great Rift shown for reference.',
        riftMode: 'full',
        banner: 'IMPERIUM NIHILUS',
        bannerColor: '#c084fc',
        astroOpacity: 0.22
      },
      era1: {
        short: 'M30',
        label: 'Unification & Great Crusade',
        range: 'M29 – 004.M31',
        galaxyState: 'Unified Imperium expanding outward from Terra — Pre-Heresy · Great Rift does not exist yet.',
        riftMode: 'none',
        banner: 'GREAT CRUSADE · PRE-RIFT',
        bannerColor: '#f59e0b',
        astroOpacity: 0.36
      },
      era2: {
        short: 'M31',
        label: 'Horus Heresy & Siege of Terra',
        range: '004 – 014.M31',
        galaxyState: 'Civil war burns from Isstvan and Prospero to Terra — Astronomican strained · Pre-Rift.',
        riftMode: 'none',
        banner: 'HORUS HERESY · GALAXY AT WAR',
        bannerColor: '#f87171',
        astroOpacity: 0.14
      },
      era3: {
        short: 'M31–32',
        label: 'Scouring & War of the Beast',
        range: '014.M31 – 544.M32',
        galaxyState: 'Traitors driven into the Eye of Terror · War of the Beast strikes Terra · Pre-Rift.',
        riftMode: 'none',
        banner: 'THE SCOURING · POST-HERESY',
        bannerColor: '#94a3b8',
        astroOpacity: 0.22
      },
      era4: {
        short: 'Mid M41',
        label: 'Age of the Imperium',
        range: '240 – 931.M41',
        galaxyState: 'Sabbat Worlds, Scarus & Armageddon rage across an unbroken Imperium · Pre-Rift.',
        riftMode: 'none',
        banner: 'AGE OF THE IMPERIUM · M41',
        bannerColor: '#f59e0b',
        astroOpacity: 0.24
      },
      era5: {
        short: 'Late M41',
        label: 'The Time of Ending',
        range: '989 – 999.M41',
        galaxyState: 'Peak M41 conflicts culminate in the Fall of Cadia — fracture begins tearing open at 999.M41.',
        riftMode: 'forming',
        banner: 'EVE OF THE GREAT RIFT · 999.M41',
        bannerColor: '#f87171',
        astroOpacity: 0.20
      },
      era6: {
        short: 'Early M42',
        label: 'Era Indomitus & Dawn of Fire',
        range: '999.M41 – 012.M42',
        galaxyState: 'The Great Rift splits the galaxy into Imperium Sanctus and darkened Imperium Nihilus.',
        riftMode: 'full',
        banner: 'IMPERIUM NIHILUS',
        bannerColor: '#c084fc',
        astroOpacity: 0.16
      },
      era7: {
        short: 'M42+',
        label: 'Dark Imperium & Nihilus',
        range: '012+.M42',
        galaxyState: 'Plague Wars in Ultramar, Pariah Nexus awakes, and the Lion returns in Imperium Nihilus.',
        riftMode: 'full',
        banner: 'IMPERIUM NIHILUS',
        bannerColor: '#c084fc',
        astroOpacity: 0.15
      }
    };

function getMapEraIndex(eraId) {
      if (!eraId || eraId === 'all' || !ERA_MAP[eraId]) return -1;
      return ERA_MAP[eraId].index;
    }

function getMapFilteredBooks(ignoreMapEra) {
      const q = normalizeSearchText(state.search);
      const targetEraIdx = getMapEraIndex(state.mapTimelineEra);
      return BOOKS.filter(b => {
        if (!ignoreMapEra && targetEraIdx >= 0) {
          const bIdx = ERA_MAP[b.era] ? ERA_MAP[b.era].index : -1;
          if (state.mapTimelineMode === 'upto') {
            if (bIdx > targetEraIdx) return false;
          } else if (b.era !== state.mapTimelineEra) {
            return false;
          }
        }
        if (!bookMatchesActiveFaction(b)) return false;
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

let mapPlayTimer = null;

function syncMapPlayBtn() {
      const btn = document.getElementById('map-tl-play');
      if (!btn) return;
      const isPlaying = Boolean(mapPlayTimer);
      btn.textContent = isPlaying ? ui('Pause', '暂停') : ui('Play', '播放');
      btn.classList.toggle('is-active', isPlaying);
      btn.setAttribute('aria-pressed', String(isPlaying));
      btn.title = isPlaying ? ui('Pause timeline playback', '暂停时间线播放') : ui('Play through M30 to M42+', '自动播放 M30 至 M42+ 演进');
    }

function stopMapTimelinePlayback() {
      if (mapPlayTimer) {
        clearInterval(mapPlayTimer);
        mapPlayTimer = null;
      }
      syncMapPlayBtn();
    }

function setMapTimelineEra(eraId, opts) {
      const next = (eraId && eraId !== 'all' && ERA_MAP[eraId]) ? eraId : 'all';
      if (!opts || !opts.fromPlayback) stopMapTimelinePlayback();
      state.mapTimelineEra = next;
      state.mapShowAllBooks = false;
      renderGalaxyMap();
      if (state.activeTab === 'map' && state.selectedMapLocId) {
        resetDrawerKey();
        renderInspector();
        syncDrawerDom();
      }
      if (!opts || !opts.fromPlayback) syncMapUrl(true);
    }

function toggleMapTimelinePlayback() {
      if (mapPlayTimer) {
        stopMapTimelinePlayback();
        return;
      }
      let idx = getMapEraIndex(state.mapTimelineEra);
      if (idx < 0 || idx >= ERAS.length - 1) idx = 0;
      else idx += 1;
      setMapTimelineEra(ERAS[idx].id, { fromPlayback: true });
      mapPlayTimer = setInterval(() => {
        const curIdx = getMapEraIndex(state.mapTimelineEra);
        if (curIdx >= ERAS.length - 1) {
          stopMapTimelinePlayback();
          return;
        }
        setMapTimelineEra(ERAS[curIdx + 1].id, { fromPlayback: true });
      }, 1450);
      syncMapPlayBtn();
    }

function renderMapTimelineBar(baseFiltered, activeFiltered) {
      const stepsEl = document.getElementById('map-timeline-steps');
      const pillEl = document.getElementById('map-timeline-era-pill');
      const railFillEl = document.getElementById('map-timeline-rail-fill');
      const captionEl = document.getElementById('map-timeline-caption');
      const allBtn = document.getElementById('map-tl-all');
      const prevBtn = document.getElementById('map-tl-prev');
      const nextBtn = document.getElementById('map-tl-next');
      if (!stepsEl) return;

      const curEra = state.mapTimelineEra || 'all';
      const curIdx = getMapEraIndex(curEra);
      const isUpto = state.mapTimelineMode === 'upto';
      const meta = tTimelineMeta(curEra);

      // Count non-era-filtered works per era for live milestone badges
      const eraCounts = {};
      ERAS.forEach(e => { eraCounts[e.id] = 0; });
      baseFiltered.forEach(b => {
        if (eraCounts[b.era] !== undefined) eraCounts[b.era] += 1;
      });

      if (pillEl) {
        if (curEra === 'all') {
          pillEl.textContent = isZh() ? `全部纪元 · ${activeFiltered.length} 部` : `All Eras · ${activeFiltered.length} works`;
        } else {
          const prefix = isUpto ? `M30 → ${meta.short}` : meta.short;
          pillEl.textContent = isZh()
            ? `${prefix} · ${meta.range} · ${activeFiltered.length} 部`
            : `${prefix} · ${meta.range} · ${activeFiltered.length} ${activeFiltered.length === 1 ? 'work' : 'works'}`;
        }
      }
      if (allBtn) {
        allBtn.classList.toggle('is-active', curEra === 'all');
        allBtn.setAttribute('aria-pressed', String(curEra === 'all'));
      }
      document.querySelectorAll('[data-map-preset]').forEach(btn => {
        const pEra = btn.getAttribute('data-map-preset');
        const active = (pEra === 'era2' && (curEra === 'era1' || curEra === 'era2'))
          || (pEra === 'era4' && (curEra === 'era3' || curEra === 'era4' || curEra === 'era5'))
          || (pEra === 'era6' && (curEra === 'era6' || curEra === 'era7'));
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      if (prevBtn) prevBtn.disabled = curIdx <= 0;
      if (nextBtn) nextBtn.disabled = curIdx >= ERAS.length - 1;
      document.querySelectorAll('.map-tmode-btn').forEach(btn => {
        const active = btn.dataset.mapTmode === state.mapTimelineMode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      if (railFillEl) {
        if (curIdx < 0) railFillEl.style.width = '100%';
        else railFillEl.style.width = `${Math.round((curIdx / (ERAS.length - 1)) * 100)}%`;
      }
      if (captionEl) {
        const topEra = tEra(ERA_MAP[state.era]);
        const sepNote = state.era !== 'all'
          ? (isZh() ? ` · 独立于顶部筛选栏的「${topEra.short}」条件。` : ` · Separate from top bar ${ERA_MAP[state.era].short} filter.`)
          : '';
        const modeNote = (curEra !== 'all' && isUpto) ? ui(' (Cumulative from M30)', '（自M30起累计）') : '';
        captionEl.innerHTML = `<span class="font-semibold text-[var(--foreground)]">${escapeHtml(meta.label)}${escapeHtml(modeNote)}${ui(':', '：')}</span> ${escapeHtml(meta.galaxyState)}${escapeHtml(sepNote)}`;
      }

      stepsEl.innerHTML = ERAS.map((e, i) => {
        const le = tEra(e);
        const em = tTimelineMeta(e.id);
        const cnt = eraCounts[e.id] || 0;
        const isActive = curEra === e.id;
        const isInRange = isUpto && curIdx >= 0 && i < curIdx;
        const isRift = i >= 5;
        return `
          <button type="button" data-map-era="${e.id}" class="map-era-step ${isActive ? 'is-active' : ''} ${isInRange ? 'is-in-range' : ''} ${isRift ? 'is-rift' : ''} ${cnt === 0 ? 'is-zero' : ''}" aria-pressed="${isActive}" title="${escapeHtml(le.name)} (${escapeHtml(le.range)}) — ${isZh() ? `${cnt} 部作品` : `${cnt} ${cnt === 1 ? 'work' : 'works'}`}">
            <span class="map-era-dot" aria-hidden="true"></span>
            <span class="text-[11px] sm:text-xs font-bold leading-tight whitespace-nowrap text-center">${escapeHtml(em.short)}</span>
            <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)] leading-none">${cnt}</span>
          </button>
        `;
      }).join('');

      stepsEl.querySelectorAll('[data-map-era]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const eid = btn.dataset.mapEra;
          setMapTimelineEra(state.mapTimelineEra === eid ? 'all' : eid);
        });
      });

      syncMapPlayBtn();
    }

function getPlanetVisualState(loc, eraId) {
      if (!loc || !Array.isArray(loc.visualStates) || !loc.visualStates.length) {
        return { state: 'intact', label: ui('Intact World', '完好世界'), note: '', isDefault: true };
      }
      const effEra = (!eraId || eraId === 'all') ? 'era7' : eraId;
      const effIdx = ERA_MAP[effEra] ? ERA_MAP[effEra].index : 6;
      const match = loc.visualStates.find(vs => {
        const minIdx = vs.fromEra && ERA_MAP[vs.fromEra] ? ERA_MAP[vs.fromEra].index : 0;
        const maxIdx = vs.upToEra && ERA_MAP[vs.upToEra] ? ERA_MAP[vs.upToEra].index : (ERAS.length - 1);
        return effIdx >= minIdx && effIdx <= maxIdx;
      }) || loc.visualStates[loc.visualStates.length - 1];
      return {
        ...match,
        label: isZh() ? (match.zhLabel || match.label) : match.label,
        note: isZh() ? (match.zhNote || match.note) : match.note,
        isDefault: false
      };
    }

function renderWorldStateBadgeHtml(loc, eraId) {
      const vs = getPlanetVisualState(loc, eraId);
      if (vs.isDefault && vs.state === 'intact') return '';
      const dotColor = vs.state === 'warp_swallowed' ? '#c084fc' : (vs.state === 'shattered_asteroids' ? (vs.warpGlowColor || '#94a3b8') : (vs.state === 'bombed' ? 'var(--warning)' : 'var(--chart-2)'));
      const deadCls = vs.isDeadDebris ? ' is-dead' : '';
      const sym = (vs.state === 'shattered_asteroids' || vs.state === 'warp_swallowed') ? '✦' : '●';
      return `<span class="map-world-state-badge map-world-state-badge--${escapeHtml(vs.state)}${deadCls}" title="${escapeHtml(vs.note || vs.label)}"><span style="color:${dotColor};" aria-hidden="true">${sym}</span><span>${escapeHtml(vs.label)}</span></span>`;
    }

function renderLocationTypeBadgeHtml(b) {
      if (!b || !b.locationType) return '';
      const map = {
        fleet: { en: 'Fleet', zh: '舰队' },
        warp_rift: { en: 'Warp Rift', zh: '亚空间' },
        multi_sector: { en: 'Multi-Sector', zh: '跨星区' }
      };
      const m = map[b.locationType];
      if (!m) return '';
      return `<span class="map-loctype-pill">${isZh() ? m.zh : m.en}</span>`;
    }

function renderDestroyedPlanetSvg(loc, r, vs, glowStroke, isSel) {
      const cx = loc.x, cy = loc.y;
      if (vs.state === 'bombed') {
        const s = r * 0.72;
        return `
          <g class="map-state-layer">
            <circle cx="${cx}" cy="${cy}" r="${r + 5}" fill="var(--warning)" opacity="${isSel ? '0.32' : '0.16'}" />
            <circle class="map-node-core" cx="${cx}" cy="${cy}" r="${r}" fill="color-mix(in srgb, #1c1010 85%, var(--map-ring-bg))" stroke="${isSel ? glowStroke : '#f97316'}" stroke-width="${isSel ? 3.5 : 2.2}" stroke-dasharray="5 2.5" ${isSel ? 'filter="url(#map-node-glow)"' : ''} />
            <path d="M ${(cx - s).toFixed(1)} ${(cy - s * 0.5).toFixed(1)} L ${(cx - s * 0.1).toFixed(1)} ${(cy + s * 0.1).toFixed(1)} L ${(cx + s * 0.75).toFixed(1)} ${(cy - s * 0.45).toFixed(1)} M ${(cx - s * 0.25).toFixed(1)} ${(cy + s * 0.7).toFixed(1)} L ${(cx + s * 0.35).toFixed(1)} ${(cy + s * 0.05).toFixed(1)}" fill="none" stroke="#fb923c" stroke-width="1.4" opacity="0.72" stroke-linecap="round" />
          </g>
        `;
      }
      if (vs.state === 'shattered_asteroids' || vs.state === 'warp_swallowed') {
        const isWarp = vs.state === 'warp_swallowed';
        const auraColor = isWarp ? '#a855f7' : (vs.warpGlowColor || '#94a3b8');
        const rockFill = isWarp ? '#3b2c4e' : (vs.isDeadDebris ? '#475569' : '#26433c');
        const rockStroke = isWarp ? '#f43f5e' : (vs.warpGlowColor || '#cbd5e1');
        // 7 deterministic irregular asteroid fragment polygons around a broken core
        const frags = [
          [0.0, -1.0, 5.2, -22], [0.78, -0.58, 4.4, 18], [0.98, 0.28, 3.8, 46],
          [0.42, 0.92, 4.8, -32], [-0.55, 0.85, 4.2, 12], [-0.96, 0.12, 5.0, 28],
          [-0.66, -0.72, 3.6, -40]
        ];
        const rockPolys = frags.map(([dx, dy, sz, rot]) => {
          const px = cx + dx * (r + 2.5);
          const py = cy + dy * (r + 2.5);
          const pts = [
            [-sz, -sz * 0.35], [-sz * 0.3, -sz * 0.95], [sz * 0.8, -sz * 0.55],
            [sz, sz * 0.45], [sz * 0.15, sz * 0.95], [-sz * 0.78, sz * 0.5]
          ].map(([ox, oy]) => `${ox.toFixed(1)},${oy.toFixed(1)}`).join(' ');
          return `<polygon points="${pts}" transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${rot})" fill="${rockFill}" stroke="${rockStroke}" stroke-width="1.25" />`;
        }).join('');
        const warpOverlay = isWarp ? `
          <g class="map-warp-tear-layer" filter="url(#map-node-glow)">
            <ellipse cx="${cx - 4}" cy="${cy - 2}" rx="${r + 12}" ry="${r + 3}" transform="rotate(-24 ${cx} ${cy})" fill="#7c3aed" opacity="0.34" />
            <path d="M ${cx - r - 13} ${cy - r * 0.45} Q ${cx - 2} ${cy + 6} ${cx + r + 11} ${cy + r * 0.38}" fill="none" stroke="#f43f5e" stroke-width="2.4" stroke-linecap="round" opacity="0.88" />
            <path d="M ${cx - r - 10} ${cy - r * 0.1} Q ${cx + 4} ${cy - 7} ${cx + r + 9} ${cy + r * 0.15}" fill="none" stroke="#c084fc" stroke-width="1.8" stroke-linecap="round" opacity="0.8" />
          </g>
        ` : '';
        const rockMonastery = vs.hasMobileRock ? `
          <g class="map-rock-marker">
            <polygon points="${cx + r + 12},${cy - 10} ${cx + r + 17},${cy - 5} ${cx + r + 12},${cy} ${cx + r + 7},${cy - 5}" fill="#10b981" stroke="#ecfdf5" stroke-width="1.2" filter="url(#map-node-glow)" />
            <text x="${cx + r + 21}" y="${cy - 2}" fill="#6ee7b7" font-size="9.5" font-weight="800" paint-order="stroke" stroke="var(--map-ring-bg)" stroke-width="2.5">${ui('The Rock', '巨石要塞')}</text>
          </g>
        ` : '';
        return `
          <g class="map-state-layer">
            <circle cx="${cx}" cy="${cy}" r="${r + 9}" fill="${auraColor}" opacity="${isSel ? '0.38' : '0.22'}" filter="url(#map-node-glow)" />
            ${warpOverlay}
            <circle class="map-node-core" cx="${cx}" cy="${cy}" r="${r}" fill="var(--map-ring-bg)" fill-opacity="0.72" stroke="${isSel ? glowStroke : auraColor}" stroke-width="${isSel ? 2.6 : 1.7}" stroke-dasharray="4 4" />
            ${rockPolys}
            ${rockMonastery}
          </g>
        `;
      }
      return `
        <circle cx="${cx}" cy="${cy}" r="${r + 5}" fill="${glowStroke}" opacity="${isSel ? '0.32' : '0.14'}" />
        <circle class="map-node-core" cx="${cx}" cy="${cy}" r="${r}" fill="var(--map-ring-bg)" stroke="${glowStroke}" stroke-width="${isSel ? 3.5 : 2}" ${isSel ? 'filter="url(#map-node-glow)"' : ''} />
      `;
    }

const FACTION_TO_HOME_WORLD_RULES = [
      [/^(dark angels)/i, 'caliban'],
      [/^(blood angels|blood drink|angels resplendent|flesh tearers)/i, 'baal'],
      [/^(space wolves)/i, 'fenris'],
      [/^(white scars)/i, 'chogoris'],
      [/^(salamanders)/i, 'nocturne'],
      [/^(crimson fists)/i, 'rynns-world'],
      [/^(imperial fists|adeptus custodes|adepta sororitas|ecclesiarchy|imperial knights|imperium|sisters of silence)/i, 'terra'],
      [/^(ultramarines|novamarines|tome keepers|excoriators|relictors|space marine)/i, 'macragge'],
      [/^(night lords)/i, 'tsagualsa'],
      [/^(renegade|red corsairs)/i, 'maelstrom'],
      [/^(thousand sons)/i, 'prospero'],
      [/^(chaos|nurgle|slaanesh|tzeentch|alpha legion|death guard|world eaters|word bearers|iron warriors|black legion)/i, 'eye-of-terror'],
      [/^(astra militarum|imperial army)/i, 'cadia'],
      [/^(inquisition|ordo xenos|deathwatch)/i, 'scarus'],
      [/^(adeptus mechanicus|mechanicum)/i, 'macharia'],
      [/^(orks)/i, 'armageddon'],
      [/^(necrons|astral knights|xenos)/i, 'pariah-nexus'],
      [/^(t'au)/i, 'tau-damocles'],
      [/^(drukhari)/i, 'commorragh'],
      [/^(aeldari|ynnari)/i, 'alaitoc'],
      [/^(tyranids|genestealer)/i, 'baal']
    ];

function getMultiSectorBookWorlds(b, maxWorlds) {
      if (!b) return [];
      const cap = typeof maxWorlds === 'number' ? maxWorlds : 5;
      const out = [];
      (b.factions || []).forEach(raw => {
        const f = String(raw || '').trim();
        for (let i = 0; i < FACTION_TO_HOME_WORLD_RULES.length; i++) {
          const [rx, wid] = FACTION_TO_HOME_WORLD_RULES[i];
          if (rx.test(f) && GALAXY_LOC_MAP[wid] && !out.includes(wid)) {
            out.push(wid);
            break;
          }
        }
      });
      return out.slice(0, cap);
    }

function getSelectedMapLocList() {
      if (Array.isArray(state.selectedMapLocIds) && state.selectedMapLocIds.length) {
        return state.selectedMapLocIds.filter(id => Boolean(GALAXY_LOC_MAP[id]));
      }
      if (state.selectedMapLocId && GALAXY_LOC_MAP[state.selectedMapLocId]) {
        return [state.selectedMapLocId];
      }
      return [];
    }

function getBookAllGalaxyLocIds(b) {
      if (!b) return [];
      const primary = getBookGalaxyLocId(b);
      const ids = [];
      if (Array.isArray(b.mapAnchors)) {
        b.mapAnchors.forEach(wid => {
          if (wid && wid !== 'galaxy-wide' && GALAXY_LOC_MAP[wid] && !ids.includes(wid)) ids.push(wid);
        });
      }
      if (primary && primary !== 'galaxy-wide' && GALAXY_LOC_MAP[primary] && !ids.includes(primary)) {
        ids.unshift(primary);
      }
      // For Multi-Sector ("galaxy-wide") titles, light up the actual faction worlds across the galaxy!
      if (!ids.length && primary === 'galaxy-wide') {
        getMultiSectorBookWorlds(b, 5).forEach(wid => {
          if (!ids.includes(wid)) ids.push(wid);
        });
      }
      if (!ids.length && primary && GALAXY_LOC_MAP[primary]) {
        ids.push(primary);
      }
      return ids;
    }

function getActiveMapHighlight(byLocMap) {
      const selBook = (state.drawerOpen && !state.pinnedOmniId && state.selectedId && BOOK_MAP[state.selectedId])
        ? BOOK_MAP[state.selectedId]
        : null;
      if (selBook) {
        const isMultiSec = getBookGalaxyLocId(selBook) === 'galaxy-wide';
        const orderedIds = getBookAllGalaxyLocIds(selBook);
        const primarySet = new Set(orderedIds.length ? [orderedIds[0]] : []);
        const secondarySet = new Set(orderedIds.slice(1));
        if (isMultiSec) secondarySet.add('galaxy-wide');
        return {
          mode: 'book',
          isMultiSectorBook: isMultiSec,
          book: selBook,
          orderedIds,
          primaryIds: primarySet,
          secondaryIds: secondarySet
        };
      }
      const selIds = getSelectedMapLocList();
      if (selIds.length === 1 && selIds[0] === 'galaxy-wide') {
        // Clicking "Multi-Sector · All Factions" lights up every world reached by active Multi-Sector books!
        const msBooks = (byLocMap && byLocMap['galaxy-wide']) || getMapFilteredBooks(false).filter(b => getBookGalaxyLocId(b) === 'galaxy-wide');
        const worldSet = new Set();
        msBooks.forEach(b => getMultiSectorBookWorlds(b, 5).forEach(wid => worldSet.add(wid)));
        const worlds = [...worldSet];
        return {
          mode: 'multi_sector_constellation',
          book: null,
          multiSectorCount: msBooks.length,
          orderedIds: worlds,
          primaryIds: new Set(['galaxy-wide']),
          secondaryIds: worldSet
        };
      }
      if (selIds.length >= 2) {
        return {
          mode: 'multi_planet',
          book: null,
          orderedIds: selIds,
          primaryIds: new Set([selIds[0]]),
          secondaryIds: new Set(selIds.slice(1))
        };
      }
      if (selIds.length === 1) {
        return {
          mode: 'planet',
          book: null,
          orderedIds: selIds,
          primaryIds: new Set(selIds),
          secondaryIds: new Set()
        };
      }
      return {
        mode: 'none',
        book: null,
        orderedIds: [],
        primaryIds: new Set(),
        secondaryIds: new Set()
      };
    }

function getPlanetContextData(locId) {
      const loc = GALAXY_LOC_MAP[locId];
      if (!loc) return null;
      const allBooks = BOOKS.filter(b => getBookGalaxyLocId(b) === locId).sort((a, b) => a.order - b.order);
      const filteredSet = new Set(getMapFilteredBooks().map(b => b.id));
      const matchingBooks = allBooks.filter(b => filteredSet.has(b.id));
      const bookIdSet = new Set(allBooks.map(b => b.id));
      const relatedOmnis = OMNIBUSES.filter(o => o.bookIds.some(bid => bookIdSet.has(bid)));
      const secondaryAnchoredBooks = BOOKS.filter(b => getBookGalaxyLocId(b) !== locId && Array.isArray(b.mapAnchors) && b.mapAnchors.includes(locId)).sort((a, b) => a.order - b.order);

      // Extract real factions & counts from linked books
      const facMap = {};
      allBooks.forEach(b => {
        (b.factions || []).forEach(f => {
          const clean = f.trim();
          if (clean) facMap[clean] = (facMap[clean] || 0) + 1;
        });
      });
      const factions = Object.entries(facMap)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

      // Extract real chronological notable events from linked books
      const events = allBooks
        .filter(b => b.keyEvent)
        .map(b => ({ id: b.id, title: b.title, date: b.inUniverseDate, event: b.keyEvent, track: b.track, era: b.era }));

      // Dominant track for faction control badge
      const trCnt = {};
      allBooks.forEach(b => { trCnt[b.track] = (trCnt[b.track] || 0) + 1; });
      const topTrackId = Object.keys(trCnt).sort((a, b) => trCnt[b] - trCnt[a])[0];
      const topTrack = topTrackId ? TRACK_MAP[topTrackId] : null;

      // Connected worlds
      const connectedLocs = (GALAXY_LINKS[locId] || []).map(id => GALAXY_LOC_MAP[id]).filter(Boolean);

      return { loc, allBooks, matchingBooks, relatedOmnis, secondaryAnchoredBooks, factions, events, topTrack, connectedLocs };
    }

const MAP_ZOOM_MIN = 1;

const MAP_ZOOM_MAX = 3;

function clampMapPan(px, py, z) {
      const zoom = Math.max(MAP_ZOOM_MIN, Math.min(MAP_ZOOM_MAX, z || 1));
      if (zoom <= 1.001) return { px: 0, py: 0 };
      const minX = 1200 - 1200 * zoom;
      const minY = 760 - 760 * zoom;
      return {
        px: Math.max(minX, Math.min(0, px)),
        py: Math.max(minY, Math.min(0, py))
      };
    }

let mapAnimRaf = 0;

function cancelMapAnim() {
      if (mapAnimRaf) {
        cancelAnimationFrame(mapAnimRaf);
        mapAnimRaf = 0;
      }
    }

function syncMapCompactLabels() {
      const svg = document.getElementById('galaxy-map-svg');
      if (!svg) return;
      const z = state.mapZoom || 1;
      const compact = window.innerWidth <= 639 && z < 1.3;
      svg.classList.toggle('is-compact-labels', compact);
    }

function applyMapViewportTransform() {
      const vp = document.getElementById('galaxy-map-viewport');
      const z = Math.max(MAP_ZOOM_MIN, Math.min(MAP_ZOOM_MAX, state.mapZoom || 1));
      const clamped = clampMapPan(state.mapPanX || 0, state.mapPanY || 0, z);
      state.mapZoom = z;
      state.mapPanX = clamped.px;
      state.mapPanY = clamped.py;
      if (vp) {
        vp.setAttribute('transform', `translate(${clamped.px.toFixed(1)} ${clamped.py.toFixed(1)}) scale(${z})`);
      }
      const pctText = `${Math.round(z * 100)}%`;
      const hudReset = document.getElementById('map-hud-zoom-reset');
      if (hudReset) hudReset.textContent = pctText;
      const hudOut = document.getElementById('map-hud-zoom-out');
      if (hudOut) hudOut.disabled = z <= MAP_ZOOM_MIN + 0.001;
      const hudIn = document.getElementById('map-hud-zoom-in');
      if (hudIn) hudIn.disabled = z >= MAP_ZOOM_MAX - 0.001;
      const hudMulti = document.getElementById('map-hud-multiselect');
      if (hudMulti) {
        hudMulti.classList.toggle('is-active', Boolean(state.mapMultiSelectMode));
        hudMulti.setAttribute('aria-pressed', String(Boolean(state.mapMultiSelectMode)));
      }
      const svg = document.getElementById('galaxy-map-svg');
      if (svg) svg.style.cursor = z > 1.001 ? 'grab' : '';
      const stage = document.getElementById('galaxy-stage');
      if (stage) stage.classList.toggle('is-zoomed', z > 1.001);
      syncMapCompactLabels();
    }

function animateMapViewportTo(targetZ, targetPx, targetPy, durationMs) {
      cancelMapAnim();
      const tz = Math.max(MAP_ZOOM_MIN, Math.min(MAP_ZOOM_MAX, targetZ));
      const end = clampMapPan(targetPx, targetPy, tz);
      const sz = state.mapZoom || 1;
      const spx = state.mapPanX || 0;
      const spy = state.mapPanY || 0;
      if (Math.abs(tz - sz) < 0.01 && Math.abs(end.px - spx) < 1 && Math.abs(end.py - spy) < 1) {
        state.mapZoom = tz;
        state.mapPanX = end.px;
        state.mapPanY = end.py;
        applyMapViewportTransform();
        return;
      }
      const dur = typeof durationMs === 'number' ? durationMs : 320;
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const ease = 1 - Math.pow(1 - p, 3);
        state.mapZoom = sz + (tz - sz) * ease;
        state.mapPanX = spx + (end.px - spx) * ease;
        state.mapPanY = spy + (end.py - spy) * ease;
        applyMapViewportTransform();
        if (p < 1) mapAnimRaf = requestAnimationFrame(step);
        else mapAnimRaf = 0;
      };
      mapAnimRaf = requestAnimationFrame(step);
    }

function frameMapLocations(locIds, opts) {
      const valid = (Array.isArray(locIds) ? locIds : [])
        .map(id => GALAXY_LOC_MAP[id])
        .filter(l => l && l.labelPos !== 'pill');
      if (!valid.length) {
        animateMapViewportTo(1, 0, 0);
        return;
      }
      const o = opts || {};
      const padX = typeof o.padX === 'number' ? o.padX : 120;
      const padY = typeof o.padY === 'number' ? o.padY : 95;
      const maxZoom = typeof o.maxZoom === 'number' ? o.maxZoom : 2.15;
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      valid.forEach(l => {
        if (l.x < minX) minX = l.x;
        if (l.x > maxX) maxX = l.x;
        if (l.y < minY) minY = l.y;
        if (l.y > maxY) maxY = l.y;
      });
      const spanW = Math.max(220, (maxX - minX) + padX * 2);
      const spanH = Math.max(180, (maxY - minY) + padY * 2);
      const fitZ = Math.min(1200 / spanW, 760 / spanH, maxZoom);
      const z = valid.length === 1
        ? Math.max(1.55, Math.min(maxZoom, o.singleZoom || 1.75))
        : Math.max(1.0, Math.min(maxZoom, fitZ));
      if (z <= 1.04) {
        animateMapViewportTo(1, 0, 0);
        return;
      }
      const cx = (minX + maxX) / 2;
      const cy = (minY + maxY) / 2;
      animateMapViewportTo(z, 600 - cx * z, 380 - cy * z);
    }

function frameMapSegmentum(segId) {
      if (!segId || segId === 'all' || segId === 'other') {
        animateMapViewportTo(1, 0, 0);
        return;
      }
      const ids = GALAXY_LOCATIONS
        .filter(l => getLocSegmentumId(l) === segId && l.labelPos !== 'pill')
        .map(l => l.id);
      frameMapLocations(ids, { padX: 115, padY: 95, maxZoom: segId === 'solar' ? 1.85 : 1.7 });
    }

function setMapZoomAt(nextZoom, clientX, clientY) {
      cancelMapAnim();
      const svg = document.getElementById('galaxy-map-svg');
      const oldZ = state.mapZoom || 1;
      const newZ = Math.max(MAP_ZOOM_MIN, Math.min(MAP_ZOOM_MAX, Math.round(nextZoom * 100) / 100));
      if (newZ <= 1.001) {
        state.mapZoom = 1;
        state.mapPanX = 0;
        state.mapPanY = 0;
        applyMapViewportTransform();
        return;
      }
      // Anchor zoom at pointer coordinate when supplied, otherwise map center (600, 380)
      let ax = 600, ay = 380;
      if (svg && typeof clientX === 'number' && typeof clientY === 'number') {
        const rect = svg.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          ax = ((clientX - rect.left) / rect.width) * 1200;
          ay = ((clientY - rect.top) / rect.height) * 760;
        }
      }
      const worldX = (ax - (state.mapPanX || 0)) / oldZ;
      const worldY = (ay - (state.mapPanY || 0)) / oldZ;
      const clamped = clampMapPan(ax - worldX * newZ, ay - worldY * newZ, newZ);
      state.mapZoom = newZ;
      state.mapPanX = clamped.px;
      state.mapPanY = clamped.py;
      applyMapViewportTransform();
    }

function togglePlanetSelection(locId, initialTab, opts) {
      if (!locId || !GALAXY_LOC_MAP[locId]) return;
      const multi = Boolean((opts && opts.multi) || (state.mapMultiSelectMode && !initialTab));
      if (multi && locId !== 'galaxy-wide') {
        const cur = getSelectedMapLocList().filter(id => id !== 'galaxy-wide');
        const idx = cur.indexOf(locId);
        if (idx >= 0) cur.splice(idx, 1);
        else cur.push(locId);
        state.selectedMapLocIds = cur;
        state.selectedMapLocId = cur[0] || null;
        state.selectedId = null;
        state.pinnedOmniId = null;
        state.focusedGraphId = null;
        state.planetBackId = null;
        state.mapShowAllBooks = false;
        state.drawerOpen = cur.length === 1;
        resetDrawerKey();
        renderGalaxyMap();
        renderInspector();
        syncDrawerDom();
        syncMapUrl(true);
        return;
      }
      if (state.drawerOpen && !state.selectedId && !state.pinnedOmniId && state.selectedMapLocId === locId && getSelectedMapLocList().length <= 1 && !initialTab) {
        closeDetailDrawer();
        return;
      }
      state.selectedMapLocIds = [locId];
      state.selectedMapLocId = locId;
      state.planetDrawerTab = initialTab || 'overview';
      state.planetBackId = null;
      state.mapShowAllBooks = false;
      state.selectedId = null;
      state.pinnedOmniId = null;
      state.focusedGraphId = null;
      state.drawerOpen = true;
      resetDrawerKey();
      renderGalaxyMap();
      renderInspector();
      syncDrawerDom();
      syncMapUrl(true);
    }

let mapPanBound = false;

let mapSuppressClick = false;

let mapResizeTimer = 0;

function bindGalaxyMapPanZoom(svg) {
      if (mapPanBound || !svg) return;
      mapPanBound = true;
      const activePointers = new Map();
      let dragging = false;
      let startX = 0, startY = 0, startPanX = 0, startPanY = 0, moved = 0;
      let pinching = false, pinchStartDist = 0, pinchStartZoom = 1;

      const stageEl = document.getElementById('galaxy-stage') || svg;
      const beginPinch = () => {
        const pts = Array.from(activePointers.values());
        if (pts.length < 2) return;
        cancelMapAnim();
        dragging = false;
        pinching = true;
        pinchStartDist = Math.max(12, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
        pinchStartZoom = state.mapZoom || 1;
      };
      const endPointer = (ev) => {
        if (!activePointers.has(ev.pointerId)) return;
        activePointers.delete(ev.pointerId);
        if (pinching && activePointers.size < 2) {
          pinching = false;
          mapSuppressClick = true;
          setTimeout(() => { mapSuppressClick = false; }, 80);
        }
        if (dragging && activePointers.size === 0) {
          dragging = false;
          if (moved > 6) {
            mapSuppressClick = true;
            setTimeout(() => { mapSuppressClick = false; }, 60);
          }
        }
      };

      svg.addEventListener('pointerdown', (ev) => {
        if (ev.pointerType === 'mouse' && ev.button !== 0) return;
        activePointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
        if (activePointers.size >= 2) {
          beginPinch();
          return;
        }
        cancelMapAnim();
        dragging = true;
        moved = 0;
        startX = ev.clientX;
        startY = ev.clientY;
        startPanX = state.mapPanX || 0;
        startPanY = state.mapPanY || 0;
      });
      window.addEventListener('pointermove', (ev) => {
        if (!activePointers.has(ev.pointerId)) return;
        activePointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
        if (pinching && activePointers.size >= 2) {
          const pts = Array.from(activePointers.values());
          const dist = Math.max(12, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
          const midX = (pts[0].x + pts[1].x) / 2;
          const midY = (pts[0].y + pts[1].y) / 2;
          setMapZoomAt(pinchStartZoom * (dist / pinchStartDist), midX, midY);
          return;
        }
        if (!dragging || (state.mapZoom || 1) <= 1.001) return;
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        moved = Math.max(moved, Math.hypot(dx, dy));
        if (moved > 6) {
          const rect = svg.getBoundingClientRect();
          const unitPerPx = rect.width ? (1200 / rect.width) : 1;
          const clamped = clampMapPan(startPanX + dx * unitPerPx, startPanY + dy * unitPerPx, state.mapZoom || 1);
          state.mapPanX = clamped.px;
          state.mapPanY = clamped.py;
          applyMapViewportTransform();
        }
      });
      window.addEventListener('pointerup', endPointer);
      window.addEventListener('pointercancel', endPointer);
      stageEl.addEventListener('wheel', (ev) => {
        if (!ev.ctrlKey && !ev.metaKey) return;
        ev.preventDefault();
        ev.stopPropagation();
        const delta = ev.deltaY < 0 ? 0.2 : -0.2;
        setMapZoomAt((state.mapZoom || 1) + delta, ev.clientX, ev.clientY);
      }, { passive: false });
      stageEl.addEventListener('keydown', (ev) => {
        const tag = ev.target && ev.target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (ev.target && ev.target.isContentEditable)) return;
        if (ev.key === 'Escape') {
          if (state.selectedMapLocId || (state.selectedMapLocIds && state.selectedMapLocIds.length)) {
            ev.preventDefault();
            state.selectedMapLocId = null;
            state.selectedMapLocIds = [];
            state.planetBackId = null;
            state.mapShowAllBooks = false;
            if (state.activeTab === 'map' && !state.selectedId && !state.pinnedOmniId) state.drawerOpen = false;
            renderGalaxyMap();
            renderInspector();
            syncDrawerDom();
            syncMapUrl(true);
          }
        } else if (ev.key === '0') {
          ev.preventDefault();
          animateMapViewportTo(1, 0, 0);
        } else if (ev.key === '+' || ev.key === '=') {
          ev.preventDefault();
          setMapZoomAt((state.mapZoom || 1) + 0.25);
        } else if (ev.key === '-' || ev.key === '_') {
          ev.preventDefault();
          setMapZoomAt((state.mapZoom || 1) - 0.25);
        }
      });
      window.addEventListener('resize', () => {
        clearTimeout(mapResizeTimer);
        mapResizeTimer = setTimeout(syncMapCompactLabels, 100);
      });
    }

function showMapTooltip(loc, count, totalLocCount, ev, locBooks) {
      const tt = document.getElementById('map-tooltip');
      if (!tt) return;
      document.getElementById('map-tt-seg').textContent = `${tLoc(loc, 'seg')} · ${tLoc(loc, 'side')}`;
      document.getElementById('map-tt-seg').style.color = loc.color;
      document.getElementById('map-tt-name').textContent = tLoc(loc, 'name');
      const homeEl = document.getElementById('map-tt-home');
      if (homeEl) homeEl.textContent = `${ui('Home of:', '主阵营 / 势力：')} ${tLoc(loc, 'homeOf')}`;
      const stEl = document.getElementById('map-tt-state');
      if (stEl) {
        const badgeHtml = renderWorldStateBadgeHtml(loc, state.mapTimelineEra);
        if (badgeHtml) {
          stEl.innerHTML = badgeHtml;
          stEl.classList.remove('hidden');
        } else {
          stEl.innerHTML = '';
          stEl.classList.add('hidden');
        }
      }
      const visEl = document.getElementById('map-tt-visiting');
      if (visEl) {
        if (loc.id !== 'galaxy-wide' && Array.isArray(locBooks) && locBooks.length) {
          const brk = getPlanetFactionBreakdown(loc.id, locBooks);
          if (brk.visitingSpecific.length) {
            const top = brk.visitingSpecific.slice(0, 3).map(v => tFaction(v.name));
            const more = brk.visitingSpecific.length - top.length;
            visEl.textContent = `${ui('Also appearing:', '外来登场阵营：')} ${top.join(', ')}${more > 0 ? ` (+${more})` : ''}`;
            visEl.classList.remove('hidden');
          } else {
            visEl.classList.add('hidden');
          }
        } else {
          visEl.classList.add('hidden');
        }
      }
      document.getElementById('map-tt-desc').textContent = tLoc(loc, 'desc');
      const curEra = state.mapTimelineEra || 'all';
      const meta = tTimelineMeta(curEra);
      const eraTag = isZh()
        ? (curEra === 'all'
          ? `${count} 部匹配作品`
          : (state.mapTimelineMode === 'upto'
            ? `至 ${meta.short} 共 ${count} / ${totalLocCount} 部`
            : `${meta.short} 共 ${count} / ${totalLocCount} 部`))
        : (curEra === 'all'
          ? `${count} matching ${count === 1 ? 'work' : 'works'}`
          : (state.mapTimelineMode === 'upto'
            ? `${count} of ${totalLocCount} works through ${meta.short}`
            : `${count} of ${totalLocCount} works in ${meta.short}`));
      document.getElementById('map-tt-count').textContent = `${eraTag} · ${ui('Click to browse', '点击浏览详情')}`;
      tt.classList.remove('hidden');
      moveMapTooltip(ev);
    }

function moveMapTooltip(ev) {
      const tt = document.getElementById('map-tooltip');
      if (!tt || tt.classList.contains('hidden')) return;
      let left = ev.clientX + 16;
      let top = ev.clientY - 20;
      if (left + 310 > window.innerWidth) left = ev.clientX - 310;
      if (top + 115 > window.innerHeight) top = ev.clientY - 120;
      tt.style.left = Math.max(8, left) + 'px';
      tt.style.top = Math.max(8, top) + 'px';
    }

function hideMapTooltip() {
      const tt = document.getElementById('map-tooltip');
      if (tt) tt.classList.add('hidden');
    }

function renderGalaxyMap() {
      const svg = document.getElementById('galaxy-map-svg');
      const panel = document.getElementById('map-location-panel');
      const badge = document.getElementById('map-count-badge');
      const clearBtn = document.getElementById('map-clear-loc-btn');
      if (!svg || !panel) return;

      const baseFiltered = getMapFilteredBooks(true);
      const filtered = getMapFilteredBooks(false);
      const totalByLoc = {};
      const byLoc = {};
      GALAXY_LOCATIONS.forEach(l => { byLoc[l.id] = []; totalByLoc[l.id] = []; });
      baseFiltered.forEach(b => {
        const lid = getBookGalaxyLocId(b);
        if (totalByLoc[lid]) totalByLoc[lid].push(b);
      });
      filtered.forEach(b => {
        const lid = getBookGalaxyLocId(b);
        if (byLoc[lid]) byLoc[lid].push(b);
      });

      const curEra = state.mapTimelineEra || 'all';
      const eraMeta = tTimelineMeta(curEra);
      const isUpto = state.mapTimelineMode === 'upto';
      renderMapTimelineBar(baseFiltered, filtered);
      renderMapSegmentumBar(byLoc, totalByLoc);
      const activeSeg = state.mapSegmentum || 'all';

      const mapHl = getActiveMapHighlight(byLoc);
      const hasHl = mapHl.mode !== 'none' && (mapHl.orderedIds.length > 0 || mapHl.primaryIds.size > 0);
      const hlNoteEl = document.getElementById('map-active-highlight-pill');
      if (hlNoteEl) {
        if (mapHl.mode === 'book' && mapHl.book && mapHl.orderedIds.length) {
          const names = mapHl.orderedIds.map(id => tLoc(GALAXY_LOC_MAP[id], 'short')).join(' · ');
          const msTag = mapHl.isMultiSectorBook ? ui(' · Multi-Sector', ' · 跨星区') : '';
          hlNoteEl.textContent = isZh()
            ? `✦ 高亮《${tBookTitle(mapHl.book, true)}》（${mapHl.orderedIds.length} 处${msTag}）：${names}`
            : `✦ Highlighting "${tBookTitle(mapHl.book, true)}" (${mapHl.orderedIds.length} ${mapHl.orderedIds.length === 1 ? 'world' : 'worlds'}${msTag}): ${names}`;
          hlNoteEl.classList.remove('hidden');
        } else if (mapHl.mode === 'multi_sector_constellation') {
          hlNoteEl.textContent = isZh()
            ? `✦ 跨星区合集（${mapHl.multiSectorCount} 部）：在星图上联动点亮 ${mapHl.orderedIds.length} 个相关星球`
            : `✦ Multi-Sector (${mapHl.multiSectorCount} books): lighting up ${mapHl.orderedIds.length} faction worlds on the map`;
          hlNoteEl.classList.remove('hidden');
        } else if (mapHl.mode === 'multi_planet') {
          const names = mapHl.orderedIds.map(id => tLoc(GALAXY_LOC_MAP[id], 'short')).join(' · ');
          hlNoteEl.textContent = isZh()
            ? `✦ 已多选 ${mapHl.orderedIds.length} 个星球：${names}`
            : `✦ ${mapHl.orderedIds.length} worlds selected: ${names}`;
          hlNoteEl.classList.remove('hidden');
        } else {
          hlNoteEl.classList.add('hidden');
        }
      }
      if (badge) {
        badge.textContent = isZh()
          ? (curEra === 'all'
            ? `已标注 ${filtered.length} / ${BOOKS.length} 部`
            : `${isUpto ? '至 ' + eraMeta.short : eraMeta.short} · ${filtered.length} / ${baseFiltered.length} 部`)
          : (curEra === 'all'
            ? `${filtered.length} / ${BOOKS.length} mapped`
            : `${filtered.length} / ${baseFiltered.length} ${isUpto ? 'through' : 'in'} ${eraMeta.short}`);
      }
      if (clearBtn) {
        const hasSel = Boolean(state.selectedMapLocId || (state.selectedMapLocIds && state.selectedMapLocIds.length));
        clearBtn.classList.toggle('hidden', !hasSel);
        clearBtn.setAttribute('aria-hidden', String(!hasSel));
      }

      // Deterministic background starfield (zero flicker across re-renders)
      let stars = '';
      for (let i = 0; i < 115; i++) {
        const sx = ((i * 197 + 43) % 1160) + 20;
        const sy = ((i * 131 + 29) % 700) + 20;
        const sr = (i % 7 === 0) ? 1.8 : ((i % 3 === 0) ? 1.2 : 0.8);
        const so = (i % 5 === 0) ? 0.68 : 0.34;
        stars += `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="var(--map-star)" opacity="${so}" />`;
      }

      const multiArcsSvg = (mapHl.mode === 'book' && mapHl.orderedIds.length >= 2) ? (() => {
        const origin = GALAXY_LOC_MAP[mapHl.orderedIds[0]];
        if (!origin) return '';
        return mapHl.orderedIds.slice(1).map(tid => {
          const dest = GALAXY_LOC_MAP[tid];
          if (!dest) return '';
          const mx = (origin.x + dest.x) / 2;
          const my = (origin.y + dest.y) / 2;
          const dx = dest.x - origin.x;
          const dy = dest.y - origin.y;
          const dist = Math.hypot(dx, dy) || 1;
          const bend = Math.min(72, dist * 0.22);
          const cx = mx - (dy / dist) * bend;
          const cy = my + (dx / dist) * bend;
          const d = `M ${origin.x} ${origin.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${dest.x} ${dest.y}`;
          return `
            <path d="${d}" fill="none" stroke="var(--primary)" stroke-width="5" opacity="0.24" stroke-linecap="round" filter="url(#map-node-glow)" />
            <path class="map-multi-arc" d="${d}" fill="none" stroke="var(--warning)" stroke-width="2.4" stroke-dasharray="10 12" stroke-linecap="round" filter="url(#map-node-glow)" />
          `;
        }).join('');
      })() : '';

      const riftD = 'M 155 162 C 205 182, 238 214, 270 224 C 340 246, 395 242, 475 268 C 555 294, 620 338, 695 334 C 780 330, 842 292, 922 278 C 995 266, 1068 274, 1138 242';
      const nodesSvg = GALAXY_LOCATIONS.map(loc => {
        const cnt = (byLoc[loc.id] || []).length;
        const isPrimary = mapHl.primaryIds.has(loc.id);
        const isSecondary = mapHl.secondaryIds.has(loc.id);
        const isSel = isPrimary || isSecondary;
        const isEmpty = cnt === 0;
        const locSegId = getLocSegmentumId(loc);
        const outsideSeg = activeSeg !== 'all' && locSegId !== activeSeg;
        const stateCls = isSel ? 'is-highlighted' : ((hasHl || outsideSeg) ? 'is-dimmed' : (isEmpty ? 'is-empty' : ''));
        const glowStroke = isSecondary ? 'var(--warning)' : loc.color;

        if (loc.labelPos === 'pill') {
          return `
            <g class="map-node-group ${stateCls}" data-map-loc="${loc.id}" data-map-glow="${isPrimary ? 'primary' : (isSecondary ? 'secondary' : '')}">
              ${isSel ? `<rect class="map-node-glow-halo" x="434" y="666" width="332" height="52" rx="26" fill="none" stroke="${glowStroke}" stroke-width="4" opacity="0.45" filter="url(#map-node-glow)" />` : ''}
              ${isSel ? `<rect class="map-node-pulse" x="438" y="670" width="324" height="44" rx="22" fill="none" stroke="${glowStroke}" stroke-width="2.5" opacity="0.9" />` : ''}
              <rect x="444" y="675" width="312" height="34" rx="17" fill="var(--map-pill-bg)" stroke="${isSel ? glowStroke : 'var(--map-grid)'}" stroke-width="${isSel ? 2.5 : 1.2}" ${isSel ? 'filter="url(#map-node-glow)"' : ''} />
              <circle cx="466" cy="692" r="6" fill="${isSel ? glowStroke : 'var(--muted-foreground)'}" />
              <text x="480" y="696" fill="var(--map-label)" font-size="12" font-weight="700">${escapeHtml(tLoc(loc, 'short'))} · ${escapeHtml(tLoc(loc, 'homeShort'))}</text>
              <text x="740" y="696" text-anchor="end" fill="${isSel ? glowStroke : 'var(--primary)'}" font-size="12" font-weight="800">${cnt}</text>
            </g>
          `;
        }

        const r = cnt === 0 ? 11 : Math.round(11 + Math.sqrt(cnt) * 2.5);
        let lx = loc.x, ly = loc.y + r + 15, hy = loc.y + r + 29, anchor = 'middle';
        if (loc.labelPos === 'above') { ly = loc.y - r - 22; hy = loc.y - r - 8; }
        else if (loc.labelPos === 'left') { lx = loc.x - r - 10; ly = loc.y - 1; hy = loc.y + 13; anchor = 'end'; }
        else if (loc.labelPos === 'right') { lx = loc.x + r + 10; ly = loc.y - 1; hy = loc.y + 13; anchor = 'start'; }

        const locVState = getPlanetVisualState(loc, curEra);
        return `
          <g class="map-node-group ${stateCls}" data-map-loc="${loc.id}" data-map-state="${locVState.state}" data-map-glow="${isPrimary ? 'primary' : (isSecondary ? 'secondary' : '')}">
            ${isSel ? `<circle class="map-node-glow-halo" cx="${loc.x}" cy="${loc.y}" r="${r + 12}" fill="${glowStroke}" opacity="0.42" filter="url(#map-node-glow)" />` : ''}
            ${isSel ? `<circle class="map-node-pulse" cx="${loc.x}" cy="${loc.y}" r="${r + 7}" fill="none" stroke="${glowStroke}" stroke-width="2.6" />` : ''}
            ${isSel ? `<circle class="map-node-pulse map-node-pulse--delayed" cx="${loc.x}" cy="${loc.y}" r="${r + 7}" fill="none" stroke="${glowStroke}" stroke-width="2" />` : ''}
            ${renderDestroyedPlanetSvg(loc, r, locVState, glowStroke, isSel)}
            <text x="${loc.x}" y="${loc.y + 4}" text-anchor="middle" fill="var(--map-label)" font-size="12" font-weight="800" paint-order="stroke" stroke="var(--map-ring-bg)" stroke-width="2.6">${cnt}</text>
            ${(state.showMapLabels || isSel) ? `
              <text x="${lx}" y="${ly}" text-anchor="${anchor}" fill="var(--map-label)" font-size="${isSel ? '13' : '12'}" font-weight="${isSel ? '800' : '700'}" paint-order="stroke" stroke="var(--map-ring-bg)" stroke-width="3.2" stroke-linejoin="round">${escapeHtml(tLoc(loc, 'short'))}${isSecondary ? ' ★' : ''}</text>
              <text class="map-sublabel" x="${lx}" y="${hy}" text-anchor="${anchor}" fill="${isSel ? 'var(--foreground)' : 'var(--map-sub)'}" font-size="12" font-weight="${isSel ? '600' : '500'}" paint-order="stroke" stroke="var(--map-ring-bg)" stroke-width="2.5" stroke-linejoin="round">${escapeHtml(tLoc(loc, 'homeShort'))}</text>
            ` : ''}
          </g>
        `;
      }).join('');

      svg.innerHTML = `
        <defs>
          <radialGradient id="galaxy-disc-glow" cx="44%" cy="52%" r="48%">
            <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.16" />
            <stop offset="55%" stop-color="#6366f1" stop-opacity="0.06" />
            <stop offset="100%" stop-color="#0f172a" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="astronomican" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.42" />
            <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="eye-spiral" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#a855f7" stop-opacity="0.52" />
            <stop offset="55%" stop-color="#dc2626" stop-opacity="0.2" />
            <stop offset="100%" stop-color="#a855f7" stop-opacity="0" />
          </radialGradient>
          <clipPath id="galactic-disc-clip">
            <ellipse cx="585" cy="390" rx="520" ry="282" />
          </clipPath>
          <filter id="rift-blur" x="-10%" y="-40%" width="120%" height="180%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id="map-node-glow" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="5.5" result="blurA" />
            <feGaussianBlur stdDeviation="2" result="blurB" />
            <feMerge>
              <feMergeNode in="blurA" />
              <feMergeNode in="blurB" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g id="galaxy-map-viewport" transform="translate(${state.mapPanX || 0} ${state.mapPanY || 0}) scale(${state.mapZoom || 1})">
        <!-- Starfield & Galactic Disc -->
        ${stars}
        <ellipse cx="585" cy="390" rx="525" ry="290" fill="url(#galaxy-disc-glow)" />

        <!-- Spiral Arms (subtle atmospheric guide) -->
        <g fill="none" stroke="var(--map-grid)" stroke-width="18" stroke-linecap="round" opacity="0.2">
          <path d="M 520 400 C 440 280, 310 250, 175 330" />
          <path d="M 520 400 C 660 280, 820 260, 1020 355" />
          <path d="M 520 400 C 470 530, 620 605, 865 565" />
          <path d="M 520 400 C 370 465, 250 485, 145 505" />
        </g>

        <!-- Astronomican Golden Rings centered on Terra -->
        <g fill="none" stroke="#f59e0b" opacity="${eraMeta.astroOpacity}">
          <circle cx="500" cy="418" r="145" fill="url(#astronomican)" stroke="none" />
          <circle cx="500" cy="418" r="92" stroke-dasharray="4 6" stroke-width="1" />
          <circle cx="500" cy="418" r="215" stroke-dasharray="5 8" stroke-width="1" />
          <circle cx="500" cy="418" r="345" stroke-dasharray="6 10" stroke-width="0.9" />
        </g>

        <!-- Color-Coded Translucent Segmentum Regions (clipped cleanly to galactic disc) -->
        <g clip-path="url(#galactic-disc-clip)">
          ${(() => {
            const segStyle = (sid, color) => {
              const isAct = activeSeg === sid;
              const isDim = activeSeg !== 'all' && !isAct;
              return `fill="${color}" fill-opacity="${isAct ? '0.20' : (isDim ? '0.025' : '0.075')}" stroke="${color}" stroke-opacity="${isAct ? '0.72' : (isDim ? '0.12' : '0.28')}" stroke-width="${isAct ? '2.2' : '1.1'}"`;
            };
            // Exact outer wedge polygons from Solar center (490,418) radiating along the 4 canonical spokes
            return `
              <path class="map-seg-wedge" data-seg-region="obscurus" d="M 490 418 L 0 326 L 0 0 L 605 0 L 578 108 Z" ${segStyle('obscurus', '#f43f5e')} />
              <path class="map-seg-wedge" data-seg-region="pacificus" d="M 490 418 L 285 760 L 0 760 L 0 326 Z" ${segStyle('pacificus', '#38bdf8')} />
              <path class="map-seg-wedge" data-seg-region="tempestus" d="M 490 418 L 760 760 L 285 760 Z" ${segStyle('tempestus', '#22c55e')} />
              <path class="map-seg-wedge" data-seg-region="ultima" d="M 490 418 L 578 108 L 605 0 L 1200 0 L 1200 760 L 760 760 Z" ${segStyle('ultima', '#818cf8')} />
              <circle class="map-seg-wedge" data-seg-region="solar" cx="490" cy="418" r="132" ${segStyle('solar', '#f59e0b')} fill-opacity="${activeSeg === 'solar' ? '0.28' : (activeSeg !== 'all' ? '0.04' : '0.13')}" />
            `;
          })()}
        </g>

        <!-- Crisp Segmentum Boundary Spokes & Inner Solar Ring -->
        <g fill="none" stroke-linecap="round" pointer-events="none">
          <ellipse cx="585" cy="390" rx="520" ry="282" stroke="var(--map-grid)" stroke-width="1.6" stroke-dasharray="9 6" />
          <circle cx="490" cy="418" r="132" stroke="#f59e0b" stroke-opacity="${activeSeg === 'solar' ? '0.92' : '0.52'}" stroke-width="${activeSeg === 'solar' ? '2.4' : '1.6'}" stroke-dasharray="6 5" />
          <line x1="361" y1="391" x2="72" y2="339" stroke="var(--map-label)" stroke-opacity="${activeSeg === 'obscurus' || activeSeg === 'pacificus' ? '0.72' : '0.32'}" stroke-width="1.6" stroke-dasharray="7 5" />
          <line x1="421" y1="530" x2="342" y2="656" stroke="var(--map-label)" stroke-opacity="${activeSeg === 'pacificus' || activeSeg === 'tempestus' ? '0.72' : '0.32'}" stroke-width="1.6" stroke-dasharray="7 5" />
          <line x1="569" y1="524" x2="704" y2="668" stroke="var(--map-label)" stroke-opacity="${activeSeg === 'tempestus' || activeSeg === 'ultima' ? '0.72' : '0.32'}" stroke-width="1.6" stroke-dasharray="7 5" />
          <line x1="528" y1="292" x2="578" y2="108" stroke="var(--map-label)" stroke-opacity="${activeSeg === 'obscurus' || activeSeg === 'ultima' ? '0.72' : '0.32'}" stroke-width="1.6" stroke-dasharray="7 5" />
        </g>

        <!-- Repositioned Segmentum Pill Badges (clickable, zero label overlap!) -->
        ${(() => {
          const pills = [
            { id: 'obscurus', x: 266, y: 66, w: 184, text: ui('SEGMENTUM OBSCURUS', ZH_SEG_MAP['SEGMENTUM OBSCURUS']), color: '#f43f5e' },
            { id: 'pacificus', x: 242, y: 496, w: 112, text: ui('PACIFICUS', ZH_SEG_MAP['PACIFICUS']), color: '#38bdf8' },
            { id: 'tempestus', x: 568, y: 656, w: 108, text: ui('TEMPESTUS', ZH_SEG_MAP['SEGMENTUM TEMPESTUS']), color: '#22c55e' },
            { id: 'ultima', x: 932, y: 626, w: 156, text: ui('ULTIMA SEGMENTUM', ZH_SEG_MAP['ULTIMA SEGMENTUM']), color: '#818cf8' },
            { id: 'solar', x: 528, y: 318, w: 72, text: ui('SOLAR', ZH_SEG_MAP['SOLAR']), color: '#f59e0b' }
          ];
          return pills.map(p => {
            const isAct = activeSeg === p.id;
            const isDim = activeSeg !== 'all' && !isAct;
            return `
              <g class="map-seg-label-pill" data-seg-region="${p.id}" opacity="${isDim ? '0.38' : '1'}">
                <rect x="${(p.x - p.w / 2).toFixed(1)}" y="${p.y - 11}" width="${p.w}" height="21" rx="10.5" fill="var(--map-pill-bg)" stroke="${p.color}" stroke-opacity="${isAct ? '0.95' : '0.52'}" stroke-width="${isAct ? '1.8' : '1.1'}" />
                <text x="${p.x}" y="${p.y + 3.5}" text-anchor="middle" fill="${p.color}" font-size="10.5" font-weight="800" letter-spacing="1.1">${escapeHtml(p.text)}</text>
              </g>
            `;
          }).join('');
        })()}
        <g font-size="13" font-weight="800" letter-spacing="2">
          <text x="728" y="68" text-anchor="middle" fill="${eraMeta.bannerColor}" opacity="0.86">${escapeHtml(eraMeta.banner)}</text>
          <text x="705" y="566" text-anchor="middle" fill="#f59e0b" opacity="0.76">${eraMeta.riftMode === 'full' ? ui('IMPERIUM SANCTUS', ZH_SEG_MAP['IMPERIUM SANCTUS']) : ui('IMPERIUM OF MAN', ZH_SEG_MAP['IMPERIUM OF MAN'])}</text>
        </g>

        <!-- Eye of Terror & Maelstrom Warp Anomalies -->
        <circle cx="186" cy="178" r="78" fill="url(#eye-spiral)" opacity="${curEra === 'era1' ? '0.68' : '1'}" />
        <circle cx="695" cy="334" r="46" fill="url(#eye-spiral)" opacity="${curEra === 'era1' || curEra === 'era2' ? '0.45' : '0.85'}" />

        <!-- Cicatrix Maledictum (The Great Rift — erupts from Eye of Terror through Cadia & Maelstrom; absent pre-999.M41) -->
        <g class="map-rift-group" opacity="${eraMeta.riftMode === 'full' ? '1' : (eraMeta.riftMode === 'forming' ? '0.46' : '0')}">
          <path d="${riftD}" fill="none" stroke="var(--map-rift-glow)" stroke-width="${eraMeta.riftMode === 'forming' ? '9' : '18'}" opacity="0.24" filter="url(#rift-blur)" stroke-linecap="round" />
          <path d="${riftD}" fill="none" stroke="${eraMeta.riftMode === 'forming' ? '#f59e0b' : 'var(--map-rift-core)'}" stroke-width="${eraMeta.riftMode === 'forming' ? '2.4' : '4'}" opacity="0.78" stroke-dasharray="${eraMeta.riftMode === 'forming' ? '7 10' : '14 8'}" stroke-linecap="round" />
          <text x="824" y="298" text-anchor="middle" fill="${eraMeta.riftMode === 'forming' ? '#fbbf24' : '#f87171'}" font-size="11.5" font-weight="800" letter-spacing="1.1" transform="rotate(-14 824 298)" opacity="0.92" paint-order="stroke" stroke="var(--map-ring-bg)" stroke-width="3" stroke-linejoin="round">${eraMeta.riftMode === 'forming' ? ui('FRACTURE · 999.M41', ZH_SEG_MAP['FRACTURE · 999.M41']) : ui('CICATRIX MALEDICTUM', ZH_SEG_MAP['THE GREAT RIFT'])}</text>
        </g>

        <!-- Webway dashed portal arc to Commorragh -->
        <path d="M 500 418 Q 740 36, 1070 96" fill="none" stroke="#a855f7" stroke-width="1.3" stroke-dasharray="4 6" opacity="0.45" />

        <!-- Multi-location Route Arcs (when a selected book spans 2+ planets) -->
        ${multiArcsSvg}

        <!-- Clickable Galactic Sector Nodes -->
        ${nodesSvg}
        </g>
      `;

      bindGalaxyMapPanZoom(svg);
      applyMapViewportTransform();

      svg.querySelectorAll('[data-seg-region]').forEach(el => {
        el.addEventListener('click', (ev) => {
          if (mapSuppressClick) return;
          ev.stopPropagation();
          setMapSegmentum(el.getAttribute('data-seg-region'));
        });
      });
      svg.querySelectorAll('[data-map-loc]').forEach(g => {
        const lid = g.dataset.mapLoc;
        const loc = GALAXY_LOC_MAP[lid];
        const cnt = (byLoc[lid] || []).length;
        const totCnt = (totalByLoc[lid] || []).length;
        g.addEventListener('mouseenter', (ev) => showMapTooltip(loc, cnt, totCnt, ev, byLoc[lid] || []));
        g.addEventListener('mousemove', (ev) => moveMapTooltip(ev));
        g.addEventListener('mouseleave', () => hideMapTooltip());
        g.addEventListener('click', (ev) => {
          if (mapSuppressClick) return;
          ev.stopPropagation();
          hideMapTooltip();
          togglePlanetSelection(lid, undefined, { multi: ev.shiftKey });
        });
      });

      // Render below-map Panel: Worlds & Sectors OR Visiting Factions & Events
      const selLocIdsList = getSelectedMapLocList();
      const isMultiPlanetPanel = selLocIdsList.length >= 2;
      const selLoc = !isMultiPlanetPanel && selLocIdsList.length === 1 ? GALAXY_LOC_MAP[selLocIdsList[0]] : null;
      const visitingPool = state.mapVisitingScope === 'all' ? baseFiltered : filtered;
      const panelTab = state.mapPanelTab === 'visiting' ? 'visiting' : 'worlds';
      const visitingScopeLabel = state.mapVisitingScope === 'all'
        ? ui('All Eras', '全部纪元')
        : (curEra === 'all' ? ui('All Eras', '全部纪元') : eraMeta.short);

      const renderEventRowsHtml = (evList, maxItems) => {
        const shown = typeof maxItems === 'number' ? evList.slice(0, maxItems) : evList;
        const extra = evList.length - shown.length;
        return shown.map(ev => {
          const evBook = BOOK_MAP[ev.bookId];
          const evTxt = evBook ? tBookField(evBook, 'keyEvent') : ev.event;
          const bTitle = evBook ? tBookTitle(evBook, true) : ev.title;
          return `
            <button type="button" data-map-book="${escapeHtml(ev.bookId)}" class="map-visiting-event-btn space-y-0.5">
              <div class="flex items-center justify-between gap-2 text-[11px]">
                <span class="font-mono font-semibold text-[var(--link)] truncate">${escapeHtml(ev.date || tEra(ERA_MAP[ev.era]).short)}</span>
                <span class="text-[var(--muted-foreground)] shrink-0">${escapeHtml(tEra(ERA_MAP[ev.era]).short)}</span>
              </div>
              <div class="text-xs font-semibold text-[var(--foreground)] leading-snug">${escapeHtml(evTxt || bTitle)}</div>
              <div class="text-[11px] text-[var(--muted-foreground)] truncate">${ui('Book:', '书目：')} ${escapeHtml(bTitle)}</div>
            </button>
          `;
        }).join('') + (extra > 0 ? `<div class="text-[11px] text-[var(--muted-foreground)] px-1">${isZh() ? `还有 ${extra} 部相关书目` : `+${extra} more book ${extra === 1 ? 'event' : 'events'}`}</div>` : '');
      };

      const renderVisitingToolbarHtml = (showGroupSwitch) => `
        <div class="flex flex-col md:flex-row md:flex-wrap md:items-center md:justify-between gap-2.5 pt-2 border-t border-[var(--card-border)]">
          <div class="flex flex-wrap items-center gap-2">
            ${showGroupSwitch ? `
              <div class="ui-seg-group shrink-0" role="group" aria-label="${ui('Group visiting appearances', '外来阵营分组方式')}">
                <button type="button" data-map-vgroup="planet" aria-pressed="${state.mapVisitingGroupBy !== 'faction'}" class="ui-seg-btn px-2.5 text-xs ${state.mapVisitingGroupBy !== 'faction' ? 'is-active' : ''}">${ui('By Planet', '按星球')}</button>
                <button type="button" data-map-vgroup="faction" aria-pressed="${state.mapVisitingGroupBy === 'faction'}" class="ui-seg-btn px-2.5 text-xs ${state.mapVisitingGroupBy === 'faction' ? 'is-active' : ''}">${ui('By Faction', '按阵营')}</button>
              </div>
            ` : ''}
            <div class="ui-seg-group shrink-0" role="group" aria-label="${ui('Visiting factions era scope', '外来阵营纪元范围')}">
              <button type="button" data-map-vscope="timeline" aria-pressed="${state.mapVisitingScope !== 'all'}" class="ui-seg-btn px-2.5 text-xs ${state.mapVisitingScope !== 'all' ? 'is-active' : ''}">${escapeHtml(curEra === 'all' ? ui('Current Era', '当前纪元') : eraMeta.short)}</button>
              <button type="button" data-map-vscope="all" aria-pressed="${state.mapVisitingScope === 'all'}" class="ui-seg-btn px-2.5 text-xs ${state.mapVisitingScope === 'all' ? 'is-active' : ''}">${ui('All Eras', '全部纪元')}</button>
            </div>
          </div>
          ${showGroupSwitch ? `
            <input id="map-visiting-search" type="text" autocomplete="off" spellcheck="false"
              value="${escapeHtml(state.mapVisitingSearch || '')}"
              placeholder="${ui('Filter planet, faction, or book event…', '筛选星球、阵营或书目事件…')}"
              aria-label="${ui('Filter visiting factions and events', '筛选外来阵营与事件')}"
              class="ui-control px-3 w-full md:w-64 text-xs" />
          ` : ''}
        </div>
      `;

      const bindVisitingControls = () => {
        panel.querySelectorAll('[data-map-ptab]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.mapPanelTab = btn.getAttribute('data-map-ptab') === 'visiting' ? 'visiting' : 'worlds';
            renderGalaxyMap();
          });
        });
        panel.querySelectorAll('[data-map-vgroup]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.mapVisitingGroupBy = btn.getAttribute('data-map-vgroup') === 'faction' ? 'faction' : 'planet';
            renderGalaxyMap();
          });
        });
        panel.querySelectorAll('[data-map-vscope]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.mapVisitingScope = btn.getAttribute('data-map-vscope') === 'all' ? 'all' : 'timeline';
            renderGalaxyMap();
          });
        });
        const vSearch = panel.querySelector('#map-visiting-search');
        if (vSearch) {
          let composing = false;
          vSearch.addEventListener('compositionstart', () => { composing = true; });
          vSearch.addEventListener('compositionend', (ev) => { composing = false; state.mapVisitingSearch = ev.target.value; renderGalaxyMap(); });
          vSearch.addEventListener('input', (ev) => {
            if (composing || ev.isComposing) return;
            const pos = ev.target.selectionStart;
            state.mapVisitingSearch = ev.target.value;
            renderGalaxyMap();
            const again = panel.querySelector('#map-visiting-search');
            if (again) {
              again.focus();
              try { if (pos !== null) again.setSelectionRange(pos, pos); } catch (e) {}
            }
          });
        }
        panel.querySelectorAll('[data-map-book]').forEach(btn => {
          btn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            const bkId = btn.dataset.mapBook;
            const bk = BOOK_MAP[bkId];
            if (state.selectedMapLocId) state.planetBackId = state.selectedMapLocId;
            toggleBookSelection(bkId);
            if (bk && getBookGalaxyLocId(bk) !== 'galaxy-wide') {
              const allIds = getBookAllGalaxyLocIds(bk).filter(id => id !== 'galaxy-wide');
              if (allIds.length >= 2) frameMapLocations(allIds, { maxZoom: 1.9 });
            }
          });
        });
        panel.querySelectorAll('[data-pick-loc]').forEach(btn => {
          btn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            togglePlanetSelection(btn.dataset.pickLoc, btn.getAttribute('data-pick-tab') || 'overview');
          });
        });
        panel.querySelectorAll('[data-map-open-view]').forEach(btn => {
          btn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            const dest = btn.getAttribute('data-map-open-view');
            const bkId = btn.getAttribute('data-map-open-book');
            recordNavOrigin();
            if (dest === 'table') {
              navigateFromShiftJump({ view: 'table', book: bkId || undefined, scope: 'all' });
            } else {
              navigateToGraphSelection({ book: bkId || undefined, scope: 'all' });
            }
          });
        });
      };

      if (isMultiPlanetPanel) {
        const selLocObjs = selLocIdsList.map(id => GALAXY_LOC_MAP[id]).filter(Boolean);
        const combinedBooks = selLocIdsList
          .flatMap(id => (byLoc[id] || []).slice())
          .sort((a, b) => a.order - b.order);
        const combinedBreakdowns = selLocIdsList
          .filter(id => id !== 'galaxy-wide')
          .map(id => getPlanetFactionBreakdown(id, visitingPool));
        const totalCombinedVis = combinedBreakdowns.reduce((sum, brk) => sum + brk.visitingSpecific.length, 0);
        const multiHeaderHtml = `
          <div class="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[var(--card-border)]">
            <div class="ui-seg-group max-w-full flex-wrap rounded-2xl sm:rounded-full" role="tablist" aria-label="${ui('Multi-world panel views', '多选星区视图')}">
              <button type="button" role="tab" aria-selected="${panelTab === 'worlds'}" data-map-ptab="worlds" class="ui-seg-btn px-2.5 sm:px-3 text-[11px] sm:text-xs ${panelTab === 'worlds' ? 'is-active' : ''}">${ui('Combined Books', '合并书目')} (${combinedBooks.length})</button>
              <button type="button" role="tab" aria-selected="${panelTab === 'visiting'}" data-map-ptab="visiting" class="ui-seg-btn px-2.5 sm:px-3 text-[11px] sm:text-xs ${panelTab === 'visiting' ? 'is-active' : ''}">${ui('Faction Appearances', '阵营登场')} (${totalCombinedVis})</button>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              ${combinedBooks.length ? `<button type="button" data-map-open-view="graph" data-map-open-book="${escapeHtml(combinedBooks[0].id)}" class="ui-btn-ghost px-2.5 text-xs">${ui('Graph →', '图谱 →')}</button><button type="button" data-map-open-view="table" data-map-open-book="${escapeHtml(combinedBooks[0].id)}" class="ui-btn-ghost px-2.5 text-xs">${ui('Table →', '表格 →')}</button>` : ''}
              <button type="button" id="map-panel-back-btn" class="ui-btn-secondary">${ui('× Clear Selection', '× 清除多选')}</button>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-xs font-semibold text-[var(--muted-foreground)]">${ui('Selected worlds:', '已选星球：')}</span>
            ${selLocObjs.map(lo => `<button type="button" data-remove-map-loc="${escapeHtml(lo.id)}" class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[var(--content)] text-[var(--foreground)] border border-[var(--primary)] cursor-pointer hover:bg-[var(--card)]"><span class="w-2 h-2 rounded-full shrink-0" style="background:${lo.color};"></span><span>${escapeHtml(tLoc(lo, 'short'))}</span><span aria-hidden="true" class="text-[var(--muted-foreground)]">×</span></button>`).join('')}
            <span class="text-[11px] text-[var(--muted-foreground)] ml-1">${ui('Shift+Click or keep Multi-Select ON to add/remove more worlds.', '按住 Shift 点击或开启“多选”可继续增减星球。')}</span>
          </div>
        `;
        if (panelTab === 'visiting') {
          const nonEmptyBrks = combinedBreakdowns.filter(b => b.visitingSpecific.length > 0);
          panel.innerHTML = `
            ${multiHeaderHtml}
            ${renderVisitingToolbarHtml(false)}
            ${nonEmptyBrks.length ? `
              <div class="map-visiting-grid">
                ${nonEmptyBrks.map(brk => `
                  <div class="map-visiting-card">
                    <div class="flex items-start justify-between gap-2 pb-1.5 border-b border-[var(--card-border)]">
                      <span class="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--foreground)]"><span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${brk.loc.color};"></span><span>${escapeHtml(tLoc(brk.loc, 'name'))}</span></span>
                      <span class="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold tabular-nums bg-[var(--card)] text-[var(--link)]">${brk.visitingSpecific.length}</span>
                    </div>
                    <div class="space-y-2">
                      ${brk.visitingSpecific.slice(0, 6).map(v => `
                        <div class="map-visiting-faction-block">
                          <div class="flex items-center justify-between gap-2">
                            <span class="map-visitor-pill" data-faction="${escapeHtml(resolveFactionSlug(v.name))}"><span class="faction-glyph-dot shrink-0" aria-hidden="true">${getFactionGlyph(v.name)}</span><span>${escapeHtml(tFaction(v.name))}</span></span>
                            <span class="text-[11px] font-mono tabular-nums text-[var(--muted-foreground)]">${v.count} ${ui(v.count === 1 ? 'book' : 'books', '部')}</span>
                          </div>
                          <div class="space-y-1">${renderEventRowsHtml(v.events, 2)}</div>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : `<div class="text-sm text-[var(--muted-foreground)] py-4">${ui('No visiting factions across these selected worlds in this era.', '所选星球在本纪元暂无外来阵营登场。')}</div>`}
          `;
        } else {
          panel.innerHTML = `
            ${multiHeaderHtml}
            ${combinedBooks.length ? `
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                ${combinedBooks.map(b => {
                  const tr = TRACK_MAP[b.track];
                  const bl = GALAXY_LOC_MAP[getBookGalaxyLocId(b)];
                  return `
                    <button type="button" data-map-book="${escapeHtml(b.id)}" class="map-book-card">
                      <div class="flex items-center justify-between gap-2 w-full">
                        <span class="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted-foreground)] truncate">
                          <span class="w-2 h-2 rounded-full shrink-0" style="background:${bl ? bl.color : tr.colorVar};"></span>
                          <span class="truncate">${escapeHtml(bl ? tLoc(bl, 'short') : '')} · #${b.order}</span>
                        </span>
                        <span class="px-2 py-0.5 rounded-full text-xs font-mono font-bold tabular-nums shrink-0" style="background: color-mix(in srgb, var(--primary) 18%, transparent); color: var(--link);">${escapeHtml(tPubYear(b.pubYear))}</span>
                      </div>
                      <div class="text-sm font-bold text-[var(--foreground)] leading-snug line-clamp-2">${escapeHtml(tBookTitle(b, true))}</div>
                      <div class="flex flex-wrap items-center gap-1.5 w-full">${renderLoreRoleBadgesHtml(b, { compact: true, max: 2 })}${renderLocationTypeBadgeHtml(b)}</div>
                    </button>
                  `;
                }).join('')}
              </div>
            ` : `<div class="text-sm text-[var(--muted-foreground)] py-4">${ui('No books at the selected worlds match this era.', '所选星球在当前纪元暂无匹配书目。')}</div>`}
          `;
        }
        const backBtn = document.getElementById('map-panel-back-btn');
        if (backBtn) backBtn.addEventListener('click', () => { state.selectedMapLocId = null; state.selectedMapLocIds = []; state.planetBackId = null; state.drawerOpen = false; renderGalaxyMap(); renderInspector(); syncDrawerDom(); syncMapUrl(true); });
        panel.querySelectorAll('[data-remove-map-loc]').forEach(btn => {
          btn.addEventListener('click', () => togglePlanetSelection(btn.getAttribute('data-remove-map-loc'), undefined, { multi: true }));
        });
        bindVisitingControls();
      } else if (selLoc) {
        const books = (byLoc[selLoc.id] || []).slice().sort((a, b) => a.order - b.order);
        const selBrk = getPlanetFactionBreakdown(selLoc.id, visitingPool);
        const tabHeaderHtml = `
          <div class="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[var(--card-border)]">
            <div class="ui-seg-group max-w-full flex-wrap rounded-2xl sm:rounded-full" role="tablist" aria-label="${ui('Sector panel views', '星区面板切换')}">
              <button type="button" role="tab" aria-selected="${panelTab === 'worlds'}" data-map-ptab="worlds" class="ui-seg-btn px-2.5 sm:px-3 text-[11px] sm:text-xs ${panelTab === 'worlds' ? 'is-active' : ''}">${ui('Books at Sector', '星区书目')} (${books.length})</button>
              <button type="button" role="tab" aria-selected="${panelTab === 'visiting'}" data-map-ptab="visiting" class="ui-seg-btn px-2.5 sm:px-3 text-[11px] sm:text-xs ${panelTab === 'visiting' ? 'is-active' : ''}">${ui('Faction Appearances', '阵营登场')} (${selBrk.visitingSpecific.length})</button>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              ${books.length ? `<button type="button" data-map-open-view="graph" data-map-open-book="${escapeHtml(books[0].id)}" class="ui-btn-ghost px-2.5 text-xs">${ui('Open in Graph →', '在图谱打开 →')}</button><button type="button" data-map-open-view="table" data-map-open-book="${escapeHtml(books[0].id)}" class="ui-btn-ghost px-2.5 text-xs">${ui('Table →', '表格 →')}</button>` : ''}
              <button type="button" id="map-panel-back-btn" class="ui-btn-secondary">${ui(`← All ${GALAXY_LOCATIONS.length} Sectors`, `← 全部${GALAXY_LOCATIONS.length}个星区`)}</button>
            </div>
          </div>
        `;
        const locTitleHtml = `
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${selLoc.color};"></span>
              <span class="font-semibold" style="color: ${selLoc.color};">${escapeHtml(tLoc(selLoc, 'seg'))}</span>
              <span class="text-[var(--muted-foreground)]">·</span>
              <span class="text-[var(--muted-foreground)]">${escapeHtml(tLoc(selLoc, 'side'))}</span>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="text-base sm:text-lg font-bold text-[var(--foreground)]">${escapeHtml(tLoc(selLoc, 'name'))}</h3>
              ${renderWorldStateBadgeHtml(selLoc, curEra)}
            </div>
            ${(() => { const svs = getPlanetVisualState(selLoc, curEra); return !svs.isDefault && svs.note ? `<div class="text-xs font-medium px-2.5 py-1.5 rounded-lg bg-[var(--content)] border border-[var(--card-border)] text-[var(--foreground)]">${escapeHtml(svs.note)}</div>` : ''; })()}
            <div class="text-xs font-semibold text-[var(--foreground)]"><span class="text-[var(--muted-foreground)] font-medium">${ui('Home of:', '主阵营 / 势力：')}</span> ${escapeHtml(tLoc(selLoc, 'homeOf'))}</div>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)] prose-measure">${escapeHtml(tLoc(selLoc, 'desc'))}</p>
          </div>
        `;

        if (panelTab === 'visiting') {
          panel.innerHTML = `
            ${tabHeaderHtml}
            ${locTitleHtml}
            ${renderVisitingToolbarHtml(false)}
            ${selLoc.id === 'galaxy-wide'
              ? `<div class="text-xs text-[var(--muted-foreground)] bg-[var(--content)] rounded-lg px-3.5 py-3">${ui('Every Multi-Sector anthology glows its matching faction worlds directly across the Galaxy Map above. Click any book in Books at Sector to narrow the glowing constellation to that anthology’s exact worlds.', '每部跨星区故事集都会在上方星图直接点亮其关联阵营母星。在书目列表中点击任意合集，即可聚焦显示该作品涉及的星球组合。')}</div>`
              : (selBrk.visitingSpecific.length ? `
                <div class="space-y-2">
                  <div class="flex flex-wrap items-center gap-1.5 text-xs">
                    <span class="text-[var(--muted-foreground)] font-semibold">${ui('Homeworld / Resident:', '本土 / 驻守阵营：')}</span>
                    ${selBrk.homeFactions.length
                      ? selBrk.homeFactions.map(h => `<span class="map-home-pill" data-faction="${escapeHtml(resolveFactionSlug(h.name))}"><span class="faction-glyph-dot shrink-0" aria-hidden="true">${getFactionGlyph(h.name)}</span><span>${escapeHtml(tFaction(h.name))}</span> <span class="font-mono tabular-nums opacity-75">${h.count}</span></span>`).join('')
                      : `<span class="map-home-pill">${escapeHtml(tLoc(selLoc, 'homeShort'))}</span>`}
                  </div>
                  <div class="map-visiting-grid">
                    ${selBrk.visitingSpecific.map(v => `
                      <div class="map-visiting-card">
                        <div class="flex items-center justify-between gap-2">
                          <span class="map-visitor-pill">${escapeHtml(tFaction(v.name))}</span>
                          <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${isZh() ? `${v.count} 部登场` : `${v.count} ${v.count === 1 ? 'book' : 'books'}`}</span>
                        </div>
                        <div class="space-y-1.5">${renderEventRowsHtml(v.events)}</div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : `<div class="text-sm text-[var(--muted-foreground)] py-4 flex flex-wrap items-center gap-3"><span>${ui(`No non-homeworld faction appearances found at this sector in <strong>${escapeHtml(visitingScopeLabel)}</strong>.`, `该星区在 <strong>${escapeHtml(visitingScopeLabel)}</strong> 暂无外来阵营登场记录。`)}</span>${state.mapVisitingScope !== 'all' ? `<button type="button" data-map-vscope="all" class="ui-btn-secondary">${ui('Check All Eras', '查看全部纪元')}</button>` : ''}</div>`)
            }
          `;
        } else {
          panel.innerHTML = `
            ${tabHeaderHtml}
            ${locTitleHtml}
            ${books.length ? `
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                ${books.map(b => {
                  const tr = TRACK_MAP[b.track];
                  const isSelected = state.drawerOpen && !state.pinnedOmniId && state.selectedId === b.id;
                  const cleanTitle = tBookTitle(b, true);
                  const writerLabel = b.author.includes(',') ? b.author.split(',')[0].trim() + '+' : b.author;
                  return `
                    <button type="button" data-map-book="${escapeHtml(b.id)}" class="map-book-card ${isSelected ? 'is-selected' : ''}" aria-pressed="${isSelected}">
                      <div class="flex items-center justify-between gap-2 w-full">
                        <span class="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted-foreground)] truncate">
                          <span class="w-2 h-2 rounded-full shrink-0" style="background: ${tr.colorVar};"></span>
                          <span class="truncate">${escapeHtml(tFormat(getBookFormat(b)))} · #${b.order}</span>
                        </span>
                        <span class="px-2 py-0.5 rounded-full text-xs font-mono font-bold tabular-nums shrink-0" style="background: color-mix(in srgb, var(--primary) 18%, transparent); color: var(--link);">${escapeHtml(tPubYear(b.pubYear))}</span>
                      </div>
                      <div class="flex items-start gap-2.5 w-full">
                        ${(() => { const mArt = getSceneArt(b); return mArt.src ? `<img src="${mArt.src}" alt="" width="44" height="32" loading="lazy" decoding="async" class="w-11 h-8 rounded-md object-cover shrink-0 border border-[var(--card-border)] mt-0.5" />` : ''; })()}
                        <div class="min-w-0 flex-1 space-y-1">
                          <div class="text-sm font-bold text-[var(--foreground)] leading-snug line-clamp-2">${escapeHtml(cleanTitle)}</div>
                          <div class="text-xs font-medium text-[var(--secondary-foreground)] truncate">${escapeHtml(writerLabel)}</div>
                          <div class="flex flex-wrap items-center gap-1.5 w-full">
                            ${renderLoreRoleBadgesHtml(b, { compact: true, max: 2 })}
                            ${renderLocationTypeBadgeHtml(b)}
                          </div>
                        </div>
                      </div>
                      <div class="flex items-center justify-between gap-2 text-xs text-[var(--muted-foreground)] pt-1.5 border-t border-[var(--card-border)] mt-auto">
                        <span class="font-mono truncate">${escapeHtml(b.inUniverseDate)}</span>
                        ${getBookLoreCues(b).isMajorShift ? `<span class="font-bold shrink-0" style="color: var(--chart-6);">✦ ${ui('Shift', '剧变')}</span>` : ''}
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>
            ` : `<div class="text-sm text-[var(--muted-foreground)] py-4 flex flex-wrap items-center gap-3"><span>${curEra !== 'all' ? ui(`No books at this location match <strong>${escapeHtml(eraMeta.short)}</strong> (${escapeHtml(eraMeta.range)}).`, `该星区在 <strong>${escapeHtml(eraMeta.short)}</strong>（${escapeHtml(eraMeta.range)}）暂无匹配作品。`) : ui('No books at this location match your current filters.', '该星区暂无符合当前筛选条件的作品。')}</span>${curEra !== 'all' ? `<button type="button" id="map-panel-show-all-eras" class="ui-btn-secondary">${ui('Show All Eras', '显示全部纪元')}</button>` : ''}</div>`}
            ${(() => {
              const secBooks = BOOKS.filter(bk => getBookGalaxyLocId(bk) !== selLoc.id && Array.isArray(bk.mapAnchors) && bk.mapAnchors.includes(selLoc.id));
              if (!secBooks.length) return '';
              const secOmniSet = new Set();
              secBooks.forEach(bk => (BOOK_TO_OMNIS[bk.id] || []).forEach(o => secOmniSet.add(o)));
              const secOmnis = [...secOmniSet];
              return `
                <div class="pt-3 border-t border-[var(--card-border)] space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="ui-section-label">${ui(`Also Referenced Here (${secBooks.length})`, `关联提及书目 (${secBooks.length})`)}</span>
                    ${secOmnis.length ? `<span class="text-xs text-[var(--muted-foreground)]">${ui('Omnibus:', '关联合集：')} ${secOmnis.map(o => `<strong class="text-[var(--foreground)]">${escapeHtml(tOmniTitle(o))}</strong>`).join(', ')}</span>` : ''}
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    ${secBooks.map(bk => `<button type="button" data-map-book="${escapeHtml(bk.id)}" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--foreground)] border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer transition-colors"><span>${escapeHtml(tBookTitle(bk, true))}</span><span class="font-mono text-[10px] text-[var(--muted-foreground)]">${escapeHtml(tEra(ERA_MAP[bk.era]).short)}</span></button>`).join('')}
                  </div>
                </div>
              `;
            })()}
          `;
        }
        const showAllErasBtn = document.getElementById('map-panel-show-all-eras');
        if (showAllErasBtn) showAllErasBtn.addEventListener('click', () => setMapTimelineEra('all'));
        const backBtn = document.getElementById('map-panel-back-btn');
        if (backBtn) backBtn.addEventListener('click', () => { state.selectedMapLocId = null; state.selectedMapLocIds = []; state.planetBackId = null; renderGalaxyMap(); renderInspector(); syncDrawerDom(); syncMapUrl(true); });
        bindVisitingControls();
      } else {
        const segFilteredLocs = activeSeg === 'all'
          ? GALAXY_LOCATIONS.slice()
          : GALAXY_LOCATIONS.filter(l => getLocSegmentumId(l) === activeSeg);
        const sortedLocs = segFilteredLocs.slice().sort((a, b) => (byLoc[b.id] || []).length - (byLoc[a.id] || []).length);
        const activeLocCount = sortedLocs.filter(l => (byLoc[l.id] || []).length > 0).length;
        const activeSegObj = activeSeg !== 'all' ? tSegmentum(MAP_SEGMENTUM_MAP[activeSeg]) : null;
        const segVisPool = activeSeg === 'all'
          ? visitingPool
          : visitingPool.filter(b => getLocSegmentumId(GALAXY_LOC_MAP[getBookGalaxyLocId(b)]) === activeSeg);
        const planetBreakdowns = segFilteredLocs
          .filter(l => l.id !== 'galaxy-wide')
          .map(l => getPlanetFactionBreakdown(l.id, segVisPool))
          .filter(brk => brk.visitingSpecific.length > 0)
          .sort((a, b) => b.visitingSpecific.length - a.visitingSpecific.length || b.books.length - a.books.length);
        const totalVisitingPairs = planetBreakdowns.reduce((sum, brk) => sum + brk.visitingSpecific.length, 0);
        const byFactionList = getGalaxyVisitingByFaction(segVisPool);

        const globalTabsHtml = `
          <div class="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[var(--card-border)]">
            <div class="ui-seg-group max-w-full flex-wrap rounded-2xl sm:rounded-full" role="tablist" aria-label="${ui('Galaxy map panel views', '银河星图面板视图')}">
              <button type="button" role="tab" aria-selected="${panelTab === 'worlds'}" data-map-ptab="worlds" class="ui-seg-btn px-2.5 sm:px-3 text-[11px] sm:text-xs ${panelTab === 'worlds' ? 'is-active' : ''}">${ui('Worlds', '星球')} (${activeLocCount}/${segFilteredLocs.length})</button>
              <button type="button" role="tab" aria-selected="${panelTab === 'visiting'}" data-map-ptab="visiting" class="ui-seg-btn px-2.5 sm:px-3 text-[11px] sm:text-xs ${panelTab === 'visiting' ? 'is-active' : ''}">${ui('Faction Appearances', '阵营登场')} (${totalVisitingPairs})</button>
            </div>
            <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${escapeHtml(visitingScopeLabel)}</span>
          </div>
        `;

        if (panelTab === 'visiting') {
          const vq = normalizeSearchText(state.mapVisitingSearch || '');
          let bodyMarkup = '';
          if (state.mapVisitingGroupBy === 'faction') {
            const matchedFacs = byFactionList.filter(f => {
              if (!vq) return true;
              const hay = normalizeSearchText([
                f.name, tFaction(f.name),
                ...f.planets.flatMap(p => [p.loc.name, tLoc(p.loc, 'name'), ...p.events.map(e => e.title + ' ' + e.event)])
              ].join(' '));
              return hay.includes(vq);
            });
            bodyMarkup = matchedFacs.length ? `
              <div class="map-visiting-grid">
                ${matchedFacs.map(f => `
                  <div class="map-visiting-card">
                    <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-[var(--card-border)]">
                      <span class="map-visitor-pill" data-faction="${escapeHtml(resolveFactionSlug(f.name))}"><span class="faction-glyph-dot shrink-0" aria-hidden="true">${getFactionGlyph(f.name)}</span><span>${escapeHtml(tFaction(f.name))}</span></span>
                      <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${isZh() ? `${f.planets.length} 个异星 · ${f.totalAppearances} 部` : `${f.planets.length} ${f.planets.length === 1 ? 'world' : 'worlds'} · ${f.totalAppearances} ${f.totalAppearances === 1 ? 'book' : 'books'}`}</span>
                    </div>
                    <div class="space-y-2">
                      ${f.planets.map(pl => `
                        <div class="map-visiting-faction-block">
                          <div class="flex items-center justify-between gap-2">
                            <button type="button" data-pick-loc="${pl.loc.id}" data-pick-tab="factions" class="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--foreground)] hover:text-[var(--link)] cursor-pointer truncate">
                              <span class="w-2 h-2 rounded-full shrink-0" style="background: ${pl.loc.color};"></span>
                              <span class="truncate">${escapeHtml(tLoc(pl.loc, 'short'))}</span>
                            </button>
                            <span class="text-[11px] text-[var(--muted-foreground)] truncate">${ui('Home:', '母星：')} ${escapeHtml(tLoc(pl.loc, 'homeShort'))}</span>
                          </div>
                          <div class="space-y-1">${renderEventRowsHtml(pl.events, 2)}</div>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : `<div class="text-sm text-[var(--muted-foreground)] py-6 text-center">${ui('No visiting faction appearances match your filter.', '暂无符合筛选条件的外来阵营记录。')}</div>`;
          } else {
            const matchedPlanets = planetBreakdowns.filter(brk => {
              if (!vq) return true;
              const hay = normalizeSearchText([
                brk.loc.name, tLoc(brk.loc, 'name'), brk.loc.homeOf,
                ...brk.visitingSpecific.flatMap(v => [v.name, tFaction(v.name), ...v.events.map(e => e.title + ' ' + e.event)])
              ].join(' '));
              return hay.includes(vq);
            });
            bodyMarkup = matchedPlanets.length ? `
              <div class="map-visiting-grid">
                ${matchedPlanets.map(brk => `
                  <div class="map-visiting-card">
                    <div class="flex items-start justify-between gap-2 pb-1.5 border-b border-[var(--card-border)]">
                      <div class="min-w-0 space-y-0.5">
                        <button type="button" data-pick-loc="${brk.loc.id}" data-pick-tab="factions" class="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--foreground)] hover:text-[var(--link)] cursor-pointer text-left">
                          <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${brk.loc.color};"></span>
                          <span class="truncate">${escapeHtml(tLoc(brk.loc, 'name'))}</span>
                        </button>
                        <div class="text-[11px] text-[var(--muted-foreground)] truncate">${ui('Home:', '母星/驻守：')} ${escapeHtml(tLoc(brk.loc, 'homeOf'))}</div>
                      </div>
                      <span class="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold tabular-nums bg-[var(--card)] text-[var(--link)] shrink-0">${brk.visitingSpecific.length}</span>
                    </div>
                    <div class="space-y-2">
                      ${brk.visitingSpecific.slice(0, 6).map(v => `
                        <div class="map-visiting-faction-block">
                          <div class="flex items-center justify-between gap-2">
                            <span class="map-visitor-pill" data-faction="${escapeHtml(resolveFactionSlug(v.name))}"><span class="faction-glyph-dot shrink-0" aria-hidden="true">${getFactionGlyph(v.name)}</span><span>${escapeHtml(tFaction(v.name))}</span></span>
                            <span class="text-[11px] font-mono tabular-nums text-[var(--muted-foreground)]">${v.count} ${ui(v.count === 1 ? 'book' : 'books', '部')}</span>
                          </div>
                          <div class="space-y-1">${renderEventRowsHtml(v.events, 2)}</div>
                        </div>
                      `).join('')}
                      ${brk.visitingSpecific.length > 6 ? `
                        <button type="button" data-pick-loc="${brk.loc.id}" data-pick-tab="factions" class="text-xs font-semibold text-[var(--link)] hover:underline cursor-pointer">
                          ${isZh() ? `查看全部 ${brk.visitingSpecific.length} 个外来阵营 →` : `See all ${brk.visitingSpecific.length} visiting factions on ${tLoc(brk.loc, 'short')} →`}
                        </button>
                      ` : ''}
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : `<div class="text-sm text-[var(--muted-foreground)] py-6 text-center">${ui('No planets with non-homeworld faction appearances match your filter.', '暂无符合筛选条件的外来阵营星球记录。')}</div>`;
          }

          panel.innerHTML = `
            ${globalTabsHtml}
            <div class="space-y-1 prose-measure">
              <h3 class="text-base font-bold text-[var(--foreground)]">${ui('Factions Appearing Beyond Their Homeworld', '母星以外登场的外来 / 参战阵营')}</h3>
              <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">${ui('Homeworld residents are filtered out so you can instantly spot invading, allied, or crossing factions and the exact book events bringing them to each planet.', '已自动排除各星球的本土常驻势力，直接展示入侵、援军或客串登场的外来阵营及对应的书目事件。')}</p>
            </div>
            ${renderVisitingToolbarHtml(true)}
            ${bodyMarkup}
          `;
        } else {
          const totalWorlds = segFilteredLocs.length;
          const dirTitle = activeSegObj
            ? ui(`${activeSegObj.label} (${activeLocCount} of ${totalWorlds} active)`, `${activeSegObj.label}（${activeLocCount} / ${totalWorlds} 活跃）`)
            : (curEra === 'all'
              ? ui(`All ${totalWorlds} Worlds, Sectors & Warzones`, `全部 ${totalWorlds} 个世界、星区与战区`)
              : ui(`Worlds Active ${isUpto ? 'Through' : 'in'} ${eraMeta.short} (${activeLocCount} of ${totalWorlds})`, `${isUpto ? '截至 ' + eraMeta.short : eraMeta.short} 活跃星区（${activeLocCount} / ${totalWorlds}）`));
          const renderWorldCard = (l) => {
            const cnt = (byLoc[l.id] || []).length;
            const lBrk = l.id !== 'galaxy-wide' && cnt > 0 ? getPlanetFactionBreakdown(l.id, byLoc[l.id] || []) : null;
            const visCount = lBrk ? lBrk.visitingSpecific.length : 0;
            return `
              <button type="button" data-pick-loc="${l.id}" class="map-book-card ${cnt === 0 ? 'opacity-45' : ''}">
                <div class="flex items-center justify-between gap-2 w-full">
                  <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--foreground)] truncate">
                    <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${l.color};"></span>
                    <span class="truncate">${escapeHtml(tLoc(l, 'name'))}</span>
                  </span>
                  <span class="px-2 py-0.5 rounded-full text-xs font-mono font-bold tabular-nums bg-[var(--card)] text-[var(--link)] shrink-0">${cnt}</span>
                </div>
                <div class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(tLoc(l, 'seg'))} · ${escapeHtml(tLoc(l, 'side'))}</div>
                <div class="text-xs font-medium text-[var(--secondary-foreground)] truncate">${ui('Home:', '驻守：')} ${escapeHtml(tLoc(l, 'homeOf'))}</div>
                ${renderWorldStateBadgeHtml(l, curEra)}
                ${visCount > 0 ? `<div class="text-[11px] font-semibold truncate" style="color: var(--warning);">${isZh() ? `+ ${visCount} 个外来阵营登场` : `+ ${visCount} visiting ${visCount === 1 ? 'faction' : 'factions'}`}</div>` : ''}
              </button>
            `;
          };
          const dirGroupMode = state.mapDirGroupBy === 'count' ? 'count' : 'segmentum';
          const dirBodyMarkup = dirGroupMode === 'segmentum'
            ? (activeSeg === 'all' ? MAP_SEGMENTUMS : MAP_SEGMENTUMS.filter(s => s.id === activeSeg)).map(seg => {
                const segLocs = segFilteredLocs.filter(l => getLocSegmentumId(l) === seg.id)
                  .sort((a, b) => (byLoc[b.id] || []).length - (byLoc[a.id] || []).length);
                if (!segLocs.length) return '';
                const segBookSum = segLocs.reduce((acc, l) => acc + (byLoc[l.id] || []).length, 0);
                const ts = tSegmentum(seg);
                return `
                  <div class="space-y-2.5">
                    <div class="map-seg-group-hdr" style="--seg-color: ${seg.color};">
                      <div class="flex flex-wrap items-center gap-2 min-w-0">
                        <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${seg.color};"></span>
                        <span class="text-sm font-bold text-[var(--foreground)]">${escapeHtml(ts.label)}</span>
                        <span class="text-xs text-[var(--muted-foreground)] hidden sm:inline">${escapeHtml(ts.descLabel)}</span>
                      </div>
                      <span class="text-xs font-mono tabular-nums text-[var(--foreground)] shrink-0">${isZh() ? `${segLocs.length} 星区 · ${segBookSum} 部` : `${segLocs.length} ${segLocs.length === 1 ? 'sector' : 'sectors'} · ${segBookSum} ${segBookSum === 1 ? 'book' : 'books'}`}</span>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      ${segLocs.map(renderWorldCard).join('')}
                    </div>
                  </div>
                `;
              }).join('')
            : `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">${sortedLocs.map(renderWorldCard).join('')}</div>`;

          panel.innerHTML = `
            ${globalTabsHtml}
            <div class="flex flex-wrap items-start justify-between gap-2.5">
              <div class="space-y-1">
                <h3 class="text-base font-bold text-[var(--foreground)]">${escapeHtml(dirTitle)}</h3>
                <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">${activeSegObj ? escapeHtml(activeSegObj.descLabel) : (curEra === 'all' ? ui('Click any star marker or Segmentum region on the map above — or pick a sector below.', '点击上方星图中的任意世界或星域色块，或从下方选择星区。') : ui(`Showing works from ${isUpto ? 'M30 through ' + eraMeta.range : eraMeta.range}. Dimmed sectors have 0 matching works in this era.`, `当前显示 ${isUpto ? '自 M30 至 ' + eraMeta.range : eraMeta.range} 的作品。暗淡显示的星区在本纪元暂无匹配记录。`))}</p>
              </div>
              <div class="flex flex-wrap items-center gap-2 shrink-0">
                ${activeSegObj ? `<button type="button" id="map-panel-clear-seg" class="ui-btn-secondary text-xs">${ui('× All Segmenta', '× 全部星域')}</button>` : ''}
                <div class="ui-seg-group shrink-0" role="group" aria-label="${ui('Directory grouping', '目录分组方式')}">
                  <button type="button" data-map-dgroup="segmentum" aria-pressed="${dirGroupMode === 'segmentum'}" class="ui-seg-btn px-2.5 text-xs ${dirGroupMode === 'segmentum' ? 'is-active' : ''}">${ui('By Segmentum', '按星域')}</button>
                  <button type="button" data-map-dgroup="count" aria-pressed="${dirGroupMode === 'count'}" class="ui-seg-btn px-2.5 text-xs ${dirGroupMode === 'count' ? 'is-active' : ''}">${ui('By Books', '按书目数')}</button>
                </div>
              </div>
            </div>
            <div class="space-y-4">${dirBodyMarkup}</div>
          `;
          const clrSegBtn = panel.querySelector('#map-panel-clear-seg');
          if (clrSegBtn) clrSegBtn.addEventListener('click', () => setMapSegmentum('all'));
          panel.querySelectorAll('[data-map-dgroup]').forEach(btn => {
            btn.addEventListener('click', () => {
              state.mapDirGroupBy = btn.getAttribute('data-map-dgroup') === 'count' ? 'count' : 'segmentum';
              renderGalaxyMap();
            });
          });
        }
        bindVisitingControls();
      }
    }

function buildPlanetInspectorHtml(locId) {
      const data = getPlanetContextData(locId);
      if (!data) return buildInspectorEmptyHtml();
      const { loc, allBooks, matchingBooks, relatedOmnis, secondaryAnchoredBooks, factions, events, topTrack, connectedLocs } = data;
      const tab = state.planetDrawerTab || 'overview';
      const showAll = Boolean(state.mapShowAllBooks);
      const listBooks = (showAll || matchingBooks.length === 0) ? allBooks : matchingBooks;
      const isFilteredSubset = matchingBooks.length !== allBooks.length;

      const tabsHtml = `
        <div class="ui-seg-group w-full" role="tablist" aria-label="${ui('Planet detail sections', '星球详情分区')}">
          <button type="button" data-planet-tab="overview" role="tab" aria-selected="${tab === 'overview'}"
            class="planet-tab-btn ui-seg-btn flex-1 ${tab === 'overview' ? 'is-active' : ''}">
            ${ui('Overview', '概览')}
          </button>
          <button type="button" data-planet-tab="books" role="tab" aria-selected="${tab === 'books'}"
            class="planet-tab-btn ui-seg-btn flex-1 ${tab === 'books' ? 'is-active' : ''}">
            ${ui('Books', '书目')} (${allBooks.length})
          </button>
          <button type="button" data-planet-tab="factions" role="tab" aria-selected="${tab === 'factions'}"
            class="planet-tab-btn ui-seg-btn flex-1 ${tab === 'factions' ? 'is-active' : ''}">
            ${ui('Events / Factions', '事件 / 阵营')}
          </button>
        </div>
      `;

      let bodyHtml = '';
      if (tab === 'overview') {
        const hasAny = allBooks.length > 0;
        const browseLabel = !hasAny
          ? ui('0 entries linked yet', '暂无关联条目')
          : (matchingBooks.length === 0
            ? ui(`Browse all ${allBooks.length} works on this world →`, `浏览该世界全部 ${allBooks.length} 部作品 →`)
            : ui(`Browse ${matchingBooks.length} ${matchingBooks.length === 1 ? 'book' : 'books'} & lore →`, `浏览 ${matchingBooks.length} 部相关书目与背景 →`));
        const activeMeta = tTimelineMeta(state.mapTimelineEra);
        bodyHtml = `
          <div class="space-y-4">
            <p class="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed prose-measure">${escapeHtml(tLoc(loc, 'desc'))}</p>

            <dl class="grid grid-cols-3 gap-2.5 bg-[var(--content)] rounded-xl p-3.5 text-center">
              <div class="space-y-0.5">
                <dt class="text-xs text-[var(--muted-foreground)]">${ui('Books', '书目')}</dt>
                <dd class="text-base font-bold font-mono tabular-nums text-[var(--foreground)]">${allBooks.length}</dd>
              </div>
              <div class="space-y-0.5 border-x border-[var(--card-border)]">
                <dt class="text-xs text-[var(--muted-foreground)]">${ui('Events', '事件')}</dt>
                <dd class="text-base font-bold font-mono tabular-nums text-[var(--foreground)]">${events.length}</dd>
              </div>
              <div class="space-y-0.5">
                <dt class="text-xs text-[var(--muted-foreground)]">${ui('Factions', '阵营')}</dt>
                <dd class="text-base font-bold font-mono tabular-nums text-[var(--foreground)]">${factions.length}</dd>
              </div>
            </dl>

            ${isFilteredSubset ? `
              <div class="text-xs text-[var(--muted-foreground)] bg-[var(--content)] rounded-lg px-3 py-2 flex items-center justify-between gap-2">
                <span>${isZh()
                  ? `<strong class="text-[var(--foreground)] font-mono tabular-nums">${matchingBooks.length}</strong> / ${allBooks.length} 匹配 ${state.mapTimelineEra !== 'all' ? `${escapeHtml(activeMeta.short)}${state.mapTimelineMode === 'upto' ? '（累计）' : ''}` : '当前筛选'}。`: `<strong class="text-[var(--foreground)] font-mono tabular-nums">${matchingBooks.length}</strong> of ${allBooks.length} match ${state.mapTimelineEra !== 'all' ? `${escapeHtml(activeMeta.short)}${state.mapTimelineMode === 'upto' ? ' (to date)' : ''}` : 'active filters'}.`}</span>
                <div class="flex items-center gap-2 shrink-0">
                  ${state.mapTimelineEra !== 'all' ? `<button type="button" id="planet-reset-map-era" class="text-[var(--link)] font-semibold hover:underline cursor-pointer">${ui('All Eras', '全部纪元')}</button>` : ''}
                  ${(state.search || state.track !== 'all' || state.entryOnly || (state.cueFilter && state.cueFilter !== 'all') || (state.formats && state.formats.size !== ALL_FORMATS.length)) ? `<button type="button" id="planet-reset-global-filters" class="text-[var(--link)] font-semibold hover:underline cursor-pointer">${ui('Clear filters', '清空筛选')}</button>` : ''}
                </div>
              </div>
            ` : ''}

            <button type="button" id="planet-browse-cta" class="${hasAny ? 'ui-btn-primary' : 'ui-btn-secondary opacity-60 cursor-not-allowed'} w-full" ${hasAny ? '' : 'disabled'}>
              ${escapeHtml(browseLabel)}
            </button>

            ${relatedOmnis.length ? `
              <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
                <div class="ui-section-label">${ui(`Omnibus Editions (${relatedOmnis.length})`, `相关合集 (${relatedOmnis.length})`)}</div>
                <div class="space-y-1.5">
                  ${relatedOmnis.slice(0, 4).map(o => `
                    <button type="button" data-planet-omni="${escapeHtml(o.id)}" class="w-full text-left px-3 py-2 rounded-lg text-xs bg-[var(--content)] border border-transparent hover:border-[var(--chart-6)] cursor-pointer flex items-center justify-between gap-2 transition-colors">
                      <span class="font-semibold text-[var(--foreground)] truncate">${escapeHtml(tOmniTitle(o))}</span>
                      <span class="font-mono shrink-0" style="color: var(--chart-6);">${o.bookIds.length}${ui('w', '部')} →</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${(secondaryAnchoredBooks && secondaryAnchoredBooks.length) ? `
              <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
                <div class="ui-section-label">${ui(`Also Referenced Here (${secondaryAnchoredBooks.length})`, `关联提及书目 (${secondaryAnchoredBooks.length})`)}</div>
                <div class="flex flex-wrap gap-1.5">
                  ${secondaryAnchoredBooks.slice(0, 8).map(sb => `<button type="button" data-planet-book="${escapeHtml(sb.id)}" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--foreground)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors"><span>${escapeHtml(tBookTitle(sb, true))}</span></button>`).join('')}
                </div>
              </div>
            ` : ''}
            ${connectedLocs.length ? `
              <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
                <div class="ui-section-label">${ui('Connected Worlds & Campaigns', '关联星区与战役线')}</div>
                <div class="flex flex-wrap gap-1.5">
                  ${connectedLocs.map(cl => `
                    <button type="button" data-jump-planet="${escapeHtml(cl.id)}" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--foreground)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
                      <span class="w-2 h-2 rounded-full shrink-0" style="background: ${cl.color};"></span>
                      <span>${escapeHtml(tLoc(cl, 'short'))}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        `;
      } else if (tab === 'books') {
        bodyHtml = `
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2 text-xs">
              <button type="button" data-planet-tab="overview" class="planet-tab-btn text-[var(--link)] font-semibold hover:underline cursor-pointer">
                ${ui('← Back to Overview', '← 返回概览')}
              </button>
              <span class="text-[var(--muted-foreground)] font-mono tabular-nums">
                ${isZh() ? `${listBooks.length} 部作品${!showAll && matchingBooks.length === 0 && allBooks.length ? '（全部）' : ''}` : `${listBooks.length} ${listBooks.length === 1 ? 'work' : 'works'}${!showAll && matchingBooks.length === 0 && allBooks.length ? ' (all)' : ''}`}
              </span>
            </div>

            ${isFilteredSubset && matchingBooks.length > 0 ? `
              <div class="flex items-center justify-between gap-2 text-xs bg-[var(--content)] rounded-lg px-3 py-1.5">
                <span class="text-[var(--muted-foreground)]">${showAll ? ui(`Showing all ${allBooks.length}`, `显示全部 ${allBooks.length} 部`) : ui(`${matchingBooks.length} matching filters`, `当前匹配 ${matchingBooks.length} 部`)}</span>
                <button type="button" id="planet-toggle-show-all" class="text-[var(--link)] font-semibold hover:underline cursor-pointer">
                  ${showAll ? ui('Show filtered', '仅看当前筛选') : ui(`Show all ${allBooks.length}`, `显示全部 ${allBooks.length} 部`)}
                </button>
              </div>
            ` : ''}

            ${listBooks.length ? `
              <div class="space-y-2">
                ${listBooks.map(b => {
                  const tr = TRACK_MAP[b.track];
                  const cleanTitle = tBookTitle(b, true);
                  const writer = b.author.includes(',') ? b.author.split(',')[0].trim() + '+' : b.author;
                  return `
                    <div class="bg-[var(--content)] rounded-xl p-3 border border-transparent hover:border-[var(--primary)] transition-colors space-y-1.5">
                      <button type="button" data-planet-book="${escapeHtml(b.id)}" class="w-full text-left cursor-pointer space-y-1">
                        <div class="flex items-center justify-between gap-2 text-xs">
                          <span class="inline-flex items-center gap-1.5 font-medium text-[var(--muted-foreground)] truncate">
                            <span class="w-2 h-2 rounded-full shrink-0" style="background: ${tr.colorVar};"></span>
                            <span class="truncate">${escapeHtml(tFormat(getBookFormat(b)))} · #${b.order}</span>
                          </span>
                          <span class="font-mono font-bold tabular-nums shrink-0 text-[var(--link)]">${escapeHtml(tPubYear(b.pubYear))}</span>
                        </div>
                        <div class="text-xs sm:text-sm font-bold text-[var(--foreground)] leading-snug">${escapeHtml(cleanTitle)}</div>
                        <div class="flex items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
                          <span class="truncate">${escapeHtml(writer)}</span>
                          <span class="font-mono truncate">${escapeHtml(b.inUniverseDate)}</span>
                        </div>
                        <div class="flex flex-wrap items-center gap-1.5 pt-0.5">${renderLoreRoleBadgesHtml(b, { compact: true, max: 2 })}</div>
                      </button>
                      <div class="pt-1.5 border-t border-[var(--card-border)] flex items-center justify-between text-xs">
                        <span class="text-[var(--muted-foreground)] truncate">${escapeHtml(tEra(ERA_MAP[b.era]).short)}</span>
                        <button type="button" data-planet-locate="${escapeHtml(b.id)}" class="text-[var(--link)] font-semibold hover:underline cursor-pointer shrink-0">
                          ${ui('Locate in Graph →', '在图谱中定位 →')}
                        </button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : `
              <div class="bg-[var(--content)] rounded-xl p-4 text-xs text-[var(--muted-foreground)] space-y-2">
                <div class="font-semibold text-[var(--foreground)]">${ui('No books linked yet', '暂无关联书目')}</div>
                <p>${escapeHtml(tLoc(loc, 'seg'))} (${escapeHtml(tLoc(loc, 'side'))}) ${ui('currently has 0 entries in the dataset. Explore connected worlds from Overview.', '目前在本数据集中暂无条目，可从概览页前往其他关联世界。')}</p>
              </div>
            `}
          </div>
        `;
      } else {
        const useDrawerAll = state.mapVisitingScope === 'all' || state.mapTimelineEra === 'all';
        const drawerPool = useDrawerAll ? allBooks : matchingBooks;
        const brk = getPlanetFactionBreakdown(locId, drawerPool);
        const eraTagLbl = state.mapTimelineEra === 'all' ? ui('All Eras', '全部纪元') : tTimelineMeta(state.mapTimelineEra).short;
        bodyHtml = `
          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <button type="button" data-planet-tab="overview" class="planet-tab-btn text-[var(--link)] font-semibold hover:underline cursor-pointer">
                ${ui('← Back to Overview', '← 返回概览')}
              </button>
              ${state.mapTimelineEra !== 'all' ? `
                <div class="ui-seg-group shrink-0" role="group" aria-label="${ui('Drawer faction era scope', '阵营纪元范围')}">
                  <button type="button" data-drawer-vscope="timeline" aria-pressed="${state.mapVisitingScope !== 'all'}" class="ui-seg-btn px-2 py-0.5 text-[11px] ${state.mapVisitingScope !== 'all' ? 'is-active' : ''}">${escapeHtml(eraTagLbl)}</button>
                  <button type="button" data-drawer-vscope="all" aria-pressed="${state.mapVisitingScope === 'all'}" class="ui-seg-btn px-2 py-0.5 text-[11px] ${state.mapVisitingScope === 'all' ? 'is-active' : ''}">${ui('All Eras', '全部')}</button>
                </div>
              ` : `<span class="text-[var(--muted-foreground)] font-mono tabular-nums">${isZh() ? `${factions.length} 个阵营 · ${events.length} 个事件` : `${factions.length} factions · ${events.length} events`}</span>`}
            </div>

            ${loc.id !== 'galaxy-wide' ? `
              <div class="space-y-1.5">
                <div class="ui-section-label">${ui('Homeworld / Resident Factions', '本土 / 驻守阵营')}</div>
                ${brk.homeFactions.length ? `
                  <div class="flex flex-wrap gap-1.5">
                    ${brk.homeFactions.map(h => `
                      <button type="button" data-planet-faction="${escapeHtml(h.name)}" data-faction="${escapeHtml(resolveFactionSlug(h.name))}" class="map-home-pill hover:border-[var(--f-base)] cursor-pointer transition-colors">
                        <span class="faction-glyph-dot shrink-0" aria-hidden="true">${getFactionGlyph(h.name)}</span>
                        <span>${escapeHtml(tFaction(h.name))}</span>
                        <span class="font-mono tabular-nums opacity-75">${h.count}</span>
                      </button>
                    `).join('')}
                  </div>
                ` : `<div class="text-xs text-[var(--muted-foreground)]">${escapeHtml(tLoc(loc, 'homeOf'))}</div>`}
              </div>

              <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
                <div class="flex items-center justify-between gap-2">
                  <div class="ui-section-label" style="color: var(--warning);">${ui('Other Factions Appearing (Visiting & Events)', '外来 / 参战阵营与书目事件')}</div>
                  <span class="text-[11px] font-mono tabular-nums text-[var(--muted-foreground)]">${brk.visitingSpecific.length}</span>
                </div>
                ${brk.visitingSpecific.length ? `
                  <div class="space-y-2">
                    ${brk.visitingSpecific.map(v => `
                      <div class="map-visiting-faction-block">
                        <div class="flex items-center justify-between gap-2">
                          <button type="button" data-planet-faction="${escapeHtml(v.name)}" data-faction="${escapeHtml(resolveFactionSlug(v.name))}" class="map-visitor-pill hover:border-[var(--f-base)] cursor-pointer transition-colors">
                            <span class="faction-glyph-dot shrink-0" aria-hidden="true">${getFactionGlyph(v.name)}</span>
                            <span>${escapeHtml(tFaction(v.name))}</span>
                            <span class="font-mono tabular-nums opacity-75">${v.count}</span>
                          </button>
                          <button type="button" data-planet-faction="${escapeHtml(v.name)}" class="text-[11px] text-[var(--link)] hover:underline cursor-pointer shrink-0">${ui('Filter', '筛选')}</button>
                        </div>
                        <div class="space-y-1">
                          ${v.events.slice(0, 3).map(ev => {
                            const evBook = BOOK_MAP[ev.bookId];
                            return `
                              <button type="button" data-planet-book="${escapeHtml(ev.bookId)}" class="map-visiting-event-btn space-y-0.5">
                                <div class="flex items-center justify-between gap-2 text-[11px]">
                                  <span class="font-mono font-semibold text-[var(--link)] truncate">${escapeHtml(ev.date || tEra(ERA_MAP[ev.era]).short)}</span>
                                  <span class="text-[var(--muted-foreground)] shrink-0">${escapeHtml(tEra(ERA_MAP[ev.era]).short)}</span>
                                </div>
                                <div class="text-xs font-semibold text-[var(--foreground)] leading-snug">${escapeHtml(evBook ? tBookField(evBook, 'keyEvent') : ev.event)}</div>
                                <div class="text-[11px] text-[var(--muted-foreground)] truncate">${escapeHtml(evBook ? tBookTitle(evBook) : ev.title)}</div>
                              </button>
                            `;
                          }).join('')}
                          ${v.events.length > 3 ? `<div class="text-[11px] text-[var(--muted-foreground)] px-1">+${v.events.length - 3} ${ui('more', '部')}</div>` : ''}
                        </div>
                      </div>
                    `).join('')}
                  </div>
                ` : `<div class="text-xs text-[var(--muted-foreground)]">${ui('No non-homeworld faction appearances in this era.', '本纪元暂无外来阵营登场记录。')}</div>`}
              </div>
            ` : `
              <div class="space-y-2">
                <div class="ui-section-label">${ui('Factions Present (click to filter)', '活跃阵营（点击即可按此阵营搜索）')}</div>
                ${factions.length ? `
                  <div class="flex flex-wrap gap-1.5">
                    ${factions.map(f => `
                      <button type="button" data-planet-faction="${escapeHtml(f.name)}"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--foreground)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
                        <span>${escapeHtml(tFaction(f.name))}</span>
                        <span class="font-mono tabular-nums text-[var(--muted-foreground)]">${f.count}</span>
                      </button>
                    `).join('')}
                  </div>
                ` : `<div class="text-xs text-[var(--muted-foreground)]">${ui('No faction entries linked.', '暂无关联阵营。')}</div>`}
              </div>
            `}

            <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
              <div class="ui-section-label">${ui('Notable Events Timeline', '重要历史事件时间轴')}</div>
              ${events.length ? `
                <div class="space-y-2">
                  ${events.map(ev => {
                    const evBook = BOOK_MAP[ev.id];
                    return `
                    <button type="button" data-planet-book="${escapeHtml(ev.id)}" class="w-full text-left bg-[var(--content)] rounded-lg px-3 py-2 border border-transparent hover:border-[var(--primary)] cursor-pointer space-y-0.5 transition-colors">
                      <div class="flex items-center justify-between gap-2 text-xs">
                        <span class="font-mono font-semibold text-[var(--link)] truncate">${escapeHtml(ev.date)}</span>
                        <span class="text-[var(--muted-foreground)] shrink-0">${escapeHtml(tEra(ERA_MAP[ev.era]).short)}</span>
                      </div>
                      <div class="text-xs font-bold text-[var(--foreground)] leading-snug">${escapeHtml(evBook ? tBookField(evBook, 'keyEvent') : ev.event)}</div>
                      <div class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(evBook ? tBookTitle(evBook) : ev.title)}</div>
                    </button>
                  `; }).join('')}
                </div>
              ` : `<div class="text-xs text-[var(--muted-foreground)]">${ui('No notable events recorded yet.', '暂无重要事件记录。')}</div>`}
            </div>
          </div>
        `;
      }

      return `
        <div class="space-y-4">
          <div class="space-y-2">
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <span class="inline-flex items-center gap-1.5 font-semibold" style="color: ${loc.color};">
                <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${loc.color};"></span>
                ${escapeHtml(tLoc(loc, 'seg'))}
              </span>
              <span class="text-[var(--muted-foreground)]">·</span>
              <span class="px-2 py-0.5 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--foreground)]">${escapeHtml(tLoc(loc, 'side'))}</span>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <h2 class="text-lg font-bold text-[var(--foreground)] leading-snug">${escapeHtml(tLoc(loc, 'name'))}</h2>
              ${renderWorldStateBadgeHtml(loc, state.mapTimelineEra)}
            </div>
            ${(() => { const dvs = getPlanetVisualState(loc, state.mapTimelineEra); return !dvs.isDefault && dvs.note ? `<div class="text-xs text-[var(--foreground)] bg-[var(--content)] rounded-lg px-2.5 py-1.5 border border-[var(--card-border)]">${escapeHtml(dvs.note)}</div>` : ''; })()}
            <div class="text-xs text-[var(--muted-foreground)]">${ui('Home of:', '主阵营 / 势力：')} <span class="font-semibold text-[var(--foreground)]">${escapeHtml(tLoc(loc, 'homeOf'))}</span></div>
            ${topTrack ? `<div class="text-xs text-[var(--muted-foreground)]">${ui('Primary presence:', '主要相关阵营线：')} <span class="font-semibold text-[var(--foreground)]">${escapeHtml(tTrack(topTrack).name)}</span></div>` : ''}
          </div>
          ${tabsHtml}
          ${bodyHtml}
        </div>
      `;
    }

function matchFactionGuideIdByName(rawName) {
      if (!rawName || typeof rawName !== 'string') return null;
      const needle = rawName.trim().toLowerCase();
      if (!needle) return null;
      if (FACTION_GUIDE_MAP[needle]) return needle;
      for (let i = 0; i < FACTION_GUIDES.length; i++) {
        const fg = FACTION_GUIDES[i];
        const fn = (fg.name || '').toLowerCase();
        if (needle === fn || needle.startsWith(fn) || fn.startsWith(needle) || (fg.regex && fg.regex.test(rawName))) {
          return fg.id;
        }
      }
      return null;
    }

export { FACTION_TO_HOME_WORLD_RULES, GALAXY_LOC_MAP, GALAXY_TIMELINE_META, MAP_SEGMENTUM_MAP, animateMapViewportTo, buildPlanetInspectorHtml, frameMapLocations, frameMapSegmentum, getBookAllGalaxyLocIds, getBookGalaxyLocId, getLocSegmentumId, getMapEraIndex, getMapFilteredBooks, getPlanetContextData, hideMapTooltip, matchFactionGuideIdByName, renderGalaxyMap, setMapTimelineEra, setMapZoomAt, stopMapTimelinePlayback, toggleMapTimelinePlayback, togglePlanetSelection };
