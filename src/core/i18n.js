import { renderFooterCredit } from '../components/colophon';
import { cmdPaletteOpen, renderCmdPaletteResults } from '../components/cmdPalette';
import { openDetailDrawer, resetDrawerKey, scrollToBookInGraph, scrollToTrack } from '../components/drawer';
import { ADJ_IN, ADJ_OUT, BOOKS, BOOK_MAP, ERAS, ERA_MAP, FACTION_GUIDE_MAP, MAJOR_SHIFTS_DATA, OMNI_MAP, READING_PATHS, TRACKS, TRACK_MAP } from './catalog';
import { escapeHtml } from './dom';
import { pushAppUrl, syncPathUrl } from './nav';
import { updateAllViews } from './shell';
import { state } from './state';
import { getBookFormat, getFilteredBooks, normalizeSearchText } from '../views/graph';
import { GALAXY_LOC_MAP, GALAXY_TIMELINE_META, getBookGalaxyLocId } from '../views/map';
import { renderReadingPaths } from './lazyViews';
import { renderPrimerStarters, renderStartHereBanner, renderStartHome } from '../views/start';
import { syncAuthorsUrl } from '../views/table';

let ZH_BOOKS = {};

let ZH_EXTRA = null;

const ZH_FORMATS = {
      'Novel': '长篇小说',
      'Anthology': '故事集',
      'Novella': '中篇小说',
      'Short Story': '短篇小说'
    };

const ZH_FORMATS_SHORT = {
      'Novel': '长篇',
      'Anthology': '故事集',
      'Novella': '中篇',
      'Short Story': '短篇'
    };

const ZH_SEG_MAP = {
      'SEGMENTUM OBSCURUS': '朦胧星域',
      'PACIFICUS': '太平星域',
      'SEGMENTUM TEMPESTUS': '风暴星域',
      'ULTIMA SEGMENTUM': '极限星域',
      'SOLAR': '太阳星域',
      'IMPERIUM SANCTUS': '神圣帝国',
      'IMPERIUM OF MAN': '人类帝国',
      'THE GREAT RIFT': '恐惧大裂隙',
      'FRACTURE · 999.M41': '裂隙初现 · 999.M41'
    };

let zhLoadPromise = null;

function hasZhData() {
      return Boolean(typeof ZH_BOOKS !== 'undefined' && ZH_BOOKS && Object.keys(ZH_BOOKS).length > 0 && typeof ZH_EXTRA !== 'undefined' && ZH_EXTRA && ZH_EXTRA.ERAS);
    }

function ensureZhLoaded() {
      if (hasZhData()) return Promise.resolve(true);
      const zhUrl = `${import.meta.env.BASE_URL}assets/data/i18n-zh.json`;
      if (zhLoadPromise) return zhLoadPromise;
      zhLoadPromise = fetch(zhUrl)
        .then(res => {
          if (!res.ok) throw new Error('Failed to load Chinese pack: ' + res.status);
          return res.json();
        })
        .then(pack => {
          if (pack && pack.ZH_BOOKS && pack.ZH_EXTRA) {
            ZH_BOOKS = pack.ZH_BOOKS;
            ZH_EXTRA = pack.ZH_EXTRA;
            return true;
          }
          return false;
        })
        .catch(err => {
          console.error(err);
          zhLoadPromise = null;
          return false;
        });
      return zhLoadPromise;
    }

function isZh() { return state.lang === 'zh'; }

function ui(en, zh) { return state.lang === 'zh' ? zh : en; }

function tFormat(fmt) { return isZh() ? (ZH_FORMATS[fmt] || fmt) : fmt; }

function tFormatShort(fmt) { return isZh() ? (ZH_FORMATS_SHORT[fmt] || fmt) : fmt; }

function tEra(e) {
      if (!e) return { short: '', name: '', subtitle: '', range: '' };
      const z = isZh() && ZH_EXTRA && ZH_EXTRA.ERAS && ZH_EXTRA.ERAS[e.id];
      return z ? { ...e, short: z.short, name: z.name, subtitle: z.subtitle } : e;
    }

function tTrack(tr) {
      if (!tr) return { id: '', name: '', desc: '', colorVar: 'var(--primary)' };
      const z = isZh() && ZH_EXTRA && ZH_EXTRA.TRACKS && ZH_EXTRA.TRACKS[tr.id];
      return z ? { ...tr, name: z.name, desc: z.desc } : tr;
    }

function tBookTitle(b, stripSuffix) {
      if (!b) return '';
      const rawEn = stripSuffix ? b.title.replace(/\s*\((Short Story|Novella)\)\s*$/i, '') : b.title;
      if (!isZh() || !ZH_BOOKS) return rawEn;
      const zb = ZH_BOOKS[b.id];
      if (!zb || !zb.t) return rawEn;
      return stripSuffix ? zb.t.replace(/\s*[（(](短篇小说|中篇小说|Short Story|Novella)[)）]\s*$/i, '') : zb.t;
    }

function tBookSeries(b) {
      if (!b) return '';
      if (!isZh() || !ZH_BOOKS) return b.series;
      return (ZH_BOOKS[b.id] && ZH_BOOKS[b.id].s) || b.series;
    }

function tBookField(b, field) {
      if (!b) return '';
      if (!isZh() || !ZH_BOOKS) return b[field] || '';
      const zb = ZH_BOOKS[b.id];
      if (!zb) return b[field] || '';
      const map = { keyEvent: 'k', synopsis: 'sy', loreSignificance: 'l', editionNote: 'en' };
      if (field === 'editionNote' && !zb.en) return tEditionNote(b.editionNote || '');
      return zb[map[field]] || b[field] || '';
    }

function tPubYear(str) {
      const s = String(str || '');
      if (!isZh()) return s;
      return s
        .replace(/\(20th Anniv\.\s*(\d{4})\)/gi, '（20周年版 $1）')
        .replace(/\(Rep\.\s*(\d{4})\)/gi, '（$1 再版）')
        .replace(/\(Reprint(?:s)?\s*May\s*(\d{4})\)/gi, '（$1年5月再版）')
        .replace(/\(Reprint(?:s)?\s*(\d{4})\)/gi, '（$1 再版）')
        .replace(/\(Rev\.\s*(\d{4})\)/gi, '（$1 修订）')
        .replace(/\(Exp\.\s*(\d{4})\)/gi, '（$1 扩充版）')
        .replace(/\(Reissued\s*(\d{4})\)/gi, '（$1 再版）')
        .replace(/\(Wide\s*(\d{4})\)/gi, '（$1 全面发行）')
        .replace(/\(PB\s*(\d{4})\)/gi, '（$1 平装）')
        .replace(/\(4-in-1:\s*(\d{4})\)/gi, '（四合一 $1）')
        .replace(/\bLate\s+/g, '末 ').replace(/\bEarly\s+/g, '初 ')
        .replace(/\bJan\s+/g, '1月 ').replace(/\bApr\s+/g, '4月 ')
        .replace(/\bMay\s+/g, '5月 ').replace(/\bJul\s+/g, '7月 ')
        .replace(/\bAug\s+/g, '8月 ').replace(/\bDec\s+/g, '12月 ');
    }

