export type IpEraId = 'era1' | 'era2' | 'era3' | 'era4';
export type FlywheelStageId = 'stage1' | 'stage2' | 'stage3' | 'stage4';
export type EditionStatus = 'RELEASED' | 'CONFIRMED';

export interface IpLeaderAuthor {
  name: string;
  role: string;
  works?: string;
}

export interface IpEra {
  id: IpEraId;
  numeral: string;
  shortTitle: string;
  title: string;
  years: string;
  phaseTag: string;
  keyDriversSummary: string;
  drivers: IpLeaderAuthor[];
  approachSummary: string;
  narrativePillars: string[];
  canonPosture: string;
  accentToken: 'muted' | 'chart-2' | 'warning' | 'primary';
}

export interface FlywheelNode {
  id: FlywheelStageId;
  stageNumber: 1 | 2 | 3 | 4;
  shortTitle: string;
  title: string;
  horizon: string;
  summary: string;
  whyItExists: string;
  outputs: string[];
  feedsIntoLabel: string;
}

export interface EditionTrackerEntry {
  id: string;
  faction: string;
  factionSlug: string;
  status: EditionStatus;
  releaseDate: string;
  keyNotes: string;
  detachments?: number;
}

export interface SettingComparison {
  id: '30k' | '40k';
  label: string;
  eraTag: string;
  summary: string;
  role: string;
  factionSlug: string;
}

export interface NarrativeFrontHighlight {
  editionLabel: string;
  title: string;
  operation: string;
  summary: string;
  combatants: { name: string; factionSlug: string }[];
}

export interface FlywheelForecastRow {
  id: string;
  edition: string;
  tabletopYears: string;
  campaignFocus: string;
  statusLabel: string;
  progressPct: number;
  novelWindow: string;
  stageIds: FlywheelStageId[];
  flywheelRead: string;
  isPrediction: boolean;
}

export interface HeresyPacingRow {
  id: string;
  edition: string;
  years: string;
  tabletopFront: string;
  novelStatusLabel: string;
  novelStatusKey: 'complete' | 'active' | 'bridge';
  windowLabel: string;
  isForecast: boolean;
  progressPct: number;
  novelWaveSummary: string;
  lagNote: string;
  anchorBookIds: string[];
  stageIds: FlywheelStageId[];
  spoilerSensitive?: boolean;
}

export interface HeresyPhaseCard {
  id: string;
  step: string;
  title: string;
  years: string;
  statusLabel: string;
  isComplete: boolean;
  summary: string;
  spoilerText?: string;
  anchorBookIds: string[];
}

export interface IpDirectionPayload {
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    quote: string;
    quoteSource: string;
  };
  comparisons: SettingComparison[];
  eras: IpEra[];
  flywheelNodes: FlywheelNode[];
  forecastBadge: string;
  forecastNote: string;
  flywheelForecasts: FlywheelForecastRow[];
  heresyPhases: HeresyPhaseCard[];
  heresyPacingNote: string;
  heresyPacingRows: HeresyPacingRow[];
  trackerAsOf: string;
  trackerBadge: string;
  trackerNote: string;
  trackerEntries: EditionTrackerEntry[];
  currentFront: NarrativeFrontHighlight;
}

