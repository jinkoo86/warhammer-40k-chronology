/* Warhammer 40,000 — Major Structural Shifts & State of the Galaxy (M42)
 * Canonical bilingual dataset (EN / 简体中文) loaded by index.html.
 * All jump targets are validated at build time by scratch/validate_schema.js.
 */
window.MAJOR_SHIFTS_DATA = {
  categories: [
    { id: 'all', label: 'All', zhLabel: '全部' },
    { id: 'meta', label: 'Meta Retcons', zhLabel: '版本重构' },
    { id: 'foundations', label: 'Foundations', zhLabel: '宇宙根基' },
    { id: 'indomitus', label: 'Era Indomitus (M42)', zhLabel: '不屈纪元 (M42)' }
  ],
  dominoChain: [
    {
      id: 'dom-hh',
      label: 'Horus Heresy (M31)',
      zhLabel: '荷鲁斯之乱 (M31)',
      targetShiftId: 'horus-heresy-series'
    },
    {
      id: 'dom-cadia',
      label: 'Fall of Cadia & Great Rift (2017)',
      zhLabel: '卡迪亚陨落与大裂隙 (2017)',
      targetShiftId: 'gathering-storm-great-rift'
    },
    {
      id: 'dom-indomitus',
      label: 'Indomitus & Primaris (M42)',
      zhLabel: '不屈远征与原铸 (M42)',
      targetShiftId: 'gathering-storm-great-rift',
      openBridge: true
    },
    {
      id: 'dom-arks',
      label: 'Arks of Omen (2023)',
      zhLabel: '恶兆方舟 (2023)',
      targetShiftId: 'arks-of-omen'
    },
    {
      id: 'dom-fronts',
      label: 'Current Fronts (2023–2026)',
      zhLabel: '当代战线 (2023–2026)',
      targetShiftId: 'fourth-tyrannic-pariah-500-worlds',
      alsoPulseShiftId: 'fourth-war-armageddon'
    }
  ],
  shifts: [
    {
      id: 'ed1-to-ed2-reset',
      order: 1,
      categories: ['meta'],
      realWorldDate: '1993',
      eraLabel: 'Meta Retcon · 1st → 2nd Edition',
      zhEraLabel: '版本重构 · 第一版 → 第二版',
      title: '1st → 2nd Edition Reset',
      zhTitle: '第一版 → 第二版设定定型',
      impactTier: 'Universe Reset',
      zhImpactTier: '宇宙级重构',
      accent: 'var(--warning)',
      summary: "Stripped out Rogue Trader's punk-rock sci-fi quirks, locked in the gothic grimdark tone, codified the 20 Founding Legions, and made the Ultramarines the franchise anchor.",
      zhSummary: '剔除了《行商浪人》时代朋克科幻式的荒诞怪趣，确立了标志性的哥特式“黑暗冷酷”基调，正式编纂二十支初创军团，并确立极限战士为整个系列的门面支柱。',
      twistPills: [
        { en: '20 Legions Codified', zh: '二十军团正式编纂' },
        { en: 'Grimdark Tone Locked', zh: '黑暗冷酷基调定型' }
      ],
      before: 'Eccentric space-opera RPG sandbox with half-Eldar Marines, humorous punk-rock satire, and loosely sketched factions.',
      zhBefore: '充满奇趣的太空歌剧桌面角色扮演沙盒：存在半灵族星际战士、浓郁的朋克讽刺风格与松散的阵营设定。',
      after: 'Codified grimdark universe anchored by the 20 Founding Legions, strict Imperial gothic aesthetic, and Ultramarines as flagship poster chapter.',
      zhAfter: '以二十初创军团、肃穆哥特帝国美学为核心的黑暗冷酷宇宙正式定型，极限战士成为旗舰招牌战团。',
      figures: [
        { en: 'Games Workshop (Rick Priestley & Andy Chambers)', zh: 'GW 主创团队（里克·普里斯特利 & 安迪·钱伯斯）' },
        { en: 'Ultramarines', zh: '极限战士' },
        { en: '20 Founding Legions', zh: '二十初创军团' },
        { en: 'Imperium of Man', zh: '人类帝国' }
      ],
      bridge: {
        shortcut: {
          label: 'Nightbringer',
          zhLabel: '拥夜者',
          note: 'Classic 2nd/3rd-era Ultramarines entry point',
          zhNote: '经典极限战士代表作入门单本',
          jump: { view: 'graph', book: 'nightbringer' }
        },
        coreArc: {
          label: 'Ultramarines Arc',
          zhLabel: '极限战士核心路线',
          note: 'Flagship XIII Legion from Calth to M42',
          zhNote: '第十三军团从考斯到 M42 的核心脉络',
          jump: { view: 'graph', faction: 'ultramarines' }
        },
        fullEra: {
          label: 'Era 4 Classics Table',
          zhLabel: 'M41中期经典数据表',
          note: 'Browse classic Mid-M41 Age of the Imperium works',
          zhNote: '浏览经典 M41 中期帝国时代书目',
          jump: { view: 'table', era: 'era4' }
        }
      },
      jumps: [
        { label: 'Jump to Books', zhLabel: '查看极限战士书目', view: 'graph', faction: 'ultramarines' },
        { label: 'Era 4 Table', zhLabel: 'M41中期书表', view: 'table', era: 'era4' }
      ]
    },
    {
      id: 'horus-heresy-series',
      order: 2,
      categories: ['meta', 'foundations'],
      realWorldDate: '2006–2024',
      eraLabel: 'M30–M31 · Mythic → Historical',
      zhEraLabel: 'M30–M31 · 神话 → 史诗正史',
      title: 'The Horus Heresy Novel Series',
      zhTitle: '《荷鲁斯之乱》长篇史诗系列',
      impactTier: 'Foundation Shift',
      zhImpactTier: '根基重塑',
      accent: 'var(--chart-4)',
      summary: 'Transformed a few paragraphs of vague M31 myth into a 60+ book historical civil war culminating in The End and the Death, turning the Primarchs into fully realized characters and setting up their M42 returns.',
      zhSummary: '将过去仅有寥寥数段的模糊 M31 远古神话，扩写为逾 60 部巨著、以《终焉与死亡》收官的宏大内战正史，将各位基因原体塑造成血肉丰满的核心人物，并为他们在 M42 的回归埋下伏笔。',
      twistPills: [
        { en: 'Primarchs Fully Dramatized', zh: '基因原体全面立传' },
        { en: 'Siege of Terra Completed', zh: '泰拉围城战史诗收官' }
      ],
      before: 'Distant legendary backstory summarized in codex sidebars with mythic, largely unknowable Primarchs.',
      zhBefore: '仅存于规则书边栏中的遥远传说，基因原体如同遥不可及的神话剪影。',
      after: 'Fully dramatized 60+ book historical saga with fleshed-out Primarch rivalries directly fueling modern M42 plotlines.',
      zhAfter: '逾六十部完整演绎的史诗正史，原体间的恩怨与性格细节直接驱动现代 M42 剧情走向。',
      figures: [
        { en: 'Horus Lupercal', zh: '荷鲁斯·卢佩卡尔' },
        { en: 'The Emperor', zh: '人类帝皇' },
        { en: 'Sanguinius', zh: '圣吉列斯' },
        { en: '18 Space Marine Legions', zh: '十八支星际战士军团' },
        { en: 'Black Library', zh: '黑图书馆' }
      ],
      bridge: {
        shortcut: {
          label: 'Horus Rising',
          zhLabel: '荷鲁斯崛起',
          note: 'Book #1 — best single entry to the 30k tragedy',
          zhNote: '第 1 部——体验 30K 悲剧的最佳起点',
          jump: { view: 'graph', book: 'horus-rising' }
        },
        coreArc: {
          label: 'Heresy Essential Spine',
          zhLabel: '荷鲁斯之乱精华主线',
          note: '10 highest-impact milestones to The End and the Death',
          zhNote: '浓缩至《终焉与死亡》的 10 部核心里程碑',
          jump: { view: 'graph', path: 'abnett-heresy-arc' }
        },
        fullEra: {
          label: 'Full Era 2 (M31)',
          zhLabel: '完整 M31 大叛乱纪元',
          note: 'Filter the graph to all Horus Heresy & Siege works',
          zhNote: '将编年史图谱筛选至 M31 荷鲁斯之乱与泰拉围城战',
          jump: { view: 'graph', era: 'era2' }
        },
        mapJump: {
          label: 'View M31 Terra on Map',
          zhLabel: '星图查看 M31 泰拉',
          jump: { view: 'map', world: 'terra', mapEra: 'era2' }
        }
      },
      jumps: [
        { label: 'Jump to Books', zhLabel: '直达终焉与死亡', view: 'graph', book: 'end-and-the-death' },
        { label: 'View on Map', zhLabel: '星图查看泰拉', view: 'map', world: 'terra', mapEra: 'era2' }
      ]
    },
    {
      id: 'necron-5th-ed-retcon',
      order: 3,
      categories: ['meta', 'foundations'],
      realWorldDate: '2011',
      eraLabel: 'M41 / Ancient · Oldcrons → Newcrons',
      zhEraLabel: 'M41 / 远古 · 旧死灵 → 新死灵',
      title: '5th Edition Necron Retcon',
      zhTitle: '第五版太空死灵设定重构',
      impactTier: 'Faction Overhaul',
      zhImpactTier: '阵营彻底重构',
      accent: 'var(--chart-3)',
      summary: "Rebuilt Necrons from silent C'tan-controlled terminators (\"Oldcrons\") into proud, fractured dynasties (\"Newcrons\") with memorable characters like Trazyn the Infinite and Szarekh the Silent King who shattered and enslaved their own star gods.",
      zhSummary: '将太空死灵从沉默无言、受星神奴役的终结者式杀戮机器（“旧死灵”），重塑为骄傲而分裂的远古王朝（“新死灵”），诞生了“无尽者”塔拉辛与寂静王萨雷赫等亲手击碎并奴役星神的经典角色。',
      twistPills: [
        { en: "C'tan Shattered Into Shards", zh: '星神反被击碎奴役' },
        { en: 'Dynastic Personalities Born', zh: '个性鲜明的死灵王朝诞生' }
      ],
      before: "Mindless, voiceless skeletal terminators enslaved to living C'tan star gods (\"Oldcrons\").",
      zhBefore: '毫无意识与台词、沦为活体星神爪牙的骷髅终结者大军（“旧死灵”）。',
      after: "Fractured aristocratic tomb dynasties with distinct personalities who shattered the C'tan into enslaved shards (\"Newcrons\").",
      zhAfter: '个性鲜明、彼此角力的远古金属贵族王朝，反噬并将星神击碎为受奴役的碎片（“新死灵”）。',
      figures: [
        { en: 'Szarekh (The Silent King)', zh: '寂静王萨雷赫' },
        { en: 'Trazyn the Infinite', zh: '“无尽者”塔拉辛' },
        { en: 'Orikan the Diviner', zh: '“占星者”奥里坎' },
        { en: 'Necron Dynasties', zh: '太空死灵各王朝' },
        { en: "C'tan Shards", zh: '星神碎片' }
      ],
      bridge: {
        shortcut: {
          label: 'The Infinite and the Divine',
          zhLabel: '无尽与神圣',
          note: 'The definitive Newcron masterpiece (Trazyn vs. Orikan)',
          zhNote: '展现“新死灵”魅力的公认神作（塔拉辛与奥里坎）',
          jump: { view: 'graph', book: 'infinite-and-divine' }
        },
        coreArc: {
          label: 'Necrons Faction Arc',
          zhLabel: '太空死灵核心路线',
          note: 'Trazyn, Twice-Dead King & Silent King works',
          zhNote: '涵盖塔拉辛、《两次死去的王》与寂静王书目',
          jump: { view: 'graph', faction: 'necrons' }
        },
        fullEra: {
          label: 'Late-M41 Table',
          zhLabel: 'M41晚期书目表',
          note: 'Explore late-M41 xenos & awakening tomb worlds',
          zhNote: '浏览 M41 晚期异形与苏醒墓穴世界书目',
          jump: { view: 'table', era: 'era5' }
        },
        mapJump: {
          label: 'View Pariah Nexus on Map',
          zhLabel: '星图查看静滞星域',
          jump: { view: 'map', world: 'pariah-nexus' }
        }
      },
      jumps: [
        { label: 'Jump to Books', zhLabel: '查看太空死灵书目', view: 'graph', faction: 'necrons' },
        { label: 'View on Map', zhLabel: '星图查看静滞星域', view: 'map', world: 'pariah-nexus' }
      ]
    },
    {
      id: 'gathering-storm-great-rift',
      order: 4,
      categories: ['indomitus'],
      realWorldDate: '2017',
      eraLabel: '999.M41 → M42',
      zhEraLabel: '999.M41 → M42',
      title: 'Gathering Storm & The Great Rift',
      zhTitle: '风暴汇聚与恐惧大裂隙',
      impactTier: 'Universe Reset',
      zhImpactTier: '宇宙级重构',
      accent: 'var(--chart-6)',
      summary: 'Broke the 30-year 999.M41 stalemate. Abaddon destroyed Cadia, the Cicatrix Maledictum split the galaxy into Imperium Sanctus and Imperium Nihilus, the Ynnari emerged, and Roboute Guilliman returned with the Primaris Marines and the Indomitus Crusade.',
      zhSummary: '打破了长达三十年的 999.M41 时间冻结僵局。阿巴顿摧毁卡迪亚，恐惧大裂隙将银河劈为神圣帝国与暗黑帝国，死神军崛起，罗伯特·基里曼携原铸星际战士与不屈远征重返银河。',
      twistPills: [
        { en: 'Cadia Destroyed', zh: '卡迪亚彻底毁灭' },
        { en: 'Guilliman & Primaris Return', zh: '基里曼苏醒与原铸登场' }
      ],
      before: 'Frozen at two minutes to midnight (999.M41), Cadia standing, Firstborn Marines only, no active loyalist Primarchs.',
      zhBefore: '时间永远停在 999.M41 午夜前两分钟：卡迪亚巍然屹立，仅有初生代星际战士，无一忠诚原体苏醒。',
      after: 'Galaxy cleaved in two by the Great Rift, Cadia shattered, Ynnari awakened, Guilliman leading Primaris reinforcements across Era Indomitus.',
      zhAfter: '大裂隙横贯银河、卡迪亚陨落、死神军现世，基里曼统率原铸大军横跨不屈纪元力挽狂澜。',
      figures: [
        { en: 'Abaddon the Despoiler', zh: '“掠夺者”阿巴顿' },
        { en: 'Roboute Guilliman', zh: '罗伯特·基里曼' },
        { en: 'Yvraine & Ynnari', zh: '伊芙蕾妮与死神军' },
        { en: 'Belisarius Cawl', zh: '贝利撒留·考尔' },
        { en: 'Primaris Space Marines', zh: '原铸星际战士' }
      ],
      bridge: {
        shortcut: {
          label: 'The Fall of Cadia',
          zhLabel: '卡迪亚之陨',
          note: 'Complete novelization of the 13th Black Crusade climax',
          zhNote: '第十三次黑色远征与卡迪亚陷落的完整长篇',
          jump: { view: 'graph', book: 'fall-of-cadia' }
        },
        coreArc: {
          label: 'Era Indomitus Storyline',
          zhLabel: '现代 40K / 不屈纪元主线',
          note: '9-book spine from Cadia & Terra through Plague Wars',
          zhNote: '从卡迪亚与泰拉直抵瘟疫战争的 9 部现代主线',
          jump: { view: 'graph', path: 'haley-m42-arc' }
        },
        fullEra: {
          label: 'Full Era 6 (Early M42)',
          zhLabel: '完整第六纪元（不屈纪元）',
          note: 'Filter the graph to all Era Indomitus & Dawn of Fire works',
          zhNote: '将图谱筛选至全部不屈纪元与火炬黎明书目',
          jump: { view: 'graph', era: 'era6' }
        },
        mapJump: {
          label: 'View Cadia Gate on Map',
          zhLabel: '星图查看卡迪亚之门',
          jump: { view: 'map', world: 'cadia', mapEra: 'era6' }
        }
      },
      jumps: [
        { label: 'Jump to Books', zhLabel: '查看不屈纪元书目', view: 'graph', era: 'era6' },
        { label: 'View on Map', zhLabel: '星图查看卡迪亚', view: 'map', world: 'cadia', mapEra: 'era6' }
      ]
    },
    {
      id: 'arks-of-omen',
      order: 5,
      categories: ['indomitus'],
      realWorldDate: '2023',
      eraLabel: 'Early M42',
      zhEraLabel: 'M42 早期',
      title: 'Arks of Omen',
      zhTitle: '恶兆方舟',
      impactTier: 'Major Shift',
      zhImpactTier: '重大剧变',
      accent: 'var(--chart-2)',
      summary: "Chaos won its primary strategic objective—Vashtorr the Arkifane emerged as a fifth-god contender, forged the Key, and turned Wyrmwood (Caliban) into a mobile Webway engine. Angron shattered the Choral Engine with the Murder-Curse, Farsight faced Khorne's temptation, and Lion El'Jonson returned to lead Imperium Nihilus alongside Dante while redeeming the Risen.",
      zhSummary: '混沌达成了核心战略目标——方舟魔匠瓦什托尔作为第五柱混沌候选者崛起，锻成“钥匙”并将腐木星（卡利班残骸）化作可机动的网道引擎。安格朗以杀戮诅咒击碎圣咏引擎，远见直面恐虐诱惑，而莱恩·艾尔·庄森在暗黑帝国回归，与但丁并肩作战并赦免“重升者”。',
      twistPills: [
        { en: 'Wyrmwood Claimed by Vashtorr', zh: '瓦什托尔夺得腐木星' },
        { en: "Lion El'Jonson Returns", zh: '狮王莱恩重返暗黑帝国' }
      ],
      before: 'Imperium holding the line in Nihilus with only Guilliman returned, four Chaos Gods fixed, and Dark Angels rigidly hunting all Fallen.',
      zhBefore: '仅基里曼一位忠诚原体在世、混沌四神格局固化，暗黑天使仍死板追猎所有堕天使。',
      after: "Vashtorr claims Wyrmwood as a Chaos Webway weapon, Murder-Curse ravages Indomitus Crusade Fleet Quartus, and Lion El'Jonson returns to redeem the Risen alongside Dante.",
      zhAfter: '瓦什托尔掌控腐木星网道利器，杀戮诅咒重创不屈远征第四舰队，狮王莱恩回归暗黑帝国并与但丁联手宽恕重升者。',
      figures: [
        { en: 'Vashtorr the Arkifane', zh: '方舟魔匠瓦什托尔' },
        { en: "Lion El'Jonson", zh: '莱恩·艾尔·庄森' },
        { en: 'Commander Dante', zh: '指挥官但丁' },
        { en: 'Angron', zh: '安格朗' },
        { en: 'Commander Farsight', zh: '远见指挥官' },
        { en: 'The Risen', zh: '重升者' }
      ],
      bridge: {
        shortcut: {
          label: 'Lion: Son of the Forest',
          zhLabel: '莱恩：森林之子',
          note: "Essential novel of Lion El'Jonson's awakening in Nihilus",
          zhNote: '记录狮王莱恩在暗黑帝国苏醒的必读长篇',
          jump: { view: 'graph', book: 'lion-son-of-forest' }
        },
        coreArc: {
          label: 'Dark Angels Arc',
          zhLabel: '暗黑天使核心路线',
          note: 'Unforgiven saga culminating in the Lion & the Risen',
          zhNote: '不可饶恕者传奇直至狮王与重升者归来',
          jump: { view: 'graph', faction: 'dark-angels' }
        },
        fullEra: {
          label: 'Full Era 7 (M42+)',
          zhLabel: '完整第七纪元（M42+）',
          note: 'Filter the graph to Dark Imperium & Imperium Nihilus',
          zhNote: '将图谱筛选至暗黑帝国与 M42+ 最新书目',
          jump: { view: 'graph', era: 'era7' }
        },
        mapJump: {
          label: 'View Caliban / Nihilus on Map',
          zhLabel: '星图查看卡利班 / 暗面',
          jump: { view: 'map', world: 'caliban', mapEra: 'era7' }
        }
      },
      jumps: [
        { label: 'Jump to Books', zhLabel: '查看莱恩小说', view: 'graph', book: 'lion-son-of-forest' },
        { label: 'View on Map', zhLabel: '星图查看卡利班', view: 'map', world: 'caliban', mapEra: 'era7' }
      ]
    },
    {
      id: 'fourth-tyrannic-pariah-500-worlds',
      order: 6,
      categories: ['indomitus'],
      realWorldDate: '2023–2026',
      eraLabel: 'M42 · Active Fronts',
      zhEraLabel: 'M42 · 多线激战',
      title: 'Fourth Tyrannic War, Pariah Nexus & 500 Worlds',
      zhTitle: '第四次泰伦战争、静滞星域与五百世界',
      impactTier: 'Active Front',
      zhImpactTier: '当代主战线',
      accent: 'var(--primary)',
      summary: "The Tyranids struck the galactic west (Leviathan), Szarekh's Silent King expanded the Pariah Nexus against Imperium and Chaos alike, and Ultramar entered a renewed reclamation campaign (500 Worlds: Titus) alongside the ongoing struggle over the Nachmund Gauntlet.",
      zhSummary: '泰伦虫巢舰队“利维坦”突袭银河西翼，寂静王萨雷赫向帝国与混沌同时扩张静滞星域，奥特拉玛则伴随纳赫蒙德走廊的拉锯战，开启了新一轮收复战役（《五百世界：泰图斯》）。',
      twistPills: [
        { en: 'Leviathan Invades Galactic West', zh: '利维坦突袭银河西翼' },
        { en: '500 Worlds Reclamation', zh: '奥特拉玛五百世界收复战' }
      ],
      before: 'Tyranid swarms largely contained on the Eastern Fringe while the Indomitus Crusade pushed outward from Terra.',
      zhBefore: '泰伦虫潮主要集中在银河东缘，帝国重心集中于从泰拉向外推进的不屈远征。',
      after: 'Multi-front galactic squeeze: Leviathan invading the galactic west, Pariah Nexus deadening warp travel in the east, and Ultramar launching 500 Worlds reclamation while Nachmund stays contested.',
      zhAfter: '银河陷入多线夹击：利维坦直扑西疆，静滞星域在东境扼杀亚空间航行，奥特拉玛打响五百世界收复战且纳赫蒙德走廊激战不休。',
      figures: [
        { en: 'Hive Fleet Leviathan', zh: '利维坦虫巢舰队' },
        { en: 'Szarekh (The Silent King)', zh: '寂静王萨雷赫' },
        { en: 'Captain Titus & Ultramar', zh: '泰图斯连长与奥特拉玛' },
        { en: 'Nachmund Gauntlet Defenders', zh: '纳赫蒙德走廊守军' }
      ],
      bridge: {
        shortcut: {
          label: 'Leviathan',
          zhLabel: '利维坦',
          note: '10th Edition tie-in novel of the western Tyrannic invasion',
          zhNote: '第十版西部泰伦入侵主题官方小说',
          jump: { view: 'graph', book: 'leviathan-hinks' }
        },
        coreArc: {
          label: 'The Silent King',
          zhLabel: '寂静王',
          note: 'Dawn of Fire finale confronting Szarekh & Pariah Nexus',
          zhNote: '直面寂静王与静滞星域的《火炬黎明》终章',
          jump: { view: 'graph', book: 'the-silent-king-novel' }
        },
        fullEra: {
          label: 'Era 7 Data Table',
          zhLabel: 'M42+ 书目数据表',
          note: 'Scan all M42+ Dark Imperium & active-front releases',
          zhNote: '在数据表中检索全部 M42+ 最新战线书目',
          jump: { view: 'table', era: 'era7' }
        },
        mapJump: {
          label: 'View Ultramar on Map',
          zhLabel: '星图查看奥特拉玛',
          jump: { view: 'map', world: 'macragge', mapEra: 'era7' }
        }
      },
      jumps: [
        { label: 'Jump to Books', zhLabel: '查看利维坦小说', view: 'graph', book: 'leviathan-hinks' },
        { label: 'View on Map', zhLabel: '星图查看奥特拉玛', view: 'map', world: 'macragge', mapEra: 'era7' }
      ]
    },
    {
      id: 'fourth-war-armageddon',
      order: 7,
      categories: ['indomitus'],
      realWorldDate: '2026',
      eraLabel: 'M42 · Operation Imperator',
      zhEraLabel: 'M42 · 帝皇行动',
      title: 'Fourth War for Armageddon',
      zhTitle: '第四次阿玛吉多顿战争',
      impactTier: 'Active Front',
      zhImpactTier: '当代主战线',
      accent: 'var(--warning)',
      summary: 'Centered around The Return of Yarrick and Operation Imperator, bringing Armageddon back into focus as a converging flashpoint for Imperial, Ork, and Chaos forces.',
      zhSummary: '围绕《亚瑞克归来》与“帝皇行动”展开，令阿玛吉多顿再度成为帝国、欧克蛮人与混沌多方大军正面交锋的银河焦点。',
      twistPills: [
        { en: 'The Return of Yarrick', zh: '老政委亚瑞克归来' },
        { en: 'Operation Imperator Ignites', zh: '“帝皇行动”全面打响' }
      ],
      before: "Armageddon left in lingering Third War stalemate and Red Angel daemonic scars with Yarrick's fate uncertain.",
      zhBefore: '阿玛吉多顿长期停留在第三次战争僵局与赤红天使恶魔肆虐的余波中，老政委亚瑞克生死未卜。',
      after: 'The Return of Yarrick and Operation Imperator reignite Armageddon as a major M42 converging theater for Imperium, Orks, and Chaos.',
      zhAfter: '《亚瑞克归来》与“帝皇行动”重新点燃阿玛吉多顿战火，使其跃升为 M42 帝国、绿皮与混沌汇聚的关键主战场。',
      figures: [
        { en: 'Commissar Sebastian Yarrick', zh: '塞巴斯蒂安·亚瑞克政委' },
        { en: 'Ghazghkull Thraka', zh: '加兹库尔·斯拉卡' },
        { en: 'Armageddon Steel Legion', zh: '阿玛吉多顿钢铁军团' },
        { en: 'Black Templars', zh: '黑色圣堂' },
        { en: 'World Eaters / Chaos', zh: '吞世者 / 混沌势力' }
      ],
      bridge: {
        shortcut: {
          label: 'Helsreach',
          zhLabel: '赫尔斯里奇',
          note: 'Iconic siege novel setting the Armageddon stage',
          zhNote: '奠定阿玛吉多顿史诗氛围的经典守城神作',
          jump: { view: 'graph', book: 'helsreach' }
        },
        coreArc: {
          label: 'Yarrick: The Omnibus',
          zhLabel: '亚瑞克：合集',
          note: 'Complete Yarrick saga & Steel Legion Armageddon battles',
          zhNote: '完整收录亚瑞克生平与钢铁军团阿玛吉多顿战役',
          jump: { view: 'graph', omni: 'omni-yarrick' }
        },
        fullEra: {
          label: 'M42+ Data Table',
          zhLabel: 'M42+ 书目数据表',
          note: 'Browse all current M42+ works in the Data Table',
          zhNote: '在完整数据表中浏览 M42+ 最新作品',
          jump: { view: 'table', era: 'era7' }
        },
        mapJump: {
          label: 'View Armageddon on Map',
          zhLabel: '星图查看阿玛吉多顿',
          jump: { view: 'map', world: 'armageddon', mapEra: 'era7' }
        }
      },
      jumps: [
        { label: 'Jump to Books', zhLabel: '查看亚瑞克合集', view: 'graph', omni: 'omni-yarrick' },
        { label: 'View on Map', zhLabel: '星图查看阿玛吉多顿', view: 'map', world: 'armageddon', mapEra: 'era7' }
      ]
    }
  ],
  nonShifts: [
    {
      id: 'eye-of-terror-2003',
      campaign: 'Eye of Terror',
      zhCampaign: '恐惧之眼全球战役',
      year: '2003',
      apparentStakes: 'Global summer campaign staging Abaddon’s 13th Black Crusade for the fate of Cadia.',
      zhApparentStakes: '全球夏季联动战役，以阿巴顿第十三次黑色远征争夺卡迪亚命运为卖点。',
      outcome: 'Ended in a tangled draw on Cadia and was later overwritten by Gathering Storm (2017).',
      zhOutcome: '最终在卡迪亚陷入胶着平局，随后在 2017 年被《风暴汇聚》彻底重写覆盖。',
      verdict: 'Overwritten',
      zhVerdict: '已被覆盖'
    },
    {
      id: 'psychic-awakening-2019',
      campaign: 'Psychic Awakening',
      zhCampaign: '灵能觉醒',
      year: '2019–2020',
      apparentStakes: 'Nine-book edition bridge marketed as a galaxy-wide psychic evolution rivaling the Horus Heresy.',
      zhApparentStakes: '九卷跨版本战役书，宣称带来堪比荷鲁斯之乱的全银河灵能大觉醒。',
      outcome: 'Mostly filler skirmishes, rules updates, and unresolved cliffhangers aside from teasing the Pariah Nexus.',
      zhOutcome: '除预告静滞星域外，主体多为规则更新、局部遭遇战与不了了之的悬念。',
      verdict: 'Filler Bridge',
      zhVerdict: '过渡支线'
    },
    {
      id: 'charadon-octarius-2021',
      campaign: 'War Zone Charadon / Octarius',
      zhCampaign: '查拉顿 / 奥克塔里乌斯战区',
      year: '2021',
      apparentStakes: 'Typhus & Be’lakor invading Metalica alongside the apocalyptic Tyranid vs. Ork Octarius War.',
      zhApparentStakes: '泰丰斯与比拉克进犯铸造世界梅塔利卡，以及虫族与绿皮在奥克塔里乌斯的灭世绞肉战。',
      outcome: 'Intense localized meat-grinders that stayed contained regional sandboxes without reshaping the wider galaxy.',
      zhOutcome: '惨烈的局部绞肉战，但始终局限于区域沙盒之内，未改变整个银河的宏观版图。',
      verdict: 'Regional Sandbox',
      zhVerdict: '局部沙盒'
    }
  ],
  powerMatrix: {
    primarchs: [
      // Loyalist Primarchs (9)
      {
        id: 'pm-guilliman',
        group: 'loyalist',
        name: 'Roboute Guilliman',
        zhName: '罗伯特·基里曼',
        faction: 'Ultramarines (XIII Legion)',
        zhFaction: '极限战士（第十三军团）',
        statusKey: 'sanctus',
        status: 'Active in Sanctus',
        zhStatus: '活跃于神圣帝国',
        note: 'Resurrected in Gathering Storm; Lord Commander of the Imperium leading the Indomitus Crusade and Ultramar defense.',
        zhNote: '于《风暴汇聚》苏醒，身为帝国摄政统率不屈远征并镇守奥特拉玛。',
        spoiler: true,
        jumps: [
          { label: 'Dark Imperium', zhLabel: '黑暗帝国', view: 'graph', book: 'dark-imperium' },
          { label: 'Ultramar Map', zhLabel: '奥特拉玛星图', view: 'map', world: 'macragge', mapEra: 'era7' }
        ]
      },
      {
        id: 'pm-lion',
        group: 'loyalist',
        name: "Lion El'Jonson",
        zhName: '莱恩·艾尔·庄森',
        faction: 'Dark Angels (I Legion)',
        zhFaction: '暗黑天使（第一军团）',
        statusKey: 'nihilus',
        status: 'Active in Nihilus',
        zhStatus: '活跃于暗黑帝国',
        note: 'Awakened during Arks of Omen; leads the Lion’s Protectorate in Imperium Nihilus alongside Dante while redeeming the Risen.',
        zhNote: '于《恶兆方舟》苏醒，在暗黑帝国建立狮王庇护领、与但丁并肩作战并赦免重升者。',
        spoiler: true,
        jumps: [
          { label: 'Son of the Forest', zhLabel: '森林之子', view: 'graph', book: 'lion-son-of-forest' },
          { label: 'Caliban Map', zhLabel: '卡利班星图', view: 'map', world: 'caliban', mapEra: 'era7' }
        ]
      },
      {
        id: 'pm-russ',
        group: 'loyalist',
        name: 'Leman Russ',
        zhName: '黎曼·鲁斯',
        faction: 'Space Wolves (VI Legion)',
        zhFaction: '太空野狼（第六军团）',
        statusKey: 'missing',
        status: 'Missing / Myth',
        zhStatus: '失踪 / 传说',
        note: 'Vanished into the Eye of Terror in M31 promising to return at the Wolftime; Fenris still awaits the Wolf King.',
        zhNote: '于 M31 深入恐惧之眼并立誓在“狼时”归来；芬里斯至今仍在等待狼王。',
        spoiler: false,
        jumps: [
          { label: 'Space Wolves Arc', zhLabel: '太空野狼路线', view: 'graph', faction: 'space-wolves' },
          { label: 'Fenris Map', zhLabel: '芬里斯星图', view: 'map', world: 'fenris' }
        ]
      },
      {
        id: 'pm-khan',
        group: 'loyalist',
        name: 'Jaghatai Khan',
        zhName: '察合台可汗',
        faction: 'White Scars (V Legion)',
        zhFaction: '白色疤痕（第五军团）',
        statusKey: 'missing',
        status: 'Missing / Myth',
        zhStatus: '失踪 / 传说',
        note: 'Pursued Drukhari raiders through a Webway portal after the Scouring; rumors persist of him hunting in Commorragh’s labyrinth.',
        zhNote: '大清洗后追击黑暗灵族掠夺者冲入网道传送门，至今下落不明。',
        spoiler: false,
        jumps: [
          { label: 'White Scars Arc', zhLabel: '白色疤痕路线', view: 'graph', faction: 'white-scars' },
          { label: 'Webway Map', zhLabel: '科摩罗星图', view: 'map', world: 'commorragh' }
        ]
      },
      {
        id: 'pm-dorn',
        group: 'loyalist',
        name: 'Rogal Dorn',
        zhName: '罗格·多恩',
        faction: 'Imperial Fists (VII Legion)',
        zhFaction: '帝国之拳（第七军团）',
        statusKey: 'missing',
        status: 'Missing / Myth',
        zhStatus: '失踪 / 传说',
        note: 'Last seen boarding the Chaos battleship Sword of Sacrilege during the 1st Black Crusade; only his skeletal hand was recovered.',
        zhNote: '第一次黑色远征中登舰突袭混沌战列舰后失踪，仅寻回一只骨骼手掌，生死存疑。',
        spoiler: false,
        jumps: [
          { label: 'Imperial Fists Arc', zhLabel: '帝国之拳路线', view: 'graph', faction: 'imperial-fists' },
          { label: 'Terra Map', zhLabel: '泰拉星图', view: 'map', world: 'terra' }
        ]
      },
      {
        id: 'pm-corax',
        group: 'loyalist',
        name: 'Corvus Corax',
        zhName: '科沃斯·科拉克斯',
        faction: 'Raven Guard (XIX Legion)',
        zhFaction: '暗鸦守卫（第十九军团）',
        statusKey: 'missing',
        status: 'Missing / Myth',
        zhStatus: '失踪 / 传说',
        note: 'Entered the Eye of Terror vowing to hunt the Traitor Primarchs; later glimpsed as a warp-shadowed entity stalking Lorgar.',
        zhNote: '发誓猎杀叛徒原体而步入恐惧之眼，后曾以亚空间暗影形态现身追猎洛嘉。',
        spoiler: false,
        jumps: [
          { label: 'Raven Guard Arc', zhLabel: '暗鸦守卫路线', view: 'graph', faction: 'raven-guard' }
        ]
      },
      {
        id: 'pm-vulkan',
        group: 'loyalist',
        name: 'Vulkan',
        zhName: '伏尔甘',
        faction: 'Salamanders (XVIII Legion)',
        zhFaction: '火蜥蜴（第十八军团）',
        statusKey: 'missing',
        status: 'Missing / Myth',
        zhStatus: '失踪 / 传说',
        note: 'Perpetual who vanished fighting the Beast on Ullanor (M32); prophesied to return once all nine Artefacts of Vulkan are found.',
        zhNote: '永生者原体，M32 乌兰诺决战野兽后失踪；预言集齐九件圣物时将会重临。',
        spoiler: false,
        jumps: [
          { label: 'Salamanders Arc', zhLabel: '火蜥蜴路线', view: 'graph', faction: 'salamanders' },
          { label: 'Ullanor Map', zhLabel: '乌兰诺星图', view: 'map', world: 'ullanor' }
        ]
      },
      {
        id: 'pm-sanguinius',
        group: 'loyalist',
        name: 'Sanguinius',
        zhName: '圣吉列斯',
        faction: 'Blood Angels (IX Legion)',
        zhFaction: '圣血天使（第九军团）',
        statusKey: 'dead',
        status: 'Dead',
        zhStatus: '已陨落',
        note: 'Slain by Horus aboard the Vengeful Spirit at the Siege of Terra (014.M31); his psychic death-echo still drives the Black Rage.',
        zhNote: '014.M31 泰拉围城战中于复仇之魂号战死在荷鲁斯手下，其临终回响至今引发黑怒诅咒。',
        spoiler: false,
        jumps: [
          { label: 'Echoes of Eternity', zhLabel: '永恒回响', view: 'graph', book: 'echoes-of-eternity' },
          { label: 'Baal Map', zhLabel: '巴尔星图', view: 'map', world: 'baal' }
        ]
      },
      {
        id: 'pm-ferrus',
        group: 'loyalist',
        name: 'Ferrus Manus',
        zhName: '费鲁斯·马努斯',
        faction: 'Iron Hands (X Legion)',
        zhFaction: '钢铁之手（第十军团）',
        statusKey: 'dead',
        status: 'Dead',
        zhStatus: '已陨落',
        note: 'Beheaded by Fulgrim during the Drop Site Massacre on Isstvan V (006.M31), traumatizing the Iron Hands for ten millennia.',
        zhNote: '006.M31 伊斯特凡 V 登陆场大屠杀中被福格瑞姆斩首，令钢铁之手背负万年创伤。',
        spoiler: false,
        jumps: [
          { label: 'Iron Hands Arc', zhLabel: '钢铁之手路线', view: 'graph', faction: 'iron-hands' },
          { label: 'Isstvan Map', zhLabel: '伊斯特凡星图', view: 'map', world: 'isstvan' }
        ]
      },
      // Traitor Primarchs (9)
      {
        id: 'pm-angron',
        group: 'traitor',
        name: 'Angron',
        zhName: '安格朗',
        faction: 'World Eaters (XII Legion)',
        zhFaction: '吞世者（第十二军团）',
        statusKey: 'daemon',
        status: 'Daemon Ascendant',
        zhStatus: '升魔原体',
        note: 'Khorne’s Red Angel; shattered the Choral Engine in Arks of Omen to unleash the Murder-Curse and endlessly reforms in realspace.',
        zhNote: '恐虐麾下的赤红天使；在《恶兆方舟》击碎圣咏引擎引发杀戮诅咒，并能在现实宇宙不断重塑回归。',
        spoiler: true,
        jumps: [
          { label: 'Betrayer', zhLabel: '背叛者', view: 'graph', book: 'betrayer' },
          { label: 'Armageddon Map', zhLabel: '阿玛吉多顿星图', view: 'map', world: 'armageddon' }
        ]
      },
      {
        id: 'pm-mortarion',
        group: 'traitor',
        name: 'Mortarion',
        zhName: '莫塔里安',
        faction: 'Death Guard (XIV Legion)',
        zhFaction: '死亡守卫（第十四军团）',
        statusKey: 'daemon',
        status: 'Daemon Ascendant',
        zhStatus: '升魔原体',
        note: 'Nurgle’s Daemon Primarch; led the Plague Wars against Ultramar before being dragged back into Nurgle’s Garden after Godblight.',
        zhNote: '纳垢升魔原体；率领瘟疫战争进犯奥特拉玛，于《神瘟》一役后被召回纳垢花园。',
        spoiler: true,
        jumps: [
          { label: 'Godblight', zhLabel: '神瘟', view: 'graph', book: 'godblight' },
          { label: 'Death Guard Arc', zhLabel: '死亡守卫路线', view: 'graph', faction: 'death-guard' }
        ]
      },
      {
        id: 'pm-magnus',
        group: 'traitor',
        name: 'Magnus the Red',
        zhName: '赤红马格努斯',
        faction: 'Thousand Sons (XV Legion)',
        zhFaction: '千子军团（第十五军团）',
        statusKey: 'daemon',
        status: 'Daemon Ascendant',
        zhStatus: '升魔原体',
        note: 'Tzeentch’s Daemon Primarch; dragged the Planet of the Sorcerers into realspace near Prospero to forge a psychic empire.',
        zhNote: '奸奇升魔原体；将巫师星球拉入现实宇宙紧邻普罗斯佩罗，企图缔造灵能帝国。',
        spoiler: true,
        jumps: [
          { label: 'Thousand Sons Arc', zhLabel: '千子军团路线', view: 'graph', faction: 'thousand-sons' },
          { label: 'Prospero Map', zhLabel: '普罗斯佩罗星图', view: 'map', world: 'prospero' }
        ]
      },
      {
        id: 'pm-fulgrim',
        group: 'traitor',
        name: 'Fulgrim',
        zhName: '福格瑞姆',
        faction: "Emperor's Children (III Legion)",
        zhFaction: '帝皇之子（第三军团）',
        statusKey: 'daemon',
        status: 'Daemon Ascendant',
        zhStatus: '升魔原体',
        note: 'Slaanesh’s serpentine Daemon Primarch; emerging from ten millennia of hedonistic seclusion to strike across M42.',
        zhNote: '色孽蛇躯升魔原体；结束万年享乐隐居，重新在 M42 银河掀起狂欢屠戮。',
        spoiler: true,
        jumps: [
          { label: "Emperor's Children Arc", zhLabel: '帝皇之子路线', view: 'graph', faction: 'emperors-children' },
          { label: 'Eye of Terror Map', zhLabel: '恐惧之眼星图', view: 'map', world: 'eye-of-terror' }
        ]
      },
      {
        id: 'pm-perturabo',
        group: 'traitor',
        name: 'Perturabo',
        zhName: '佩图拉博',
        faction: 'Iron Warriors (IV Legion)',
        zhFaction: '钢铁勇士（第四军团）',
        statusKey: 'daemon',
        status: 'Daemon Ascendant',
        zhStatus: '升魔原体',
        note: 'Rules the iron fortress-world of Medrengard inside the Eye of Terror while quietly backing Vashtorr’s industrial schemes.',
        zhNote: '盘踞恐惧之眼内的钢铁堡垒世界梅德伦加德，暗中支持瓦什托尔的工业阴谋。',
        spoiler: false,
        jumps: [
          { label: 'Iron Warriors Arc', zhLabel: '钢铁勇士路线', view: 'graph', faction: 'iron-warriors' },
          { label: 'Eye of Terror Map', zhLabel: '恐惧之眼星图', view: 'map', world: 'eye-of-terror' }
        ]
      },
      {
        id: 'pm-lorgar',
        group: 'traitor',
        name: 'Lorgar Aurelian',
        zhName: '洛嘉·奥瑞利安',
        faction: 'Word Bearers (XVII Legion)',
        zhFaction: '怀言者（第十七军团）',
        statusKey: 'daemon',
        status: 'Daemon Ascendant',
        zhStatus: '升魔原体',
        note: 'Ended millennia of seclusion on Sicarus after the Great Rift opened to preach the Primordial Truth across realspace.',
        zhNote: '恐惧大裂隙开启后结束在西卡鲁斯的万年静修，重出江湖宣扬原初真理。',
        spoiler: false,
        jumps: [
          { label: 'Word Bearers Arc', zhLabel: '怀言者路线', view: 'graph', faction: 'word-bearers' }
        ]
      },
      {
        id: 'pm-alpharius',
        group: 'traitor',
        name: 'Alpharius / Omegon',
        zhName: '阿尔法瑞斯 / 欧米茄',
        faction: 'Alpha Legion (XX Legion)',
        zhFaction: '阿尔法军团（第二十军团）',
        statusKey: 'missing',
        status: 'Missing / Myth',
        zhStatus: '失踪 / 传说',
        note: 'Alpharius was slain by Dorn at Pluto; Omegon’s reported death on Eskrador remains disputed amid layered Alpha Legion lies.',
        zhNote: '阿尔法瑞斯在冥王星死于多恩之手；欧米茄在埃斯克拉多尔的死讯至今真假难辨。',
        spoiler: false,
        jumps: [
          { label: 'Alpha Legion Arc', zhLabel: '阿尔法军团路线', view: 'graph', faction: 'alpha-legion' }
        ]
      },
      {
        id: 'pm-curze',
        group: 'traitor',
        name: 'Konrad Curze',
        zhName: '康拉德·科兹',
        faction: 'Night Lords (VIII Legion)',
        zhFaction: '午夜领主（第八军团）',
        statusKey: 'dead',
        status: 'Dead',
        zhStatus: '已陨落',
        note: 'Allowed Callidus Assassin M’Shen to execute him on Tsagualsa during the Scouring to prove his own fatalistic philosophy.',
        zhNote: '大清洗时期在萨瓜尔萨放任卡利杜斯刺客处决自己，以死亡印证其宿命哲学。',
        spoiler: false,
        jumps: [
          { label: 'Night Lords Arc', zhLabel: '午夜领主路线', view: 'graph', faction: 'night-lords' },
          { label: 'Maelstrom Map', zhLabel: '大漩涡星图', view: 'map', world: 'maelstrom' }
        ]
      },
      {
        id: 'pm-horus',
        group: 'traitor',
        name: 'Horus Lupercal',
        zhName: '荷鲁斯·卢佩卡尔',
        faction: 'Sons of Horus (XVI Legion)',
        zhFaction: '荷鲁斯之子（第十六军团）',
        statusKey: 'dead',
        status: 'Dead',
        zhStatus: '已陨落',
        note: 'Body and soul utterly obliterated by the Emperor aboard the Vengeful Spirit (014.M31); Abaddon rose from his ashes.',
        zhNote: '014.M31 于复仇之魂号被帝皇彻底湮灭形神；阿巴顿随后自其灰烬中缔造黑色军团。',
        spoiler: false,
        jumps: [
          { label: 'The End and the Death', zhLabel: '终焉与死亡', view: 'graph', book: 'end-and-the-death' }
        ]
      }
    ],
    movers: [
      {
        id: 'mv-abaddon',
        name: 'Abaddon the Despoiler',
        zhName: '“掠夺者”阿巴顿',
        faction: 'Warmaster of Chaos · Black Legion',
        zhFaction: '混沌战帅 · 黑色军团',
        statusKey: 'active',
        status: 'Active · Warmaster',
        zhStatus: '活跃 · 混沌战帅',
        note: 'Shattered Cadia to tear open the Great Rift, then allied with Vashtorr to seize Wyrmwood and press the Long War across M42.',
        zhNote: '亲手摧毁卡迪亚撕裂恐惧大裂隙，并与瓦什托尔联手夺取腐木星，持续推进漫长战争。',
        spoiler: false,
        jumps: [
          { label: 'Black Legion Arc', zhLabel: '黑色军团路线', view: 'graph', faction: 'black-legion' },
          { label: 'Cadia Map', zhLabel: '卡迪亚星图', view: 'map', world: 'cadia', mapEra: 'era6' }
        ]
      },
      {
        id: 'mv-vashtorr',
        name: 'Vashtorr the Arkifane',
        zhName: '方舟魔匠瓦什托尔',
        faction: 'Forge of Souls · Chaos Demigod',
        zhFaction: '灵魂熔炉 · 混沌半神',
        statusKey: 'active',
        status: 'Active · 5th-God Contender',
        zhStatus: '活跃 · 第五柱候选',
        note: 'Won Arks of Omen by forging the Key and turning Wyrmwood (Caliban) into a mobile Webway drill hunting an Old Ones superweapon.',
        zhNote: '在《恶兆方舟》中锻成钥匙并将腐木星改造成网道钻机，正搜寻远古古圣级超级武器。',
        spoiler: true,
        jumps: [
          { label: 'Caliban / Nihilus Map', zhLabel: '卡利班星图', view: 'map', world: 'caliban', mapEra: 'era7' }
        ]
      },
      {
        id: 'mv-szarekh',
        name: 'Szarekh, the Silent King',
        zhName: '寂静王萨雷赫',
        faction: 'Szarekhan Dynasty · Necrons',
        zhFaction: '萨雷赫王朝 · 太空死灵',
        statusKey: 'active',
        status: 'Active · Pariah Nexus',
        zhStatus: '活跃 · 静滞星域',
        note: 'Returned from the intergalactic void to build the warp-stifling Pariah Nexus and unite Necron dynasties against Tyranids, Imperium, and Chaos.',
        zhNote: '自河外虚空归来并构筑扼杀亚空间的静滞星域，同时对抗泰伦、帝国与混沌。',
        spoiler: false,
        jumps: [
          { label: 'The Silent King', zhLabel: '寂静王', view: 'graph', book: 'the-silent-king-novel' },
          { label: 'Pariah Nexus Map', zhLabel: '静滞星域星图', view: 'map', world: 'pariah-nexus' }
        ]
      },
      {
        id: 'mv-farsight',
        name: 'Commander Farsight',
        zhName: '远见指挥官',
        faction: "Farsight Enclaves · T'au",
        zhFaction: '远见飞地 · 钛帝国',
        statusKey: 'active',
        status: 'Active · Eastern Fringe',
        zhStatus: '活跃 · 银河东缘',
        note: 'Wields the life-draining Dawn Blade; resisted Khorne’s temptation during Arks of Omen while guarding his breakaway worlds.',
        zhNote: '手持吸取寿命的黎明之刃；在《恶兆方舟》中抵御了恐虐诱惑，坚守独立的远见飞地。',
        spoiler: true,
        jumps: [
          { label: 'Crisis of Faith', zhLabel: '信仰危机', view: 'graph', book: 'farsight-crisis-of-faith' },
          { label: "T'au Map", zhLabel: '钛帝国星图', view: 'map', world: 'tau-damocles' }
        ]
      },
      {
        id: 'mv-ghazghkull',
        name: 'Ghazghkull Thraka',
        zhName: '加兹库尔·斯拉卡',
        faction: 'Prophet of Gork & Mork · Orks',
        zhFaction: '搞毛二哥先知 · 欧克蛮人',
        statusKey: 'active',
        status: 'Active · Great Waaagh!',
        zhStatus: '活跃 · 大 Waaagh!',
        note: 'Survived decapitation by Ragnar Blackmane, rebuilt in a massive cyborg body, and drives Ork momentum back toward Armageddon.',
        zhNote: '遭拉格纳斩首后以更庞大机械躯体重生，正引领绿皮狂潮再度汇聚阿玛吉多顿。',
        spoiler: false,
        jumps: [
          { label: 'Prophet of the Waaagh!', zhLabel: 'Waaagh!先知', view: 'graph', book: 'ghazghkull-thraka-prophet' },
          { label: 'Armageddon Map', zhLabel: '阿玛吉多顿星图', view: 'map', world: 'armageddon', mapEra: 'era7' }
        ]
      },
      {
        id: 'mv-cawl',
        name: 'Belisarius Cawl',
        zhName: '贝利撒留·考尔',
        faction: 'Archmagos Dominus · Mechanicus',
        zhFaction: '大贤者 · 机械修会',
        statusKey: 'active',
        status: 'Active · Sanctus / Nexus',
        zhStatus: '活跃 · 神圣帝国/静滞星域',
        note: '10,000-year-old creator of the Primaris Marines; pursuing Blackstone pylon networks to close the Great Rift while skirting tech-heresy.',
        zhNote: '活过万年的原铸之父，正研究黑石方尖碑网络企图弥合大裂隙，游走在科技异端边缘。',
        spoiler: false,
        jumps: [
          { label: 'The Great Work', zhLabel: '伟大工程', view: 'graph', book: 'cawl-great-work' },
          { label: 'Mechanicus Arc', zhLabel: '机械修会路线', view: 'graph', faction: 'adeptus-mechanicus' }
        ]
      },
      {
        id: 'mv-valdor',
        name: 'Constantin Valdor / King in Yellow',
        zhName: '康斯坦丁·瓦尔多 / 黄衣之王',
        faction: 'Former Custodes Captain-General · City of Dust',
        zhFaction: '前禁军统帅 · 尘埃之城',
        statusKey: 'mystery',
        status: 'Mystery · Pocket Realm',
        zhStatus: '未解谜团 · 亚空间口袋域',
        note: 'Implied in Dan Abnett’s Bequin trilogy to be amassing winged Astartes, blanks, and a warp-pocket metropolis for an unknown endgame.',
        zhNote: '《贝奎因》三部曲暗示其正在亚空间口袋城市中集结带翼星际战士与灵能盲者大军，图谋未知。',
        spoiler: true,
        jumps: [
          { label: 'Bequin (Pariah/Penitent)', zhLabel: '贝奎因系列', view: 'graph', book: 'bequin' },
          { label: 'Valdor Origin', zhLabel: '瓦尔多起源', view: 'graph', book: 'valdor' }
        ]
      }
    ]
  },
  mysteries: [
    {
      id: 'mys-vashtorr-key',
      title: "Vashtorr's Key & Wyrmwood",
      zhTitle: '瓦什托尔的钥匙与腐木星',
      statusKey: 'active',
      status: 'Active Setup',
      zhStatus: '积极推进中',
      summary: 'Vashtorr assembled the Key in Arks of Omen and transformed Caliban’s core (Wyrmwood) into a Webway-boring engine.',
      zhSummary: '瓦什托尔在《恶兆方舟》集齐钥匙，并将卡利班核心（腐木星）改造成穿梭网道的巨型钻机。',
      spoilerNote: 'His exact target—an ancient Old Ones superweapon hidden in the deep Webway—has not yet been unleashed.',
      zhSpoilerNote: '其真正目标——深藏于网道深处的古圣级超级武器——尚未正式揭晓。',
      jump: { label: 'View Caliban on Map', zhLabel: '星图查看卡利班', view: 'map', world: 'caliban', mapEra: 'era7' }
    },
    {
      id: 'mys-king-in-yellow',
      title: 'The King in Yellow',
      zhTitle: '黄衣之王之谜',
      statusKey: 'active',
      status: 'Active Setup',
      zhStatus: '积极推进中',
      summary: 'Eisenhorn, Ravenor, and Alizebeth Bequin uncover a secret pocket-dimension city amassing an army of clones and blanks.',
      zhSummary: '艾森霍恩、拉文纳与贝奎因揭开了一座在口袋维度中秘密集结克隆军团与盲者的神秘之城。',
      spoilerNote: 'Penitent links the King in Yellow’s ciphered ledger directly to Constantin Valdor’s true name; Pandemonium is awaited.',
      zhSpoilerNote: '《忏悔者》将黄衣之王的密册直接指向康斯坦丁·瓦尔多的真名；终章《群魔殿》备受期待。',
      jump: { label: 'Inspect Bequin Trilogy', zhLabel: '查看贝奎因系列', view: 'graph', book: 'bequin' }
    },
    {
      id: 'mys-golden-throne',
      title: 'The Golden Throne Failing',
      zhTitle: '黄金王座日渐失效',
      statusKey: 'active',
      status: 'Active Setup',
      zhStatus: '积极推进中',
      summary: 'Ancient dark-age mechanisms sustaining the Emperor and the Astronomican are failing beyond Mechanicus comprehension.',
      zhSummary: '维系帝皇生命与星炬光芒的远古黄金王座正在加速劣化，早已超出机械修会的修复能力。',
      spoilerNote: 'Vaults of Terra revealed a desperate High Lord bargain with Drukhari Haemonculi failed catastrophically—leaving Terra on borrowed time.',
      zhSpoilerNote: '《泰拉地窖》揭露高领主孤注一掷与黑暗灵族血伶人交易惨遭失败，泰拉仍在倒计时中。',
      jump: { label: 'Inspect The Carrion Throne', zhLabel: '查看腐朽王座', view: 'graph', book: 'carrion-throne' }
    },
    {
      id: 'mys-terminus-decree',
      title: 'The Terminus Decree',
      zhTitle: '终结法令',
      statusKey: 'stalled',
      status: 'Stalled',
      zhStatus: '长期悬置',
      summary: 'A sealed wooden box inside the Grey Knights’ deepest vault on Titan, bearing a seal matching the Golden Throne itself.',
      zhSummary: '封存于泰坦星灰骑士最深秘库中的木匣，其封印竟与黄金王座上的徽记完全一致。',
      spoilerNote: 'To be opened only in humanity’s darkest final hour—its true contents remain an untouched lore mystery.',
      zhSpoilerNote: '唯有在人类彻底濒临灭绝的最终时刻方可开启——匣中真容至今未曾揭开。',
      jump: { label: 'Grey Knights Arc', zhLabel: '灰骑士路线', view: 'graph', faction: 'grey-knights' }
    },
    {
      id: 'mys-clonegrim',
      title: "Clonegrim in Trazyn's Vault",
      zhTitle: '塔拉辛密库中的克隆福格瑞姆',
      statusKey: 'stalled',
      status: 'Stalled',
      zhStatus: '长期悬置',
      summary: 'Fabius Bile accidentally grew a pure, uncorrupted clone of Primarch Fulgrim who inspired awe in the III Legion.',
      zhSummary: '法比乌斯·拜尔意外培育出一位纯净、未被色孽腐化的基因原体福格瑞姆克隆体。',
      spoilerNote: 'Fearing history would repeat itself, Bile traded Clonegrim to Trazyn the Infinite—where he remains frozen in Solemnace.',
      zhSpoilerNote: '因担忧重蹈覆辙，拜尔将其交易给“无尽者”塔拉辛，至今仍冰封于索勒姆纳斯藏馆中。',
      jump: { label: 'Inspect Clonelord', zhLabel: '查看克隆之主', view: 'graph', book: 'fabius-bile-clonelord' }
    },
    {
      id: 'mys-ynnari-swords',
      title: 'The Ynnari Crone Swords',
      zhTitle: '死神军的老妪之剑',
      statusKey: 'partial',
      status: 'Partially Paid Off',
      zhStatus: '部分兑现',
      summary: 'The Ynnari sought five ancient Crone Swords to fully awaken Ynnead and break Slaanesh’s hold over Aeldari souls.',
      zhSummary: '死神军集结寻找五柄远古老妪之剑，企图彻底唤醒死神伊尼德并斩断色孽对灵族灵魂的诅咒。',
      spoilerNote: 'Four swords helped resurrect Guilliman and birth the Ynnari, but the fifth rests inside Slaanesh’s palace—stalling the plot.',
      zhSpoilerNote: '四柄宝剑促成了死神军崛起与基里曼复活，但第五柄藏于色孽宫殿深处，令主线暂时搁浅。',
      jump: { label: 'Inspect Ghost Warrior', zhLabel: '查看幽灵战士', view: 'graph', book: 'ghost-warrior' }
    }
  ],
  retcons: [
    {
      id: 'ret-necrons',
      topic: 'Oldcrons vs. Newcrons',
      zhTopic: '旧死灵 vs. 新死灵',
      eraTag: '3rd Ed → 5th Ed–M42',
      oldLore: 'Silent, mindless robotic slaves obeying intact, godlike C’tan masters to harvest all galactic life.',
      zhOldLore: '毫无意志的沉默机械奴仆，奉完整活体星神之命收割全银河生命。',
      currentCanon: 'Proud, squabbling dynasties who rebelled, shattered the C’tan into enslaved shards, and pursue varied political agendas.',
      zhCurrentCanon: '骄傲而彼此角力的远古王朝，当年反噬并将星神击碎为奴役碎片，各自怀揣政治野心。',
      jump: { label: 'Necrons Arc', zhLabel: '太空死灵路线', view: 'graph', faction: 'necrons' }
    },
    {
      id: 'ret-eye-of-terror',
      topic: '2003 Eye of Terror vs. 2017 Gathering Storm',
      zhTopic: '2003 恐惧之眼 vs. 2017 风暴汇聚',
      eraTag: '3rd Ed → 7th/8th Ed',
      oldLore: '2003 global campaign ended with Abaddon taking footholds while Imperial Navy held space, freezing Cadia in a 14-year draw.',
      zhOldLore: '2003 年全球战役以阿巴顿登陆站稳脚跟、帝国海军守住制空权收场，卡迪亚陷入十四年僵局。',
      currentCanon: 'Gathering Storm overwrote the stalemate: Abaddon slammed a Blackstone Fortress into Cadia, shattering the planet and tearing open the Great Rift.',
      zhCurrentCanon: '《风暴汇聚》彻底覆盖旧结局：阿巴顿将黑石要塞砸向卡迪亚，震碎星球并撕裂恐惧大裂隙。',
      jump: { label: 'The Fall of Cadia', zhLabel: '卡迪亚之陨', view: 'graph', book: 'fall-of-cadia' }
    },
    {
      id: 'ret-squats-votann',
      topic: 'Squats vs. Leagues of Votann',
      zhTopic: '太空矮人 vs. 沃坦联盟',
      eraTag: '1st/2nd Ed → 9th/10th Ed',
      oldLore: '1980s space-biker dwarfs quietly dropped in 2nd/3rd Edition and jokingly written off as devoured off-screen by Tyranids.',
      zhOldLore: '80 年代摇滚摩托风格的太空矮人，在二/三版被雪藏并戏称在幕后被泰伦虫族吞噬。',
      currentCanon: 'Reimagined in 9th/10th Edition as the Leagues of Votann—pragmatic cloned Kin and Ironkin mining the Galactic Core under ancient Votann AI cores.',
      zhCurrentCanon: '九/十版重塑为沃坦联盟：在远古人工智能“沃坦”指引下于银河核心采掘拓荒的务实亲族与铁亲族。',
      jump: { label: "The High Kâhl's Oath", zhLabel: '高阶卡哈尔之誓', view: 'graph', book: 'the-high-kahls-oath' }
    }
  ],
  editionPacingGap: {
    contextBanner: 'Before 8th Edition (2017), 40K sat frozen at M41.999. Once GW started advancing the clock on a 3-year tabletop edition cycle, human-authored Black Library fiction naturally fell 1–2 editions behind while fleshing out the fallout.',
    zhContextBanner: '在 2017 年第八版之前，40K 时间线长期冻结在 M41.999。自 GW 开启约三年一更的桌面大版本推进后，由人类作家执笔的黑图书馆长篇小说自然滞后 1–2 个版本，用来补完每次重大战役的后续余波。',
    editions: [
      {
        id: 'ed8',
        edition: '8th Edition',
        zhEdition: '第八版',
        years: '2017–2020',
        campaignFocus: 'Great Rift opens, Roboute Guilliman returns, Indomitus Crusade, Plague Wars.',
        zhCampaignFocus: '恐惧大裂隙开启、罗伯特·基里曼回归、不屈远征、瘟疫战争。',
        novelStatus: 'wrapping_up',
        statusLabel: 'Wrapping Up',
        zhStatusLabel: '接近收尾',
        progressPct: 90,
        statusSummary: 'Effectively just concluding in Black Library fiction—Dark Imperium trilogy completed and Dawn of Fire (9 books) wrapped up.',
        zhStatusSummary: '黑图书馆小说线刚基本收官——《黑暗帝国》三部曲与九卷本《火炬黎明》系列均已完结。',
        anchorBooks: [
          { id: 'dark-imperium', fallbackTitle: 'Dark Imperium', zhFallbackTitle: '黑暗帝国', spoiler: false },
          { id: 'the-silent-king-novel', prefix: 'Dawn of Fire: ', zhPrefix: '火炬黎明：', fallbackTitle: 'Dawn of Fire: The Silent King', zhFallbackTitle: '火炬黎明：寂静王', spoiler: false }
        ],
        lagNote: 'Took ~8 years (2017–2025) to resolve the opening Indomitus arc.',
        zhLagNote: '耗时约 8 年（2017–2025）才将不屈远征开篇主线彻底收束。',
        spoilerSensitive: false
      },
      {
        id: 'ed9',
        edition: '9th Edition',
        zhEdition: '第九版',
        years: '2020–2023',
        campaignFocus: 'Pariah Nexus (Necrons), Arks of Omen',
        zhCampaignFocus: '静滞星域（太空死灵）、《恶兆方舟》',
        campaignFocusSpoiler: " (Vashtorr, Lion El'Jonson's return).",
        zhCampaignFocusSpoiler: '（瓦什托尔崛起、狮王莱恩回归）。',
        novelStatus: 'in_progress',
        statusLabel: 'Actively In Progress',
        zhStatusLabel: '正密集推进',
        progressPct: 55,
        statusSummary: 'Actively being resolved right now—novels like The Silent King and Archmagos are only recently tackling Pariah Nexus, pylon replication, and Vashtorr directly.',
        zhStatusSummary: '当前正处于核心推进期——《寂静王》与《大贤者》等近期长篇才刚刚正面处理静滞星域、黑石方尖碑复制与瓦什托尔线。',
        anchorBooks: [
          { id: 'the-silent-king-novel', fallbackTitle: 'The Silent King', zhFallbackTitle: '寂静王', spoiler: false },
          { id: 'archmagos', fallbackTitle: 'Belisarius Cawl: Archmagos', zhFallbackTitle: '贝利撒留·考尔：大贤者', spoiler: true },
          { id: 'lion-son-of-forest', fallbackTitle: 'The Lion: Son of the Forest', zhFallbackTitle: '莱恩：森林之子', spoiler: true }
        ],
        lagNote: "Core 9th-edition campaign threads are currently driving M42's frontier fiction.",
        zhLagNote: '第九版核心战役线正是当下 M42 前沿长篇小说的主要驱动力。',
        spoilerSensitive: true
      },
      {
        id: 'ed10',
        edition: '10th Edition',
        zhEdition: '第十版',
        years: '2023–2026',
        campaignFocus: 'Fourth Tyrannic War (Leviathan).',
        zhCampaignFocus: '第四次泰伦战争（《利维坦》）。',
        novelStatus: 'early_tie_in',
        statusLabel: 'Tie-In Only',
        zhStatusLabel: '仅联动开篇',
        progressPct: 25,
        statusSummary: 'Primarily covered by the Leviathan tie-in novel; deeper integration with the main M42 Core Spine remains relatively thin.',
        zhStatusSummary: '目前主要由《利维坦》主题联动小说覆盖；与 M42 核心主线的深度交汇仍相对单薄。',
        anchorBooks: [
          { id: 'leviathan-hinks', fallbackTitle: 'Leviathan', zhFallbackTitle: '利维坦', spoiler: false }
        ],
        lagNote: 'Awaits deeper narrative crossover with the Guilliman/Cawl/Nihilus spine.',
        zhLagNote: '尚待与基里曼 / 考尔 / 暗黑帝国主线展开更深层剧情联动。',
        spoilerSensitive: false
      },
      {
        id: 'ed11',
        edition: '11th Edition',
        zhEdition: '第十一版',
        years: '2026–',
        campaignFocus: 'Fourth War for Armageddon and new localized theater campaigns.',
        zhCampaignFocus: '第四次阿玛吉多顿战争及全新局部战区战役。',
        novelStatus: 'pending',
        statusLabel: 'Awaiting Deep Fiction',
        zhStatusLabel: '待长篇跟进',
        progressPct: 10,
        statusSummary: 'Tabletop has already moved on to new localized fronts, while major Black Library tie-ins connecting back to the macro M42 arc will take time.',
        zhStatusSummary: '桌面战役已转向全新局部战线，而真正回连至 M42 宏观主线的重量级黑图书馆小说尚需时日。',
        anchorBooks: [],
        emptyAnchorLabel: 'Pending major M42 novels',
        zhEmptyAnchorLabel: '等待重大 M42 主线小说',
        lagNote: 'Reflects the structural ~3–6 year gap between tabletop releases and long-form fiction.',
        zhLagNote: '直观体现了桌面大版本与长篇小说之间约 3–6 年的结构性时间差。',
        spoilerSensitive: false
      }
    ]
  }
};