function tEditionNote(note) {
      const s = String(note || '');
      if (!isZh() || !s) return s;
      return s
        .replace(/Reprinted in 2024 Night Lords Omnibus/gi, '收录于 2024《午夜领主：合集》再版')
        .replace(/\[Included in 2019\+ reprint edition only\]/gi, '【仅收录于 2019+ 再版】')
        .replace(/Illustrated & Annotated Edition \(Feb 2022, 20th Anniv\. — 1st in GW's I&A line\)/gi, '插图注释精装版（2022年2月20周年纪念——GW 插图注释系列开山之作）')
        .replace(/Illustrated & Annotated Edition \(Late 2024 \+ PoD wave\)/gi, '插图注释精装版（2024年末发行 + 按需印刷波次）')
        .replace(/Illustrated & Annotated Edition \(2025 \+ PoD wave\)/gi, '插图注释精装版（2025年发行 + 按需印刷波次）')
        .replace(/Illustrated & Annotated Edition \(Collector Hardback\)/gi, '插图注释精装典藏版');
    }

function tOmniTitle(o) {
      if (!o) return '';
      return (isZh() && ZH_EXTRA && ZH_EXTRA.OMNIBUSES && ZH_EXTRA.OMNIBUSES[o.id] && ZH_EXTRA.OMNIBUSES[o.id].title) || o.title;
    }

function tOmniStatus(o) {
      if (!o) return '';
      return (isZh() && ZH_EXTRA && ZH_EXTRA.OMNIBUSES && ZH_EXTRA.OMNIBUSES[o.id] && ZH_EXTRA.OMNIBUSES[o.id].status) || o.status;
    }

function tOmniField(o, field) {
      if (!o) return '';
      if (!isZh() || !ZH_EXTRA || !ZH_EXTRA.OMNIBUSES) return o[field] || '';
      const zo = ZH_EXTRA.OMNIBUSES[o.id];
      return (zo && zo[field]) || o[field] || '';
    }

function tFaction(f) {
      if (!isZh() || !ZH_EXTRA) return f;
      return (ZH_EXTRA.FACTIONS && ZH_EXTRA.FACTIONS[f]) || f;
    }

function tLoc(loc, field) {
      if (!loc) return '';
      if (!isZh() || !ZH_EXTRA || !ZH_EXTRA.GALAXY_LOCATIONS) return loc[field] || '';
      const zl = ZH_EXTRA.GALAXY_LOCATIONS[loc.id];
      return (zl && zl[field]) || loc[field] || '';
    }

function tTimelineMeta(eraId) {
      const en = GALAXY_TIMELINE_META[eraId] || GALAXY_TIMELINE_META.all;
      if (!isZh() || !ZH_EXTRA || !ZH_EXTRA.GALAXY_TIMELINE_META) return en;
      const z = ZH_EXTRA.GALAXY_TIMELINE_META[eraId] || ZH_EXTRA.GALAXY_TIMELINE_META.all;
      return z ? { ...en, short: z.short, label: z.label, galaxyState: z.galaxyState, banner: z.banner } : en;
    }

function tPath(p) {
      if (!p || !isZh()) return p;
      if (p.zhName) return { ...p, name: p.zhName, badge: p.zhBadge || p.badge, desc: p.zhDesc || p.desc };
      if (!ZH_EXTRA || !ZH_EXTRA.READING_PATHS) return p;
      const z = ZH_EXTRA.READING_PATHS[p.id];
      return z ? { ...p, name: z.name, badge: z.badge, desc: z.desc } : p;
    }

function tVibe(v) {
      if (!v || !isZh() || !ZH_EXTRA || !ZH_EXTRA.STARTER_VIBES) return v;
      const z = ZH_EXTRA.STARTER_VIBES[v.id];
      return z ? { ...v, vibe: z.vibe, hook: z.hook } : v;
    }

function tTierDef(td) {
      if (!td || !isZh() || !ZH_EXTRA || !ZH_EXTRA.TIER_DEFS_FULL) return td;
      const z = ZH_EXTRA.TIER_DEFS_FULL[td.id];
      return z ? { ...td, label: z.label, title: z.title, subtitle: z.subtitle } : td;
    }

function tTierWhy(e) {
      if (!e || !isZh() || !ZH_EXTRA || !ZH_EXTRA.TIER_ENTRIES) return e ? e.why : '';
      return ZH_EXTRA.TIER_ENTRIES[e.kind + ':' + e.id] || e.why;
    }

function tTierSource(src) {
      if (!isZh()) return src;
      if (src === 'New / Announced') return '新作 / 已公布';
      if (src === 'Early Reviews · r/Blacklibrary') return '早期书评 · r/Blacklibrary';
      if (src === 'Early Reviews · r/Necrontyr & r/Blacklibrary') return '早期书评 · r/Necrontyr & r/Blacklibrary';
      return src;
    }

function tCaption(key, enCap) {
      if (!isZh() || !ZH_EXTRA) return enCap;
      return (ZH_EXTRA.SCENE_CAPTIONS && ZH_EXTRA.SCENE_CAPTIONS[key]) || enCap;
    }

function getBookSearchHaystack(b) {
      const zb = ZH_BOOKS && ZH_BOOKS[b.id];
      const parts = [
        b.title, b.series, b.author, b.inUniverseDate, b.pubYear,
        b.keyEvent, b.synopsis, b.loreSignificance, getBookFormat(b),
        b.editionNote || '',
        ERA_MAP[b.era].name, TRACK_MAP[b.track].name,
        ...b.factions
      ];
      if (zb) {
        parts.push(zb.t, zb.s, zb.k, zb.sy, zb.l, zb.en || '');
      }
      parts.push(ZH_FORMATS[getBookFormat(b)] || '');
      if (ZH_EXTRA && ZH_EXTRA.ERAS && ZH_EXTRA.ERAS[b.era]) parts.push(ZH_EXTRA.ERAS[b.era].name, ZH_EXTRA.ERAS[b.era].short);
      if (ZH_EXTRA && ZH_EXTRA.TRACKS && ZH_EXTRA.TRACKS[b.track]) parts.push(ZH_EXTRA.TRACKS[b.track].name);
      if (ZH_EXTRA && ZH_EXTRA.FACTIONS) b.factions.forEach(f => { if (ZH_EXTRA.FACTIONS[f]) parts.push(ZH_EXTRA.FACTIONS[f]); });
      return normalizeSearchText(parts.join(' '));
    }

function applyStaticI18n() {
      const zh = isZh();
      document.documentElement.lang = zh ? 'zh-CN' : 'en';
      document.title = zh
        ? '非官方战锤40,000 编年史阅读指南与银河图谱'
        : 'Unofficial Reading Guide & Chronology for Warhammer 40,000';

      const setText = (sel, val) => { const el = document.querySelector(sel); if (el) el.textContent = val; };
      const setHtml = (sel, val) => { const el = document.querySelector(sel); if (el) el.innerHTML = val; };
      const setAttr = (sel, attr, val) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };

      setText('.skip-link', zh ? '跳转到主要内容' : 'Skip to main content');
      setText('header h1', zh ? '战锤40,000 阅读指南' : 'Book Guide for Warhammer 40,000');
      setText('#unofficial-fan-pill', zh ? '非官方同人指南' : 'Unofficial Fan Guide');
      setAttr('#unofficial-fan-pill', 'title', zh ? '非商业同人阅读指南——与 Games Workshop Ltd. 无任何关联' : 'Non-commercial fan-made reading guide — not affiliated with Games Workshop Ltd.');
      setAttr('#unofficial-fan-pill + span', 'title', zh ? '第30至第42千年 — 横跨一万两千余年的宇宙历史' : '30th to 42nd Millennium — 12,000+ years of in-universe history');

      const kpiItems = document.querySelectorAll('header .grid > div');
      if (kpiItems.length >= 5) {
        const kpiTitles = zh
          ? ['当前显示作品数 / 总目录数', '从荷鲁斯之乱到不屈纪元的七大历史纪元', '当前显示作品涉及的作者数', '新手推荐起步作品（无需前置阅读）', '作品之间的正传续作与设定关联数']
          : ['Currently visible works out of total catalog', 'Seven major historical eras from the Horus Heresy to Era Indomitus', 'Unique authors across visible works', 'Beginner-friendly starting books (no prior reading required)', 'Direct sequels & lore connections across the universe'];
        const kpiLabels = zh
          ? ['显示', '纪元', '作者', '入门 <span style="color: var(--warning);">★</span>', '关联']
          : ['Shown', 'Eras', 'Authors', 'Start <span style="color: var(--warning);">★</span>', 'Links'];
        kpiItems.forEach((el, idx) => {
          el.setAttribute('title', kpiTitles[idx]);
          const sp = el.querySelector('span');
          if (sp) sp.innerHTML = kpiLabels[idx];
        });
      }

      const tabText = {
        start: [zh ? '入坑' : 'Start', zh ? '入坑指引' : 'Start Here'],
        primer: [zh ? '路线' : 'Paths', zh ? '阅读路线' : 'Reading Paths'],
        tiers: [zh ? '精选' : 'Top', zh ? '高分书单' : 'Top Books'],
        map: [zh ? '星图' : 'Map', zh ? '银河星图' : 'Galaxy Map'],
        shifts: [zh ? '设定' : 'Lore', zh ? '设定与 IP' : 'Lore & IP'],
        graph: [zh ? '时间线' : 'Timeline', zh ? '故事时间线' : 'Story Timeline'],
        table: [zh ? '目录' : 'Catalog', zh ? '全部书目' : 'Full Catalog']
      };
      document.querySelectorAll('.tab-btn').forEach(btn => {
        const pair = tabText[btn.dataset.tab];
        if (!pair) return;
        const spans = btn.querySelectorAll('span');
        if (spans[0]) spans[0].textContent = pair[0];
        if (spans[1]) spans[1].textContent = pair[1];
      });
      setAttr('#tab-btn-shifts', 'aria-label', zh ? '设定与 IP — 重大结构剧变、叙事时间差与 GW 制作机制' : 'Lore & IP — Structural Shifts, Temporal Lag & GW Production Cycle');
      setAttr('#tab-btn-shifts', 'title', zh ? '结构剧变、正史对比、M42 进度与 GW 塑胶优先飞轮' : 'Structural Shifts, Canon vs. Retcon, M42 Pacing & GW Plastic-First Flywheel');

      setAttr('#lang-toggle-group', 'aria-label', zh ? '界面语言' : 'Language');
      setAttr('#theme-toggle-group', 'aria-label', zh ? '配色主题' : 'Color theme');
      setText('#theme-light-btn', zh ? '☀ 浅色' : '☀ Light');
      setText('#theme-dark-btn', zh ? '☾ 深色' : '☾ Dark');
      setText('#toggle-filters-btn', zh ? '筛选' : 'Filters');

      setText('label[for="search-input"]', zh ? '搜索书目' : 'Search catalog');
      setAttr('#search-input', 'placeholder', zh ? '搜索中文/英文书名、系列、作者、年代...' : 'Title, series (vol 1), author, date...');
      setAttr('#search-clear-btn', 'aria-label', zh ? '清空搜索' : 'Clear search');
      setText('label[for="era-select"]', zh ? '纪元' : 'Era');
      setText('label[for="catalog-sort-select"]', zh ? '卡片排序' : 'Sort cards');

      const sortOpts = document.querySelectorAll('#catalog-sort-select option');
      if (sortOpts.length === 4) {
        sortOpts[0].textContent = zh ? '故事内时间线' : 'In-Universe Order';
        sortOpts[1].textContent = zh ? '最新出版优先' : 'Newest Released';
        sortOpts[2].textContent = zh ? '最早出版优先' : 'Oldest Released';
        sortOpts[3].textContent = zh ? '按书名排序' : 'Title A–Z';
      }

      if (typeof syncEraSelectOptions === 'function') syncEraSelectOptions();

      setAttr('#entry-only-label', 'title', zh ? '仅显示适合新手的入门第一本书' : 'Show only beginner-friendly starting books');
      setHtml('#entry-only-label > span', zh ? '<span style="color: var(--warning);">★</span> 仅看推荐入门' : '<span style="color: var(--warning);">★</span> Start Here only');
      setText('#reset-filters-btn', zh ? '重置全部' : 'Reset all');

      setText('#active-path-banner span.font-semibold', zh ? '当前阅读路线：' : 'Active Reading Path:');
      setText('#clear-path-btn', zh ? '清除路线' : 'Clear path');

      setText('#active-faction-label', zh ? '当前深挖阵营：' : 'Active Faction Focus:');
      setText('#open-faction-guide-btn', zh ? '查看导览' : 'Open Guide');
      setText('#clear-faction-btn', zh ? '清除阵营' : 'Clear faction');

      const jumpSpan = document.querySelector('#track-jump-bar > span');
      if (jumpSpan) jumpSpan.textContent = zh ? '快速跳转：' : 'Jump to:';
      setText('#jump-omni-btn', zh ? '合集版本' : 'Omnibus Editions');
      setText('.layout-btn[data-layout="vertical"]', zh ? '纵向' : 'Vertical');
      setText('.layout-btn[data-layout="horizontal"]', zh ? '横向' : 'Horizontal');
      setText('#toggle-links-btn', zh ? '关联连线' : 'Connections');
      setText('#toggle-legend-btn', zh ? '图例' : 'Key');
      setText('#clear-focus-btn', zh ? '清除高亮' : 'Clear highlight');

      setText('#toggle-sequel-btn > span:nth-of-type(1)', zh ? '正传续作' : 'Sequel');
      setText('#toggle-lore-btn > span:nth-of-type(1)', zh ? '背景关联' : 'Lore link');
      setText('#toggle-omni-link-btn > span:nth-of-type(1)', zh ? '合集收录' : 'Omnibus link');
      setText('#toggle-parallel-link-btn > span:nth-of-type(1)', zh ? '并行支线' : 'Parallel');
      const legendItems = document.querySelectorAll('#graph-legend-bar > div');
      if (legendItems[1]) {
        const spans = legendItems[1].querySelectorAll('span.inline-flex');
        if (spans[0]) spans[0].lastChild.textContent = zh ? ' ← 前置' : ' ← Before';
        if (spans[1]) spans[1].lastChild.textContent = zh ? ' 后续 →' : ' Next →';
      }
      if (legendItems[2]) {
        const sh = legendItems[2].querySelector('span.inline-flex');
        if (sh) sh.lastChild.textContent = zh ? ' 推荐入门' : ' Start Here';
      }
      setText('#graph-legend-bar > span.ml-auto', zh ? '悬停或点击任意卡片即可动态展示其关联' : 'Hover or click any card to animate its links');

      setText('#omnibus-shelf h2', zh ? '合集与全集版本' : 'Omnibus Editions');
      setText('#omnibus-shelf p', zh ? '悬停任意合集即可在下方阵营时间线中高亮其收录作品，点击查看完整收录目录。' : 'Hover an omnibus to highlight its collected works in the faction tracks below. Click to open full contents.');
      const omniLegend = document.querySelectorAll('#omnibus-shelf .flex.items-center.gap-4 > span');
      if (omniLegend[0]) omniLegend[0].lastChild.textContent = zh ? ' 已出版' : ' Published';
      if (omniLegend[1]) omniLegend[1].lastChild.textContent = zh ? ' 新作 / 已公布' : ' New / Announced';

      // Data Table headers
      const tableHdr = document.getElementById('table-sub-hint');
      if (tableHdr) {
        tableHdr.innerHTML = zh
          ? '编年史完整数据库 <span class="text-[var(--muted-foreground)] font-normal">· 点击表头可排序，点击任意行查看详情</span>'
          : 'Chronological Database <span class="text-[var(--muted-foreground)] font-normal">· Click headers to sort, click row to inspect</span>';
      }
      const ths = document.querySelectorAll('#view-table thead th');
      const thNames = zh
        ? ['#', '书名与系列', '定位', '作者', '出版年', '纪元与年代', '阵营线', '关联作品与星区', '操作']
        : ['#', 'Title & Series', 'Role', 'Author', 'Pub', 'Era', 'Track', 'Connected To', 'Actions'];
      ths.forEach((th, idx) => {
        if (idx === 8) { const sr = th.querySelector('.sr-only'); if (sr) sr.textContent = thNames[8]; return; }
        const ind = th.querySelector('.sort-ind');
        if (ind) {
          th.firstChild.textContent = thNames[idx] + ' ';
        } else {
          th.textContent = thNames[idx];
        }
      });

      // Primer / Guide static view
      const turningPointsCard = document.getElementById('primer-turning-points');
      if (turningPointsCard) {
        setText('#primer-turning-points h2', zh ? '如何理解战锤40,000宇宙' : 'How to Understand the Warhammer 40,000 Universe');
        setText('#primer-turning-points > div:first-child p', zh ? '它首先是一个浩瀚的世界观舞台，其次才是某条单一主线。几乎所有小说都围绕三大历史转折点展开：' : 'A setting first and a single linear story second. Nearly every novel orbits three turning points:');
        const tps = turningPointsCard.querySelectorAll('.grid > div');
        if (tps[0]) {
          tps[0].querySelector('h3').textContent = zh ? '荷鲁斯之乱' : 'The Horus Heresy';
          tps[0].querySelector('p').textContent = zh
            ? '在“40K”时代一万年前，人类曾被帝皇以世俗理性统一。然而半数半神基因原体在战帅荷鲁斯率领下堕入混沌。内战令帝皇重伤长眠黄金王座，原本光明的帝国沦为狂热腐朽的铁血神权帝国。'
            : 'Ten thousand years before "40k", humanity was united by the Emperor under a secular ideal. Half of his demigod Primarch sons fell to Chaos under Warmaster Horus. The civil war left the Emperor mortally wounded on the Golden Throne and birthed the fanatical, decaying Imperium.';
        }
        if (tps[1]) {
          tps[1].querySelector('h3').textContent = zh ? '卡迪亚沦陷' : 'The Fall of Cadia';
          tps[1].querySelector('p').textContent = zh
            ? '数十年来官方时间线一直停在999.M41。第十三次黑色远征中，阿巴顿摧毁卡迪亚，亚空间撕开恐惧大裂隙（Cicatrix Maledictum）将银河一分为二，半数人类疆域陷入失去了星炬光芒的“暗黑帝国”。'
            : "For decades of real-world publishing, 40k stayed frozen at 999.M41. In the 13th Black Crusade, Abaddon shattered Cadia and tore the galaxy in half with the Cicatrix Maledictum (Great Rift), cutting off half of humanity (Imperium Nihilus) from Terra's light.";
        }
        if (tps[2]) {
          tps[2].querySelector('h3').textContent = zh ? '不屈纪元（现代主线）' : 'Era Indomitus';
          tps[2].querySelector('p').textContent = zh
            ? '不断推进的当代主线：罗伯特·基里曼沉睡万年苏醒，启用原铸星际战士并发起不屈远征。随后，其兄弟莱昂·艾尔庄森也在幽暗绝望的暗黑帝国中重返人间。'
            : "The advancing modern timeline: Roboute Guilliman awakens after 10,000 years, unveils Primaris Space Marines, and launches the Indomitus Crusade. Later, his brother Lion El'Jonson returns in the shadowed darkness of Imperium Nihilus.";
        }
      }
      setText('#primer-drawer-title', zh ? '初识 40K？30 秒世界观与纪年速览' : 'New to 40K? 30-Sec Lore & Dating Primer');
      setText('#primer-drawer-sub', zh ? '三大转折点 · 帝国纪年法（0.123.999.M41）· 时间序 vs 阅读序' : '3 turning points · Imperial dating (0.123.999.M41) · Order vs. Reading');
      const primerTwoCols = document.querySelectorAll('#primer-quick-drawer .grid > .bg-\\[var\\(--content\\)\\]');
      if (primerTwoCols[0]) {
        primerTwoCols[0].querySelector('h3').textContent = zh ? '解读帝国纪年法' : 'Decoding the Imperial Dating System';
        const lis = primerTwoCols[0].querySelectorAll('li');
        if (lis[0]) lis[0].innerHTML = zh
          ? '<strong class="text-[var(--foreground)]">M41 = 第41千年</strong>（公元40,001至41,000年）。正如2026年属于M3，999.M41即40,999年。'
          : '<strong class="text-[var(--foreground)]">M41 = 41st Millennium</strong> (years 40,001 to 41,000 AD). Just as 2026 is in M3, 999.M41 is 40,999.';
        if (lis[1]) lis[1].innerHTML = zh
          ? '<strong class="text-[var(--foreground)]">校验位与年份千分位</strong>：首位数字表示亚空间通讯时间精度；三位小数将每个泰拉年切分为1,000份。'
          : '<strong class="text-[var(--foreground)]">Check Digit &amp; Year Fraction</strong>: First digit tracks warp-comm accuracy; the 3-digit fraction splits a Terran year into 1,000 parts.';
        if (lis[2]) lis[2].innerHTML = zh
          ? '<strong class="text-[var(--foreground)]">为何M42日期多为约数</strong>：大裂隙撕裂了银河系时间流速。基里曼成立了<em>时空修会</em>以校准历法，《黑暗帝国》也从裂隙后约百年修订为不屈远征约12年后。'
          : '<strong class="text-[var(--foreground)]">Why M42 Dates Are Approximate</strong>: Warp storms broke galactic time when the Great Rift opened. Guilliman founded the <em>Ordo Chronos</em> to reconcile calendars, and <em>Dark Imperium</em> was retconned from ~100 years post-Rift to ~12 years into Indomitus.';
      }
      if (primerTwoCols[1]) {
        primerTwoCols[1].querySelector('h3').textContent = zh ? '时间编年顺序 vs. 推荐阅读顺序' : 'Chronological Order vs. Reading Order';
        const p = primerTwoCols[1].querySelector('p');
        if (p) p.innerHTML = zh
          ? '你<strong class="text-[var(--foreground)]">完全不需要</strong>从《荷鲁斯之乱》第1卷读起。这套2006–2024年间出版的前传史诗，默认读者已经了解第41千年帝国的黑暗与反讽底色。'
          : 'You do <strong class="text-[var(--foreground)]">not</strong> have to start with Book 1 of the Horus Heresy. It was written (2006–2024) as a tragic prequel assuming you already recognize how grim the 41st Millennium becomes.';
        const lis = primerTwoCols[1].querySelectorAll('li');
        if (lis[0]) lis[0].innerHTML = zh
          ? '<strong class="text-[var(--foreground)]">凡人视角世界观：</strong> 中M41 —— <em>《艾森霍恩：异形》</em> 或 <em>《第一且唯一》</em>。'
          : '<strong class="text-[var(--foreground)]">Human-scale worldbuilding:</strong> Mid-M41 — <em>Eisenhorn: Xenos</em> or <em>First and Only</em>.';
        if (lis[1]) lis[1].innerHTML = zh
          ? '<strong class="text-[var(--foreground)]">最新现代主线剧情：</strong> 末M41 / M42 —— <em>《卡迪亚陨落》</em>、<em>《帝皇军团》</em>、<em>《复仇之子》</em>。'
          : `<strong class="text-[var(--foreground)]">Current ongoing plot:</strong> Late M41 / M42 — <em>The Fall of Cadia</em>, <em>The Emperor's Legion</em>, <em>Avenging Son</em>.`;
        if (lis[2]) lis[2].innerHTML = zh
          ? '<strong class="text-[var(--foreground)]">远古神话起源史诗：</strong> M30 / M31 —— <em>《荷鲁斯崛起》</em> 及精选大乱主线。'
          : '<strong class="text-[var(--foreground)]">Mythic origin saga:</strong> M30 / M31 — <em>Horus Rising</em> and the condensed Heresy spine below.';
        if (lis[3]) lis[3].innerHTML = zh
          ? '<strong class="text-[var(--foreground)]">异形或反派视角：</strong> <em>《无限与圣物》</em>（太空死灵）或 <em>《猎魂者》</em>（午夜领主）。'
          : '<strong class="text-[var(--foreground)]">Alien or villain POV:</strong> <em>The Infinite and the Divine</em> (Necrons) or <em>Soul Hunter</em> (Night Lords).';
      }
      setText('#primer-starter-kicker', zh ? '★ 初次接触战锤40,000？' : '★ New to Warhammer 40,000?');
      setText('#primer-starter-title', zh ? '选择感兴趣的阵营深挖 —— 或按阅读风格起步' : 'Pick a faction to dive into — or start by vibe');
      setText('#primer-starter-desc', zh
        ? '与编年史图谱实时共享同一数据源。点击任意阵营或风格，直接跳转至图谱并自动应用筛选与推荐首读。'
        : 'Synced directly with the Chronology Graph. Click any faction or vibe below to jump straight into the graph with its filter and starting read applied.');
      setText('#primer-factions-heading', zh ? '选择感兴趣的阵营深挖' : 'Pick a faction to dive into');
      setText('#primer-vibes-heading', zh ? '……或按阅读风格起步' : '…or start by vibe');
      const pathsCard = document.getElementById('primer-paths-section');
      if (pathsCard) {
        const pathsH2 = pathsCard.querySelector('h2');
        if (pathsH2) {
          pathsH2.textContent = zh
            ? `${READING_PATHS.length} 条精选阅读路线`
            : `${READING_PATHS.length} Curated Reading Paths`;
        }
        const pathsP = pathsCard.querySelector('p');
        if (pathsP) {
          pathsP.textContent = zh
            ? '点击任意书名即可直达编年史图谱对应节点并打开详情，或高亮整条阅读路线。'
            : 'Click any book to jump to its node in the Chronology Graph, or highlight the full path down the faction tracks.';
        }
      }

      // Tier List header
      setText('#view-tiers h2', zh ? '战锤必读口碑榜 — 40K 与荷鲁斯之乱' : 'Best of Warhammer — Reader Tier List');
      setHtml('#view-tiers .prose-measure > p', zh
        ? '精选口碑佳作，划分为 <strong class="text-[var(--foreground)]">战锤 40,000</strong>（M31–M42）与 <strong class="text-[var(--foreground)]">荷鲁斯之乱</strong>（30K），综合 <strong class="text-[var(--foreground)]">r/40kLore</strong>、<strong class="text-[var(--foreground)]">r/Blacklibrary</strong>、<strong class="text-[var(--foreground)]">Goodreads</strong>、<a href="https://warhammerguild.com/reviews/" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">Warhammer Guild</a> 与 <a href="https://woehammer.com/category/reviews/book-reviews/" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">Woehammer</a> 评价。新手可勾选 <strong class="text-[var(--foreground)]">★ 仅看推荐入门</strong>。'
        : 'Community favorites split between <strong class="text-[var(--foreground)]">Warhammer 40,000</strong> (M31–M42) and <strong class="text-[var(--foreground)]">The Horus Heresy</strong> (30K), curated from <strong class="text-[var(--foreground)]">r/40kLore</strong>, <strong class="text-[var(--foreground)]">r/Blacklibrary</strong>, <strong class="text-[var(--foreground)]">Goodreads</strong>, <a href="https://warhammerguild.com/reviews/" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">Warhammer Guild</a>, and <a href="https://woehammer.com/category/reviews/book-reviews/" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">Woehammer</a>. Toggle <strong class="text-[var(--foreground)]">★ Start Here only</strong> for beginner-safe picks.');
      setAttr('#tier-realm-pills', 'aria-label', zh ? '按时代背景筛选榜单' : 'Filter tier list by setting');
      setText('.tier-type-btn[data-tier-type="all"]', zh ? '全部' : 'All');
      setText('.tier-type-btn[data-tier-type="book"]', zh ? '单行本' : 'Books');
      setText('.tier-type-btn[data-tier-type="omni"]', zh ? '合集' : 'Omnibuses');
      setHtml('#tier-beginner-label > span', zh ? '<span style="color: var(--warning);">★</span> 仅看推荐入门' : '<span style="color: var(--warning);">★</span> Start Here only');
      setText('#tier-audio-label-text', zh ? '仅看官方有声书' : 'Audio only');
      setAttr('#tier-audio-label', 'title', zh ? '仅显示已核实推出 Black Library / Audible 官方无删减有声书的作品' : 'Show only titles verified with an official Black Library / Audible unabridged audiobook');
      setText('#tier-mode-tiers-btn', zh ? '分级榜（S–B）' : 'Tier List (S–B)');
      setText('#tier-mode-ranked-btn', zh ? `全部 ${BOOKS.length} 部排行` : `All ${BOOKS.length} Ranked`);
      setText('#tier-mode-hint', zh
        ? `切换到“全部 ${BOOKS.length} 部排行”，按读者共识浏览全目录。`
        : `Switch to All ${BOOKS.length} Ranked to browse every book ordered by reader consensus.`);

      // Galaxy Map static header & timeline bar
      setText('#view-map h2', zh ? '战锤40,000 银河星图' : 'The Galaxy of Warhammer 40,000');
      setText('#view-map .prose-measure > p', zh
        ? '将目录中的全部作品标注于其核心世界、战区或星域之上。拖动下方独立的 M30 → M42+ 时间轴即可观察战火变迁（不影响图谱/表格筛选），或点击任意星球浏览该星区的书目、阵营与大事记。'
        : 'Every book in the catalog placed on its canonical world, warzone, or Segmentum. Scrub the dedicated M30 → M42+ timeline below to watch wars shift across the galaxy independently from your Graph/Table filters, or click any world to browse its books, factions, and events.');
      setText('#map-clear-loc-btn', zh ? '全部星区' : 'All Worlds');
      setText('#map-timeline-bar .ui-section-label', zh ? '星图时间线 · M30 → M42+' : 'Map Timeline · M30 → M42+');
      setText('.map-tmode-btn[data-map-tmode="only"]', zh ? '单纪元' : 'Era');
      setText('.map-tmode-btn[data-map-tmode="upto"]', zh ? '累计至此' : 'To Date');
      setText('#map-tl-all', zh ? '全部纪元' : 'All Eras');
      setAttr('#close-drawer-btn', 'aria-label', zh ? '关闭详情面板' : 'Close detail panel');

      // Footer legal & source links text (preserve professional JIN v0.10 colophon)
      const colophonPs = document.querySelectorAll('#colophon .max-w-4xl p');
      if (colophonPs[0]) {
        colophonPs[0].textContent = zh
          ? '非官方、非商业同人阅读指南与编年史可视化站点——与 Games Workshop Ltd. 无任何关联，亦未获其认可或赞助。Warhammer 40,000、Black Library 及所有相关作品名称与商标均归各自所有者所有。'
          : 'Unofficial, non-commercial fan-made reading guide & chronology visualizer — not affiliated with, endorsed, or sponsored by Games Workshop Ltd. Warhammer 40,000, Black Library, and all associated titles and trademarks belong to their respective owners.';
      }
      const srcLabel = document.getElementById('colophon-sources-label');
      if (srcLabel) srcLabel.textContent = zh ? '参考资料：' : 'Sources:';
      const srcLinks = document.querySelectorAll('#colophon-sources a');
      if (srcLinks[0]) srcLinks[0].textContent = zh ? 'Lexicanum 战锤百科' : 'Lexicanum';
      if (srcLinks[1]) srcLinks[1].textContent = zh ? 'Warhammer 40k 维基' : 'Warhammer 40k Wiki';
      if (srcLinks[2]) srcLinks[2].textContent = zh ? 'Black Library 官方' : 'Black Library';
      if (srcLinks[3]) srcLinks[3].textContent = zh ? 'Warhammer 官网' : 'Warhammer.com';
      setText('#colophon-currency', zh
        ? '目录基准：2026年12月 · 定位标签（精简必读 / 核心主线 / 入坑起点 / 早期旧设定）以第10版现行设定为准，人工维护更新。'
        : 'Snapshot: Dec 2026 · Role tags (Essential / Core Spine / Entry Point / Pre-Retcon) follow 10th-Ed canon; updated manually.');
      setText('#cmd-trigger-label', zh ? '全局跳转…' : 'Quick jump…');
      setText('#mobile-legend-toggle-text', zh ? '图例' : 'Badges');
      setText('#graph-open-start-btn', zh ? '打开入坑指南 →' : 'Open Start Here →');
      setText('#primer-open-start-btn', zh ? '打开入坑指南 →' : 'Open Start Here →');
      setAttr('#cmd-palette-input', 'placeholder', zh ? '搜索书目、合集、阵营、星区、重大剧变或基因原体…' : 'Jump to any book, omnibus, faction, planet, shift, or primarch…');
      setText('#cmd-palette-hint', zh ? '↑↓ 选择 · Enter 跳转 · Esc 关闭' : '↑↓ Navigate · Enter Jump · Esc Close');
      setAttr('#map-jump-input', 'placeholder', zh ? '查找星球或阵营…' : 'Find world or faction…');
      setAttr('#map-jump-input', 'aria-label', zh ? '在银河星图上查找星球或阵营' : 'Find world or faction on the Galaxy Map');
      setText('#map-hud-multiselect', zh ? '多选' : 'Multi');
      renderFooterCredit(() => isZh());
    }

function renderTrackJumpBar() {
      const trackJumpBar = document.getElementById('track-jump-bar');
      if (!trackJumpBar) return;
      trackJumpBar.querySelectorAll('[data-jump-track-btn]').forEach(el => el.remove());
      TRACKS.forEach(t => {
        const tr = tTrack(t);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.jumpTrackBtn = t.id;
        btn.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--content)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer transition-colors';
        btn.innerHTML = `<span class="w-2 h-2 rounded-full shrink-0" style="background: ${t.colorVar};"></span>${escapeHtml(tr.name)}`;
        btn.addEventListener('click', () => {
          if (state.track !== 'all' && state.track !== t.id) {
            state.track = 'all';
            updateAllViews();
          }
          requestAnimationFrame(() => scrollToTrack(t.id));
        });
        trackJumpBar.appendChild(btn);
      });
    }