export const IP_DIRECTION_DATA: IpDirectionPayload = {
  hero: {
    kicker: 'PRODUCTION ARCHITECTURE // NOTTINGHAM → BLACK LIBRARY',
    title: 'IP & Lore Direction',
    subtitle:
      'How Warhammer 40,000 and 30,000 actually get made—from Nottingham plastic molds to Black Library novels.',
    quote:
      'We make the best fantasy miniatures in the world, to engage and inspire our customers, and to sell our products globally at a profit. We intend to do this forever.',
    quoteSource: 'Games Workshop Group PLC Business Model',
  },
  comparisons: [
    {
      id: '30k',
      label: '30K (Horus Heresy / The Scouring)',
      eraTag: 'M30–M31 · FIXED HISTORY',
      summary: 'Mythic tragedy & fixed history. Built for retention and world-building depth.',
      role: 'Character-driven historical canon anchoring long-term veteran engagement.',
      factionSlug: 'sons-of-horus',
    },
    {
      id: '40k',
      label: '40K (Era Indomitus)',
      eraTag: 'M42 · LIVING SANDBOX',
      summary: 'Living commercial sandbox. Built for perpetual equilibrium so every faction has a reason to fight.',
      role: 'Ongoing flagship setting engineered to accommodate new plastic ranges and war zones.',
      factionSlug: 'ultramarines',
    },
  ],
  eras: [
    {
      id: 'era1',
      numeral: 'I',
      shortTitle: 'Rogue Trader',
      title: 'Era 1: Rogue Trader & Sandbox',
      years: '1987–1997',
      phaseTag: 'Pre-Black Library Sandbox',
      keyDriversSummary: 'Rick Priestley, Bryan Ansell, early GW Books / Boxtree (Ian Watson).',
      drivers: [
        { name: 'Rick Priestley', role: 'Lead Game Designer & Setting Architect' },
        { name: 'Bryan Ansell', role: 'Games Workshop Managing Director & Co-Creator' },
        { name: 'Ian Watson', role: 'Early Fiction Pioneer (GW Books / Boxtree)', works: 'Inquisition War' },
      ],
      approachSummary:
        'Punk-satire, weird sci-fi, zero strict canon; loose canvas for tabletop RPG-style skirmishes.',
      narrativePillars: [
        'Satirical, anarchic tone blending British sci-fi comics and grim humor.',
        'Conflicting myths treated as folklore rather than centralized continuity.',
        'Factions served primarily as open-ended backdrops for scenario play.',
      ],
      canonPosture: 'Loose / Unpoliced',
      accentToken: 'muted',
    },
    {
      id: 'era2',
      numeral: 'II',
      shortTitle: 'BL Founding',
      title: 'Era 2: Black Library Founding',
      years: '1997–2005',
      phaseTag: 'Literary Year Zero',
      keyDriversSummary: "Marc Gascoigne (Inferno!), Dan Abnett (Gaunt's Ghosts, Eisenhorn), Graham McNeill.",
      drivers: [
        { name: 'Marc Gascoigne', role: 'Black Library Founding Publisher & Editor', works: 'Inferno!' },
        { name: 'Dan Abnett', role: 'Cornerstone Author', works: "Gaunt's Ghosts, Eisenhorn" },
        { name: 'Graham McNeill', role: 'Core Series Author', works: 'Ultramarines, Storm of Iron' },
      ],
      approachSummary:
        'Grounded military sci-fi and noir. Human-scale stories (Imperial Guard, Inquisition) with Space Marines as distant myths.',
      narrativePillars: [
        'Dedicated fiction imprint transformed hobby blurbs into sustained novel series.',
        'Focus on ordinary mortals, detectives, and frontline regiments to build relatability.',
        'Space Marines appeared sparingly as terrifying, almost legendary shock troops.',
      ],
      canonPosture: 'Series-Driven Continuity',
      accentToken: 'chart-2',
    },
    {
      id: 'era3',
      numeral: 'III',
      shortTitle: 'Horus Heresy',
      title: 'Era 3: Horus Heresy Expansion',
      years: '2006–2016',
      phaseTag: 'The Continuity Era',
      keyDriversSummary: 'Alan Merrett (Head of IP), Dan Abnett, Aaron Dembski-Bowden, Chris Wraight, John French.',
      drivers: [
        { name: 'Alan Merrett', role: 'Head of IP — Primary Continuity Gatekeeper' },
        { name: 'Dan Abnett', role: 'Founding Heresy Architect', works: 'Horus Rising, Know No Fear' },
        { name: 'Aaron Dembski-Bowden', role: 'Character & Traitor Architect', works: 'The First Heretic, Betrayer' },
        { name: 'Chris Wraight', role: 'Imperial & Legion Specialist', works: 'Scars, The Path of Heaven' },
        { name: 'John French', role: 'Espionage & Siege Architect', works: 'Praetorian of Dorn, Ahriman' },
      ],
      approachSummary:
        'Mythologizing background blurbs into character-driven epics. Alan Merrett serves as primary gatekeeper of IP continuity.',
      narrativePillars: [
        'Elevated 30K paragraphs into a multi-author serialized epic spanning dozens of volumes.',
        'Deep psychological focus on Primarchs and Legion cultures across fixed historical beats.',
        'Strict editorial coordination kept dozens of intersecting storylines aligned.',
      ],
      canonPosture: 'Gatekept Mythic Canon',
      accentToken: 'warning',
    },
    {
      id: 'era4',
      numeral: 'IV',
      shortTitle: 'Era Indomitus',
      title: 'Era 4: Great Rift & Era Indomitus',
      years: '2017–Present',
      phaseTag: 'Coordinated Multimedia Era',
      keyDriversSummary:
        "Warhammer Design Studio IP Team (visual direction under Jes Goodwin) + BL Senior Stable (Abnett, ADB, Guy Haley, Mike Brooks) under CEO Kevin Rountree's strategic era.",
      drivers: [
        { name: 'Kevin Rountree', role: 'CEO — Strategic IP & Plastic-First Growth Era' },
        { name: 'Jes Goodwin', role: 'Visual Direction & Miniature Design Leadership (Design Studio)' },
        { name: 'Design Studio IP Team', role: 'Centralized Timeline & Visual Continuity Control' },
        { name: 'BL Senior Stable', role: 'Flagship Narrative Leads', works: 'Abnett, ADB, Guy Haley, Mike Brooks' },
      ],
      approachSummary:
        'Clock moved forward to M42; centralized timeline control (e.g., Dark Imperium 2021 revision from ~112 years to ~12 years post-Rift) and coordinated multimedia releases.',
      narrativePillars: [
        'Fractured the status quo via the Great Rift while keeping every faction playable.',
        'Active retroactive harmonization (such as Dark Imperium moving from ~112 to ~12 years post-Rift).',
        'Simultaneous alignment across plastic launches, codexes, novels, and global licensing.',
      ],
      canonPosture: 'Centralized Living IP',
      accentToken: 'primary',
    },
  ],
  flywheelNodes: [
    {
      id: 'stage1',
      stageNumber: 1,
      shortTitle: 'Concept & Minis',
      title: 'Stage 1: Concept & Miniatures',
      horizon: 'Year 0',
      summary: 'Sculpting and plastic range refreshes dictate the roadmap 18–36 months ahead.',
      whyItExists:
        'Injection-molded plastic tooling requires heavy upfront capital and long manufacturing lead times. Physical kit schedules therefore become the true master clock that downstream rules, fiction, and licensing align around.',
      outputs: ['Steel mold tooling', 'Range refreshes & Primarch kits', '18–36 month release slate'],
      feedsIntoLabel: 'Drives Codex & Edition Design →',
    },
    {
      id: 'stage2',
      stageNumber: 2,
      shortTitle: 'Codex & Rules',
      title: 'Stage 2: Codex & Rules',
      horizon: 'Year 2',
      summary:
        'Edition refreshes (e.g., 11th Edition Armageddon launch box) codify datasheets and new war zones around those kits.',
      whyItExists:
        'Rules translate newly sculpted miniatures into playable tabletop armies and anchor them inside an active galactic war zone. Launch boxes and codexes establish the faction roster and battlefield framing for the cycle.',
      outputs: ['Launch box war zones', 'Faction codexes & detachments', 'Updated datasheets'],
      feedsIntoLabel: 'Sets Stakes for Fiction Tie-Ins →',
    },
    {
      id: 'stage3',
      stageNumber: 3,
      shortTitle: 'BL Tie-In',
      title: 'Stage 3: Black Library Tie-In',
      horizon: 'Year 2–3',
      summary:
        'Novels and campaign books flesh out the characters and stakes for the newly released models.',
      whyItExists:
        'Fiction converts plastic sprues into emotional investment. By giving new named characters, chapters, and war zones memorable POVs and tragedies, Black Library turns casual collectors into long-term lore fans.',
      outputs: ['Flagship novels & trilogies', 'Campaign supplements', 'Official audiobooks'],
      feedsIntoLabel: 'Feeds Global Transmedia IP →',
    },
    {
      id: 'stage4',
      stageNumber: 4,
      shortTitle: 'Transmedia IP',
      title: 'Stage 4: Transmedia & Mainstream IP',
      horizon: 'Evergreen Loop',
      summary:
        'Video games, Warhammer+, and licensing extend the mature IP globally—feeding new players back into Stage 1.',
      whyItExists:
        'External licensing and screen media scale reach far beyond physical hobby stores at high margin. New fans discovered through games or animation eventually enter tabletop collecting and fiction—restarting the flywheel.',
      outputs: ['Licensed video games', 'Warhammer+ & animation', 'Global mainstream reach'],
      feedsIntoLabel: '↺ Feeds New Players Back to Stage 1',
    },
  ],
  forecastBadge: 'MODELLED FROM HISTORICAL 3–6 YR LAG — NOT RUMORS',
  forecastNote:
    'Because GW runs a ~3-year tabletop edition cycle while Black Library novels take 3–6+ years to conclude macro arcs, today’s plastic & codex releases act as a leading indicator for tomorrow’s novel waves. Hover or click a Flywheel stage above to highlight matching editions.',
  flywheelForecasts: [
    {
      id: 'fw-ed8',
      edition: '8th Edition',
      tabletopYears: '2017–2020',
      campaignFocus: 'Great Rift, Guilliman, Indomitus & Plague Wars',
      statusLabel: 'Wrapping Up (~90%)',
      progressPct: 90,
      novelWindow: '2017–2025 (Observed)',
      stageIds: ['stage3', 'stage4'],
      flywheelRead: 'Stage 3 closing (~8-yr arc from Dark Imperium to Dawn of Fire finale) → mature Stage 4 IP.',
      isPrediction: false,
    },
    {
      id: 'fw-ed9',
      edition: '9th Edition',
      tabletopYears: '2020–2023',
      campaignFocus: 'Pariah Nexus, Arks of Omen, Vashtorr & The Lion',
      statusLabel: 'In Progress (~55%)',
      progressPct: 55,
      novelWindow: '2023–2027+ (Active Peak)',
      stageIds: ['stage3'],
      flywheelRead: 'Dead center in Stage 3 right now (e.g., The Silent King, Archmagos, Son of the Forest).',
      isPrediction: false,
    },
    {
      id: 'fw-ed10',
      edition: '10th Edition',
      tabletopYears: '2023–2026',
      campaignFocus: 'Fourth Tyrannic War (Leviathan)',
      statusLabel: 'Tie-In Only (~25%)',
      progressPct: 25,
      novelWindow: 'Est. 2026–2029 (Forecast)',
      stageIds: ['stage2', 'stage3'],
      flywheelRead: 'Transitioning from Stage 2 launch tie-ins into the next deep Stage 3 novel wave.',
      isPrediction: true,
    },
    {
      id: 'fw-ed11',
      edition: '11th Edition',
      tabletopYears: '2026–',
      campaignFocus: 'Armageddon (Operation Imperator)',
      statusLabel: 'Awaiting Deep Fiction (~10%)',
      progressPct: 10,
      novelWindow: 'Est. 2029–2032 (Forecast)',
      stageIds: ['stage1', 'stage2'],
      flywheelRead: 'Active Stage 1–2 plastic & codex rollout today; deep M42 novels lag ~3–6 years behind.',
      isPrediction: true,
    },
  ],
  heresyPhases: [
    {
      id: 'hh-crusade',
      step: '01',
      title: 'Unification & Great Crusade',
      years: 'M30 – 004.M31',
      statusLabel: 'COMPLETE',
      isComplete: true,
      summary: 'The Emperor unites Terra, finds the Primarchs, and expands the Imperium before the seeds of rebellion are planted.',
      anchorBookIds: ['valdor', 'horus-rising', 'first-heretic'],
    },
    {
      id: 'hh-heresy',
      step: '02',
      title: 'The Horus Heresy',
      years: '005 – 013.M31',
      statusLabel: 'COMPLETE',
      isComplete: true,
      summary: 'Nine traitor legions rebel across 54 numbered novels, shattering the Imperium and driving Primarchs into Daemonhood or death.',
      anchorBookIds: ['know-no-fear', 'betrayer', 'master-of-mankind', 'the-buried-dagger'],
    },
    {
      id: 'hh-siege',
      step: '03',
      title: 'Siege of Terra',
      years: '014.M31',
      statusLabel: 'COMPLETE',
      isComplete: true,
      summary: 'The apocalyptic 8-arc climax at the Imperial Palace ending the civil war.',
      spoilerText: 'Horus is slain, Sanguinius falls, and the Emperor is entombed upon the failing Golden Throne.',
      anchorBookIds: ['solar-war', 'saturnine', 'echoes-of-eternity', 'end-and-the-death'],
    },
    {
      id: 'hh-scouring',
      step: '04',
      title: 'The Scouring',
      years: '014.M31 – M32',
      statusLabel: 'ACTIVE NOW',
      isComplete: false,
      summary: 'The aftermath bridge into 40K: rebuilding the Imperium, hunting retreating traitors, and explaining how surviving Primarchs disappeared.',
      anchorBookIds: ['era-of-ruin', 'ashes-of-imperium', 'wrath-of-terra'],
    },
  ],
  heresyPacingNote:
    'Unlike 40K (where tabletop editions come first and novels lag 3–6+ years behind), Horus Heresy runs in reverse: Black Library novels led the story from 2006 to 2024, while plastic tabletop editions followed years later to bring those Legion legends into plastic.',
  heresyPacingRows: [
    {
      id: 'hh-ed1',
      edition: 'HH 1.0 · Forge World Era',
      years: '2012–2022',
      tabletopFront: 'Resin Legion kits, Forge World black books (Betrayal–Crusade), Primarch Character Series.',
      novelStatusLabel: 'Core Done',
      novelStatusKey: 'complete',
      windowLabel: '2006–2019 (Observed)',
      isForecast: false,
      progressPct: 100,
      novelWaveSummary: 'All 54 numbered Horus Heresy novels published (2006–2019), establishing every major Legion arc.',
      lagNote: 'Novels led tabletop by ~6–10 years (Horus Rising hit shelves in 2006, 6 years before HH 1.0).',
      anchorBookIds: ['horus-rising', 'first-heretic', 'know-no-fear', 'the-buried-dagger'],
      stageIds: ['stage3', 'stage4'],
    },
    {
      id: 'hh-ed2',
      edition: 'HH 2.0 · Age of Darkness',
      years: '2022–2025',
      tabletopFront: 'Full plastic launch box, plastic MKVI/MKIII infantry, Dreadnoughts, and tank refreshes.',
      novelStatusLabel: 'Siege Done',
      novelStatusKey: 'complete',
      windowLabel: '2019–2024 (Observed)',
      isForecast: false,
      progressPct: 100,
      novelWaveSummary: 'Siege of Terra finished its core run (2019–2024), resolving the Palace siege ahead of plastic waves.',
      lagNote: 'Fiction finished the Siege before GW converted the bulk of the resin line into plastic kits.',
      anchorBookIds: ['solar-war', 'saturnine', 'echoes-of-eternity', 'end-and-the-death'],
      stageIds: ['stage3'],
      spoilerSensitive: true,
    },
    {
      id: 'hh-ed3',
      edition: 'HH 3.0 · Current Tabletop',
      years: '2025–',
      tabletopFront: 'Ongoing plastic range expansion and post-Age of Darkness rules refreshes.',
      novelStatusLabel: 'In Progress',
      novelStatusKey: 'active',
      windowLabel: '2025–2028+ (Active Peak)',
      isForecast: false,
      progressPct: 25,
      novelWaveSummary: 'Epilogue anthology Era of Ruin (2025) and The Scouring series (Ashes of the Imperium, Wrath of Terra) just starting.',
      lagNote: 'First time 30K fiction and plastic tabletop advances run nearly side-by-side.',
      anchorBookIds: ['era-of-ruin', 'ashes-of-imperium', 'wrath-of-terra'],
      stageIds: ['stage1', 'stage2'],
    },
    {
      id: 'hh-xover',
      edition: '30K → 40K Kit Convergence',
      years: '2026+',
      tabletopFront: 'Confirmed 11th Ed Adeptus Custodes (Oct 17, 2026) integrates plastic Horus Heresy kits directly into 40K rules.',
      novelStatusLabel: 'Active Bridge',
      novelStatusKey: 'bridge',
      windowLabel: '2026+ (Ongoing)',
      isForecast: true,
      progressPct: 40,
      novelWaveSummary: '30K lore anchors like Valdor: Birth of the Imperium now directly inform active M42 Custodes & Inquisition mysteries.',
      lagNote: 'Plastic-first convergence: single steel molds now feed both 30K Heresy and 40K armies.',
      anchorBookIds: ['valdor'],
      stageIds: ['stage1', 'stage2', 'stage4'],
    },
  ],
  trackerAsOf: 'As of January 2027',
  trackerBadge: 'CONFIRMED ONLY — NO RUMORS',
  trackerNote: 'All unannounced factions remain on 10th Edition rules until replaced.',
  trackerEntries: [
    {
      id: 'orks',
      faction: 'Orks',
      factionSlug: 'orks',
      status: 'RELEASED',
      releaseDate: 'August / September 2026',
      keyNotes: 'First 11th Edition codex; 15 detachments; updated "riled up" Waaagh! rules.',
      detachments: 15,
    },
    {
      id: 'space-marines',
      faction: 'Space Marines',
      factionSlug: 'camp-marines',
      status: 'RELEASED',
      releaseDate: 'October 3, 2026',
      keyNotes: '232-page tome; replaces Oath of Moment with Combat Doctrines; 15 detachments.',
      detachments: 15,
    },
    {
      id: 'adeptus-custodes',
      faction: 'Adeptus Custodes',
      factionSlug: 'custodes-terra',
      status: 'RELEASED',
      releaseDate: 'October 17, 2026',
      keyNotes:
        "Expanded Martial Ka'tah; 13 detachments; integrates plastic Horus Heresy kits directly into 40K rules.",
      detachments: 13,
    },
    {
      id: 'blood-angels',
      faction: 'Blood Angels',
      factionSlug: 'blood-angels',
      status: 'CONFIRMED',
      releaseDate: 'Spring 2027',
      keyNotes:
        'Announced Nov 5, 2026; includes new Sanguinary High Priest Corbulo model; tied to Armageddon / Operation Imperator.',
    },
    {
      id: 'tau-empire',
      faction: "T'au Empire",
      factionSlug: 'tau-empire',
      status: 'CONFIRMED',
      releaseDate: 'TBA (Announced Dec 31, 2026)',
      keyNotes: '17 detachments, new Army Set, and new battlesuits confirmed; no exact street date yet.',
      detachments: 17,
    },
  ],
  currentFront: {
    editionLabel: 'Current Narrative Front',
    title: '11th Edition: Armageddon',
    operation: 'Operation Imperator',
    summary:
      "Launch box clash between Wazdakka Gutsmek's vanguard, Commissar Yarrick's return, and Imperial defenders.",
    combatants: [
      { name: "Wazdakka Gutsmek's Vanguard", factionSlug: 'orks' },
      { name: "Commissar Yarrick's Return", factionSlug: 'astra-militarum' },
      { name: 'Imperial Defenders', factionSlug: 'blood-angels' },
    ],
  },
};
