// Preserves RegExp literals for faction matching
export const FACTION_GUIDES = [
      {
        "id": "ultramarines",
        "category": "loyalist",
        "name": "Ultramarines",
        "zhName": "极限战士",
        "vibe": "Statesmen & Titans",
        "zhVibe": "战略家与帝国中流砥柱",
        "tagline": "Tactical nobility, empire-building, and Guilliman’s burden across 10,000 years.",
        "zhTagline": "跨越一万年的战术典范、奥特拉玛治国之道与基里曼的重担。",
        "overview": "The poster-child XIII Legion are far richer on the page than their reputation: pragmatic empire-builders wrestling with grief, civil duty, and holding a fractured galaxy together.",
        "zhOverview": "第十三军团绝非刻板印象中的“模板蓝莓”：他们是务实的帝国缔造者，在悲痛、职责与维系支离破碎的银河之间艰难前行。",
        "color": "var(--faction-ultramarines-base)",
        "startId": "know-no-fear",
        "coreArc": [
          "first-heretic",
          "know-no-fear",
          "betrayer",
          "nightbringer",
          "warriors-of-ultramar",
          "avenging-son",
          "dark-imperium",
          "plague-war",
          "godblight"
        ],
        "omniIds": [
          "omni-dawn-of-fire"
        ],
        "worldIds": [
          "macragge",
          "terra"
        ],
        "rivals": [
          "word-bearers",
          "blood-angels",
          "necrons",
          "custodes-terra"
        ],
        "regex": /ultramarine|guilliman|ventris/i
      },
      {
        "id": "blood-angels",
        "category": "loyalist",
        "name": "Blood Angels",
        "zhName": "圣血天使",
        "vibe": "Tragic Nobility",
        "zhVibe": "悲剧崇高与嗜血诅咒",
        "tagline": "Angelic warriors fighting the Red Thirst and the grief of Sanguinius.",
        "zhTagline": "在红渴与圣吉列斯陨落之痛中奋战不息的带翼天使战士。",
        "overview": "Masters of art and slaughter alike, the IX Legion bear the twin curses of the Red Thirst and Black Rage — making every heroic stand a quiet battle against their own monsters.",
        "zhOverview": "第九军团兼具艺术优雅与雷霆杀戮，身负红渴与黑怒的双重诅咒——每一次英勇坚守，都是与体内心魔的生死博弈。",
        "color": "var(--faction-blood-angels-base)",
        "startId": "dante",
        "coreArc": [
          "echoes-of-eternity",
          "end-and-the-death",
          "deus-encarmine",
          "dante",
          "devastation-of-baal",
          "astorath-angel-of-mercy",
          "darkness-in-the-blood"
        ],
        "omniIds": [
          "omni-lords-of-blood"
        ],
        "worldIds": [
          "baal",
          "terra"
        ],
        "rivals": [
          "ultramarines",
          "tyranids",
          "dark-angels",
          "world-eaters"
        ],
        "regex": /blood angel|dante|sanguini|astorath|flesh tearer/i
      },
      {
        "id": "dark-angels",
        "category": "loyalist",
        "name": "Dark Angels",
        "zhName": "暗黑天使",
        "vibe": "Gothic Secrets",
        "zhVibe": "哥特秘辛与赎罪骑士",
        "tagline": "Arthurian knights hunting the Fallen and welcoming their returned Primarch.",
        "zhTagline": "追猎堕天使、并在第41千年迎回基因原体的古老骑士修会。",
        "overview": "The First Legion guard a ten-thousand-year shame inside monastic space fortresses. Expect knightly paranoia, layered conspiracies, and Lion El’Jonson’s gripping modern return.",
        "zhOverview": "第一军团在修道院般的太空要塞中隐匿着跨越万年的羞耻与秘密，充斥着骑士偏执、层层阴谋，以及莱恩·艾尔庄森震撼的现代回归。",
        "color": "var(--faction-dark-angels-base)",
        "startId": "lion-son-of-forest",
        "coreArc": [
          "angels-of-darkness",
          "the-purging-of-kadillus",
          "ravenwing",
          "master-of-sanctity",
          "the-unforgiven",
          "war-of-secrets",
          "cypher-lord-of-the-fallen",
          "lazarus-enmitys-edge",
          "lion-son-of-forest"
        ],
        "omniIds": [],
        "worldIds": [
          "caliban",
          "nihilus-veil"
        ],
        "rivals": [
          "space-wolves",
          "blood-angels",
          "black-legion",
          "custodes-terra"
        ],
        "regex": /dark angel|fallen|lion\b|cypher/i
      },
      {
        "id": "space-wolves",
        "category": "loyalist",
        "name": "Space Wolves",
        "zhName": "太空野狼",
        "vibe": "Mythic Sagas",
        "zhVibe": "北欧史诗与孤狼誓约",
        "tagline": "Frost-born berserkers, loyal brotherhoods, and the Emperor’s executioners.",
        "zhTagline": "霜雪与长啸中铸就的兄弟情谊，帝国最致命的“刽子手”军团。",
        "overview": "Far more cunning than their howling facade suggests, the Vlka Fenryka blend Viking saga warmth with grim ruthlessness against traitors, witches, and alien tyrants.",
        "zhOverview": "芬里斯之狼远比表面咆哮的狂战士更加狡黠深沉；他们将北欧萨迦的炽热温情与对叛徒、巫师及异形暴君的冷酷铁血融为一体。",
        "color": "var(--faction-space-wolves-base)",
        "startId": "space-wolf",
        "coreArc": [
          "thousand-sons",
          "prospero-burns",
          "emperors-gift",
          "space-wolf",
          "ragnars-claw",
          "grey-hunter",
          "the-wolftime",
          "ghazghkull-thraka-prophet"
        ],
        "omniIds": [
          "omni-hh-prospero"
        ],
        "worldIds": [
          "fenris",
          "prospero",
          "armageddon"
        ],
        "rivals": [
          "thousand-sons",
          "dark-angels",
          "inquisition",
          "orks"
        ],
        "regex": /space wolv|fenris|ragnar|logan/i
      },
      {
        "id": "imperial-fists",
        "category": "loyalist",
        "name": "Imperial Fists",
        "zhName": "帝国之拳",
        "vibe": "Unbroken Siege",
        "zhVibe": "铁壁守城与永不屈服",
        "tagline": "Unbreakable siege masters, defenders of Terra, and architects of the Last Wall.",
        "zhTagline": "坚不可摧的攻城大师、神圣泰拉的守望者与最终之墙的缔造者。",
        "overview": "Masters of fortification and stubborn endurance, the VII Legion stood at Terra’s walls against Horus, rebuilt from the War of the Beast, and spawned iconic chapters like Black Templars and Crimson Fists.",
        "zhOverview": "精于筑城与苦战的第七军团在泰拉城墙死战荷鲁斯，于野兽战争浴火重生，并繁衍出黑色圣堂与绯红之拳等标志性子团。",
        "color": "var(--faction-imperial-fists-base)",
        "startId": "i-am-slaughter",
        "coreArc": [
          "solar-war",
          "saturnine",
          "i-am-slaughter",
          "the-last-wall",
          "the-last-son-of-dorn",
          "fist-of-the-imperium",
          "ashes-of-imperium"
        ],
        "omniIds": [],
        "worldIds": [
          "terra",
          "armageddon",
          "rynns-world"
        ],
        "rivals": [
          "iron-warriors",
          "orks",
          "black-templars",
          "crimson-fists"
        ],
        "regex": /imperial fist|dorn|lysander/i
      },
      {
        "id": "black-templars",
        "category": "loyalist",
        "parentLineage": "imperial-fists",
        "lineageLabel": "Second Founding of Imperial Fists",
        "zhLineageLabel": "帝国之拳二次建军子团",
        "name": "Black Templars",
        "zhName": "黑色圣堂",
        "vibe": "Fanatical Crusaders",
        "zhVibe": "狂热远征军与誓言骑士",
        "tagline": "Endless fleet-bound zealots who shattered the Codex limit to crusade forever.",
        "zhTagline": "永不停歇的舰队狂热圣战军，誓以信仰与链锯剑踏遍星海。",
        "overview": "Founded by Sigismund from the most zealous veterans of the Imperial Fists, the Black Templars wage an eternal crusade against heretics and xenos—anchored by Helsreach, the War for Armageddon, and Dawn of Fire.",
        "zhOverview": "由初代帝皇冠军西吉斯蒙德自帝国之拳最狂热的老兵创建，黑色圣堂永恒远征于银河之间——核心代表作涵盖《赫尔斯里奇》、《阿玛吉多顿战争》与《烈焰黎明》。",
        "color": "var(--faction-black-templars-base)",
        "startId": "helsreach",
        "coreArc": [
          "helsreach",
          "the-eternal-crusader",
          "blood-and-fire",
          "the-last-wall",
          "throne-of-light",
          "the-iron-kingdom",
          "fulgrim-the-perfect-son"
        ],
        "omniIds": [
          "omni-armageddon"
        ],
        "worldIds": [
          "armageddon",
          "terra"
        ],
        "rivals": [
          "orks",
          "imperial-fists",
          "emperors-children",
          "black-legion"
        ],
        "regex": /black templar/i
      },
      {
        "id": "crimson-fists",
        "category": "loyalist",
        "parentLineage": "imperial-fists",
        "lineageLabel": "Second Founding of Imperial Fists",
        "zhLineageLabel": "帝国之拳二次建军子团",
        "name": "Crimson Fists",
        "zhName": "猩红之拳",
        "vibe": "Last-Stand Survival",
        "zhVibe": "绝境死守与铁血坚韧",
        "tagline": "Dorn's resilient sons rebuilding from near-extinction on Rynn's World.",
        "zhTagline": "在莱恩世界灭顶灾难中浴火重生的多恩子嗣。",
        "overview": "After a catastrophic Ork invasion destroyed their fortress-monastery, Chapter Master Pedro Kantor led the Crimson Fists in one of 40K's greatest survival epics.",
        "zhOverview": "在兽人入侵摧毁战团修道院后，战团长佩德罗·坎托率领幸存的猩红之拳上演了战锤 40K 最悲壮的绝境求生史诗。",
        "color": "var(--faction-crimson-fists-base)",
        "startId": "rynns-world",
        "coreArc": [
          "rynns-world",
          "legacy-of-dorn",
          "traitors-gorge",
          "the-last-wall",
          "pedro-kantor-the-vengeful-fist"
        ],
        "omniIds": [
          "omni-crimson-fists"
        ],
        "worldIds": [
          "rynns-world"
        ],
        "rivals": [
          "orks",
          "imperial-fists",
          "black-templars"
        ],
        "regex": /crimson fist|kantor/i
      },
      {
        "id": "soul-drinkers",
        "category": "loyalist",
        "parentLineage": null,
        "lineageLabel": "Disputed Lineage (See Phalanx)",
        "zhLineageLabel": "血脉存疑（详见《山阵号》）",
        "name": "Soul Drinkers",
        "zhName": "饮魂者",
        "vibe": "Renegade Loyalists",
        "zhVibe": "流亡忠诚派与突变悲剧",
        "tagline": "Outcast Space Marines cursed by mutation yet fiercely loyal to the Emperor.",
        "zhTagline": "惨遭变异诅咒、被帝国放逐却依旧誓死效忠帝皇的悲情战团。",
        "overview": "A complete six-novel saga following Sarpedon and the Soul Drinkers—hunted by the Imperium and Inquisition while fighting Chaos across the galaxy. Phalanx reveals their true gene-seed mystery.",
        "zhOverview": "完整的六卷长篇传奇，追踪萨佩东与饮魂者在遭到帝国与审判庭追猎的同时依然抗击混沌。《山阵号》揭示了他们真实的基因种子之谜。",
        "color": "var(--faction-soul-drinkers-base)",
        "startId": "soul-drinker",
        "coreArc": [
          "soul-drinker",
          "the-bleeding-chalice",
          "crimson-tears",
          "chapter-war",
          "hellforged",
          "phalanx"
        ],
        "omniIds": [],
        "worldIds": [
          "galaxy-wide",
          "terra"
        ],
        "rivals": [
          "imperial-fists",
          "inquisition",
          "adeptus-mechanicus"
        ],
        "regex": /soul drinker/i
      },
      {
        "id": "white-scars",
        "category": "loyalist",
        "name": "White Scars",
        "zhName": "白色疤痕",
        "vibe": "Lightning & Joy",
        "zhVibe": "疾风雷霆与自在诗魂",
        "tagline": "Speed-born steppes warriors laughing in the teeth of Horus and Mortarion.",
        "zhTagline": "驰骋草原风暴的闪电骑士，在叛军狂潮面前依然放声大笑。",
        "overview": "Chris Wraight’s celebrated White Scars arc transformed the V Legion into one of 40k’s deepest factions: cultured poets and philosophers who strike like lightning and prize freedom above dogma.",
        "zhOverview": "克里斯·赖特笔下的白色疤痕令第五军团跃升为40K最具深度的阵营之一：兼具诗人哲思与雷霆机动，珍视自由胜过冰冷教条。",
        "color": "var(--faction-white-scars-base)",
        "startId": "scars",
        "coreArc": [
          "jaghatai-khan-warhawk",
          "scars",
          "the-path-of-heaven",
          "warhawk-sot",
          "saturnine"
        ],
        "omniIds": [
          "omni-masters-of-hunt"
        ],
        "worldIds": [
          "prospero",
          "terra"
        ],
        "rivals": [
          "death-guard",
          "alpha-legion",
          "emperors-children",
          "thousand-sons"
        ],
        "regex": /white scar|jaghatai|khan\b|chogoris/i
      },
      {
        "id": "raven-guard",
        "category": "loyalist",
        "name": "Raven Guard",
        "zhName": "暗鸦守卫",
        "vibe": "Shadow Guerrillas",
        "zhVibe": "暗影游击与精准斩首",
        "tagline": "Stealth survivors of Isstvan V waging precision war from the dark.",
        "zhTagline": "伊斯特凡V的幸存者，在暗影中以手术刀般的奇袭捍卫弱者。",
        "overview": "Nearly annihilated at the Drop Site Massacre, the XIX Legion learned to win through misdirection, ambush, and liberating the oppressed rather than brutal attrition.",
        "zhOverview": "在登陆场大屠杀几乎覆灭后，第十九军团学会以伪装、伏击与精准斩首克敌制胜，始终是黑暗中最锋利的利刃。",
        "color": "var(--faction-raven-guard-base)",
        "startId": "deliverance-lost",
        "coreArc": [
          "ravens-flight",
          "deliverance-lost",
          "shrike",
          "cadian-blood",
          "damocles-anthology"
        ],
        "omniIds": [],
        "worldIds": [
          "isstvan",
          "terra",
          "nihilus-veil"
        ],
        "rivals": [
          "alpha-legion",
          "word-bearers",
          "tau-empire",
          "iron-hands"
        ],
        "regex": /raven guard|corax|corvus|deliverance|shrike/i
      },
      {
        "id": "salamanders",
        "category": "loyalist",
        "name": "Salamanders",
        "zhName": "火蜥蜴",
        "vibe": "Forge & Humanity",
        "zhVibe": "熔炉圣火与凡人守护",
        "tagline": "Vulcan’s compassionate smith-warriors defending civilians at any cost.",
        "zhTagline": "伏尔甘的慈悲铁匠战士，不惜代价守护凡人生命的圣火之盾。",
        "overview": "Unlike most Space Marines, the XVIII Legion live alongside ordinary families on volcanic Nocturne and embody the Promethean Creed: sacrifice yourself before abandoning the innocent.",
        "zhOverview": "与其他冷漠的星际战士不同，第十八军团扎根夜曲星凡人之间，践行普罗米修斯信条：宁可自我牺牲，绝不抛弃无辜生灵。",
        "color": "var(--faction-salamanders-base)",
        "startId": "salamander-novel",
        "coreArc": [
          "vulkan-lives",
          "deathfire",
          "old-earth",
          "salamander-novel",
          "firedrake-novel",
          "nocturne-novel",
          "salamanders-rebirth"
        ],
        "omniIds": [
          "omni-lords-of-nocturne"
        ],
        "worldIds": [
          "galaxy-wide",
          "ullanor"
        ],
        "rivals": [
          "drukhari",
          "orks",
          "iron-hands",
          "night-lords"
        ],
        "regex": /salamander|vulkan|nocturne/i
      },
      {
        "id": "iron-hands",
        "category": "loyalist",
        "name": "Iron Hands",
        "zhName": "钢铁之手",
        "vibe": "Cold Logic",
        "zhVibe": "冰冷算计与血肉苦弱",
        "tagline": "Bitter cyborg zealots traumatized by their Primarch’s death on Isstvan V.",
        "zhTagline": "饱受原体陨落创伤、以冰冷逻辑与机械义肢武装自身的钢铁修会。",
        "overview": "Convinced that emotion and flesh killed Ferrus Manus, the X Legion purge weakness mercilessly — creating tense, fascinating clashes between ruthless efficiency, grief, and Mars’s secret agendas.",
        "zhOverview": "坚信情感与血肉害死了费鲁斯·马努斯，第十军团冷酷地剔除一切软弱——在绝对理性、隐秘悲恸与火星政治之间极具张力。",
        "color": "var(--faction-iron-hands-base)",
        "startId": "wrath-of-iron",
        "coreArc": [
          "ferrus-manus-gorgon",
          "fulgrim",
          "wrath-of-iron",
          "eye-of-medusa",
          "voice-of-mars"
        ],
        "omniIds": [],
        "worldIds": [
          "isstvan",
          "eye-of-terror",
          "terra"
        ],
        "rivals": [
          "emperors-children",
          "adeptus-mechanicus",
          "salamanders",
          "raven-guard"
        ],
        "regex": /iron hand|ferrus|medusa|stronos/i
      },
      {
        "id": "black-legion",
        "category": "chaos",
        "name": "Black Legion",
        "zhName": "黑色军团",
        "vibe": "Long War Empire",
        "zhVibe": "漫长战争与黑袍统御",
        "tagline": "Abaddon’s forged brotherhood rising from Horus’s ashes to break Cadia.",
        "zhTagline": "阿巴顿自荷鲁斯灰烬中铸就的新兄弟会，亲手撕裂卡迪亚与银河。",
        "overview": "Ongoing series (Book 3 awaited). Follow humanity’s greatest fall from the Great Crusade through Extinction, The Talon of Horus, and Black Legion to Abaddon’s 13th Black Crusade.",
        "zhOverview": "见证从充满希望的大远征（影月苍狼/荷鲁斯之子），经由恐惧之眼的残酷军团内战，直至阿巴顿第十三次黑色远征撕裂银河的完整史诗。",
        "color": "var(--faction-black-legion-base)",
        "startId": "talon-of-horus",
        "coreArc": [
          "horus-rising",
          "extinction-adb",
          "talon-of-horus",
          "black-legion",
          "fall-of-cadia"
        ],
        "omniIds": [
          "omni-hh-crusade"
        ],
        "worldIds": [
          "eye-of-terror",
          "isstvan",
          "cadia"
        ],
        "rivals": [
          "black-templars",
          "astra-militarum",
          "ultramarines",
          "sons-of-horus"
        ],
        "parentLineage": "sons-of-horus",
        "lineageLabel": "Forged from Sons of Horus",
        "zhLineageLabel": "源自荷鲁斯之子残部",
        "regex": /black legion|abaddon/i
      },
      {
        "id": "sons-of-horus",
        "category": "chaos",
        "parentLineage": null,
        "name": "Sons of Horus",
        "zhName": "荷鲁斯之子 / 影月苍狼",
        "vibe": "30K Brotherhood & Fall",
        "zhVibe": "大远征荣光与悲剧堕落",
        "tagline": "The Warmaster's XVI Legion—from Great Crusade glory to the Siege of Terra.",
        "zhTagline": "战帅荷鲁斯的第十六军团——从大远征巅峰滑向泰拉围城战的深渊。",
        "overview": "Experience the original Horus Heresy arc through the Luna Wolves and Sons of Horus, whose shattered remnants later became Abaddon's Black Legion.",
        "zhOverview": "通过影月苍狼与荷鲁斯之子的视角体验原初《荷鲁斯之乱》主线，其溃散残部日后化为阿巴顿的黑色军团。",
        "color": "var(--faction-sons-of-horus-base)",
        "startId": "horus-rising",
        "coreArc": [
          "wolf-of-ash-and-fire",
          "horus-rising",
          "false-gods",
          "galaxy-in-flames",
          "solar-war",
          "saturnine"
        ],
        "omniIds": [
          "omni-hh-crusade"
        ],
        "worldIds": [
          "isstvan",
          "terra"
        ],
        "rivals": [
          "black-legion",
          "imperial-fists",
          "word-bearers"
        ],
        "regex": /sons of horus|luna wolves/i
      },
      {
        "id": "night-lords",
        "category": "chaos",
        "name": "Night Lords",
        "zhName": "午夜领主",
        "vibe": "Anti-Hero Horror",
        "zhVibe": "反英雄恐怖与破碎羁绊",
        "tagline": "Scavenging terror-marines clinging to cynical brotherhood in the dark.",
        "zhTagline": "游走于黑暗边缘的恐怖劫掠者，于愤世嫉俗中维系最后的兄弟情谊。",
        "overview": "Aaron Dembski-Bowden’s Night Lords Omnibus is widely hailed as Black Library’s finest villain-POV series — darkly funny, heartbreaking, and brutally honest.",
        "zhOverview": "亚伦·登布斯基-鲍登的《午夜领主》三部曲被公认为黑图书馆最顶尖的反派视角杰作——冷峻幽默、残忍真实而又令人唏嘘。",
        "color": "var(--faction-night-lords-base)",
        "startId": "soul-hunter",
        "coreArc": [
          "soul-hunter",
          "blood-reaver",
          "void-stalker"
        ],
        "omniIds": [
          "omni-night-lords"
        ],
        "worldIds": [
          "maelstrom",
          "eye-of-terror"
        ],
        "rivals": [
          "red-corsairs",
          "aeldari",
          "blood-angels",
          "salamanders"
        ],
        "regex": /night lord|curze|talos|konrad/i
      },
      {
        "id": "iron-warriors",
        "category": "chaos",
        "name": "Iron Warriors",
        "zhName": "钢铁勇士",
        "vibe": "Industrial Siege",
        "zhVibe": "工业绞肉与钢铁怨恨",
        "tagline": "Bitter siege-masters forging daemon engines behind Medrengard’s walls.",
        "zhTagline": "蛰伏于梅德伦加德铁壁之后、驱动恶魔引擎的冷酷围城大师。",
        "overview": "Resentful pragmatists who treat Chaos as a weapon rather than a religion — defined by Storm of Iron’s brutal trench math and Honsou’s ruthless campaigns.",
        "zhOverview": "将混沌视为工具而非信仰的愤世实用主义者，以《钢铁风暴》冷酷的堑壕算计与洪索的惨烈攻城战闻名于世。",
        "color": "var(--faction-iron-warriors-base)",
        "startId": "storm-of-iron",
        "coreArc": [
          "storm-of-iron",
          "dead-sky-black-sun",
          "the-chapters-due",
          "echoes-of-the-long-war",
          "brutal-kunnin"
        ],
        "omniIds": [
          "omni-iron-warriors"
        ],
        "worldIds": [
          "eye-of-terror",
          "macragge"
        ],
        "rivals": [
          "imperial-fists",
          "ultramarines",
          "orks",
          "adeptus-mechanicus"
        ],
        "regex": /iron warrior|perturabo|honsou|medrengard/i
      },
      {
        "id": "world-eaters",
        "category": "chaos",
        "name": "World Eaters",
        "zhName": "吞世者",
        "vibe": "Tragic Fury",
        "zhVibe": "悲剧狂怒与血神祭坛",
        "tagline": "Broken berserkers enslaved to the Butcher’s Nails and Khorne’s rage.",
        "zhTagline": "沦为屠夫之钉与恐虐狂怒奴隶的悲剧狂战士军团。",
        "overview": "Far more tragic than mindless monsters: the XII Legion’s fall through Angron’s agony and Khârn’s brotherhood makes Betrayer one of the most heartbreaking novels in 40k.",
        "zhOverview": "远非无脑嗜血怪物：安格朗深入骨髓的折磨与卡恩对兄弟的执念，使《背叛者》成为战锤40K最令人心碎的经典之一。",
        "color": "var(--faction-world-eaters-base)",
        "startId": "betrayer",
        "coreArc": [
          "lord-of-the-red-sands",
          "betrayer",
          "echoes-of-eternity",
          "emperors-gift",
          "shroud-of-night",
          "angron-red-angel"
        ],
        "omniIds": [
          "omni-hh-crusade"
        ],
        "worldIds": [
          "isstvan",
          "armageddon",
          "terra"
        ],
        "rivals": [
          "blood-angels",
          "ultramarines",
          "grey-knights",
          "alpha-legion"
        ],
        "regex": /world eater|angron|kharn|khârn/i
      },
      {
        "id": "death-guard",
        "category": "chaos",
        "name": "Death Guard",
        "zhName": "死亡守卫",
        "vibe": "Rot & Inevitability",
        "zhVibe": "腐朽绝望与宿命沉沦",
        "tagline": "Unstoppable plague legions spreading Nurgle’s grim patience across the stars.",
        "zhTagline": "散播纳垢冰冷恩赐、以顽强耐力缓慢吞噬星辰的瘟疫军团。",
        "overview": "No dedicated 40k omnibus exists yet — The Lords of Silence stands as the modern centerpiece alongside Dark Imperium (vs. Ultramarines) and 30k anchors The Buried Dagger & Warhawk.",
        "zhOverview": "从加罗驾驶艾森斯坦号的绝望逃亡，到沃克斯扣人心弦的当代杰作《寂静领主》与奥特拉玛瘟疫战争。",
        "color": "var(--faction-death-guard-base)",
        "startId": "lords-of-silence",
        "coreArc": [
          "flight-eisenstein",
          "the-buried-dagger",
          "warhawk-sot",
          "lords-of-silence",
          "realm-of-silence",
          "dark-imperium",
          "plague-war",
          "godblight"
        ],
        "omniIds": [],
        "worldIds": [
          "macragge",
          "terra",
          "cadia"
        ],
        "rivals": [
          "white-scars",
          "ultramarines",
          "adepta-sororitas",
          "word-bearers"
        ],
        "regex": /death guard|mortarion|typhus|vorx/i
      },
      {
        "id": "thousand-sons",
        "category": "chaos",
        "name": "Thousand Sons",
        "zhName": "千子军团",
        "vibe": "Forbidden Magic",
        "zhVibe": "禁忌巫术与尘封宿命",
        "tagline": "Scholar-sorcerers damned by pride, hope, and the Rubric of Ahriman.",
        "zhTagline": "因求知傲慢与阿里曼魔咒而沦为灰烬与巫师的悲剧学者军团。",
        "overview": "The XV Legion sought enlightenment and shattered Terra’s salvation instead. Track Magnus’s tragedy at Prospero and Ahriman’s relentless modern quest to undo the Rubric.",
        "zhOverview": "第十五军团追寻真理却意外摧毁人类的希望。追踪马格努斯在普罗斯佩罗的覆灭以及阿里曼竭力逆转魔咒的现代征途。",
        "color": "var(--faction-thousand-sons-base)",
        "startId": "thousand-sons",
        "coreArc": [
          "thousand-sons",
          "prospero-burns",
          "ahriman-exile",
          "ahriman-sorcerer",
          "ahriman-unchanged",
          "ahriman-eternal"
        ],
        "omniIds": [
          "omni-ahriman",
          "omni-hh-prospero"
        ],
        "worldIds": [
          "prospero",
          "eye-of-terror"
        ],
        "rivals": [
          "space-wolves",
          "grey-knights",
          "inquisition",
          "black-legion"
        ],
        "regex": /thousand son|magnus|ahriman|prospero/i
      },
      {
        "id": "emperors-children",
        "category": "chaos",
        "name": "Emperor's Children",
        "zhName": "帝皇之子",
        "vibe": "Decadent Hubris",
        "zhVibe": "极乐傲慢与疯癫造物",
        "tagline": "Perfection-obsessed duelists, sensory horrors, and Fabius Bile’s dark science.",
        "zhTagline": "执迷完美的堕落剑士、色孽感官梦魇，以及法比乌斯·拜尔的疯狂科学。",
        "overview": "Watch pride curdle into Slaaneshi excess in Fulgrim, then follow the III Legion’s mad former apothecary through Black Library’s acclaimed Fabius Bile trilogy.",
        "zhOverview": "见证骄傲在《福格瑞姆》中腐化为色孽纵欲，再跟随第三军团疯狂的前药剂师踏入广受好评的《法比乌斯·拜尔》三部曲。",
        "color": "var(--faction-emperors-children-base)",
        "startId": "fulgrim",
        "coreArc": [
          "fulgrim",
          "lord-of-excess",
          "fulgrim-the-perfect-son"
        ],
        "omniIds": [],
        "worldIds": [
          "isstvan",
          "eye-of-terror"
        ],
        "rivals": [
          "iron-hands",
          "fabius-bile",
          "black-templars",
          "aeldari"
        ],
        "regex": /emperor's children|fulgrim|lucius/i
      },
      {
        "id": "fabius-bile",
        "category": "chaos",
        "parentLineage": "emperors-children",
        "lineageLabel": "Splinter of Emperor's Children",
        "zhLineageLabel": "源自帝皇之子药剂师派系",
        "name": "Fabius Bile & Consortium",
        "zhName": "法比乌斯·拜尔与联合体",
        "vibe": "Mad-Science Biotech",
        "zhVibe": "疯狂生化与无神论科学怪杰",
        "tagline": "Chaos's skeptical flesh-sculptor engineering \"New Men\" to outlast humanity.",
        "zhTagline": "冷眼蔑视混沌诸神的疯狂基因大师，企图缔造取代人类的“新人类”。",
        "overview": "One of Black Library's sharpest character studies: Josh Reynolds's acclaimed trilogy and shorts, feeding directly into Fabius Bile's M42 clash with Belisarius Cawl in Genefather.",
        "zhOverview": "黑图书馆最富魅力的角色三部曲之一：记录拜尔与联合体的荒诞野心，并直接衔接到 M42《基因之父》中与考尔的正面对决。",
        "color": "var(--faction-fabius-bile-base)",
        "startId": "fabius-bile-primogenitor",
        "coreArc": [
          "fabius-bile-primogenitor",
          "fabius-bile-clonelord",
          "fabius-bile-manflayer",
          "genefather"
        ],
        "omniIds": [
          "omni-fabius-bile"
        ],
        "worldIds": [
          "eye-of-terror",
          "commorragh"
        ],
        "rivals": [
          "emperors-children",
          "adeptus-mechanicus",
          "drukhari"
        ],
        "regex": /fabius bile|consortium/i
      },
      {
        "id": "alpha-legion",
        "category": "chaos",
        "name": "Alpha Legion",
        "zhName": "阿尔法军团",
        "vibe": "Spycraft & Lies",
        "zhVibe": "谍网谜局与层层伪装",
        "tagline": "Infiltrators, double agents, and warbands whose true loyalties stay hidden.",
        "zhTagline": "双重间谍、千层阴谋与至今无人知晓真实立场的神秘军团。",
        "overview": "I am Alpharius. This is a lie. Dive into Black Library’s sharpest espionage fiction — from the Cabal twist of Legion to Mike Brooks’s witty modern Harrowmaster.",
        "zhOverview": "“我即是阿尔法瑞斯，这是一句谎言。”深入黑图书馆最烧脑的谍战小说——从《军团》的惊天反转到当代犀利的《叛逆者：劫掠大师》。",
        "color": "var(--faction-alpha-legion-base)",
        "startId": "renegades-harrowmaster",
        "coreArc": [
          "alpharius-head-of-hydra",
          "legion-hh",
          "hunters-moon",
          "shroud-of-night",
          "renegades-harrowmaster"
        ],
        "omniIds": [],
        "worldIds": [
          "terra",
          "cadia",
          "nihilus-veil"
        ],
        "rivals": [
          "raven-guard",
          "white-scars",
          "inquisition",
          "world-eaters"
        ],
        "regex": /alpha legion|alpharius|omegon|harrowmaster/i
      },
      {
        "id": "word-bearers",
        "category": "chaos",
        "name": "Word Bearers",
        "zhName": "怀言者",
        "vibe": "Dark Zealot Cult",
        "zhVibe": "黑暗狂信与原初异端",
        "tagline": "The architects of the Heresy and fanatic apostles of the Primordial Truth.",
        "zhTagline": "荷鲁斯之乱的真正策划者，“原初真理”最狂热的黑暗传教士。",
        "overview": "Humiliated at Monarchia, Lorgar’s XVII Legion ignited the Heresy decades before Horus turned — and still wage merciless ideological war via dark apostles like Marduk.",
        "zhOverview": "在莫纳奇亚蒙羞后，洛嘉的第十七军团早在荷鲁斯叛变数十年前便埋下异端火种，至今仍以黑暗使徒之名发动信仰圣战。",
        "color": "var(--faction-word-bearers-base)",
        "startId": "first-heretic",
        "coreArc": [
          "first-heretic",
          "know-no-fear",
          "betrayer",
          "dark-apostle",
          "dark-disciple",
          "dark-creed"
        ],
        "omniIds": [
          "omni-word-bearers"
        ],
        "worldIds": [
          "eye-of-terror",
          "macragge",
          "isstvan"
        ],
        "rivals": [
          "ultramarines",
          "raven-guard",
          "death-guard",
          "inquisition"
        ],
        "regex": /word bearer|lorgar|erebus|marduk/i
      },
      {
        "id": "red-corsairs",
        "category": "chaos",
        "name": "Red Corsairs",
        "zhName": "红海盗",
        "vibe": "Renegade Pirates",
        "zhVibe": "叛变海盗与漩涡霸权",
        "tagline": "Huron Blackheart’s fierce pirate-empire raiding out of the Maelstrom.",
        "zhTagline": "休伦·黑心盘踞于大漩涡之中、劫掠四方的叛变海盗帝国。",
        "overview": "Not bound by 10,000-year Heresy dogmas, the Red Corsairs attract modern Space Marine renegades — making Huron Blackheart the galaxy’s deadliest pirate king.",
        "zhOverview": "不受一万年前旧军团教条束缚，红海盗广泛吸纳当代叛变星际战士——令休伦·黑心成为全银河最危险的海盗之王。",
        "color": "var(--faction-red-corsairs-base)",
        "startId": "huron-blackheart-maelstrom",
        "coreArc": [
          "blood-reaver",
          "tyrant-of-the-hollow-worlds",
          "huron-blackheart-maelstrom"
        ],
        "omniIds": [],
        "worldIds": [
          "maelstrom"
        ],
        "rivals": [
          "night-lords",
          "space-wolves",
          "black-legion",
          "astra-militarum"
        ],
        "regex": /red corsair|huron|maelstrom|badab/i
      },
      {
        "id": "astra-militarum",
        "category": "imperium",
        "name": "Astra Militarum",
        "zhName": "星界军",
        "vibe": "Mud & Grit",
        "zhVibe": "凡人血肉与战壕铁律",
        "tagline": "Ordinary soldiers holding back monsters with flashlights, grit, and gallows humor.",
        "zhTagline": "普通凡人士兵凭激光枪、坚韧意志与黑色幽默直面无尽梦魇。",
        "overview": "No transhuman armor — just men and women facing gods and horrors. Home to Black Library’s most beloved classics: Gaunt’s Ghosts, Ciaphas Cain satire, and Yarrick’s sieges.",
        "zhOverview": "没有超人基因与动力甲——只有以血肉之躯对抗神明与恐怖的普通男女。汇聚了冈特的幽灵、凯法斯·凯恩与亚瑞克等传世经典。",
        "color": "var(--faction-astra-militarum-base)",
        "startId": "first-and-only",
        "coreArc": [
          "first-and-only",
          "ghostmaker",
          "necropolis",
          "for-the-emperor",
          "angel-of-fire",
          "imperial-creed",
          "cadia-stands",
          "fall-of-cadia"
        ],
        "omniIds": [
          "omni-gaunts-founding",
          "omni-cain-hero",
          "omni-yarrick",
          "omni-armageddon"
        ],
        "worldIds": [
          "sabbat",
          "cadia",
          "perlia",
          "armageddon"
        ],
        "rivals": [
          "orks",
          "black-legion",
          "inquisition",
          "adeptus-mechanicus"
        ],
        "regex": /astra militarum|imperial guard|gaunt|cain|yarrick|krieg|cadia|catachan|valhall|tanith|macharius|tallarn|mordian|steel legion|commissar|regiment|elysian|militarum|tempestus/i
      },
      {
        "id": "inquisition",
        "category": "imperium",
        "name": "Inquisition",
        "zhName": "审判庭",
        "vibe": "Noir Detective",
        "zhVibe": "黑色侦探与异端猎杀",
        "tagline": "Crime thrillers, secret cults, and Eisenhorn/Ravenor/Bequin’s grand shadow war.",
        "zhTagline": "硬核犯罪悬疑、地下邪教阴谋，以及艾森霍恩/拉文纳/贝奎因的暗影战争。",
        "overview": "The best window into everyday Imperial life — hive cities, nobles, psykers, and forbidden relics — led by unforgettable investigators slowly broken by the galaxy they defend.",
        "zhOverview": "窥见帝国普通市民日常的最佳窗口——巢都、贵族、灵能者与禁忌圣物交织，见证调查官们在守护银河的路上被黑暗逐步侵蚀。",
        "color": "var(--faction-inquisition-base)",
        "startId": "xenos",
        "coreArc": [
          "xenos",
          "malleus",
          "hereticus",
          "ravenor",
          "ravenor-returned",
          "ravenor-rogue",
          "magos",
          "bequin"
        ],
        "omniIds": [
          "omni-eisenhorn",
          "omni-ravenor",
          "omni-vaults-of-terra"
        ],
        "worldIds": [
          "scarus",
          "terra",
          "hydraphur"
        ],
        "rivals": [
          "custodes-terra",
          "alpha-legion",
          "grey-knights",
          "astra-militarum"
        ],
        "regex": /inquisition|inquisitor|eisenhorn|ravenor|ordo|bequin/i
      },
      {
        "id": "adeptus-mechanicus",
        "category": "imperium",
        "name": "Adeptus Mechanicus",
        "zhName": "机械修会",
        "vibe": "Weird Science",
        "zhVibe": "机械神教与奇异科学",
        "tagline": "Cyborg priests, walking city-Titans, and forgotten dark-age tech.",
        "zhTagline": "半机械神父、行走的城市级泰坦巨神，以及黑暗科技时代的禁忌遗物。",
        "overview": "Where religion and engineering fuse into rusted awe. Dive into Titan warfare, perilous voyages beyond the galaxy’s edge, and Belisarius Cawl’s dangerously ambitious mind.",
        "zhOverview": "信仰与工程在铁锈与机油中熔铸为令人敬畏的奇观：踏入泰坦军团对决、银河边缘远征与贝利撒留·考尔的宏大构想。",
        "color": "var(--faction-adeptus-mechanicus-base)",
        "startId": "titanicus",
        "coreArc": [
          "titanicus",
          "forges-of-mars",
          "lords-of-mars",
          "gods-of-mars",
          "master-of-mankind",
          "cawl-great-work",
          "genefather",
          "archmagos"
        ],
        "omniIds": [
          "omni-forges-mars"
        ],
        "worldIds": [
          "terra",
          "pariah-nexus",
          "armageddon"
        ],
        "rivals": [
          "iron-hands",
          "necrons",
          "orks",
          "genestealer-cults"
        ],
        "regex": /mechanicus|mars|titan|skitarii|cawl|tech-priest|forge world|legio\b/i
      },
      {
        "id": "adepta-sororitas",
        "category": "imperium",
        "name": "Adepta Sororitas",
        "zhName": "战斗修女",
        "vibe": "Zealot Faith",
        "zhVibe": "炽热信仰与圣光烈焰",
        "tagline": "Power-armored Sisters of Battle burning heresy through sheer miracle-backed devotion.",
        "zhTagline": "身披动力甲、凭奇迹与烈焰荡涤异端的国教圣洁战士。",
        "overview": "Bolters, flamers, cathedrals, and fierce sisterhood — follow Sister Miriya, modern martyrdom anthologies, and Gothic horror masterpieces like Requiem Infernal.",
        "zhOverview": "爆矢枪、喷火器、大教堂与钢铁般的姐妹情谊——跟随米莉娅修女、殉道者故事集与哥特恐怖杰作《炼狱安魂曲》。",
        "color": "var(--faction-adepta-sororitas-base)",
        "startId": "faith-and-fire",
        "coreArc": [
          "faith-and-fire",
          "hammer-and-anvil",
          "requiem-infernal",
          "mark-of-faith",
          "the-book-of-martyrs",
          "the-martyrs-tomb",
          "morvenn-vahl-spear-of-faith"
        ],
        "omniIds": [],
        "worldIds": [
          "galaxy-wide",
          "terra",
          "cadia"
        ],
        "rivals": [
          "death-guard",
          "necrons",
          "word-bearers",
          "inquisition"
        ],
        "regex": /sororitas|sisters of battle|ministorum|celestine/i
      },
      {
        "id": "custodes-terra",
        "category": "imperium",
        "name": "Adeptus Custodes",
        "zhName": "帝国禁军",
        "vibe": "Palace Intrigue",
        "zhVibe": "皇宫暗涌与黄金王座",
        "tagline": "Immortal golden guardians, High Lord politics, and rot beneath Holy Terra.",
        "zhTagline": "不朽黄金守卫、高领主权谋与黄金王座下的深沉腐朽。",
        "overview": "Stand inside the walls of Holy Terra: from the Emperor’s earliest conspiracies in 30k to claustrophobic modern thrillers set in the shadow of a dying palace.",
        "zhOverview": "走入神圣泰拉的巍峨高墙：从30K时期帝国初创的隐秘权谋，到现代在衰朽皇宫阴影下窒息感十足的政治惊悚剧。",
        "color": "var(--faction-custodes-terra-base)",
        "startId": "carrion-throne",
        "coreArc": [
          "valdor",
          "last-church",
          "master-of-mankind",
          "end-and-the-death",
          "carrion-throne",
          "emperors-legion",
          "regents-shadow",
          "hollow-dark-city"
        ],
        "omniIds": [
          "omni-vaults-of-terra"
        ],
        "worldIds": [
          "terra"
        ],
        "rivals": [
          "inquisition",
          "ultramarines",
          "black-legion",
          "adeptus-mechanicus"
        ],
        "regex": /custodes|sisters of silence|malcador|golden throne|valdor|high lords|administratum/i
      },
      {
        "id": "grey-knights",
        "category": "imperium",
        "name": "Grey Knights",
        "zhName": "灰骑士",
        "vibe": "Daemon Hunters",
        "zhVibe": "猎魔秘团与泰坦誓言",
        "tagline": "Secretive incorruptible psychic knights born to banish Daemons from realspace.",
        "zhTagline": "神秘不可腐化的灵能骑士团，专为将恶魔驱逐出现实宇宙而生。",
        "overview": "Founded in secrecy on Titan, every Grey Knight is a potent psyker bound by sacred wards — standing between humanity and Warp apocalypses like Angron on Armageddon.",
        "zhOverview": "秘密组建于土卫六的精锐战团，每位灰骑士皆为受神圣封印守护的灵能战士——在阿玛吉多顿直面恶魔原体安格隆等灭世灾祸。",
        "color": "var(--faction-grey-knights-base)",
        "startId": "emperors-gift",
        "coreArc": [
          "emperors-gift",
          "grey-knights-novel",
          "dark-adeptus",
          "hammer-of-daemons",
          "ahriman-unchanged"
        ],
        "omniIds": [],
        "worldIds": [
          "armageddon",
          "terra"
        ],
        "rivals": [
          "world-eaters",
          "thousand-sons",
          "space-wolves",
          "inquisition"
        ],
        "regex": /grey knight|hyperion|alaric/i
      },
      {
        "id": "deathwatch",
        "category": "imperium",
        "parentLineage": null,
        "name": "Deathwatch",
        "zhName": "死亡守望",
        "vibe": "Xenos Kill-Teams",
        "zhVibe": "猎杀异形的精锐特勤小队",
        "tagline": "Black-armored specialists drafted from every Chapter to hunt aliens.",
        "zhTagline": "从各大战团精挑细选、专职猎杀致命异形的黑甲特勤战士。",
        "overview": "Born from the ashes of the War of the Beast as the Ordo Xenos chamber militant, the Deathwatch pairs rivals from rival Chapters into tight alien-hunting kill-teams.",
        "zhOverview": "诞生于野兽战争废墟中的异形审判庭武装，将来自不同战团甚至彼此敌对的星际战士编组为精锐猎杀小队。",
        "color": "var(--faction-deathwatch-base)",
        "startId": "deathwatch-xenos-hunters",
        "coreArc": [
          "watchers-in-death",
          "the-last-son-of-dorn",
          "shadow-of-ullanor",
          "deathwatch-xenos-hunters",
          "warriors-of-ultramar"
        ],
        "omniIds": [],
        "worldIds": [
          "terra",
          "macragge"
        ],
        "rivals": [
          "orks",
          "tyranids",
          "necrons",
          "inquisition"
        ],
        "regex": /deathwatch/i
      },
      {
        "id": "imperial-knights",
        "category": "imperium",
        "name": "Imperial Knights",
        "zhName": "帝国骑士",
        "vibe": "Feudal Mecha",
        "zhVibe": "封建机甲与贵族权谋",
        "tagline": "Pilot-nobles steering towering war-suits amid succession plots and honor wars.",
        "zhTagline": "驾驭百米战争机甲的封建贵族，在王权阴谋与荣耀战争中捍卫领地。",
        "overview": "Where medieval chivalry meets giant walking machines — dive into Andy Clark’s Adrastapol duology and Robert Rath’s acclaimed espionage thriller Assassinorum: Kingmaker.",
        "zhOverview": "中世纪骑士精神与巨型机甲的震撼碰撞——踏入《王者之刃》贵族内战与备受赞誉的谍战杰作《刺客庭：造王者》。",
        "color": "var(--faction-imperial-knights-base)",
        "startId": "assassinorum-kingmaker",
        "coreArc": [
          "kingsblade",
          "knightsblade",
          "the-iron-kingdom",
          "assassinorum-kingmaker"
        ],
        "omniIds": [],
        "worldIds": [
          "terra",
          "galaxy-wide"
        ],
        "rivals": [
          "adeptus-mechanicus",
          "orks",
          "inquisition",
          "black-legion"
        ],
        "regex": /imperial knight|knight house|freeblade/i
      },
      {
        "id": "necrons",
        "category": "xenos",
        "name": "Necrons",
        "zhName": "太空死灵",
        "vibe": "Immortal Satire",
        "zhVibe": "不朽宿敌与亡朝哀歌",
        "tagline": "Ancient undying aristocrats juggling millennia-long feuds and hollow souls.",
        "zhTagline": "在跨越千年的荒诞争斗与空洞灵魂哀思中苏醒的远古金属贵族。",
        "overview": "The galaxy’s sharpest comedy and bleakest Gothic tragedy coexist in the Necron dynasties — from Trazyn and Orikan’s petty museum war to Oltyx’s crumbling kingdom.",
        "zhOverview": "银河系最辛辣的冷幽默与最冰冷的哥特悲剧并存于太空死灵王朝：既有塔拉辛与奥里坎荒诞的千年争端，也有奥尔蒂克斯王朝倾颓的史诗。",
        "color": "var(--faction-necrons-base)",
        "startId": "infinite-and-divine",
        "coreArc": [
          "infinite-and-divine",
          "twice-dead-king",
          "twice-dead-king-reign",
          "dead-men-walking",
          "nightbringer",
          "hammer-and-anvil"
        ],
        "omniIds": [
          "omni-twice-dead-king"
        ],
        "worldIds": [
          "pariah-nexus",
          "macragge"
        ],
        "rivals": [
          "adeptus-mechanicus",
          "ultramarines",
          "aeldari",
          "black-legion"
        ],
        "regex": /necron|trazyn|orikan|szarekh|dynasty|flayer|tomb/i
      },
      {
        "id": "orks",
        "category": "xenos",
        "name": "Orks",
        "zhName": "欧克蛮人",
        "vibe": "Chaotic Fun",
        "zhVibe": "狂野欢乐与绿皮风暴",
        "tagline": "Anarchic sci-fi brawls, booming Waaagh! energy, and surprising existential dread.",
        "zhTagline": "荒诞狂野的科幻乱斗、震天响的Waaagh!呐喊，以及令人窒息的绿潮压迫。",
        "overview": "Orks are hilarious from their own perspective and terrifying from everyone else’s — ranging from madcap capers like Brutal Kunnin’ to galaxy-shaking wars on Armageddon and Ullanor.",
        "zhOverview": "从绿皮自身视角看荒诞爆笑，从人类视角看却宛如灭世梦魇——题材横跨疯狂喜剧《残暴狡猾》到乌兰诺与阿玛吉多顿绞肉战。",
        "color": "var(--faction-orks-base)",
        "startId": "brutal-kunnin",
        "coreArc": [
          "i-am-slaughter",
          "helsreach",
          "brutal-kunnin",
          "ghazghkull-thraka-prophet",
          "warboss",
          "da-big-dakka"
        ],
        "omniIds": [
          "omni-green-tide",
          "omni-armageddon",
          "omni-yarrick",
          "omni-beast-arises"
        ],
        "worldIds": [
          "armageddon",
          "ullanor"
        ],
        "rivals": [
          "astra-militarum",
          "space-wolves",
          "adeptus-mechanicus",
          "drukhari"
        ],
        "regex": /ork|waaagh|ghazghkull|greenskin|beast|bad moon/i
      },
      {
        "id": "tyranids",
        "category": "xenos",
        "name": "Tyranids",
        "zhName": "泰伦虫族",
        "vibe": "Cosmic Hunger",
        "zhVibe": "虫巢梦魇与星海吞噬",
        "lowVolume": true,
        "lowVolumeNote": "Antagonist-heavy: almost all stories follow Imperial or Aeldari defenders facing the Hive Mind.",
        "zhLowVolumeNote": "多为反派登场：几乎所有作品均从帝国或灵族守军视角直面虫巢意识。",
        "tagline": "The Great Devourer — extragalactic swarms stripping entire star systems barren.",
        "zhTagline": "大吞噬者——来自银河之外、令整座星系归于死寂的生物虫潮。",
        "overview": "Because the Hive Mind has no conventional dialogue, Tyranids shine as cosmic disasters in landmark siege novels like The Devastation of Baal, Valedor, and Leviathan.",
        "zhOverview": "由于虫巢意识几乎没有传统对白，泰伦虫族最常作为毁灭级灾厄登场于《巴尔的毁灭》《瓦勒多》与《利维坦》等标志性战役。",
        "color": "var(--faction-tyranids-base)",
        "startId": "devastation-of-baal",
        "coreArc": [
          "warriors-of-ultramar",
          "devastation-of-baal",
          "valedor",
          "leviathan-hinks",
          "annihilation-squad"
        ],
        "omniIds": [
          "omni-lords-of-blood"
        ],
        "worldIds": [
          "baal",
          "alaitoc",
          "macragge"
        ],
        "rivals": [
          "blood-angels",
          "aeldari",
          "genestealer-cults",
          "ultramarines"
        ],
        "regex": /tyranid|hive fleet|leviathan|behemoth|kraken|bio-titan/i
      },
      {
        "id": "aeldari",
        "category": "xenos",
        "name": "Aeldari / Craftworlds",
        "zhName": "艾达方舟灵族",
        "vibe": "Dying Myth",
        "zhVibe": "垂暮神话与命运织者",
        "tagline": "Fading starship-civilizations juggling prophecy, warrior paths, and Ynnead.",
        "zhTagline": "在预言阴影、战士之道与死神觉醒中延续夕阳荣光的方舟灵族。",
        "overview": "Ancient, graceful, and haunted by the Fall of their empire — explore Craftworld Alaitoc through Path of the Eldar, Valedor’s alliance, and the Ynnari awakening.",
        "zhOverview": "古老、优雅却背负陨落诅咒——透过《艾达之道》三部曲、《瓦勒多》同盟以及死神军觉醒，走近方舟世界阿莱托克。",
        "color": "var(--faction-aeldari-base)",
        "startId": "path-of-warrior",
        "coreArc": [
          "path-of-warrior",
          "path-of-the-seer",
          "path-of-the-outcast",
          "valedor"
        ],
        "omniIds": [
          "omni-path-eldar"
        ],
        "worldIds": [
          "alaitoc",
          "commorragh"
        ],
        "rivals": [
          "drukhari",
          "tyranids",
          "necrons",
          "night-lords",
          "ynnari"
        ],
        "regex": /aeldari|eldar|craftworld|alaitoc|harlequin|asuryani|corsair/i
      },
      {
        "id": "ynnari",
        "category": "xenos",
        "parentLineage": "aeldari",
        "lineageLabel": "Coalition of Aeldari",
        "zhLineageLabel": "源自灵族诸派系的死神军联盟",
        "name": "Ynnari",
        "zhName": "死神军",
        "vibe": "Doomsday Death-Cult",
        "zhVibe": "唤醒死神的跨派系联盟",
        "tagline": "Aeldari of every creed uniting around Yvraine to awaken the god of the dead.",
        "zhTagline": "跨越方舟、海盗与暗灵界限，追随伊芙蕾妮企图唤醒死神印纳德。",
        "overview": "Born during Gathering Storm and central to the M42 resurrection of Roboute Guilliman, the Ynnari star in Gav Thorpe's Rise of the Ynnari duology.",
        "zhOverview": "诞生于《风暴汇聚》并在 M42 协助复苏基里曼的关键灵族势力，详见《死神军崛起》双部曲。",
        "color": "var(--faction-ynnari-base)",
        "startId": "ghost-warrior",
        "coreArc": [
          "ghost-warrior",
          "wild-rider"
        ],
        "omniIds": [],
        "worldIds": [
          "alaitoc",
          "commorragh"
        ],
        "rivals": [
          "aeldari",
          "drukhari",
          "necrons",
          "tyranids"
        ],
        "regex": /ynnari/i
      },
      {
        "id": "drukhari",
        "category": "xenos",
        "name": "Drukhari",
        "zhName": "黑暗灵族",
        "vibe": "Webway Noir",
        "zhVibe": "网道迷城与残酷权谋",
        "tagline": "Decadent predators plotting torture-court assassinations in Commorragh.",
        "zhTagline": "盘踞于科摩罗暗影尖塔、热衷背叛与宫廷暗杀的堕落掠食者。",
        "overview": "Inside the impossible labyrinth of the Dark City, every handshake hides a poison blade. Follow Path of the Dark Eldar and modern collisions with Orks and Terra’s Inquisition.",
        "zhOverview": "在不可思议的暗黑迷城科摩罗，每一次握手都暗藏毒刃。跟随《黑暗灵族之道》以及他们与欧克和泰拉审判庭的致命碰撞。",
        "color": "var(--faction-drukhari-base)",
        "startId": "path-of-the-renegade",
        "coreArc": [
          "path-of-the-renegade",
          "path-of-the-incubus",
          "path-of-the-archon",
          "valedor",
          "hollow-dark-city",
          "da-big-dakka"
        ],
        "omniIds": [],
        "worldIds": [
          "commorragh",
          "terra"
        ],
        "rivals": [
          "aeldari",
          "emperors-children",
          "orks",
          "inquisition"
        ],
        "regex": /drukhari|dark eldar|commorragh|haemoncul|vect|kabal/i
      },
      {
        "id": "tau-empire",
        "category": "xenos",
        "name": "T'au Empire",
        "zhName": "钛帝国",
        "vibe": "Sleek Sci-Fi",
        "zhVibe": "前沿科幻与上善之道",
        "tagline": "Young idealistic star-empire colliding with a nightmare galaxy.",
        "zhTagline": "年轻而理想主义的星际帝国，正正面撞上这个残酷无情的黑暗银河。",
        "overview": "Bright battlesuits, stark moral compromises, and a rare sci-fi outsider lens — explore Commander Farsight’s breakaway enclaves and the Damocles Gulf border wars.",
        "zhOverview": "流线型战斗服、尖锐的道德妥协与难得的外来科幻视角——探索远见指挥官的叛离飞地以及达摩克利斯湾边境战争。",
        "color": "var(--faction-tau-empire-base)",
        "startId": "farsight-crisis-of-faith",
        "coreArc": [
          "damocles-anthology",
          "farsight-crisis-of-faith",
          "farsight-empire-of-lies",
          "fire-caste",
          "kill-team",
          "war-of-secrets",
          "elemental-council"
        ],
        "omniIds": [],
        "worldIds": [
          "tau-damocles"
        ],
        "rivals": [
          "astra-militarum",
          "raven-guard",
          "dark-angels",
          "necrons"
        ],
        "regex": /t'au|tau\b|farsight|damocles|kroot|ethereal/i
      },
      {
        "id": "genestealer-cults",
        "category": "xenos",
        "name": "Genestealer Cults",
        "zhName": "基因窃取者教派",
        "vibe": "Underclass Horror",
        "zhVibe": "底层起义与异形恐怖",
        "tagline": "Exploited workers unknowingly heralding the Hive Mind’s Day of Ascension.",
        "zhTagline": "受尽压迫的底层劳工，却浑然不知自己正迎向虫巢意识的升天之日。",
        "overview": "One of 40k’s most haunting premises: genuine revolutionary anger twisted by alien biology, showcased brilliantly in Day of Ascension and Cult of the Spiral Dawn.",
        "zhOverview": "40K最具震撼力的设定之一：真切的底层反抗怒火被异形基因扭曲操纵，在《升天之日》与《螺旋黎明教派》中被演绎得淋漓尽致。",
        "color": "var(--faction-genestealer-cults-base)",
        "startId": "day-of-ascension",
        "coreArc": [
          "day-of-ascension",
          "cult-of-the-spiral-dawn",
          "lord-of-excess",
          "deathwing-anthology"
        ],
        "omniIds": [],
        "worldIds": [
          "galaxy-wide",
          "tau-damocles"
        ],
        "rivals": [
          "tyranids",
          "adeptus-mechanicus",
          "emperors-children",
          "dark-angels"
        ],
        "regex": /genestealer/i
      },
      {
        "id": "leagues-of-votann",
        "category": "xenos",
        "name": "Leagues of Votann",
        "zhName": "沃坦联盟",
        "vibe": "Guild Frontiers",
        "zhVibe": "星核公会与誓言远征",
        "lowVolume": true,
        "lowVolumeNote": "Low-volume faction: very little Black Library fiction exists yet (first full novel released Nov 2024).",
        "zhLowVolumeNote": "作品稀少阵营：黑图书馆相关小说极少（首部长篇于2024年11月问世）。",
        "tagline": "Pragmatic, oathbound Kin mining the blazing Galactic Core alongside Ironkin.",
        "zhTagline": "务实而重誓的“亲族”与铁亲族并肩，在狂暴的银河核心开拓采掘。",
        "overview": "Reimagined descendants of the classic Squats, the Kin are still brand new in Black Library fiction — start directly with Gav Thorpe’s debut novel The High Kâhl’s Oath and One Million Years.",
        "zhOverview": "作为经典矮人设定的现代重塑，沃坦联盟在黑图书馆小说中仍属于全新阵营——可直接从首部长篇《高阶卡哈尔之誓》与《一百万年》起步。",
        "color": "var(--faction-leagues-of-votann-base)",
        "startId": "the-high-kahls-oath",
        "coreArc": [
          "the-high-kahls-oath",
          "one-million-years"
        ],
        "omniIds": [],
        "worldIds": [
          "galaxy-wide"
        ],
        "rivals": [
          "orks",
          "necrons",
          "adeptus-mechanicus",
          "tau-empire"
        ],
        "regex": /votann|squat|hearthkyn|high khâl|kahl/i
      }
    ];