async function applyLanguage(langChoice, persist) {
      const wantZh = langChoice === 'zh';
      if (wantZh && !hasZhData()) {
        const zhBtn = document.getElementById('lang-zh-btn');
        if (zhBtn) zhBtn.textContent = '…';
        const ok = await ensureZhLoaded();
        if (zhBtn) zhBtn.textContent = '中文';
        if (!ok) {
          state.lang = 'en';
          return;
        }
      }
      state.lang = wantZh ? 'zh' : 'en';
      if (persist) {
        try { localStorage.setItem('w40k_lang', state.lang); } catch (e) {}
      }
      document.querySelectorAll('.lang-btn').forEach(btn => {
        const act = btn.dataset.langChoice === state.lang;
        btn.classList.toggle('is-active', act);
        btn.setAttribute('aria-pressed', String(act));
      });
      applyStaticI18n();
      if (state.activeTab === 'start') renderStartHome();
      renderStartHereBanner(true);
      renderPrimerStarters();
      renderTrackJumpBar();
      if (state.activeTab === 'primer') renderReadingPaths();
      resetDrawerKey();
      updateAllViews();
      if (cmdPaletteOpen) renderCmdPaletteResults();
    }

const DATA_AS_OF_YEAR = 2026;

const MAJOR_SHIFT_BOOK_TO_SHIFT = {};

