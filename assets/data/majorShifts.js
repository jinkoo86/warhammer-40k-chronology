/* Warhammer 40,000 — Major Structural Shifts & Special Lore Events
 * Canonical bilingual dataset (EN / 简体中文) loaded by index.html.
 * All jump targets are validated at build time by scratch/validate_schema.js.
 */
window.MAJOR_SHIFTS_DATA = {
  categories: [
    { id: 'all', label: 'All Shifts', zhLabel: '全部剧变' },
    { id: 'meta', label: 'Real-World / Meta Retcons', zhLabel: '现实版本与设定重构' },
    { id: 'foundations', label: 'M30–M41 Foundations', zhLabel: 'M30–M41 根基重塑' },
    { id: 'indomitus', label: 'Era Indomitus (M42)', zhLabel: '不屈纪元 (M42)' }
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
      jumps: [
        { label: 'Ultramarines Arc', zhLabel: '极限战士路线', view: 'graph', faction: 'ultramarines' },
        { label: 'Mid-M41 Classics Table', zhLabel: 'M41中期经典书目', view: 'table', era: 'era4' }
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
      jumps: [
        { label: 'Heresy Spine Path', zhLabel: '大叛乱主线', view: 'graph', path: 'heresy-spine' },
        { label: 'The End and the Death', zhLabel: '终焉与死亡', view: 'graph', book: 'end-and-the-death' },
        { label: 'M31 Terra on Map', zhLabel: '星图查看 M31 泰拉', view: 'map', world: 'terra', mapEra: 'era2' }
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
      jumps: [
        { label: 'Necrons Arc', zhLabel: '太空死灵路线', view: 'graph', faction: 'necrons' },
        { label: 'The Infinite and the Divine', zhLabel: '无尽与神圣', view: 'graph', book: 'infinite-and-divine' },
        { label: 'Pariah Nexus on Map', zhLabel: '星图查看静滞星域', view: 'map', world: 'pariah-nexus' }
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
      jumps: [
        { label: 'Era Indomitus Books', zhLabel: '不屈纪元书目', view: 'graph', era: 'era6' },
        { label: 'The Fall of Cadia', zhLabel: '卡迪亚之陨', view: 'graph', book: 'fall-of-cadia' },
        { label: 'Cadia Gate on Map', zhLabel: '星图查看卡迪亚之门', view: 'map', world: 'cadia', mapEra: 'era6' }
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
      jumps: [
        { label: 'Lion: Son of the Forest', zhLabel: '莱恩：森林之子', view: 'graph', book: 'lion-son-of-forest' },
        { label: 'Dark Angels Arc', zhLabel: '暗黑天使路线', view: 'graph', faction: 'dark-angels' },
        { label: 'Caliban / Nihilus Map', zhLabel: '星图查看卡利班', view: 'map', world: 'caliban', mapEra: 'era7' }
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
      impactTier: 'Active Fronts',
      zhImpactTier: '当代主战线',
      accent: 'var(--primary)',
      summary: "The Tyranids struck the galactic west (Leviathan), Szarekh's Silent King expanded the Pariah Nexus against Imperium and Chaos alike, and Ultramar entered a renewed reclamation campaign (500 Worlds: Titus) alongside the ongoing struggle over the Nachmund Gauntlet.",
      zhSummary: '泰伦虫巢舰队“利维坦”突袭银河西翼，寂静王萨雷赫向帝国与混沌同时扩张静滞星域，奥特拉玛则伴随纳赫蒙德走廊的拉锯战，开启了新一轮收复战役（《五百世界：泰图斯》）。',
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
      jumps: [
        { label: 'Leviathan Novel', zhLabel: '利维坦小说', view: 'graph', book: 'leviathan-hinks' },
        { label: 'The Silent King', zhLabel: '寂静王小说', view: 'graph', book: 'the-silent-king-novel' },
        { label: 'Ultramar on Map', zhLabel: '星图查看奥特拉玛', view: 'map', world: 'macragge', mapEra: 'era7' }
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
      impactTier: 'Active Campaign',
      zhImpactTier: '当代热点战役',
      accent: 'var(--warning)',
      summary: 'Centered around The Return of Yarrick and Operation Imperator, bringing Armageddon back into focus as a converging flashpoint for Imperial, Ork, and Chaos forces.',
      zhSummary: '围绕《亚瑞克归来》与“帝皇行动”展开，令阿玛吉多顿再度成为帝国、欧克蛮人与混沌多方大军正面交锋的银河焦点。',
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
      jumps: [
        { label: 'Yarrick: The Omnibus', zhLabel: '亚瑞克合集', view: 'graph', omni: 'omni-yarrick' },
        { label: 'Armageddon on Map', zhLabel: '星图查看阿玛吉多顿', view: 'map', world: 'armageddon', mapEra: 'era7' },
        { label: 'M42+ Data Table', zhLabel: 'M42+ 书目数据表', view: 'table', era: 'era7' }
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
  ]
};
