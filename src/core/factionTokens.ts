export interface FactionTokenMeta {
  slug: string;
  label: string;
  zhLabel: string;
  glyph: string;
  base: string;
  hover: string;
  surface: string;
  border: string;
  text: string;
  ink: '#0f172a' | '#ffffff';
  camp: 'imperium' | 'marines' | 'chaos' | 'xenos';
  camp30k?: 'terra' | 'loyalist' | 'traitor';
}

const makeEntry = (
  slug: string,
  label: string,
  zhLabel: string,
  glyph: string,
  ink: '#0f172a' | '#ffffff',
  camp: FactionTokenMeta['camp'],
  camp30k?: FactionTokenMeta['camp30k']
): FactionTokenMeta => ({
  slug,
  label,
  zhLabel,
  glyph,
  base: `var(--faction-${slug}-base)`,
  hover: `color-mix(in srgb, var(--faction-${slug}-base) 86%, var(--foreground))`,
  surface: `color-mix(in srgb, var(--faction-${slug}-base) 14%, var(--card))`,
  border: `color-mix(in srgb, var(--faction-${slug}-base) 44%, var(--card-border))`,
  text: 'var(--f-text)',
  ink,
  camp,
  camp30k
});

export const FACTION_TOKENS: Record<string, FactionTokenMeta> = {
  'main-galaxy': makeEntry('main-galaxy', 'Main Galaxy', '银河主线', '★', '#ffffff', 'imperium', 'terra'),
  ultramarines: makeEntry('ultramarines', 'Ultramarines', '极限战士', '⬟', '#ffffff', 'marines', 'loyalist'),
  'blood-angels': makeEntry('blood-angels', 'Blood Angels', '圣血天使', '◆', '#ffffff', 'marines', 'loyalist'),
  'dark-angels': makeEntry('dark-angels', 'Dark Angels', '黑暗天使', '⬡', '#ffffff', 'marines', 'loyalist'),
  'black-templars': makeEntry('black-templars', 'Black Templars', '黑色圣堂', '✚', '#0f172a', 'marines', 'loyalist'),
  'space-wolves': makeEntry('space-wolves', 'Space Wolves', '太空野狼', '▲', '#0f172a', 'marines', 'loyalist'),
  'imperial-fists': makeEntry('imperial-fists', 'Imperial Fists / Terra', '帝国之拳 / 泰拉', '■', '#0f172a', 'marines', 'terra'),
  'crimson-fists': makeEntry('crimson-fists', 'Crimson Fists', '猩红之拳', '◈', '#ffffff', 'marines', 'loyalist'),
  'white-scars': makeEntry('white-scars', 'White Scars', '白色疤痕', '⚡', '#0f172a', 'marines', 'loyalist'),
  'raven-guard': makeEntry('raven-guard', 'Raven Guard', '暗鸦守卫', '△', '#ffffff', 'marines', 'loyalist'),
  salamanders: makeEntry('salamanders', 'Salamanders', '火蜥蜴', '⬢', '#ffffff', 'marines', 'loyalist'),
  'iron-hands': makeEntry('iron-hands', 'Iron Hands', '钢铁之手', '□', '#ffffff', 'marines', 'loyalist'),
  'soul-drinkers': makeEntry('soul-drinkers', 'Soul Drinkers', '饮魂者', '◇', '#ffffff', 'marines', 'loyalist'),
  'emperors-spears': makeEntry('emperors-spears', "Emperor's Spears", '帝皇之矛', '↑', '#0f172a', 'marines', 'loyalist'),
  'custodes-terra': makeEntry('custodes-terra', 'Custodes / Terra', '禁军 / 泰拉', '♛', '#0f172a', 'imperium', 'terra'),
  inquisition: makeEntry('inquisition', 'Inquisition', '审判庭', '◉', '#ffffff', 'imperium', 'terra'),
  'astra-militarum': makeEntry('astra-militarum', 'Astra Militarum', '星界军', '▬', '#0f172a', 'imperium', 'terra'),
  'imperial-navy': makeEntry('imperial-navy', 'Imperial Navy', '帝国海军', '▸', '#ffffff', 'imperium', 'terra'),
  'adeptus-mechanicus': makeEntry('adeptus-mechanicus', 'Mechanicus', '机械教', '⚙', '#ffffff', 'imperium', 'terra'),
  'adepta-sororitas': makeEntry('adepta-sororitas', 'Sisters of Battle', '战斗修女', '✦', '#ffffff', 'imperium', 'terra'),
  'imperial-knights': makeEntry('imperial-knights', 'Imperial Knights', '帝国骑士', '⛨', '#ffffff', 'imperium', 'terra'),
  'grey-knights': makeEntry('grey-knights', 'Grey Knights', '灰骑士', '✠', '#ffffff', 'imperium', 'terra'),
  deathwatch: makeEntry('deathwatch', 'Deathwatch', '死亡守望', '◩', '#ffffff', 'imperium', 'terra'),
  'black-legion': makeEntry('black-legion', 'Black Legion', '黑色军团', '✹', '#ffffff', 'chaos', 'traitor'),
  'sons-of-horus': makeEntry('sons-of-horus', 'Sons of Horus', '荷鲁斯之子', '◉', '#0f172a', 'chaos', 'traitor'),
  'night-lords': makeEntry('night-lords', 'Night Lords', '午夜领主', '▾', '#ffffff', 'chaos', 'traitor'),
  'iron-warriors': makeEntry('iron-warriors', 'Iron Warriors', '钢铁勇士', '▤', '#ffffff', 'chaos', 'traitor'),
  'world-eaters': makeEntry('world-eaters', 'World Eaters', '吞世者', '⚔', '#ffffff', 'chaos', 'traitor'),
  'death-guard': makeEntry('death-guard', 'Death Guard', '死亡守卫', '✿', '#0f172a', 'chaos', 'traitor'),
  'thousand-sons': makeEntry('thousand-sons', 'Thousand Sons', '千子', '⟁', '#ffffff', 'chaos', 'traitor'),
  'emperors-children': makeEntry('emperors-children', "Emperor's Children", '帝皇之子', '✧', '#ffffff', 'chaos', 'traitor'),
  'fabius-bile': makeEntry('fabius-bile', 'Fabius Bile', '法比乌斯·拜尔', '⌬', '#ffffff', 'chaos', 'traitor'),
  'alpha-legion': makeEntry('alpha-legion', 'Alpha Legion', '阿尔法军团', '⬠', '#0f172a', 'chaos', 'traitor'),
  'word-bearers': makeEntry('word-bearers', 'Word Bearers / WE', '怀言者 / 吞世者', '◈', '#ffffff', 'chaos', 'traitor'),
  'red-corsairs': makeEntry('red-corsairs', 'Red Corsairs', '猩红海盗', '☠', '#ffffff', 'chaos', 'traitor'),
  necrons: makeEntry('necrons', 'Necrons', '太空死灵', '⟐', '#0f172a', 'xenos'),
  orks: makeEntry('orks', 'Orks', '欧克蛮人', '◒', '#0f172a', 'xenos'),
  tyranids: makeEntry('tyranids', 'Tyranids', '泰伦虫族', '✺', '#ffffff', 'xenos'),
  aeldari: makeEntry('aeldari', 'Aeldari / Drukhari', '灵族 / 暗黑灵族', '◇', '#0f172a', 'xenos'),
  ynnari: makeEntry('ynnari', 'Ynnari', '死神军', '◐', '#ffffff', 'xenos'),
  drukhari: makeEntry('drukhari', 'Drukhari', '暗黑灵族', '◭', '#ffffff', 'xenos'),
  'tau-empire': makeEntry('tau-empire', "T'au Empire", '钛帝国', '◎', '#ffffff', 'xenos'),
  'genestealer-cults': makeEntry('genestealer-cults', 'Genestealer Cults', '基因窃取者教派', '◬', '#ffffff', 'xenos'),
  'leagues-of-votann': makeEntry('leagues-of-votann', 'Leagues of Votann', '沃坦联盟', '⬣', '#0f172a', 'xenos'),
  default: makeEntry('default', 'Imperium', '人类帝国', '●', '#ffffff', 'imperium', 'terra'),
  'ptrack-terra': makeEntry('ptrack-terra', 'Terra', '泰拉暗流', '♛', '#0f172a', 'imperium', 'terra'),
  'ptrack-nihilus': makeEntry('ptrack-nihilus', 'Nihilus', '暗黑帝国', '◆', '#ffffff', 'marines', 'loyalist'),
  'ptrack-cawl-bridge': makeEntry('ptrack-cawl-bridge', 'Cawl Bridge', '考尔与瘟疫', '⚙', '#ffffff', 'imperium', 'terra'),
  'ptrack-xenos': makeEntry('ptrack-xenos', 'Xenos', '异形与外域', '⟐', '#0f172a', 'xenos'),
  'camp-imperium': makeEntry('camp-imperium', 'Imperium & Terra', '帝国与泰拉', '♛', '#0f172a', 'imperium'),
  'camp-marines': makeEntry('camp-marines', 'Space Marines', '星际战士', '⬟', '#ffffff', 'marines'),
  'camp-chaos': makeEntry('camp-chaos', 'Chaos', '混沌', '✹', '#ffffff', 'chaos'),
  'camp-xenos': makeEntry('camp-xenos', 'Xenos', '异形', '⟐', '#0f172a', 'xenos'),
  'camp-terra': makeEntry('camp-terra', 'Terra & Custodes', '泰拉与禁军', '♛', '#0f172a', 'imperium', 'terra'),
  'camp-loyalist': makeEntry('camp-loyalist', 'Loyalists', '忠诚派军团', '⬟', '#ffffff', 'marines', 'loyalist'),
  'camp-traitor': makeEntry('camp-traitor', 'Horus & Traitors', '荷鲁斯与叛军', '✹', '#ffffff', 'chaos', 'traitor')
};