export function populateMajorShiftBookIndex(data) {
      ((data && data.shifts) || []).forEach(s => {
        const collect = (j) => {
          if (j && j.book && !MAJOR_SHIFT_BOOK_TO_SHIFT[j.book]) MAJOR_SHIFT_BOOK_TO_SHIFT[j.book] = s.id;
        };
        (s.jumps || []).forEach(collect);
        if (s.bridge) {
          if (s.bridge.shortcut) collect(s.bridge.shortcut.jump);
          if (s.bridge.coreArc) collect(s.bridge.coreArc.jump);
          if (s.bridge.fullEra) collect(s.bridge.fullEra.jump);
        }
      });
    }

function getBookLoreCues(b) {
      if (!b) return { isEntry: false, isMajorShift: false, shiftId: null, hasDirectSequel: false, sequelCount: 0, loreLinkCount: 0, totalLinks: 0, isCrossFaction: false, mapLoc: null };
      const inEdges = (typeof ADJ_IN !== 'undefined' && ADJ_IN[b.id]) || [];
      const outEdges = (typeof ADJ_OUT !== 'undefined' && ADJ_OUT[b.id]) || [];
      const sequelCount = inEdges.filter(e => e.type === 'solid').length + outEdges.filter(e => e.type === 'solid').length;
      const loreLinkCount = inEdges.filter(e => e.type !== 'solid').length + outEdges.filter(e => e.type !== 'solid').length;
      const shiftId = MAJOR_SHIFT_BOOK_TO_SHIFT[b.id] || null;
      const mapLocId = typeof getBookGalaxyLocId === 'function' ? getBookGalaxyLocId(b) : null;
      return {
        isEntry: Boolean(b.entryPoint),
        isMajorShift: Boolean(shiftId),
        shiftId,
        hasDirectSequel: sequelCount > 0,
        sequelCount,
        loreLinkCount,
        totalLinks: sequelCount + loreLinkCount,
        isCrossFaction: Boolean(b.secondaryTracks && b.secondaryTracks.length),
        mapLoc: (mapLocId && typeof GALAXY_LOC_MAP !== 'undefined' && mapLocId !== 'galaxy-wide') ? GALAXY_LOC_MAP[mapLocId] : null
      };
    }

function bookMatchesCueFilter(b) {
      if (!state.cueFilter || state.cueFilter === 'all') return true;
      const c = getBookLoreCues(b);
      if (state.cueFilter === 'shift') return c.isMajorShift;
      if (state.cueFilter === 'sequel') return c.hasDirectSequel;
      if (state.cueFilter === 'cross') return c.isCrossFaction;
      return true;
    }

const LORE_ROLE_ORDER = ['core', 'entry', 'standalone', 'pre-retcon'];

const LORE_ROLE_META = {
      'core': {
        key: 'core',
        label: 'Core Spine',
        shortLabel: 'Core Spine',
        zhLabel: '核心主线',
        zhShort: '核心主线',
        cls: 'role-badge--core',
        rank: 1,
        desc: 'Moves the main 40K timeline forward.',
        zhDesc: '推动战锤40K主时间线向前发展。'
      },
      'entry': {
        key: 'entry',
        label: 'Entry Point',
        shortLabel: 'Entry Point',
        zhLabel: '入坑起点',
        zhShort: '入坑起点',
        cls: 'role-badge--entry',
        rank: 2,
        desc: 'Safe starting point with zero prior lore required.',
        zhDesc: '零前置知识即可上手的安全入门读物。'
      },
      'standalone': {
        key: 'standalone',
        label: 'Self-Contained',
        shortLabel: 'Self-Contained',
        zhLabel: '独立篇章',
        zhShort: '独立篇章',
        cls: 'role-badge--standalone',
        rank: 3,
        desc: 'Great standalone story; optional for the main plot.',
        zhDesc: '优秀的独立故事，主线阅读中可按兴趣选读。'
      },
      'pre-retcon': {
        key: 'pre-retcon',
        label: 'Pre-Retcon',
        shortLabel: 'Pre-Retcon',
        zhLabel: '早期旧设定',
        zhShort: '旧设定',
        cls: 'role-badge--pre-retcon',
        rank: 4,
        desc: 'Classic lore overwritten by later editions (e.g., pre-2017 Cadia / Oldcrons).',
        zhDesc: '已被后续版本重写的经典旧设定（如2017年前卡迪亚或旧版太空死灵）。'
      }
    };

function getBookLoreRoles(b) {
      if (!b) return ['standalone'];
      if (Array.isArray(b.loreRole) && b.loreRole.length) {
        const clean = b.loreRole.filter(r => LORE_ROLE_META[r]);
        if (clean.length) return clean.slice(0, 2);
      }
      return b.entryPoint ? ['entry'] : ['standalone'];
    }

function getBookLoreRoleSortRank(b) {
      const roles = getBookLoreRoles(b);
      let best = 99;
      roles.forEach(r => {
        const rk = LORE_ROLE_META[r] ? LORE_ROLE_META[r].rank : 99;
        if (rk < best) best = rk;
      });
      return best;
    }

const ESSENTIAL_BOOK_IDS = new Set([
      'horus-rising', 'false-gods', 'galaxy-in-flames', 'flight-eisenstein', 'fulgrim',
      'first-heretic', 'know-no-fear', 'betrayer', 'master-of-mankind', 'saturnine',
      'echoes-of-eternity', 'end-and-the-death',
      'ashes-of-imperium', 'talon-of-horus', 'black-legion', 'infinite-and-divine',
      'xenos', 'first-and-only',
      'helsreach', 'dante', 'carrion-throne', 'fall-of-cadia',
      'devastation-of-baal', 'emperors-legion', 'avenging-son',
      'dark-imperium', 'plague-war', 'godblight', 'lion-son-of-forest'
    ]);

const THIRTY_K_SUB_ERAS = [
      { id: 'crusade', range: '~M30–004.M31', label: 'Late Great Crusade', zhLabel: '大远征末期', desc: 'Before the betrayal: the Emperor’s Great Crusade peaks and cracks form.', zhDesc: '叛乱爆发前：大远征巅峰时期与最初裂痕。' },
      { id: 'early_heresy', range: '005–006.M31', label: 'The Betrayal / Early Heresy', zhLabel: '背叛 / 早期内战', desc: 'Isstvan III, Dropsite Massacre, Prospero, and the open fracture of the Legions.', zhDesc: '伊斯塔万三号、登陆场大屠杀、普罗斯佩罗与军团公开分裂。' },
      { id: 'mid_heresy', range: '~007–012.M31', label: 'Galactic Civil War / Mid-Heresy', zhLabel: '银河内战 / 中期内战', desc: 'Calth, Imperium Secundus, the Webway War, and armies racing toward Terra.', zhDesc: '卡尔斯、第二帝国、网道之战与诸军向泰拉集结。' },
      { id: 'siege', range: '013–014.M31', label: 'Siege of Terra', zhLabel: '泰拉围城', desc: 'The final apocalyptic battle for the Imperial Palace and the Golden Throne.', zhDesc: '围绕皇宫与黄金王座爆发的终局之战。' },
      { id: 'scouring', range: '014.M31+', label: 'The Scouring', zhLabel: '大清洗', desc: 'Post-Siege vengeance pushing the surviving traitors back toward the Eye of Terror.', zhDesc: '围城后的反攻清算，将残余叛军驱逐至恐惧之眼。' }
    ];

const THIRTY_K_SUB_ERA_MAP = Object.fromEntries(THIRTY_K_SUB_ERAS.map(s => [s.id, s]));

const THIRTY_K_EARLY_HERESY_IDS = new Set([
      'thousand-sons', 'hh-descent-of-angels', 'rebirth', 'thief-of-revelations',
      'legion-hh', 'hh-mechanicum', 'hh-tales-of-heresy', 'hh-fallen-angels',
      'prospero-burns', 'howl-of-the-hearthworld', 'hunters-moon', 'hh-nemesis',
      'false-gods', 'hh-the-outcast-dead', 'galaxy-in-flames', 'lord-of-the-red-sands',
      'flight-eisenstein', 'fulgrim', 'dropsite-massacre', 'ravens-flight',
      'hh-battle-for-the-abyss'
    ]);

const THIRTY_K_SIEGE_EXTRA_IDS = new Set(['the-buried-dagger', 'hh-heralds-of-the-siege', 'hh-titandeath']);

function is30kPrequelBook(b) {
      if (!b) return false;
      return b.era === 'era1' || b.era === 'era2' || /horus heresy|siege of terra|the scouring/i.test(b.series || '');
    }

function getBookEraScope(b) {
      return is30kPrequelBook(b) ? '30k_prequel' : '40k';
    }

function get30kSubEra(b) {
      if (!is30kPrequelBook(b)) return null;
      if (b.era === 'era1') return 'crusade';
      if (b.era === 'era3' || /the scouring/i.test(b.series || '')) return 'scouring';
      if (/siege of terra/i.test(b.series || '') || THIRTY_K_SIEGE_EXTRA_IDS.has(b.id)) return 'siege';
      if (THIRTY_K_EARLY_HERESY_IDS.has(b.id)) return 'early_heresy';
      return 'mid_heresy';
    }

function tSubEra30k(sub) {
      if (!sub) return null;
      return {
        id: sub.id,
        range: sub.range,
        label: isZh() ? sub.zhLabel : sub.label,
        desc: isZh() ? sub.zhDesc : sub.desc
      };
    }

function getOmniEraScope(o) {
      if (!o || !Array.isArray(o.bookIds) || !o.bookIds.length) return '40k';
      let has30 = false, has40 = false;
      o.bookIds.forEach(bid => {
        const bk = BOOK_MAP[bid];
        if (!bk) return;
        if (is30kPrequelBook(bk)) has30 = true;
        else has40 = true;
      });
      if (has30 && has40) return 'mixed';
      return has30 ? '30k' : '40k';
    }

function bookMatchesEraScope(b, scopeOverride, ignoreSubEra) {
      if (!b) return false;
      const sc = scopeOverride || state.eraScope || '40k';
      if (sc === 'all') return true;
      const is30 = is30kPrequelBook(b);
      if (sc === '30k') {
        if (!is30) return false;
        if (!ignoreSubEra && state.subEra30k && state.subEra30k !== 'all') {
          return get30kSubEra(b) === state.subEra30k;
        }
        return true;
      }
      return !is30;
    }

function getEraScopePoolBooks(scopeOverride) {
      const sc = scopeOverride || state.eraScope || '40k';
      if (sc === 'all') return BOOKS;
      return BOOKS.filter(b => sc === '30k' ? is30kPrequelBook(b) : !is30kPrequelBook(b));
    }

function getAllowedErasForScope(scopeOverride) {
      const sc = scopeOverride || state.eraScope || '40k';
      if (sc === '30k') return ERAS.filter(e => e.id === 'era1' || e.id === 'era2' || e.id === 'era3');
      if (sc === '40k') return ERAS.filter(e => e.id !== 'era1' && e.id !== 'era2');
      return ERAS;
    }

function syncEraSelectOptions() {
      const eraSel = document.getElementById('era-select');
      if (!eraSel) return;
      const sc = state.eraScope || '40k';
      const allowed = getAllowedErasForScope(sc);
      if (state.era !== 'all' && !allowed.some(e => e.id === state.era)) {
        state.era = 'all';
      }
      const curVal = state.era || 'all';
      const allLabel = sc === '30k'
        ? ui('All 30K Eras', '全部 30K 纪元')
        : (sc === '40k' ? ui('All 40K Eras', '全部 40K 纪元') : ui('All 7 Eras', '全部 7 个纪元'));
      const opts = [`<option value="all">${escapeHtml(allLabel)}</option>`];
      allowed.forEach(e => {
        const te = tEra(e);
        let extra = '';
        if (sc === '30k' && e.id === 'era3') extra = isZh() ? '（大清洗）' : ' (Scouring)';
        if (sc === '40k' && e.id === 'era3') extra = isZh() ? '（不含大清洗）' : ' (Post-Scouring)';
        opts.push(`<option value="${escapeHtml(e.id)}">${escapeHtml(te.short + ' — ' + te.name + extra)}</option>`);
      });
      eraSel.innerHTML = opts.join('');
      eraSel.value = curVal;
    }

function getEraScopeUrlParam() {
      if (state.eraScope === '30k') return '30k';
      return undefined;
    }