export const FACTION_ALIASES: Record<string, string> = {
  custodes: 'custodes-terra',
  emperor: 'custodes-terra',
  guard: 'astra-militarum',
  mechanicus: 'adeptus-mechanicus',
  sisters: 'adepta-sororitas',
  templars: 'black-templars',
  tau: 'tau-empire',
  votann: 'leagues-of-votann',
  navy: 'imperial-navy',
  spears: 'emperors-spears',
  fists: 'imperial-fists',
  wolves: 'space-wolves',
  tsons: 'thousand-sons',
  horus: 'sons-of-horus',
  ec: 'emperors-children',
  traitors: 'word-bearers',
  chaos: 'black-legion',
  'sororitas': 'adepta-sororitas'
};

export function resolveFactionSlug(rawKey?: string | null): string {
  if (!rawKey) return 'default';
  const k = String(rawKey).trim().toLowerCase();
  if (FACTION_TOKENS[k]) return k;
  if (FACTION_ALIASES[k]) return FACTION_ALIASES[k];
  if (/custodes|high lords|sisters of silence|the emperor|^terra$|remembrancers|thunder warriors/.test(k)) return 'custodes-terra';
  if (/inquisition/.test(k)) return 'inquisition';
  if (/death guard|nurgle/.test(k)) return 'death-guard';
  if (/imperial navy/.test(k)) return 'imperial-navy';
  if (/blood angels|flesh tearers/.test(k)) return 'blood-angels';
  if (/black templars/.test(k)) return 'black-templars';
  if (/dark angels|fallen/.test(k)) return 'dark-angels';
  if (/space wolves/.test(k)) return 'space-wolves';
  if (/imperial fists/.test(k)) return 'imperial-fists';
  if (/crimson fists/.test(k)) return 'crimson-fists';
  if (/white scars/.test(k)) return 'white-scars';
  if (/raven guard/.test(k)) return 'raven-guard';
  if (/salamanders/.test(k)) return 'salamanders';
  if (/iron hands/.test(k)) return 'iron-hands';
  if (/soul drinkers/.test(k)) return 'soul-drinkers';
  if (/ultramarines|primaris marines/.test(k)) return 'ultramarines';
  if (/mechanicus|mechanicum|collegia titanica/.test(k)) return 'adeptus-mechanicus';
  if (/emperor's spears/.test(k)) return 'emperors-spears';
  if (/grey knights/.test(k)) return 'grey-knights';
  if (/deathwatch/.test(k)) return 'deathwatch';
  if (/imperial knights/.test(k)) return 'imperial-knights';
  if (/necron/.test(k)) return 'necrons';
  if (/tyranid/.test(k)) return 'tyranids';
  if (/genestealer/.test(k)) return 'genestealer-cults';
  if (/drukhari/.test(k)) return 'drukhari';
  if (/ynnari/.test(k)) return 'ynnari';
  if (/aeldari|harlequin/.test(k)) return 'aeldari';
  if (/\bork/.test(k)) return 'orks';
  if (/t'au|\btau\b/.test(k)) return 'tau-empire';
  if (/votann/.test(k)) return 'leagues-of-votann';
  if (/sororitas|sisters of battle|ecclesiarchy/.test(k)) return 'adepta-sororitas';
  if (/tzeentch/.test(k)) return 'thousand-sons';
  if (/khorne/.test(k)) return 'world-eaters';
  if (/slaanesh/.test(k)) return 'emperors-children';
  if (/titan legions|dark mechanicum/.test(k)) return 'adeptus-mechanicus';
  if (/astra militarum|cadian|krieg|tanith|valhallan|imperial guard|steel legion|commissariat|imperial army|macharius/.test(k)) return 'astra-militarum';
  if (/night lords/.test(k)) return 'night-lords';
  if (/thousand sons/.test(k)) return 'thousand-sons';
  if (/world eaters/.test(k)) return 'world-eaters';
  if (/emperor's children/.test(k)) return 'emperors-children';
  if (/alpha legion/.test(k)) return 'alpha-legion';
  if (/word bearers/.test(k)) return 'word-bearers';
  if (/red corsairs/.test(k)) return 'red-corsairs';
  if (/iron warriors/.test(k)) return 'iron-warriors';
  if (/sons of horus|luna wolves/.test(k)) return 'sons-of-horus';
  if (/fabius bile/.test(k)) return 'fabius-bile';
  if (/black legion|chaos/.test(k)) return 'black-legion';
  return 'default';
}

export function getFactionToken(rawKey?: string | null): FactionTokenMeta {
  const slug = resolveFactionSlug(rawKey);
  return FACTION_TOKENS[slug] || FACTION_TOKENS.default;
}

const GENERIC_FACTION_LABELS: Record<string, string> = {
  chaos: 'camp-chaos',
  'chaos cults': 'camp-chaos',
  'chaos space marines': 'camp-chaos',
  daemons: 'camp-chaos',
  'traitor legions': 'camp-chaos',
  'blood pact': 'camp-chaos',
  'sons of sek': 'camp-chaos',
  imperium: 'camp-imperium',
  'rogue traders': 'camp-imperium',
  'adeptus arbites': 'camp-imperium',
  'varangantua enforcers': 'camp-imperium',
  'varangantua probators': 'camp-imperium',
  enforcers: 'camp-imperium',
  'officio assassinorum': 'camp-imperium',
  'callidus assassins': 'camp-imperium',
  'navigator house belisarius': 'camp-imperium',
  'adeptus astra telepathica': 'camp-imperium',
  'living saint sabbat': 'camp-imperium',
  pdf: 'camp-imperium',
  'space marines': 'camp-marines',
  'space marines (multiple chapters)': 'camp-marines',
  xenos: 'camp-xenos'
};

/**
 * Resolves a book's `factions` list into unique, ordered faction tokens (same glyph/colour
 * tokens used by Start Here). Specific factions win over generic labels (Chaos, Imperium, ...).
 */
export function getBookFactionTokens(factions?: string[] | null, max = 3): { tokens: FactionTokenMeta[]; extra: number } {
  const specific: FactionTokenMeta[] = [];
  const generic: FactionTokenMeta[] = [];
  const seen = new Set<string>();
  (factions || []).forEach((raw) => {
    const key = String(raw || '').trim().toLowerCase();
    if (!key) return;
    const gSlug = GENERIC_FACTION_LABELS[key];
    const slug = gSlug || resolveFactionSlug(key);
    if (slug === 'default' || seen.has(slug)) return;
    seen.add(slug);
    (gSlug ? generic : specific).push(FACTION_TOKENS[slug]);
  });
  const all = specific.length ? specific : generic;
  if (!all.length) return { tokens: [FACTION_TOKENS.default], extra: 0 };
  return { tokens: all.slice(0, max), extra: Math.max(0, all.length - max) };
}

export type FactionPillar = 'imperium' | 'chaos' | 'xenos';
export const FACTION_PILLARS: FactionPillar[] = ['imperium', 'chaos', 'xenos'];

/** The big three pillars: Space Marines (loyalist chapters) roll up under Imperium. */
export function getFactionPillar(meta: FactionTokenMeta): FactionPillar {
  return meta.camp === 'chaos' ? 'chaos' : meta.camp === 'xenos' ? 'xenos' : 'imperium';
}

export function getFactionColorVar(rawKey?: string | null): string {
  return getFactionToken(rawKey).base;
}

export function getFactionGlyph(rawKey?: string | null): string {
  return getFactionToken(rawKey).glyph;
}

export function getFactionDataAttr(rawKey?: string | null): string {
  return `data-faction="${getFactionToken(rawKey).slug}"`;
}