function setEraScope(nextScope, opts) {
      const o = opts || {};
      const norm = nextScope === '30k' ? '30k' : '40k';
      const changed = state.eraScope !== norm;
      state.eraScope = norm;
      state.subEra30k = (norm === '30k' && o.subEra && THIRTY_K_SUB_ERA_MAP[o.subEra]) ? o.subEra : 'all';
      const allowed = getAllowedErasForScope(norm);
      if (o.era && (o.era === 'all' || allowed.some(e => e.id === o.era))) {
        state.era = o.era;
      } else if (changed && state.era !== 'all' && !allowed.some(e => e.id === state.era)) {
        state.era = 'all';
      } else if (norm === '30k' && o.subEra && state.era !== 'all') {
        state.era = 'all';
      }
      if (norm === '30k') {
        state.tableParallelFilter = 'all';
      }
      if (changed && !o.keepNotice) {
        state.autoExpandedNotice = null;
      }
      syncEraSelectOptions();
      if (!o.skipUrl) {
        if (state.activeTab === 'table') {
          syncAuthorsUrl(Boolean(o.replace));
        } else if (state.activeTab === 'graph' && state.pathTargetId) {
          syncPathUrl(Boolean(o.replace));
        } else {
          pushAppUrl({
            tab: state.activeTab,
            era: state.era !== 'all' ? state.era : undefined,
            faction: state.activeFactionGuideId || undefined,
            path: state.activePathId || undefined,
            scope: (state.scopeMode !== 'core' && (state.activeTab === 'graph' || state.activeTab === 'table')) ? state.scopeMode : undefined
          }, Boolean(o.replace));
        }
      }
      updateAllViews();
      if (o.scrollToTop) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

function getCrossEraEdgesForBook(bookId, direction) {
      const list = direction === 'in' ? (ADJ_IN[bookId] || []) : (ADJ_OUT[bookId] || []);
      const key = direction === 'in' ? 'from' : 'to';
      const visible = [];
      const hidden = [];
      list.forEach(e => {
        const bk = BOOK_MAP[e[key]];
        if (!bk) return;
        if (bookMatchesEraScope(bk, state.eraScope, true)) visible.push(e);
        else hidden.push(e);
      });
      return { visible, hidden };
    }

function formatCrossEraPillText(hiddenEdges, direction) {
      const n = hiddenEdges.length;
      if (!n) return '';
      const in40k = (state.eraScope || '40k') === '40k';
      if (in40k) {
        if (direction === 'in') {
          return isZh()
            ? `30K 前传纪元有 ${n} 条前置关联`
            : `${n} prequel ${n === 1 ? 'link' : 'links'} in 30K Era`;
        }
        return isZh()
          ? `30K 前传纪元有 ${n} 条关联`
          : `${n} ${n === 1 ? 'link' : 'links'} in 30K Era`;
      }
      if (direction === 'out') {
        return isZh()
          ? `40K 纪元有 ${n} 条后续关联`
          : `${n} sequel ${n === 1 ? 'link' : 'links'} in 40K Era`;
      }
      return isZh()
        ? `40K 纪元有 ${n} 条关联`
        : `${n} ${n === 1 ? 'link' : 'links'} in 40K Era`;
    }

function renderCrossEraLinkPillsHtml(hiddenEdges, direction) {
      if (!hiddenEdges.length) return '';
      const key = direction === 'in' ? 'from' : 'to';
      const firstBook = BOOK_MAP[hiddenEdges[0][key]];
      if (!firstBook) return '';
      const targetScope = is30kPrequelBook(firstBook) ? '30k' : '40k';
      const titles = hiddenEdges.map(e => BOOK_MAP[e[key]] ? tBookTitle(BOOK_MAP[e[key]]) : '').filter(Boolean).join(', ');
      return `<button type="button" data-cross-era-jump-book="${escapeHtml(firstBook.id)}" data-cross-era-jump-scope="${targetScope}" class="cross-era-pill" title="${escapeHtml(ui('Switch era view to inspect: ', '切换纪元查看：') + titles)}"><span aria-hidden="true">${targetScope === '30k' ? '↶' : '↷'}</span><span>${escapeHtml(formatCrossEraPillText(hiddenEdges, direction))}</span><span aria-hidden="true">→</span></button>`;
    }

function jumpToCrossEraBook(bookId, targetScope) {
      const bk = BOOK_MAP[bookId];
      if (!bk) return;
      const nextScope = (targetScope === '30k' || targetScope === '40k') ? targetScope : (is30kPrequelBook(bk) ? '30k' : '40k');
      state.eraScope = nextScope;
      state.subEra30k = 'all';
      state.era = 'all';
      state.pathTargetId = null;
      state.pinnedOmniId = null;
      state.selectedFactionGuideId = null;
      state.activePathId = null;
      state.selectedId = bk.id;
      state.focusedGraphId = state.activeTab === 'graph' ? bk.id : null;
      ensureBookVisibleForJump(bk.id);
      syncEraSelectOptions();
      openDetailDrawer();
      if (state.activeTab === 'table') syncAuthorsUrl(false);
      else pushAppUrl({ tab: state.activeTab, book: bk.id, scope: state.scopeMode !== 'core' ? state.scopeMode : undefined });
      resetDrawerKey();
      updateAllViews();
      if (state.activeTab === 'graph') {
        requestAnimationFrame(() => requestAnimationFrame(() => scrollToBookInGraph(bk.id, true)));
      }
    }

const SCOPE_RANK = { essential: 0, core: 1, all: 2 };

function bookMatchesCoreSpine(b) {
      if (!b) return false;
      const roles = getBookLoreRoles(b);
      return roles.includes('core') || roles.includes('entry');
    }

function bookMatchesScope(b, mode) {
      if (!b) return false;
      const m = mode || state.scopeMode || 'core';
      if (m === 'all') return true;
      if (m === 'essential') return ESSENTIAL_BOOK_IDS.has(b.id);
      return bookMatchesCoreSpine(b);
    }

function getMinimumScopeForBook(b) {
      if (!b) return 'all';
      if (ESSENTIAL_BOOK_IDS.has(b.id)) return 'essential';
      if (bookMatchesCoreSpine(b)) return 'core';
      return 'all';
    }

function getScopePoolBooks() {
      const eraPool = BOOKS.filter(b => bookMatchesEraScope(b));
      return state.scopeMode === 'all' ? eraPool : eraPool.filter(b => bookMatchesScope(b, state.scopeMode));
    }

function renderLoreRoleBadgesHtml(b, opts) {
      const o = opts || {};
      const max = typeof o.max === 'number' ? o.max : 2;
      const microCls = o.micro ? ' role-badge--micro' : '';
      const roles = getBookLoreRoles(b).slice(0, max);
      return roles.map(rk => {
        const m = LORE_ROLE_META[rk];
        if (!m) return '';
        const text = isZh() ? (o.compact ? m.zhShort : m.zhLabel) : (o.compact ? m.shortLabel : m.label);
        const tip = isZh() ? m.zhDesc : m.desc;
        return `<span class="role-badge ${m.cls}${microCls}" data-role-badge="${m.key}" title="${escapeHtml(tip)}">${escapeHtml(text)}</span>`;
      }).join('');
    }

function renderLoreRoleLegendHtml() {
      const items = LORE_ROLE_ORDER.map(rk => {
        const m = LORE_ROLE_META[rk];
        const label = isZh() ? m.zhLabel : m.label;
        const tip = isZh() ? m.zhDesc : m.desc;
        return `
          <span class="role-legend-item" tabindex="0" title="${escapeHtml(tip)}" aria-label="${escapeHtml(label + ': ' + tip)}">
            <span class="role-badge ${m.cls}">${escapeHtml(label)}</span>
            <span class="role-legend-tip" role="tooltip">${escapeHtml(tip)}</span>
          </span>
        `;
      }).join('');
      return `<span class="text-[11px] font-semibold text-[var(--muted-foreground)] mr-0.5 hidden sm:inline">${ui('Badges:', '标签图例：')}</span>${items}`;
    }

function ensureBookVisibleForJump(bookId, opts) {
      const b = BOOK_MAP[bookId];
      if (!b) return false;
      let changed = false;
      if (state.eraScope === '40k' && is30kPrequelBook(b)) {
        state.eraScope = (opts && opts.preferAll) ? 'all' : '30k';
        state.subEra30k = 'all';
        state.era = 'all';
        syncEraSelectOptions();
        changed = true;
      } else if (state.eraScope === '30k' && !is30kPrequelBook(b)) {
        state.eraScope = (opts && opts.preferAll) ? 'all' : '40k';
        state.era = 'all';
        syncEraSelectOptions();
        changed = true;
      } else if (state.eraScope === '30k' && state.subEra30k !== 'all' && get30kSubEra(b) !== state.subEra30k) {
        state.subEra30k = 'all';
        changed = true;
      }
      const need = getMinimumScopeForBook(b);
      if (SCOPE_RANK[state.scopeMode] < SCOPE_RANK[need]) {
        state.scopeMode = need;
        state.autoExpandedNotice = { kind: 'book', id: b.id, scope: need };
        changed = true;
      } else if (changed) {
        state.autoExpandedNotice = { kind: 'book', id: b.id, scope: state.scopeMode, eraExpanded: state.eraScope };
      }
      return changed;
    }

function ensureOmniVisibleForJump(omniId) {
      const o = OMNI_MAP[omniId];
      if (!o) return false;
      let changed = false;
      const oScope = getOmniEraScope(o);
      if ((oScope === '30k' && state.eraScope === '40k') || (oScope === '40k' && state.eraScope === '30k')) {
        state.eraScope = oScope;
        state.subEra30k = 'all';
        state.era = 'all';
        syncEraSelectOptions();
        changed = true;
      } else if (oScope === 'mixed' && state.eraScope !== 'all') {
        state.eraScope = 'all';
        state.subEra30k = 'all';
        state.era = 'all';
        syncEraSelectOptions();
        changed = true;
      }
      let need = 'essential';
      for (const bid of o.bookIds) {
        const bk = BOOK_MAP[bid];
        if (!bk) continue;
        const r = getMinimumScopeForBook(bk);
        if (SCOPE_RANK[r] > SCOPE_RANK[need]) need = r;
      }
      if (SCOPE_RANK[state.scopeMode] < SCOPE_RANK[need]) {
        state.scopeMode = need;
        state.autoExpandedNotice = { kind: 'omni', id: o.id, scope: need };
        changed = true;
      }
      return changed;
    }

function ensurePathVisibleForJump(pathObj) {
      if (!pathObj) return false;
      let changed = false;
      let has30 = false, has40 = false;
      let need = 'essential';
      for (const bid of (pathObj.books || [])) {
        const bk = BOOK_MAP[bid];
        if (!bk) continue;
        if (is30kPrequelBook(bk)) has30 = true;
        else has40 = true;
        const r = getMinimumScopeForBook(bk);
        if (SCOPE_RANK[r] > SCOPE_RANK[need]) need = r;
      }
      if (has30 && has40 && state.eraScope !== 'all') {
        state.eraScope = 'all';
        state.subEra30k = 'all';
        state.era = 'all';
        syncEraSelectOptions();
        changed = true;
      } else if (has30 && !has40 && state.eraScope === '40k') {
        state.eraScope = '30k';
        state.subEra30k = 'all';
        state.era = 'all';
        syncEraSelectOptions();
        changed = true;
      } else if (has40 && !has30 && state.eraScope === '30k') {
        state.eraScope = '40k';
        state.era = 'all';
        syncEraSelectOptions();
        changed = true;
      }
      if (SCOPE_RANK[state.scopeMode] < SCOPE_RANK[need]) {
        state.scopeMode = need;
        state.autoExpandedNotice = { kind: 'path', id: pathObj.id, scope: need };
        changed = true;
      }
      return changed;
    }

function syncScopeBar(filteredCount) {
      const bar = document.getElementById('lore-scope-bar');
      const filterBar = document.getElementById('filter-bar');
      const mobileFilterBtn = document.getElementById('toggle-filters-btn');
      const showBar = state.activeTab === 'graph' || state.activeTab === 'table';
      if (bar) bar.classList.toggle('hidden', !showBar);
      if (mobileFilterBtn) mobileFilterBtn.classList.toggle('hidden', !showBar);
      if (filterBar) {
        if (showBar) {
          filterBar.classList.remove('sm:hidden');
          filterBar.classList.add('sm:block');
        } else {
          filterBar.classList.add('sm:hidden');
          filterBar.classList.add('hidden');
        }
      }
      if (!bar) return;

      const pLegBtn = document.getElementById('toggle-parallel-link-btn');
      if (pLegBtn) {
        pLegBtn.classList.toggle('is-off', !state.showParallelTracks);
        pLegBtn.setAttribute('aria-pressed', String(Boolean(state.showParallelTracks)));
      }
      const cnt40 = BOOKS.filter(b => !is30kPrequelBook(b)).length;
      const cnt30 = BOOKS.filter(is30kPrequelBook).length;
      const curEraScope = state.eraScope || '40k';
      const eraPoolAll = getEraScopePoolBooks(curEraScope);
      const essTotal = eraPoolAll.filter(b => ESSENTIAL_BOOK_IDS.has(b.id)).length;
      const coreTotal = eraPoolAll.filter(bookMatchesCoreSpine).length;
      const mode = state.scopeMode || 'core';

      // Sync both Graph/Table and Guide & Paths era-scope switchers
      document.querySelectorAll('.era-scope-btn').forEach(btn => {
        const key = btn.getAttribute('data-era-scope');
        const act = key === curEraScope;
        btn.classList.toggle('is-active', act);
        btn.setAttribute('aria-pressed', String(act));
        const sEl = btn.querySelector('span.sm\\:hidden');
        const fEl = btn.querySelector('span.hidden.sm\\:inline');
        if (key === '40k') {
          if (sEl) sEl.textContent = '40K';
          if (fEl) fEl.textContent = ui('40K (M31–M42)', '40K (M31–M42)');
        } else if (key === '30k') {
          if (sEl) sEl.textContent = '30K';
          if (fEl) fEl.textContent = ui('30K Prequel Era', '30K 前传纪元');
        }
      });
      [['era-scope-40k-count', cnt40], ['era-scope-30k-count', cnt30],
       ['primer-era-40k-count', cnt40], ['primer-era-30k-count', cnt30]].forEach(([id, v]) => {
        const el = document.getElementById(id);
        if (el) el.textContent = String(v);
      });
      const primerEraLbl = document.getElementById('primer-era-label');
      if (primerEraLbl) primerEraLbl.textContent = ui('Timeline Era:', '时间线纪元：');
      const primerEraHint = document.getElementById('primer-era-hint');
      if (primerEraHint) {
        primerEraHint.textContent = curEraScope === '30k'
          ? ui('Showing M30–M31 mythic history (Great Crusade, Heresy, Siege & Scouring).', '当前显示 M30–M31 神话往史（大远征、荷鲁斯之乱、泰拉围城与大清洗）。')
          : ui('40K (M31–M42) is the clean default view — toggle 30K anytime for Heresy & Scouring lore.', '默认聚焦 40K（M31–M42）主线 —— 随时可切换 30K 浏览前传往史。');
      }

      // Render/toggle Amber 30K Banner above Graph, Table, and Guide
      const banner30 = document.getElementById('era-30k-banner');
      const show30Banner = curEraScope === '30k' && (state.activeTab === 'graph' || state.activeTab === 'table' || state.activeTab === 'primer');
      if (banner30) {
        banner30.classList.toggle('hidden', !show30Banner);
        if (show30Banner) {
          const bTxt = document.getElementById('era-30k-banner-text');
          if (bTxt) bTxt.textContent = ui('Viewing 30K Prequel Era (M30–M31) — Mythic History', '当前浏览：30K 前传纪元（M30–M31）— 神话往史');
          const bBack = document.getElementById('era-30k-back-btn');
          if (bBack) bBack.textContent = ui('← Back to M31–M42', '← 返回 M31–M42');
          const subBar = document.getElementById('era-30k-subera-bar');
          if (subBar) {
            const b30All = BOOKS.filter(is30kPrequelBook);
            const subCounts = {};
            THIRTY_K_SUB_ERAS.forEach(s => { subCounts[s.id] = 0; });
            b30All.forEach(b => {
              const sid = get30kSubEra(b);
              if (sid && subCounts[sid] !== undefined) subCounts[sid]++;
            });
            const curSub = state.subEra30k || 'all';
            const showSubPills = state.activeTab === 'graph' || state.activeTab === 'table';
            subBar.classList.toggle('hidden', !showSubPills);
            if (showSubPills) {
              subBar.innerHTML = [
                `<button type="button" data-subera-30k="all" aria-pressed="${curSub === 'all'}" class="era-30k-subpill ${curSub === 'all' ? 'is-active' : ''}"><span>${ui('All 30K', '全部 30K')}</span><span class="font-mono tabular-nums opacity-80">${b30All.length}</span></button>`,
                ...THIRTY_K_SUB_ERAS.map(se => {
                  const ts = tSubEra30k(se);
                  const act = curSub === se.id;
                  return `<button type="button" data-subera-30k="${se.id}" aria-pressed="${act}" title="${escapeHtml(ts.range + ' · ' + ts.desc)}" class="era-30k-subpill ${act ? 'is-active' : ''}"><span>${escapeHtml(ts.label)}</span><span class="font-mono tabular-nums opacity-80">${subCounts[se.id] || 0}</span></button>`;
                })
              ].join('');
              subBar.querySelectorAll('[data-subera-30k]').forEach(btn => {
                btn.addEventListener('click', () => {
                  const nextSub = btn.getAttribute('data-subera-30k') || 'all';
                  state.subEra30k = nextSub;
                  if (nextSub !== 'all' && state.era !== 'all') {
                    state.era = 'all';
                    syncEraSelectOptions();
                  }
                  updateAllViews();
                });
              });
            }
          }
        }
      }

      const setBtn = (id, isAct, shortEn, shortZh, fullEn, fullZh) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.classList.toggle('is-active', isAct);
        btn.setAttribute('aria-pressed', String(isAct));
        const sEl = btn.querySelector('span.sm\\:hidden');
        const fEl = btn.querySelector('span.hidden.sm\\:inline');
        const singleEl = !sEl && !fEl ? btn.querySelector('span:first-child') : null;
        if (sEl) sEl.textContent = ui(shortEn, shortZh);
        if (fEl) fEl.textContent = ui(fullEn, fullZh);
        if (singleEl) singleEl.textContent = ui(fullEn, fullZh);
      };
      setBtn('scope-essential-btn', mode === 'essential', 'Essential', '精简', 'Essential', '精简必读');
      setBtn('scope-core-btn', mode === 'core', 'Main', '主线', 'Main & Starters', '主线与入门');
      setBtn('scope-all-btn', mode === 'all', 'All', '全部', 'All Entries', '全部条目');

      const essCntEl = document.getElementById('scope-essential-count');
      const coreCntEl = document.getElementById('scope-core-count');
      const allCntEl = document.getElementById('scope-all-count');
      if (essCntEl) essCntEl.textContent = String(essTotal);
      if (coreCntEl) coreCntEl.textContent = String(coreTotal);
      if (allCntEl) allCntEl.textContent = String(eraPoolAll.length);

      const sumEl = document.getElementById('scope-summary');
      const visCount = typeof filteredCount === 'number' ? filteredCount : getFilteredBooks().length;
      if (sumEl) {
        sumEl.textContent = isZh()
          ? `显示 ${visCount} / ${eraPoolAll.length} 部`
          : `Showing ${visCount} of ${eraPoolAll.length}`;
      }

      const noteEl = document.getElementById('scope-auto-note');
      const noteTxt = document.getElementById('scope-auto-note-text');
      const notice = state.autoExpandedNotice;
      if (noteEl && noteTxt) {
        let msg = state.pathNotice || '';
        if (!msg && notice && (notice.scope === mode || notice.eraExpanded)) {
          const scopeName = mode === 'all'
            ? ui('All Entries', '全部条目')
            : ui('Main & Starters', '主线与入门');
          if (notice.kind === 'book' && BOOK_MAP[notice.id]) {
            const bt = tBookTitle(BOOK_MAP[notice.id], true);
            const eraSuffix = notice.eraExpanded === '30k'
              ? ui(' (30K Prequel Era)', '（30K 前传纪元）')
              : (notice.eraExpanded === '40k' ? ui(' (40K Era)', '（40K 纪元）') : (notice.eraExpanded === 'all' ? ui(' (All Eras)', '（全部纪元）') : ''));
            msg = isZh() ? `已自动切换至「${scopeName}」${eraSuffix}以显示《${bt}》` : `Expanded to ${scopeName}${eraSuffix} to show "${bt}"`;
          } else if (notice.kind === 'path') {
            const po = READING_PATHS.find(p => p.id === notice.id);
            if (po) {
              const pn = tPath(po).name;
              msg = isZh() ? `已自动切换至「${scopeName}」以显示完整路线《${pn}》` : `Expanded to ${scopeName} for full path "${pn}"`;
            }
          } else if (notice.kind === 'omni' && OMNI_MAP[notice.id]) {
            const ot = tOmniTitle(OMNI_MAP[notice.id]);
            msg = isZh() ? `已自动切换至「${scopeName}」以显示合集《${ot}》` : `Expanded to ${scopeName} for omnibus "${ot}"`;
          } else if (notice.kind === 'faction' && FACTION_GUIDE_MAP[notice.id]) {
            const fn = tFactionGuide(FACTION_GUIDE_MAP[notice.id]).name;
            msg = isZh() ? `已自动切换至「${scopeName}」以显示${fn}全部作品` : `Expanded to ${scopeName} for all ${fn} works`;
          }
        }
        if (msg) {
          noteTxt.textContent = msg;
          noteEl.classList.remove('hidden');
        } else {
          noteEl.classList.add('hidden');
        }
      }

      const legendEl = document.getElementById('role-legend');
      if (legendEl && legendEl.dataset.lang !== state.lang) {
        legendEl.innerHTML = renderLoreRoleLegendHtml();
        legendEl.dataset.lang = state.lang;
      }
    }

function renderLoreCueBadgeHtml(b, compact) {
      const c = getBookLoreCues(b);
      const pills = [];
      if (c.isMajorShift) {
        pills.push(`<span class="lore-cue-badge lore-cue-badge--shift" title="${ui('Tied to a Major Structural Shift', '关联重大宇宙剧变')}">✦ ${compact ? ui('Shift', '剧变') : ui('Major Shift', '重大剧变')}</span>`);
      }
      if (c.isCrossFaction) {
        pills.push(`<span class="lore-cue-badge lore-cue-badge--cross" title="${ui('Cross-Faction Link across multiple tracks', '跨阵营线联动作品')}">⇄ ${compact ? ui('Cross', '跨阵营') : ui('Cross-Faction', '跨阵营')}</span>`);
      }
      return pills.join(' ');
    }

function getEraBadgeMeta(b) {
      if (!b) return { cls: 'era-badge--40k', label: '40k', title: '41st Millennium' };
      if (b.era === 'era1' || b.era === 'era2') {
        return { cls: 'era-badge--30k', label: '30k', title: ui('30k · Great Crusade / Horus Heresy', '30K · 大远征与荷鲁斯之乱') };
      }
      if (b.era === 'era3') {
        return { cls: 'era-badge--scouring', label: 'M31–35', title: ui('Post-Heresy Scouring & Long War', '大清洗与漫长战争早期') };
      }
      if (b.era === 'era6' || b.era === 'era7') {
        return { cls: 'era-badge--indomitus', label: 'M42', title: ui('M42 · Era Indomitus', 'M42 · 不屈纪元') };
      }
      return { cls: 'era-badge--40k', label: '40k', title: ui('40k · 41st Millennium', '40K · 第41千年') };
    }

function renderEraBadgeHtml(b) {
      const m = getEraBadgeMeta(b);
      return `<span class="era-badge ${m.cls}" title="${escapeHtml(m.title)}">${escapeHtml(m.label)}</span>`;
    }

function getFormatCommitmentLabel(b) {
      const fmt = getBookFormat(b);
      if (fmt === 'Short Story') return ui('Quick Read · Short Story', '短篇速读 · 短篇小说');
      if (fmt === 'Novella') return ui('Single Sitting · Novella', '轻量阅读 · 中篇小说');
      if (fmt === 'Anthology') return ui('Story Collection · Anthology', '合集选编 · 故事集');
      return ui('Full Novel', '长篇正传小说');
    }

function sortBooksByCatalogMode(list) {
      const copy = list.slice();
      const mode = state.catalogSort || 'chronological';
      if (mode === 'newest') {
        return copy.sort((a, b) => (b.pubYearNum || parseInt(b.pubYear, 10) || 0) - (a.pubYearNum || parseInt(a.pubYear, 10) || 0) || a.title.localeCompare(b.title));
      }
      if (mode === 'oldest') {
        return copy.sort((a, b) => (a.pubYearNum || parseInt(a.pubYear, 10) || 0) - (b.pubYearNum || parseInt(b.pubYear, 10) || 0) || a.title.localeCompare(b.title));
      }
      if (mode === 'title') {
        if (isZh()) return copy.sort((a, b) => tBookTitle(a).localeCompare(tBookTitle(b), 'zh-CN'));
        return copy.sort((a, b) => a.title.replace(/^(The|A|An)\s+/i, '').localeCompare(b.title.replace(/^(The|A|An)\s+/i, '')));
      }
      return copy.sort((a, b) => a.order - b.order);
    }

const TAB_TO_VIEW_PARAM = {
      start: 'start',
      graph: 'chronology',
      table: 'table',
      primer: 'primer',
      tiers: 'tiers',
      map: 'map',
      shifts: 'shifts'
    };

function tFactionGuide(fg) {
      if (!fg) return { name: '', vibe: '', tagline: '', overview: '' };
      if (isZh()) {
        return {
          name: fg.zhName || fg.name,
          vibe: fg.zhVibe || fg.vibe,
          tagline: fg.zhTagline || fg.tagline,
          overview: fg.zhOverview || fg.overview
        };
      }
      return { name: fg.name, vibe: fg.vibe, tagline: fg.tagline, overview: fg.overview };
    }

const AUDIO_HEADPHONE_SVG = '<svg class="audio-svg-icon" viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 9.5V8a5.5 5.5 0 0 1 11 0v1.5"/><rect x="2" y="9" width="3" height="4.5" rx="1.2"/><rect x="11" y="9" width="3" height="4.5" rx="1.2"/></svg>';

function getAudioTooltipText(book) {
      if (!book || book.audiobook !== true) return '';
      const base = ui('Official Black Library / Audible unabridged audiobook', '已核实 Black Library / Audible 官方无删减有声书');
      if (book.audioNarrator) {
        return isZh() ? `${base} · 演播：${book.audioNarrator}` : `${base} · Narrated by ${book.audioNarrator}`;
      }
      return base;
    }

function renderAudioBadgeHtml(book, opts) {
      if (!book || book.audiobook !== true) return '';
      const o = opts || {};
      const tip = getAudioTooltipText(book);
      const cls = o.prominent ? 'audio-verified-badge audio-verified-badge--prominent' : 'audio-verified-badge';
      const label = o.prominent
        ? ui('Official Audio Available', '官方有声书已上线')
        : ui('Audio', '有声书');
      return `<span class="${cls}" title="${escapeHtml(tip)}" aria-label="${escapeHtml(tip)}">${AUDIO_HEADPHONE_SVG}<span>${escapeHtml(label)}</span></span>`;
    }

function getPreBlTooltipText(obj) {
      if (!obj || obj.preBlackLibrary !== true) return '';
      return ui(
        'Pre-Black Library (1990–1995) — released before Black Library’s 1999 Year Zero (First and Only / Space Wolf)',
        '黑图书馆前（1990–1995）—— 出版于 1999 年黑图书馆“零年”之前（《首个与唯一》/《太空野狼》之前）'
      );
    }

function renderPreBlBadgeHtml(obj, opts) {
      if (!obj || obj.preBlackLibrary !== true) return '';
      const o = opts || {};
      const tip = getPreBlTooltipText(obj);
      const cls = o.prominent ? 'pre-bl-badge pre-bl-badge--prominent' : 'pre-bl-badge';
      const label = o.prominent
        ? ui('Pre-Black Library · Pre-1999', '黑图书馆前 · 1999 年前')
        : ui('Pre-BL', '黑图书馆前');
      return `<span class="${cls}" title="${escapeHtml(tip)}" aria-label="${escapeHtml(tip)}"><span aria-hidden="true">◆</span><span>${escapeHtml(label)}</span></span>`;
    }

function renderAudioIconOnlyHtml(book) {
      if (!book || book.audiobook !== true) return '';
      const tip = getAudioTooltipText(book);
      return `<span class="audio-verified-icon" title="${escapeHtml(tip)}" aria-label="${escapeHtml(tip)}">${AUDIO_HEADPHONE_SVG}</span>`;
    }

const TAXONOMY_ERAS = ['30K-Heresy', '30K-Scouring', 'M41-PreRift', 'M42-Indomitus'];

const TAXONOMY_ERA_META = {
      '30K-Heresy': {
        label: '30K-Heresy',
        zhLabel: '30K-大叛乱',
        desc: 'Great Crusade, Horus Heresy, and Siege of Terra (M30–014.M31).',
        zhDesc: '大远征、荷鲁斯之乱与泰拉围城时期（M30–014.M31）。'
      },
      '30K-Scouring': {
        label: '30K-Scouring',
        zhLabel: '30K-大清洗',
        desc: 'Immediate post-Siege retribution and exile into the Eye of Terror (~014+.M31).',
        zhDesc: '围城后的反攻清算与叛军退入恐惧之眼初期（~014+.M31）。'
      },
      'M41-PreRift': {
        label: 'M41-PreRift',
        zhLabel: 'M41-裂隙前',
        desc: 'Classic pre-Great Rift era spanning M32 through 999.M41.',
        zhDesc: '大裂隙开启前的经典时期（M32 至 999.M41）。'
      },
      'M42-Indomitus': {
        label: 'M42-Indomitus',
        zhLabel: 'M42-不屈纪元',
        desc: 'Post-Great Rift modern timeline, Indomitus Crusade, and Imperium Nihilus.',
        zhDesc: '大裂隙后的现代时间线、不屈远征与暗黑帝国。'
      }
    };

const TAXONOMY_TIER_ORDER = ['Essential', 'Evergreen', 'Cult', 'Standard', 'Skip'];

const TAXONOMY_TIER_META = {
      Essential: {
        key: 'Essential',
        label: 'Essential',
        zhLabel: '主线必读',
        cls: 'tax-tier--essential',
        desc: 'Plot and lore anchors required to follow the main timeline.',
        zhDesc: '推动主时间线的核心剧情锚点。'
      },
      Evergreen: {
        key: 'Evergreen',
        label: 'Evergreen',
        zhLabel: '常青经典',
        cls: 'tax-tier--evergreen',
        desc: 'Timeless craft that holds up regardless of edition shifts.',
        zhDesc: '跨越版本更迭依然出众的常青佳作。'
      },
      Cult: {
        key: 'Cult',
        label: 'Cult',
        zhLabel: '小众邪典',
        cls: 'tax-tier--cult',
        desc: 'Bleak, surreal, or formula-breaking black sheep and cult classics.',
        zhDesc: '暗黑、超现实或打破常规公式的邪典/冷门佳作。'
      },
      Standard: {
        key: 'Standard',
        label: 'Standard',
        zhLabel: '常规书目',
        cls: 'tax-tier--standard',
        desc: 'Standard series entry or tie-in; read when interested in the faction or arc.',
        zhDesc: '常规系列或衍生作品，按阵营兴趣选读即可。'
      },
      Skip: {
        key: 'Skip',
        label: 'Skip',
        zhLabel: '建议跳过',
        cls: 'tax-tier--skip',
        desc: 'Widely skippable backlog filler with minimal lore or craft payoff.',
        zhDesc: '社区普遍认为可跳过的填充向作品。'
      }
    };

const TAXONOMY_SCOURING_FALLBACK_IDS = new Set([
      'ashes-of-imperium', 'wrath-of-terra', 'sons-of-wrath', 'kharn-eater-of-worlds', 'extinction-adb'
    ]);

function getBookTaxonomyEra(b) {
      if (!b) return 'M41-PreRift';
      if (b.taxonomyEra && TAXONOMY_ERA_META[b.taxonomyEra]) return b.taxonomyEra;
      if (TAXONOMY_SCOURING_FALLBACK_IDS.has(b.id)) return '30K-Scouring';
      if (b.era === 'era1' || b.era === 'era2') return '30K-Heresy';
      if (b.era === 'era6' || b.era === 'era7') return 'M42-Indomitus';
      return 'M41-PreRift';
    }

function getBookTier(b) {
      if (!b) return 'Standard';
      if (b.tier && TAXONOMY_TIER_META[b.tier]) return b.tier;
      return 'Standard';
    }

function isBookGateway(b) {
      if (!b) return false;
      return b.gateway === true;
    }

function renderTaxonomyTierBadgeHtml(b, opts) {
      if (!b) return '';
      const o = opts || {};
      const t = getBookTier(b);
      if (o.hideStandard && t === 'Standard') return '';
      const m = TAXONOMY_TIER_META[t] || TAXONOMY_TIER_META.Standard;
      const lbl = isZh() ? m.zhLabel : m.label;
      const tip = isZh() ? m.zhDesc : m.desc;
      return `<span class="tax-tier-badge ${m.cls}${o.compact ? ' tax-tier-badge--compact' : ''}" data-tax-tier-badge="${m.key}" title="${escapeHtml(tip)}">${escapeHtml(lbl)}</span>`;
    }

function renderTaxonomyEraTextHtml(b, opts) {
      if (!b) return '';
      const o = opts || {};
      const te = getBookTaxonomyEra(b);
      const m = TAXONOMY_ERA_META[te];
      const lbl = isZh() ? m.zhLabel : m.label;
      const tip = isZh() ? m.zhDesc : m.desc;
      return `<span class="tax-era-text${o.compact ? ' tax-era-text--compact' : ''}" data-tax-era-badge="${te}" title="${escapeHtml(tip)}">${escapeHtml(lbl)}</span>`;
    }

function renderGatewayBadgeHtml(b, opts) {
      if (!isBookGateway(b)) return '';
      const o = opts || {};
      const lbl = o.short
        ? ui('Gateway', '入门')
        : ui('Newcomer-Safe', '新手安全');
      const tip = ui('No prior series reading required — safe on-ramp.', '无需前置系列阅读即可上手的新手安全入口。');
      return `<span class="tax-gateway-pill${o.compact ? ' tax-gateway-pill--compact' : ''}" title="${escapeHtml(tip)}"><span class="tax-gateway-dot" aria-hidden="true"></span><span>${escapeHtml(lbl)}</span></span>`;
    }

function renderTaxonomyBadgesHtml(b, opts) {
      if (!b) return '';
      const o = opts || {};
      const parts = [renderTaxonomyTierBadgeHtml(b, o)];
      if (o.showEra !== false) parts.push(renderTaxonomyEraTextHtml(b, o));
      if (o.showGateway) parts.push(renderGatewayBadgeHtml(b, { compact: o.compact, short: o.shortGateway }));
      return parts.filter(Boolean).join('');
    }

export { DATA_AS_OF_YEAR, LORE_ROLE_META, TAB_TO_VIEW_PARAM, TAXONOMY_ERAS, TAXONOMY_ERA_META, TAXONOMY_TIER_META, TAXONOMY_TIER_ORDER, THIRTY_K_SUB_ERAS, THIRTY_K_SUB_ERA_MAP, ZH_SEG_MAP, applyLanguage, applyStaticI18n, bookMatchesCueFilter, bookMatchesEraScope, bookMatchesScope, ensureBookVisibleForJump, ensureOmniVisibleForJump, ensurePathVisibleForJump, ensureZhLoaded, get30kSubEra, getAudioTooltipText, getBookLoreCues, getBookLoreRoleSortRank, getBookLoreRoles, getBookSearchHaystack, getBookTaxonomyEra, getBookTier, getCrossEraEdgesForBook, getEraScopePoolBooks, getPreBlTooltipText, getScopePoolBooks, hasZhData, is30kPrequelBook, isBookGateway, isZh, jumpToCrossEraBook, renderAudioBadgeHtml, renderAudioIconOnlyHtml, renderCrossEraLinkPillsHtml, renderEraBadgeHtml, renderGatewayBadgeHtml, renderLoreRoleBadgesHtml, renderPreBlBadgeHtml, renderTaxonomyBadgesHtml, renderTaxonomyEraTextHtml, renderTaxonomyTierBadgeHtml, renderTrackJumpBar, setEraScope, sortBooksByCatalogMode, syncEraSelectOptions, syncScopeBar, tBookField, tBookSeries, tBookTitle, tCaption, tEra, tFaction, tFactionGuide, tFormat, tLoc, tOmniField, tOmniStatus, tOmniTitle, tPath, tPubYear, tSubEra30k, tTierDef, tTierSource, tTierWhy, tTimelineMeta, tTrack, tVibe, ui };
