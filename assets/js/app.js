// =========================================================================
    // 0. EMBEDDED CHARACTER, FACTION & SCENE SAMPLE ARTWORK (SELF-CONTAINED)
    // =========================================================================
    const SCENE_ART_DATA = {
      "aeldari-craftworld": "./assets/art/aeldari-craftworld.svg",
      "alpha-legion": "./assets/art/alpha-legion.svg",
      "black-templars-crusade": "./assets/art/black-templars-crusade.svg",
      "blood-angels-baal": "./assets/art/blood-angels-baal.svg",
      "chaos-traitors": "./assets/art/chaos-traitors.svg",
      "crimson-fists": "./assets/art/crimson-fists.svg",
      "death-guard-plague": "./assets/art/death-guard-plague.svg",
      "drukhari-commorragh": "./assets/art/drukhari-commorragh.svg",
      "emperor-custodes": "./assets/art/emperor-custodes.svg",
      "emperors-children": "./assets/art/emperors-children.svg",
      "fabius-bile": "./assets/art/fabius-bile.svg",
      "genestealer-cults-uprising": "./assets/art/genestealer-cults-uprising.svg",
      "grey-knights": "./assets/art/grey-knights.svg",
      "heresy-siege": "./assets/art/heresy-siege.svg",
      "imperial-fists": "./assets/art/imperial-fists.svg",
      "imperial-guard-war": "./assets/art/imperial-guard-war.svg",
      "imperial-knights": "./assets/art/imperial-knights.svg",
      "inquisition-noir": "./assets/art/inquisition-noir.svg",
      "iron-hands": "./assets/art/iron-hands.svg",
      "lion-dark-angels": "./assets/art/lion-dark-angels.svg",
      "mechanicus-forge": "./assets/art/mechanicus-forge.svg",
      "necrons-tomb": "./assets/art/necrons-tomb.svg",
      "night-lords-terror": "./assets/art/night-lords-terror.svg",
      "orks-waaagh": "./assets/art/orks-waaagh.svg",
      "raven-guard": "./assets/art/raven-guard.svg",
      "rogue-trader-void": "./assets/art/rogue-trader-void.svg",
      "salamanders-nocturne": "./assets/art/salamanders-nocturne.svg",
      "sons-of-horus": "./assets/art/sons-of-horus.svg",
      "sororitas-martyrs": "./assets/art/sororitas-martyrs.svg",
      "soul-drinkers": "./assets/art/soul-drinkers.svg",
      "space-marine-siege": "./assets/art/space-marine-siege.svg",
      "space-wolves-fenris": "./assets/art/space-wolves-fenris.svg",
      "tau-empire-mecha": "./assets/art/tau-empire-mecha.svg",
      "thousand-sons-sorcery": "./assets/art/thousand-sons-sorcery.svg",
      "tyranids-swarm": "./assets/art/tyranids-swarm.svg",
      "ultramarines-primarch": "./assets/art/ultramarines-primarch.svg",
      "votann-kin": "./assets/art/votann-kin.svg",
      "white-scars": "./assets/art/white-scars.svg",
      "world-eaters-berserkers": "./assets/art/world-eaters-berserkers.svg"
    };
    const SCENE_CAPTIONS = {
      'emperor-custodes': 'Adeptus Custodes & Imperial Palace — Golden Throne Guardians',
      'heresy-siege': 'Horus Heresy — Great Crusade & Orbital Siege Warfare',
      'ultramarines-primarch': 'Ultramarines & Primarch Roboute Guilliman — Indomitus Crusade',
      'blood-angels-baal': 'Blood Angels — Winged Defenders of Baal & Sanguinius\'s Legacy',
      'inquisition-noir': 'Imperial Inquisition — Rain-Slicked Hive-World Investigation',
      'imperial-guard-war': 'Astra Militarum — Frontline Commissars, Regiments & Armored Siege',
      'space-marine-siege': 'Adeptus Astartes — Chapter Last Stands & Hive City Sieges',
      'chaos-traitors': 'Traitor Legions & Chaos Space Marines — The Long War',
      'death-guard-plague': 'Death Guard & Nurgle — Plague Wars & Toxic Ruin',
      'necrons-tomb': 'Necron Dynasties — Awakening Tomb Worlds & Immortal Rivalry',
      'orks-waaagh': 'Ork Waaagh! — Warbosses, Speed Freeks & Scrap-Metal Carnage',
      'aeldari-craftworld': 'Craftworld Aeldari — Wraithbone Spires & Aspect Warriors',
      'mechanicus-forge': 'Adeptus Mechanicus — Forge Worlds, Tech-Priests & Ark Mechanicus',
      'lion-dark-angels': 'Primarch Lion El\'Jonson & Dark Angels — Imperium Nihilus',
      'black-templars-crusade': "Black Templars — Eternal Crusade & Cathedral Fire",
      'night-lords-terror': "Night Lords — Gothic Spires & Midnight Terror",
      'thousand-sons-sorcery': "Thousand Sons — Arcane Sorcery & Crystal Spires",
      'space-wolves-fenris': "Space Wolves — Frost Warriors of Fenris",
      'salamanders-nocturne': "Salamanders — Forge-Knights of Nocturne",
      'genestealer-cults-uprising': "Genestealer Cults — Subterranean Hive Uprising",
      'sororitas-martyrs': "Adepta Sororitas — Stained-Glass Cathedral Defense",
      'tau-empire-mecha': "T'au Empire — Battlesuits & Sunset Spires",
      'drukhari-commorragh': "Drukhari — Twilight Spires of Commorragh",
      'votann-kin': "Leagues of Votann — Asteroid Forge Prospectors",
      'tyranids-swarm': "Tyranids — Bio-Swarm Descending on Hive Fortress",
      'world-eaters-berserkers': "World Eaters — Khorne Berzerkers & Red-Ash Slaughter",
      'imperial-knights': "Imperial Knights — Chivalric Titans of the Questor Imperialis",
      'alpha-legion': "Alpha Legion — Covert Operatives & Hydra Espionage",
      'grey-knights': "Grey Knights — Silver Daemon-Hunters of Titan",
      'rogue-trader-void': "Rogue Traders — Uncharted Void Expeditions & Frontier Ships",
      'fabius-bile': "Fabius Bile — Twisted Apothecarion & Cloning Laboratories",
      'imperial-fists': "Imperial Fists — Unyielding Defenders of Terra & Citadel Walls",
      'iron-hands': "Iron Hands — Bionic Discipline & Cold Mechanized Might",
      'crimson-fists': "Crimson Fists — Heroic Last Stand of Rynn's World",
      'soul-drinkers': "Soul Drinkers — Renegade Crusaders & Shattered Cathedral",
      'raven-guard': "Raven Guard — Midnight Ambush & Shadow Strike",
      'sons-of-horus': "Sons of Horus — M31 Spearhead & Dropsite Assault",
      'white-scars': "White Scars — Storm-Born Jetbike Charge Across the Steppes",
      'emperors-children': "Emperor's Children — Sonic Excess & Gilded Ruin"
    };

    const BOOK_ART_KEY = {
      'valdor': 'emperor-custodes',
      'last-church': 'emperor-custodes',
      'master-of-mankind': 'emperor-custodes',
      'the-beheading': 'emperor-custodes',
      'emperors-legion': 'emperor-custodes',
      'regents-shadow': 'emperor-custodes',
      'the-gate-of-bones': 'emperor-custodes',
      'lion-son-of-forest': 'lion-dark-angels',
      'echoes-of-eternity': 'blood-angels-baal',
      'dante': 'blood-angels-baal',
      'devastation-of-baal': 'blood-angels-baal',
      'redeemer': 'blood-angels-baal',
      'astorath-angel-of-mercy': 'blood-angels-baal',
      'darkness-in-the-blood': 'blood-angels-baal',
      'forges-of-mars': 'mechanicus-forge',
      'lords-of-mars': 'mechanicus-forge',
      'gods-of-mars': 'mechanicus-forge',
      'zero-day-exploit': 'mechanicus-forge',
      'cawl-great-work': 'mechanicus-forge',
      'genefather': 'mechanicus-forge',
      'archmagos': 'mechanicus-forge',
      'lords-of-silence': 'death-guard-plague',
      'realm-of-silence': 'death-guard-plague',
      'plague-war': 'death-guard-plague',
      'godblight': 'death-guard-plague',
      'infinite-and-divine': 'necrons-tomb',
      'twice-dead-king': 'necrons-tomb',
      'twice-dead-king-reign': 'necrons-tomb',
      'severed': 'necrons-tomb',
      'one-million-years': 'necrons-tomb',
      'the-life-of-jethras-the-martyr': 'necrons-tomb',
      'patience': 'necrons-tomb',
      'path-of-warrior': 'aeldari-craftworld',
      'path-of-the-seer': 'aeldari-craftworld',
      'path-of-the-outcast': 'aeldari-craftworld',
      'the-curse-of-shaa-dom': 'aeldari-craftworld',
      'the-rewards-of-tolerance': 'aeldari-craftworld',
      'dark-son': 'aeldari-craftworld',
      'where-deres-da-warp': 'orks-waaagh',
      'brutal-kunnin': 'orks-waaagh',
      'mad-dok': 'orks-waaagh',
      'warboss': 'orks-waaagh',
      'painboyz': 'orks-waaagh',
      'the-enemy-of-my-enemy': 'orks-waaagh',
      'i-am-slaughter': 'imperial-fists',
      'predator-prey': 'imperial-fists',
      'the-emperor-expects': 'black-templars-crusade',
      'throneworld': 'emperor-custodes',
      'the-beast-must-die': 'salamanders-nocturne',
      'shadow-of-ullanor': 'orks-waaagh',
      'know-no-fear': 'ultramarines-primarch',
      'avenging-son': 'ultramarines-primarch',
      'dark-imperium': 'ultramarines-primarch',
      'of-honour-and-iron': 'ultramarines-primarch',
      'wrath-of-terra': 'imperial-fists',
      'era-of-ruin': 'heresy-siege',
      'indomitus': 'ultramarines-primarch',
      'angron-red-angel': 'world-eaters-berserkers',
      'fulgrim-the-perfect-son': 'emperors-children',
      'cypher-lord-of-the-fallen': 'lion-dark-angels',
      'cadia-stands': 'imperial-guard-war',
      'elemental-council': 'tau-empire-mecha',
      'morvenn-vahl-spear-of-faith': 'sororitas-martyrs',
      'ashes-of-prospero': 'space-wolves-fenris',
      'fist-of-the-imperium': 'imperial-fists',
      'wolf-of-ash-and-fire': 'sons-of-horus',
      'horus-rising': 'sons-of-horus',
      'death-of-a-silversmith': 'sons-of-horus',
      'false-gods': 'sons-of-horus',
      'galaxy-in-flames': 'sons-of-horus',
      'flight-eisenstein': 'heresy-siege',
      'solar-war': 'imperial-fists',
      'saturnine': 'imperial-fists',
      'end-and-the-death': 'heresy-siege',
      'ashes-of-imperium': 'ultramarines-primarch',
      'first-and-only': 'imperial-guard-war',
      'ghostmaker': 'imperial-guard-war',
      'necropolis': 'imperial-guard-war',
      'in-remembrance': 'imperial-guard-war',
      'fight-or-flight': 'imperial-guard-war',
      'echoes-of-the-tomb': 'imperial-guard-war',
      'for-the-emperor': 'imperial-guard-war',
      'caves-of-ice': 'imperial-guard-war',
      'the-beguiling': 'imperial-guard-war',
      'the-traitors-hand': 'imperial-guard-war',
      'imperial-creed': 'imperial-guard-war',
      'the-wreckage': 'imperial-guard-war',
      'sacrificial': 'imperial-guard-war',
      'a-plague-of-saints': 'imperial-guard-war',
      'the-gallows-saint': 'imperial-guard-war',
      'the-pyres-of-armageddon': 'imperial-guard-war',
      'chains-of-golgotha': 'imperial-guard-war',
      'evil-eye': 'imperial-guard-war',
      'sarcophagus': 'imperial-guard-war',
      'fall-of-cadia': 'imperial-guard-war',
      'iron-resolve': 'imperial-guard-war',
      'prisoners-of-waaagh': 'imperial-guard-war',
      'catachan-devil': 'imperial-guard-war',
      'ahriman-exile': 'thousand-sons-sorcery',
      'ahriman-sorcerer': 'thousand-sons-sorcery',
      'ahriman-unchanged': 'thousand-sons-sorcery',
      'ahriman-eternal': 'thousand-sons-sorcery',
      'ahriman-undying': 'thousand-sons-sorcery',
      'fabius-bile-primogenitor': 'fabius-bile',
      'fabius-bile-clonelord': 'fabius-bile',
      'fabius-bile-manflayer': 'fabius-bile',
      'dark-apostle': 'chaos-traitors',
      'dark-disciple': 'chaos-traitors',
      'dark-creed': 'chaos-traitors',
      'storm-of-iron': 'chaos-traitors',
      'lord-of-excess': 'emperors-children',
      'treacheries-of-the-space-marines': 'chaos-traitors',
      'architect-of-fate': 'chaos-traitors',
      'deus-encarmine': 'blood-angels-baal',
      'deus-sanguinius': 'blood-angels-baal',
      'red-fury': 'blood-angels-baal',
      'black-tide': 'blood-angels-baal',
      'deathwing-anthology': 'lion-dark-angels',
      'angels-of-darkness': 'lion-dark-angels',
      'the-purging-of-kadillus': 'lion-dark-angels',
      'ravenwing': 'lion-dark-angels',
      'master-of-sanctity': 'lion-dark-angels',
      'the-unforgiven': 'lion-dark-angels',
      'war-of-secrets': 'lion-dark-angels',
      'lazarus-enmitys-edge': 'lion-dark-angels',
      'nightbringer': 'ultramarines-primarch',
      'warriors-of-ultramar': 'ultramarines-primarch',
      'dead-sky-black-sun': 'ultramarines-primarch',
      'the-killing-ground': 'ultramarines-primarch',
      'courage-and-honour': 'ultramarines-primarch',
      'the-chapters-due': 'ultramarines-primarch',
      'the-swords-of-calth': 'ultramarines-primarch',
      'throne-of-light': 'ultramarines-primarch',
      'the-iron-kingdom': 'imperial-knights',
      'the-martyrs-tomb': 'sororitas-martyrs',
      'sea-of-souls': 'ultramarines-primarch',
      'hand-of-abaddon': 'ultramarines-primarch',
      'the-silent-king-novel': 'ultramarines-primarch',
      'crusade-plus-other-stories': 'ultramarines-primarch',
      'nexus-plus-other-stories': 'ultramarines-primarch',
      'draco': 'inquisition-noir',
      'crossfire': 'inquisition-noir',
      'grey-knights-novel': 'grey-knights',
      'dark-adeptus': 'grey-knights',
      'hammer-of-daemons': 'grey-knights',
      'faith-and-fire': 'sororitas-martyrs',
      'hammer-and-anvil': 'sororitas-martyrs',
      'mark-of-faith': 'sororitas-martyrs',
      'horusian-wars-resurrection': 'inquisition-noir',
      'horusian-wars-incarnation': 'inquisition-noir',
      'the-wicked-and-the-damned': 'inquisition-noir',
      'maledictions': 'inquisition-noir',
      'invocations': 'inquisition-noir',
      'no-good-men': 'inquisition-noir',
      'bloodlines': 'inquisition-noir',
      'broken-city': 'inquisition-noir',
      'sanction-and-sin': 'inquisition-noir',
      'the-book-of-martyrs': 'sororitas-martyrs',
      'the-bookkeepers-skull': 'inquisition-noir',
      'the-vorbis-conspiracy': 'inquisition-noir',
      'requiem-infernal': 'sororitas-martyrs',
      'flesh-and-steel': 'mechanicus-forge',
      'titanicus': 'mechanicus-forge',
      'cadian-blood': 'imperial-guard-war',
      'dead-men-walking': 'imperial-guard-war',
      'angel-of-fire': 'imperial-guard-war',
      'fist-of-demetrius': 'imperial-guard-war',
      'fall-of-macharius': 'imperial-guard-war',
      'the-vincula-insurgency': 'imperial-guard-war',
      'honour-guard': 'imperial-guard-war',
      'the-guns-of-tanith': 'imperial-guard-war',
      'straight-silver': 'imperial-guard-war',
      'sabbat-martyr': 'imperial-guard-war',
      'traitor-general': 'imperial-guard-war',
      'his-last-command': 'imperial-guard-war',
      'the-armour-of-contempt': 'imperial-guard-war',
      'only-in-death': 'imperial-guard-war',
      'blood-pact': 'imperial-guard-war',
      'salvations-reach': 'imperial-guard-war',
      'the-warmaster': 'imperial-guard-war',
      'the-anarch': 'imperial-guard-war',
      'double-eagle': 'imperial-guard-war',
      'sabbat-worlds-anthology': 'imperial-guard-war',
      'sabbat-crusade-anthology': 'imperial-guard-war',
      'sabbat-war': 'imperial-guard-war',
      '13th-legion': 'imperial-guard-war',
      'kill-team': 'imperial-guard-war',
      'annihilation-squad': 'imperial-guard-war',
      'fifteen-hours': 'imperial-guard-war',
      'death-or-glory': 'imperial-guard-war',
      'duty-calls': 'imperial-guard-war',
      'the-emperors-finest': 'imperial-guard-war',
      'the-last-ditch': 'imperial-guard-war',
      'the-greater-good': 'imperial-guard-war',
      'cains-last-stand': 'imperial-guard-war',
      'choose-your-enemies': 'imperial-guard-war',
      'vainglorious': 'imperial-guard-war',
      'armageddon-saint': 'imperial-guard-war',
      'emperors-mercy': 'imperial-guard-war',
      'fire-caste': 'imperial-guard-war',
      'crucible-of-war': 'imperial-guard-war',
      'what-price-victory': 'imperial-guard-war',
      'bringers-of-death': 'imperial-guard-war',
      'space-wolf': 'space-wolves-fenris',
      'ragnars-claw': 'space-wolves-fenris',
      'grey-hunter': 'space-wolves-fenris',
      'wolfblade': 'space-wolves-fenris',
      'sons-of-fenris': 'space-wolves-fenris',
      'wolfs-honour': 'space-wolves-fenris',
      'soul-drinker': 'soul-drinkers',
      'the-bleeding-chalice': 'soul-drinkers',
      'crimson-tears': 'soul-drinkers',
      'chapter-war': 'soul-drinkers',
      'hellforged': 'soul-drinkers',
      'phalanx': 'soul-drinkers',
      'heroes-of-the-space-marines': 'space-marine-siege',
      'legends-of-the-space-marines': 'space-marine-siege',
      'victories-of-the-space-marines': 'space-marine-siege',
      'the-successors': 'space-marine-siege',
      'planetkill': 'space-marine-siege',
      'words-of-blood': 'space-marine-siege',
      'deathwatch-xenos-hunters': 'space-marine-siege',
      'path-of-the-renegade': 'drukhari-commorragh',
      'path-of-the-incubus': 'drukhari-commorragh',
      'path-of-the-archon': 'drukhari-commorragh',
      'ghost-warrior': 'aeldari-craftworld',
      'wild-rider': 'aeldari-craftworld',
      'damocles-anthology': 'tau-empire-mecha',
      'farsight-crisis-of-faith': 'tau-empire-mecha',
      'farsight-empire-of-lies': 'tau-empire-mecha',
      'fear-the-alien': 'aeldari-craftworld',
      'ghazghkull-thraka-prophet': 'orks-waaagh',
      'da-big-dakka': 'orks-waaagh',
      'into-the-maelstrom': 'heresy-siege',
      'dark-imperium-anthology': 'heresy-siege',
      'tales-from-the-dark-millennium': 'heresy-siege',
      'let-the-galaxy-burn': 'heresy-siege',
      'there-is-only-war': 'heresy-siege',
      'inferno-vol-1': 'heresy-siege',
      'only-war-anthology': 'heresy-siege',
      'galaxy-of-horrors': 'heresy-siege',
      'blood-of-the-imperium': 'heresy-siege',
      'jaghatai-khan-warhawk': 'white-scars',
      'scars': 'white-scars',
      'the-path-of-heaven': 'white-scars',
      'warhawk-sot': 'white-scars',
      'ferrus-manus-gorgon': 'iron-hands',
      'wrath-of-iron': 'iron-hands',
      'eye-of-medusa': 'iron-hands',
      'voice-of-mars': 'iron-hands',
      'ravens-flight': 'raven-guard',
      'deliverance-lost': 'raven-guard',
      'shrike': 'raven-guard',
      'salamander-novel': 'salamanders-nocturne',
      'firedrake-novel': 'salamanders-nocturne',
      'nocturne-novel': 'salamanders-nocturne',
      'alpharius-head-of-hydra': 'alpha-legion',
      'legion-hh': 'alpha-legion',
      'shroud-of-night': 'alpha-legion',
      'renegades-harrowmaster': 'alpha-legion',
      'tyrant-of-the-hollow-worlds': 'chaos-traitors',
      'huron-blackheart-maelstrom': 'chaos-traitors',
      'kingsblade': 'imperial-knights',
      'knightsblade': 'imperial-knights',
      'assassinorum-kingmaker': 'imperial-knights',
      'cult-of-the-spiral-dawn': 'genestealer-cults-uprising',
      'day-of-ascension': 'genestealer-cults-uprising',
      'valedor': 'tyranids-swarm',
      'leviathan-hinks': 'tyranids-swarm',
      'the-high-kahls-oath': 'votann-kin',
      'hunt-for-voldorius': 'white-scars',
      'savage-scars': 'white-scars',
      'korsarro-khan-huntmaster': 'white-scars',
      'the-thrill-of-the-hunt': 'white-scars',
      'blood-oath': 'white-scars',
      'hunters-snare': 'white-scars',
      'the-last-hunt': 'white-scars',
      'apocalypse-ws': 'white-scars',
      'vulkan-lives': 'heresy-siege',
      'deathfire': 'heresy-siege',
      'old-earth': 'heresy-siege',
      'tome-of-fire-anthology': 'salamanders-nocturne',
      'salamanders-rebirth': 'salamanders-nocturne',
      'fabius-prodigal': 'fabius-bile',
      'a-memory-of-tharsis': 'fabius-bile',
      'light-of-a-crystal-sun': 'fabius-bile',
      'extinction-adb': 'chaos-traitors',
      'torment-wb': 'chaos-traitors',
      'iron-warrior-novella': 'chaos-traitors',
      'iw-enemy-of-my-enemy': 'chaos-traitors',
      'the-heraclitus-effect': 'chaos-traitors',
      'the-skull-harvest': 'chaos-traitors',
      'the-iron-without': 'chaos-traitors',
      'the-beast-of-calth': 'chaos-traitors',
      'the-corpse-road': 'chaos-traitors',
      'all-is-dust': 'thousand-sons-sorcery',
      'hand-of-dust': 'thousand-sons-sorcery',
      'ahriman-exodus': 'thousand-sons-sorcery',
      'the-buried-dagger': 'death-guard-plague',
      'rogue-star': 'rogue-trader-void',
      'star-of-damocles': 'rogue-trader-void',
      'ambition-knows-no-bounds': 'rogue-trader-void',
      'cold-trade': 'rogue-trader-void',
      'shira-legacy': 'inquisition-noir',
      'shira-blind': 'inquisition-noir',
      'flesh-and-iron': 'imperial-guard-war',
      'blood-gorgons': 'chaos-traitors',
      'blackstone-fortress': 'rogue-trader-void',
      'blackstone-fortress-ascension': 'rogue-trader-void',
      'hh-descent-of-angels': 'heresy-siege',
      'hh-battle-for-the-abyss': 'heresy-siege',
      'hh-mechanicum': 'heresy-siege',
      'hh-tales-of-heresy': 'heresy-siege',
      'hh-fallen-angels': 'heresy-siege',
      'hh-nemesis': 'inquisition-noir',
      'hh-age-of-darkness': 'heresy-siege',
      'hh-the-outcast-dead': 'inquisition-noir',
      'hh-the-primarchs': 'heresy-siege',
      'hh-fear-to-tread': 'heresy-siege',
      'hh-shadows-of-treachery': 'heresy-siege',
      'hh-angel-exterminatus': 'chaos-traitors',
      'hh-mark-of-calth': 'heresy-siege',
      'hh-the-unremembered-empire': 'heresy-siege',
      'hh-vengeful-spirit': 'heresy-siege',
      'hh-the-damnation-of-pythos': 'heresy-siege',
      'hh-legacies-of-betrayal': 'heresy-siege',
      'hh-war-without-end': 'heresy-siege',
      'hh-pharos': 'heresy-siege',
      'hh-eye-of-terra': 'heresy-siege',
      'hh-the-silent-war': 'inquisition-noir',
      'hh-angels-of-caliban': 'heresy-siege',
      'hh-praetorian-of-dorn': 'imperial-fists',
      'hh-corax': 'raven-guard',
      'hh-garro': 'inquisition-noir',
      'hh-shattered-legions': 'heresy-siege',
      'hh-the-crimson-king': 'chaos-traitors',
      'hh-tallarn': 'heresy-siege',
      'hh-ruinstorm': 'heresy-siege',
      'hh-the-burden-of-loyalty': 'heresy-siege',
      'hh-wolfsbane': 'heresy-siege',
      'hh-born-of-flame': 'heresy-siege',
      'hh-slaves-to-darkness': 'chaos-traitors',
      'hh-heralds-of-the-siege': 'heresy-siege',
      'hh-titandeath': 'heresy-siege',
      'grim-repast': 'inquisition-noir',
      'the-wraithbone-phoenix': 'inquisition-noir',
      'king-of-the-spoil': 'inquisition-noir',
      'the-oubliette': 'drukhari-commorragh',
      'the-reverie': 'blood-angels-baal',
      'the-deacon-of-wounds': 'death-guard-plague',
      'the-fall-of-damnos': 'ultramarines-primarch',
      'battle-of-the-fang': 'space-wolves-fenris',
      'legion-of-the-damned': 'space-marine-siege',
      'siege-of-castellax': 'chaos-traitors',
      'death-of-integrity': 'tyranids-swarm',
      'the-world-engine': 'necrons-tomb',
      'scythes-of-the-emperor': 'tyranids-swarm',
      'dropsite-massacre': 'sons-of-horus',
      'interceptor-city': 'imperial-guard-war',
      'voidscarred': 'aeldari-craftworld',
      'tomb-world': 'necrons-tomb',
      'krakenblood': 'space-wolves-fenris',
      'master-of-rites': 'ultramarines-primarch',
      'thousand-sons': 'thousand-sons-sorcery',
      'rebirth': 'thousand-sons-sorcery',
      'thief-of-revelations': 'thousand-sons-sorcery',
      'prospero-burns': 'space-wolves-fenris',
      'howl-of-the-hearthworld': 'space-wolves-fenris',
      'hunters-moon': 'space-wolves-fenris',
      'the-wolftime': 'space-wolves-fenris',
      'shadow-knight': 'night-lords-terror',
      'soul-hunter': 'night-lords-terror',
      'throne-of-lies': 'night-lords-terror',
      'blood-reaver': 'night-lords-terror',
      'the-core': 'night-lords-terror',
      'void-stalker': 'night-lords-terror',
      'the-hunt-for-vulkan': 'salamanders-nocturne',
      'angrons-monolith': 'salamanders-nocturne',
      'in-the-depth-of-hades': 'salamanders-nocturne',
      'vengeful-honour': 'salamanders-nocturne',
      'helsreach': 'black-templars-crusade',
      'the-eternal-crusader': 'black-templars-crusade',
      'blood-and-fire': 'black-templars-crusade',
      'the-glorious-tomb': 'black-templars-crusade',
      'the-relic': 'black-templars-crusade',
      'only-blood': 'black-templars-crusade',
      'season-of-shadows': 'black-templars-crusade',
      'carrion-throne': 'emperor-custodes',
      'the-third-war': 'imperial-guard-war',
      'at-gaius-point': 'blood-angels-baal',
      'lord-of-the-red-sands': 'world-eaters-berserkers',
      'betrayer': 'world-eaters-berserkers',
      'fulgrim': 'emperors-children',
      'the-last-wall': 'imperial-fists',
      'echoes-of-the-long-war': 'imperial-fists',
      'the-last-son-of-dorn': 'imperial-fists',
      'emperors-gift': 'grey-knights',
      'none-more-loyal': 'crimson-fists',
      'rynns-world': 'crimson-fists',
      'legacy-of-dorn': 'crimson-fists',
      'traitors-gorge': 'crimson-fists',
      'the-few': 'crimson-fists',
      'culling-the-horde': 'crimson-fists',
      'pedro-kantor-the-vengeful-fist': 'crimson-fists',
      'dantes-canyon': 'white-scars',
      'unbroken': 'white-scars',
      'the-wicked-and-the-warped': 'necrons-tomb',
      'farsight-blade-of-truth': 'tau-empire-mecha',
      'grotsnik-da-mad-dok': 'orks-waaagh',
      'siege-of-vraks': 'imperial-guard-war',
      'the-relentless-dead': 'imperial-guard-war',
      'death-rider': 'imperial-guard-war',
      'lelith-hesperax-queen-of-knives': 'drukhari-commorragh',
      'daemonhammer': 'inquisition-noir',
      'oaths-of-damnation': 'space-marine-siege',
      'above-and-beyond': 'imperial-guard-war',
      'hells-last': 'imperial-guard-war',
      'final-deployment': 'imperial-guard-war',
      'vagabond-squadron': 'imperial-guard-war',
      'aestred-thurga-pyre-of-faith': 'sororitas-martyrs',
      'blackheart-claws-of-the-maelstrom': 'chaos-traitors',
      'apostle': 'chaos-traitors',
      'krieg': 'imperial-guard-war',
      'kasrkin': 'imperial-guard-war',
      'steel-tread': 'imperial-guard-war',
      'outgunned': 'imperial-guard-war',
      'creed-ashes-of-cadia': 'imperial-guard-war',
      'helbrecht-knight-of-the-throne': 'black-templars-crusade',
      'shadowsun-the-patient-hunter': 'tau-empire-mecha',
      'celestine-living-saint': 'sororitas-martyrs',
      'triumph-of-saint-katherine': 'sororitas-martyrs',
      'void-king': 'rogue-trader-void',
      'cadian-honour': 'imperial-guard-war',
      'traitor-rock': 'imperial-guard-war',
      'shadow-of-the-eighth': 'imperial-guard-war',
      'blood-of-asaheim': 'space-wolves-fenris',
      'stormcaller': 'space-wolves-fenris',
      'the-helwinter-gate': 'space-wolves-fenris',
      'lukas-the-trickster': 'space-wolves-fenris',
      'execution-hour': 'imperial-guard-war',
      'shadowpoint': 'imperial-guard-war',
      'baneblade': 'imperial-guard-war',
      'shadowsword': 'imperial-guard-war',
      'skitarius': 'mechanicus-forge',
      'tech-priest': 'mechanicus-forge',
      'kharn-eater-of-worlds': 'world-eaters-berserkers',
      'lucius-the-faultless-blade': 'emperors-children',
      'space-marine-watson': 'imperial-fists',
      'farseer-king': 'aeldari-craftworld',
      'pawns-of-chaos': 'chaos-traitors'
    };

    const OMNI_ART_KEY = {
      'omni-hh-crusade': 'heresy-siege',
      'omni-hh-prospero': 'thousand-sons-sorcery',
      'omni-beast-arises': 'orks-waaagh',
      'omni-eisenhorn': 'inquisition-noir',
      'omni-ravenor': 'inquisition-noir',
      'omni-gaunts-founding': 'imperial-guard-war',
      'omni-cain-hero': 'imperial-guard-war',
      'omni-crimson-fists': 'crimson-fists',
      'omni-night-lords': 'night-lords-terror',
      'omni-path-eldar': 'aeldari-craftworld',
      'omni-forges-mars': 'mechanicus-forge',
      'omni-armageddon': 'black-templars-crusade',
      'omni-twice-dead-king': 'necrons-tomb',
      'omni-yarrick': 'imperial-guard-war',
      'omni-lords-of-blood': 'blood-angels-baal',
      'omni-vaults-of-terra': 'inquisition-noir',
      'omni-dawn-of-fire': 'ultramarines-primarch',
      'omni-green-tide': 'orks-waaagh',
      'omni-lords-of-nocturne': 'salamanders-nocturne',
      'omni-masters-of-hunt': 'white-scars',
      'omni-fabius-bile': 'fabius-bile',
      'omni-word-bearers': 'chaos-traitors',
      'omni-iron-warriors': 'chaos-traitors',
      'omni-ahriman': 'thousand-sons-sorcery',
      'omni-rogue-trader': 'rogue-trader-void',
      'omni-uriel-ventris-1': 'ultramarines-primarch',
      'omni-uriel-ventris-2': 'ultramarines-primarch',
      'omni-space-wolf-1': 'space-wolves-fenris',
      'omni-space-wolf-2': 'space-wolves-fenris',
      'omni-grey-knights': 'grey-knights',
      'omni-path-dark-eldar': 'drukhari-commorragh',
      'omni-enforcer': 'inquisition-noir',
      'omni-last-chancers': 'imperial-guard-war',
      'omni-gaunts-saint': 'imperial-guard-war',
      'omni-gaunts-lost': 'imperial-guard-war',
      'omni-gaunts-victory-1': 'imperial-guard-war',
      'omni-gaunts-victory-2': 'imperial-guard-war',
      'omni-cain-defender': 'imperial-guard-war',
      'omni-cain-saviour': 'imperial-guard-war',
      'omni-soul-drinkers-1': 'soul-drinkers',
      'omni-soul-drinkers-2': 'soul-drinkers',
      'omni-bastion-wars': 'chaos-traitors',
      'omni-blackstone-fortress': 'rogue-trader-void',
      'omni-legends-of-the-wolf': 'space-wolves-fenris',
      'omni-gothic-war': 'imperial-guard-war'
    };

    function getSceneArt(b) {
      let key = BOOK_ART_KEY[b.id];
      if (!key) {
        if (b.track === 'chaos') key = 'chaos-traitors';
        else if (b.track === 'inquisition') key = 'inquisition-noir';
        else if (b.track === 'xenos') key = 'orks-waaagh';
        else if (b.track === 'military') key = 'space-marine-siege';
        else key = 'space-marine-siege';
      }
      return { key, src: SCENE_ART_DATA[key] || '', caption: SCENE_CAPTIONS[key] || '' };
    }

    function getOmniArt(o) {
      const key = OMNI_ART_KEY[o.id] || 'heresy-siege';
      return { key, src: SCENE_ART_DATA[key] || '', caption: SCENE_CAPTIONS[key] || '' };
    }

    // =========================================================================
    // 1. ERAS & TRACKS METADATA
    // =========================================================================
    const ERAS = window.W40K_CATALOG.ERAS;

    const TRACKS = window.W40K_CATALOG.TRACKS;

    const ERA_MAP = Object.fromEntries(ERAS.map((e, i) => [e.id, { ...e, index: i }]));
    const TRACK_MAP = Object.fromEntries(TRACKS.map((t, i) => [t.id, { ...t, index: i }]));

    // =========================================================================
    // 2. CURATED DATASET (54 ESSENTIAL BOOKS)
    // =========================================================================
    const BOOKS = window.W40K_CATALOG.BOOKS;

    const BOOK_MAP = Object.fromEntries(BOOKS.map(b => [b.id, b]));

    // =========================================================================
    // 3. DIRECTED GRAPH EDGES (solid = direct sequel, dashed = lore causality)
    // =========================================================================
    const EDGES = window.W40K_CATALOG.EDGES;

    // =========================================================================
    // 4. CURATED READING PATHS
    // =========================================================================
    const READING_PATHS = window.W40K_CATALOG.READING_PATHS;

    // =========================================================================
    // 4B. OMNIBUS EDITIONS (PUBLISHED & 2025-2026 ANNOUNCED / RECENT)
    // =========================================================================
    const OMNIBUSES = window.W40K_CATALOG.OMNIBUSES;

    const OMNI_MAP = Object.fromEntries(OMNIBUSES.map(o => [o.id, o]));
    const BOOK_TO_OMNIS = {};
    BOOKS.forEach(b => { BOOK_TO_OMNIS[b.id] = []; });
    OMNIBUSES.forEach(o => {
      o.bookIds.forEach(bid => {
        if (BOOK_TO_OMNIS[bid]) BOOK_TO_OMNIS[bid].push(o);
      });
    });
    BOOKS.forEach(b => {
      b.collectedIn = BOOK_TO_OMNIS[b.id].map(o => o.id);
      b.parentOmnibus = b.collectedIn[0] || null;
    });

    // =========================================================================
    // 5. APPLICATION STATE
    // =========================================================================
    const ALL_FORMATS = ['Novel', 'Anthology', 'Novella', 'Short Story'];

    const STARTER_VIBES = window.W40K_CATALOG.STARTER_VIBES;

    const AUTHOR_LANES = window.W40K_CATALOG.AUTHOR_LANES;

    const M42_CORE_SPINE = window.W40K_CATALOG.M42_CORE_SPINE;

    const PARALLEL_TRACKS = window.W40K_CATALOG.PARALLEL_TRACKS;

    const FACTION_GUIDES = window.W40K_CATALOG.FACTION_GUIDES;
    const FACTION_GUIDE_MAP = Object.fromEntries(FACTION_GUIDES.map(fg => [fg.id, fg]));
    const M42_SPINE_STEP_MAP = Object.fromEntries(M42_CORE_SPINE.filter(s => BOOK_MAP[s.bookId]).map(s => [s.bookId, s]));
    const PARALLEL_TRACK_MAP = Object.fromEntries(PARALLEL_TRACKS.map(t => [t.id, t]));
    const PARALLEL_ENTRY_MAP = {};
    const PARALLEL_BY_ANCHOR = {};
    PARALLEL_TRACKS.forEach(tr => {
      (tr.entries || []).forEach(en => {
        if (!BOOK_MAP[en.bookId] || !M42_SPINE_STEP_MAP[en.anchorBookId]) return;
        const anchorStep = M42_SPINE_STEP_MAP[en.anchorBookId].step;
        PARALLEL_ENTRY_MAP[en.bookId] = { track: tr, entry: en, anchorStep };
        if (!PARALLEL_BY_ANCHOR[en.anchorBookId]) PARALLEL_BY_ANCHOR[en.anchorBookId] = [];
        PARALLEL_BY_ANCHOR[en.anchorBookId].push({ track: tr, entry: en });
      });
    });

    const MAJOR_SHIFTS_DATA = window.MAJOR_SHIFTS_DATA;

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

    function bookMatchesFactionGuide(b, fg, opts) {
      if (!b || !fg) return true;
      if (b.id === fg.startId || fg.coreArc.includes(b.id)) return true;
      if (b.faction === fg.id) return true;
      if (Array.isArray(b.secondaryFactions) && b.secondaryFactions.includes(fg.id)) return true;
      if (fg.regex && fg.regex.test((b.factions || []).join(' '))) return true;
      if (opts && opts.includeLineage && fg.parentLineage && FACTION_GUIDE_MAP[fg.parentLineage]) {
        const parentFg = FACTION_GUIDE_MAP[fg.parentLineage];
        if (b.era === 'era1' || b.era === 'era2' || b.era === 'era3') {
          if (bookMatchesFactionGuide(b, parentFg, { includeLineage: false })) return true;
        }
      }
      return false;
    }

    function getFactionGuideBooks(fg, opts) {
      if (!fg) return [];
      return BOOKS.filter(b => bookMatchesFactionGuide(b, fg, opts)).sort((a, b) => a.order - b.order);
    }

    function bookMatchesActiveFaction(b) {
      if (!state.activeFactionGuideId) return true;
      const fg = FACTION_GUIDE_MAP[state.activeFactionGuideId];
      return !fg || bookMatchesFactionGuide(b, fg);
    }

    // =========================================================================
    // 4B. SIMPLIFIED CHINESE (简体中文) FULL CATALOG & UI TRANSLATION LAYER
    // =========================================================================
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
      if (!window.W40K_ZH_URL) return Promise.resolve(false);
      if (zhLoadPromise) return zhLoadPromise;
      zhLoadPromise = fetch(window.W40K_ZH_URL)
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
      if (!p || !isZh() || !ZH_EXTRA || !ZH_EXTRA.READING_PATHS) return p;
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
        shifts: [zh ? '设定' : 'Lore', zh ? '设定变迁' : 'Lore Changes'],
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
      setAttr('#tab-btn-shifts', 'aria-label', zh ? '设定变迁 — 重大结构剧变与特殊事件' : 'Lore Changes — Structural Shifts & Special Lore Events');
      setAttr('#tab-btn-shifts', 'title', zh ? '重大结构剧变与特殊事件' : 'Structural Shifts & Special Lore Events');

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
        pathsCard.querySelector('h2').textContent = zh
          ? `${READING_PATHS.length} 条精选阅读路线`
          : `${READING_PATHS.length} Curated Reading Paths`;
        pathsCard.querySelector('p').textContent = zh
          ? '点击任意书名即可直达编年史图谱对应节点并打开详情，或高亮整条阅读路线。'
          : 'Click any book to jump to its node in the Chronology Graph, or highlight the full path down the faction tracks.';
      }

      // Tier List header
      setText('#view-tiers h2', zh ? '战锤必读口碑榜 — 40K 与荷鲁斯之乱' : 'Best of Warhammer — Reader Tier List');
      setHtml('#view-tiers .prose-measure > p', zh
        ? '新手入坑直通车：清晰划分为 <strong class="text-[var(--foreground)]">战锤 40,000</strong>（M41–M42）与 <strong class="text-[var(--foreground)]">荷鲁斯之乱</strong>（30K 大远征与清剿战争）两大时代。综合 <strong class="text-[var(--foreground)]">r/40kLore</strong>、<strong class="text-[var(--foreground)]">r/Blacklibrary</strong> 与 <strong class="text-[var(--foreground)]">Goodreads</strong> 真实读者口碑筛选，摒弃生硬数字打分。第一次接触战锤？勾选 <strong class="text-[var(--foreground)]">★ 仅看推荐入门</strong>，点击任意封面即可探索剧情脉络与星图坐标。'
        : 'Your cheat sheet to the galaxy’s absolute best stories — cleanly split between <strong class="text-[var(--foreground)]">Warhammer 40,000</strong> (M41–M42) and <strong class="text-[var(--foreground)]">The Horus Heresy</strong> (30K). Ranked by real reader love across <strong class="text-[var(--foreground)]">r/40kLore</strong>, <strong class="text-[var(--foreground)]">r/Blacklibrary</strong>, and <strong class="text-[var(--foreground)]">Goodreads</strong>, not dry star scores. New here? Toggle <strong class="text-[var(--foreground)]">★ Start Here only</strong>, then click any cover to uncover its story web and galactic flashpoint.');
      setAttr('#tier-realm-pills', 'aria-label', zh ? '按时代背景筛选榜单' : 'Filter tier list by setting');
      setText('.tier-type-btn[data-tier-type="all"]', zh ? '全部' : 'All');
      setText('.tier-type-btn[data-tier-type="book"]', zh ? '单行本' : 'Books');
      setText('.tier-type-btn[data-tier-type="omni"]', zh ? '合集' : 'Omnibuses');
      setHtml('#tier-beginner-label > span', zh ? '<span style="color: var(--warning);">★</span> 仅看推荐入门' : '<span style="color: var(--warning);">★</span> Start Here only');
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

      // Footer legal & source links text (preserve professional JIN v0.06 colophon)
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
      renderFooterCredit();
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
      renderReadingPaths();
      lastDrawerKey = null;
      updateAllViews();
      if (cmdPaletteOpen) renderCmdPaletteResults();
    }

    // prerequisiteSlicer.js loaded externally

    const DATA_AS_OF_YEAR = 2026;

    const state = {
      activeTab: 'start',
      startGoal: 'first', // 'first' | 'm42' | '30k' | 'overview'
      startMode: 'vibe', // 'faction' | 'vibe' (Vibe default on bare / for zero-lore beginners)
      startPick: 'detective-noir',
      startFactionPick: 'main-galaxy',
      startVibePick: 'detective-noir',
      startCat: 'imperium',
      startShowClassic: false,
      storeRegion: 'us',
      startSearch: '',
      startIncludeLineage: false,
      tableSubTab: 'books',
      navOriginStack: [],
      tableAuthorName: null,
      tableAuthorPrevSub: 'authors',
      tableAuthorFilter: null,
      tableAuthorFilterNotice: null,
      tableParallelFilter: 'all',
      showParallelTracks: false,
      primerParallelCategory: 'all',
      primerSpineMode: 'author',
      primerPathFilter: 'all',
      tableAuthorSearch: '',
      tableAuthorFormat: 'all',
      tableAuthorCoreOnly: false,
      tableAuthorSortKey: 'order',
      tableAuthorSortDir: 'asc',
      tableGwFilter: 'all',
      omniGwFilter: 'all', // 'books' | 'authors'
      authorStatusFilter: 'all', // 'all' | 'active' | 'quiet' | 'legacy' | 'legacy_quiet'
      authorCoreOnly: false,
      authorSearchQuery: '',
      authorSortKey: 'total', // 'name' | 'status' | 'maxYear' | 'core' | 'total'
      authorSortDir: 'desc',
      authorLaneTier: 'active',
      authorLaneSearch: '',
      authorGuideOpen: false, // session UI only, never persisted in URL params
      lang: 'en',
      search: '',
      eraScope: '40k', // '40k' (default M41-M42) | '30k' (M30-M31 prequel) | 'all'
      subEra30k: 'all', // 'all' | 'crusade' | 'early_heresy' | 'mid_heresy' | 'siege' | 'scouring'
      era: 'all',
      track: 'all',
      format: 'all',
      formats: new Set(ALL_FORMATS),
      scopeMode: 'core', // 'essential' (~29) | 'core' (Main & Starters, 129) | 'all' (355)
      autoExpandedNotice: null, // { kind: 'book'|'path'|'omni'|'faction', id, scope }
      pathTargetId: null,
      pathDepth: 'full', // 'full' | 'direct'
      pathIncludeContext: true,
      pathCoreOnly: true,
      pathRevealedSpoilers: new Set(),
      pathNotice: null,
      cueFilter: 'all',
      catalogSort: 'chronological',
      tierMode: 'tiers', // 'tiers' | 'ranked'
      rankedSearch: '',
      rankedBand: 'all', // 'all' | 'acclaimed' | 'starter' | 'ia'
      rankedSort: 'rank', // 'rank' | 'newest' | 'chrono'
      iaGuideOpen: false,
      tierRealm: 'all',
      tier40kEras: new Set(['era3', 'era4', 'era5', 'era6', 'era7']),
      tierGwFilter: 'all',
      tierType: 'all',
      tierTrack: 'all',
      tierBeginnerOnly: false,
      selectedMapLocId: null,
      selectedMapLocIds: [],
      mapMultiSelectMode: false,
      planetDrawerTab: 'overview',
      planetBackId: null,
      mapShowAllBooks: false,
      mapTimelineEra: 'era6',
      mapTimelineMode: 'only',
      mapPanelTab: 'worlds', // 'worlds' | 'visiting'
      mapVisitingGroupBy: 'planet', // 'planet' | 'faction'
      mapVisitingScope: 'timeline', // 'timeline' | 'all'
      mapVisitingSearch: '',
      mapSegmentum: 'all', // 'all' | 'solar' | 'obscurus' | 'pacificus' | 'tempestus' | 'ultima' | 'other'
      mapDirGroupBy: 'segmentum', // 'segmentum' | 'count'
      mapZoom: 1,
      mapPanX: 0,
      mapPanY: 0,
      showMapLabels: true,
      shiftsCategory: 'all',
      shiftsCanonFilter: 'all',
      shiftsMode: 'chain',
      spoilerShield: true,
      revealedSpoilers: new Set(),
      powerGroupFilter: 'all',
      powerStatusFilter: 'all',
      starterMode: 'faction',
      factionGuideCategory: 'loyalist',
      factionGuideSearch: '',
      selectedFactionGuideId: null,
      activeFactionGuideId: null,
      activeVibeGlowId: null,
      factionBackId: null,
      factionShowAllBooks: false,
      showConnections: true,
      showSequel: true,
      showLore: true,
      showOmniLinks: true,
      layoutMode: 'vertical',
      theme: null,
      entryOnly: false,
      selectedId: null,
      drawerOpen: false,
      focusedGraphId: null,
      activePathId: null,
      pinnedOmniId: null,
      hoveredOmniId: null,
      hoveredBookId: null,
      zoom: 1,
      sortKey: 'order',
      sortDir: 'asc'
    };

    const MAJOR_SHIFT_BOOK_TO_SHIFT = {};
    ((MAJOR_SHIFTS_DATA && MAJOR_SHIFTS_DATA.shifts) || []).forEach(s => {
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

    // Standardized 4-Badge Lore Role Taxonomy (single source of truth)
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

    // Ultra-focused 29-book beginner highway (M30 Heresy -> Scouring -> 40k -> M42 Lion)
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

    // 30K Prequel Era vs. 40K (M41-M42) Classification (single source of truth)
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
      if (state.eraScope === 'all') return 'all';
      return undefined;
    }

    function setEraScope(nextScope, opts) {
      const o = opts || {};
      const norm = (nextScope === '30k' || nextScope === 'all') ? nextScope : '40k';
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
      lastDrawerKey = null;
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
          if (fEl) fEl.textContent = ui('40K (M41–M42)', '40K (M41–M42)');
        } else if (key === '30k') {
          if (sEl) sEl.textContent = '30K';
          if (fEl) fEl.textContent = ui('30K Prequel Era', '30K 前传纪元');
        } else if (key === 'all') {
          if (sEl) sEl.textContent = ui('All', '全部');
          if (fEl) fEl.textContent = ui('All Eras', '全部纪元');
        }
      });
      [['era-scope-40k-count', cnt40], ['era-scope-30k-count', cnt30], ['era-scope-all-count', BOOKS.length],
       ['primer-era-40k-count', cnt40], ['primer-era-30k-count', cnt30], ['primer-era-all-count', BOOKS.length]].forEach(([id, v]) => {
        const el = document.getElementById(id);
        if (el) el.textContent = String(v);
      });
      const primerEraLbl = document.getElementById('primer-era-label');
      if (primerEraLbl) primerEraLbl.textContent = ui('Timeline Era:', '时间线纪元：');
      const primerEraHint = document.getElementById('primer-era-hint');
      if (primerEraHint) {
        primerEraHint.textContent = curEraScope === '30k'
          ? ui('Showing M30–M31 mythic history (Great Crusade, Heresy, Siege & Scouring).', '当前显示 M30–M31 神话往史（大远征、荷鲁斯之乱、泰拉围城与大清洗）。')
          : (curEraScope === 'all'
            ? ui('Showing both 30K prequel history and modern 40K timelines together.', '同时显示 30K 前传历史与现代 40K 主线。')
            : ui('40K (M41–M42) is the clean default view — toggle 30K anytime for Heresy & Scouring lore.', '默认聚焦 40K（M41–M42）主线 —— 随时可切换 30K 浏览前传往史。'));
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
          if (bBack) bBack.textContent = ui('← Back to M41–M42', '← 返回 M41–M42');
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

    // =========================================================================
    // 5B. SHARED NAVIGATION, DEEP-LINK URL STATE & GUIDE SYNC
    // =========================================================================
    const TAB_TO_VIEW_PARAM = {
      start: 'start',
      graph: 'chronology',
      table: 'table',
      primer: 'primer',
      tiers: 'tiers',
      map: 'map',
      shifts: 'shifts'
    };
    const VIEW_PARAM_TO_TAB = {
      start: 'start',
      home: 'start',
      chronology: 'graph',
      graph: 'graph',
      table: 'table',
      primer: 'primer',
      guide: 'primer',
      tiers: 'tiers',
      map: 'map',
      shifts: 'shifts',
      'major-shifts': 'shifts'
    };

    const TRACK_TO_GUIDE_TARGET = {
      core: { type: 'path', id: 'heresy-spine' },
      inquisition: { type: 'faction', id: 'inquisition' },
      military: { type: 'faction', id: 'astra-militarum' },
      chaos: { type: 'path', id: 'chaos-long-war' },
      xenos: { type: 'path', id: 'xenos-perspectives' }
    };

    function getGuideTargetLabel(target) {
      if (!target) return '';
      if (target.type === 'vibe') {
        const v = STARTER_VIBES.find(x => x.id === target.id);
        return v ? tVibe(v).vibe : '';
      }
      if (target.type === 'path') {
        const p = READING_PATHS.find(x => x.id === target.id);
        return p ? tPath(p).name : '';
      }
      if (target.type === 'faction') {
        const fg = FACTION_GUIDE_MAP[target.id];
        return fg ? tFactionGuide(fg).name : '';
      }
      return '';
    }

    function getGuideTargetForBook(b) {
      if (!b) return null;
      const vibe = STARTER_VIBES.find(v => v.id === b.id);
      if (vibe) return { type: 'vibe', id: vibe.id };
      const pathHit = READING_PATHS.find(p => p.books.includes(b.id));
      if (pathHit) return { type: 'path', id: pathHit.id };
      const coreFg = FACTION_GUIDES.find(fg => fg.startId === b.id || fg.coreArc.includes(b.id));
      if (coreFg) return { type: 'faction', id: coreFg.id };
      const anyFg = FACTION_GUIDES.find(fg => bookMatchesFactionGuide(b, fg));
      if (anyFg) return { type: 'faction', id: anyFg.id };
      return TRACK_TO_GUIDE_TARGET[b.track] || null;
    }

    function getGuideTargetForOmni(o) {
      if (!o) return null;
      const fg = FACTION_GUIDES.find(f => f.omniIds.includes(o.id));
      if (fg) return { type: 'faction', id: fg.id };
      const firstBook = o.bookIds && o.bookIds.length ? BOOK_MAP[o.bookIds[0]] : null;
      if (firstBook) return getGuideTargetForBook(firstBook);
      return TRACK_TO_GUIDE_TARGET.core;
    }

    function pulseElement(el) {
      if (!el) return;
      el.classList.remove('is-target-pulse');
      void el.offsetWidth;
      el.classList.add('is-target-pulse');
      window.setTimeout(() => el.classList.remove('is-target-pulse'), 1550);
    }

    function getActivePathSlice() {
      if (!state.pathTargetId || !BOOK_MAP[state.pathTargetId] || !window.W40K_SLICER) return null;
      return window.W40K_SLICER.slicePrerequisites(state.pathTargetId, BOOKS, EDGES, {
        mode: state.pathDepth === 'direct' ? 'direct' : 'full',
        includeContext: Boolean(state.pathIncludeContext),
        coreOnly: Boolean(state.pathCoreOnly),
        maxDepth: 12
      });
    }

    function syncPathUrl(replace) {
      if (!window.W40K_SLICER) return;
      const tab = (state.activeTab === 'table' || state.activeTab === 'graph') ? state.activeTab : 'graph';
      const targetBook = state.pathTargetId ? BOOK_MAP[state.pathTargetId] : null;
      const existingEraSearch = state.eraScope !== '40k' ? ('?era=' + encodeURIComponent(state.eraScope)) : '';
      const nextUrl = window.W40K_SLICER.serializePathUrlParams({
        view: TAB_TO_VIEW_PARAM[tab] || 'chronology',
        target: targetBook ? (targetBook.slug || targetBook.id) : null,
        depth: state.pathDepth,
        includeContext: state.pathIncludeContext,
        coreOnly: state.pathCoreOnly,
        spoiler: state.spoilerShield ? 'safe' : 'full',
        hash: window.location.hash || ('#' + tab)
      }, existingEraSearch, window.location.hash || ('#' + tab));
      try {
        const curUrl = window.location.search + window.location.hash;
        if (nextUrl === curUrl) return;
        if (replace) history.replaceState(null, '', nextUrl);
        else history.pushState(null, '', nextUrl);
      } catch (e) {}
    }

    function openPathSlicer(bookId, opts) {
      const o = opts || {};
      const resolved = window.W40K_SLICER ? window.W40K_SLICER.resolveTargetBook(BOOKS, bookId) : BOOK_MAP[bookId];
      if (!resolved) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[W40K] Prerequisite target book not found in catalog:', bookId);
        }
        return;
      }
      const prevTarget = state.pathTargetId;
      state.pathTargetId = resolved.id;
      state.pathNotice = null;
      if (o.depth === 'direct' || o.depth === 'full') state.pathDepth = o.depth;
      if (typeof o.includeContext === 'boolean') state.pathIncludeContext = o.includeContext;
      if (typeof o.coreOnly === 'boolean') state.pathCoreOnly = o.coreOnly;
      state.selectedId = resolved.id;
      state.focusedGraphId = resolved.id;
      state.pinnedOmniId = null;
      state.selectedFactionGuideId = null;
      state.activeFactionGuideId = null;
      state.activePathId = null;
      state.activeVibeGlowId = null;

      // Clear any conflicting filters so the target node & prerequisite chain cannot be occluded
      const targetTab = (o.tab === 'table' || o.tab === 'graph')
        ? o.tab
        : ((state.activeTab === 'table' || state.activeTab === 'graph') ? state.activeTab : 'graph');
      if (targetTab === 'graph' || o.tab === 'graph') {
        state.search = '';
        const si = document.getElementById('search-input');
        if (si) si.value = '';
        state.era = 'all';
        const es = document.getElementById('era-select');
        if (es) es.value = 'all';
        state.track = 'all';
        state.format = 'all';
        state.formats = new Set(ALL_FORMATS);
        state.cueFilter = 'all';
        state.entryOnly = false;
        const et = document.getElementById('entry-only-toggle');
        if (et) et.checked = false;
        state.catalogSort = 'chronological';
        const cs = document.getElementById('catalog-sort-select');
        if (cs) cs.value = 'chronological';
      }

      // Ensure target and all visible sliced path books are not hidden by scopeMode or eraScope
      ensureBookVisibleForJump(resolved.id, { preferAll: true });
      if (!state.pathCoreOnly && state.scopeMode !== 'all') {
        state.scopeMode = 'all';
      }
      const slPre = getActivePathSlice();
      if (slPre) {
        const sliceIds = [slPre.targetId, ...slPre.required, ...(state.pathIncludeContext ? slPre.context : [])];
        const has30 = sliceIds.some(id => is30kPrequelBook(BOOK_MAP[id]));
        const has40 = sliceIds.some(id => BOOK_MAP[id] && !is30kPrequelBook(BOOK_MAP[id]));
        if (has30 && has40 && state.eraScope !== 'all') {
          state.eraScope = 'all';
          state.subEra30k = 'all';
          syncEraSelectOptions();
        }
        sliceIds.forEach(id => ensureBookVisibleForJump(id, { preferAll: true }));
      }

      if (targetTab === 'table') state.tableSubTab = 'books';
      const wasDifferentTab = state.activeTab !== targetTab;
      if (wasDifferentTab) {
        switchTab(targetTab, { fromHash: true });
      }
      lastDrawerKey = null;
      openDetailDrawer();
      renderStartHereBanner(false);
      renderFormatPills();
      renderCuePills();
      renderTrackPills();
      updateAllViews();
      if (!o.skipUrl) {
        const isFilterOnly = prevTarget === resolved.id && Boolean(o.replace);
        syncPathUrl(isFilterOnly);
      }
      if (state.activeTab === 'graph') {
        scheduleDrawConnections();
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            scrollToBookInGraph(resolved.id, Boolean(o.instant) || wasDifferentTab);
          });
        });
      }
    }

    function closePathSlicer(opts) {
      const o = opts || {};
      if (!state.pathTargetId) return;
      state.pathTargetId = null;
      lastDrawerKey = null;
      if (!o.skipUrl) {
        pushAppUrl({
          tab: state.activeTab,
          scope: (state.scopeMode !== 'core' && (state.activeTab === 'graph' || state.activeTab === 'table')) ? state.scopeMode : undefined
        }, Boolean(o.replace));
      }
      if (o.keepBook && state.selectedId && BOOK_MAP[state.selectedId]) {
        renderInspector();
        applyHighlightClasses();
        renderTable();
      } else {
        closeDetailDrawer();
      }
    }

    function buildAppUrl(params) {
      const tab = VALID_TABS.includes(params.tab) ? params.tab : state.activeTab;
      const sp = new URLSearchParams();
      sp.set('view', TAB_TO_VIEW_PARAM[tab] || 'chronology');
      if (tab === 'map') {
        const effMapEra = params.era !== undefined ? params.era : state.mapTimelineEra;
        if (effMapEra && effMapEra !== 'era6' && (effMapEra === 'all' || ERA_MAP[effMapEra])) sp.set('era', effMapEra);
        if (state.mapTimelineMode === 'upto') sp.set('tmode', 'upto');
        if (state.mapSegmentum && state.mapSegmentum !== 'all' && MAP_SEGMENTUM_MAP[state.mapSegmentum]) sp.set('seg', state.mapSegmentum);
        const selLocs = Array.isArray(state.selectedMapLocIds) && state.selectedMapLocIds.length
          ? state.selectedMapLocIds.filter(id => Boolean(GALAXY_LOC_MAP[id]))
          : (state.selectedMapLocId && GALAXY_LOC_MAP[state.selectedMapLocId] ? [state.selectedMapLocId] : []);
        if (params.world && GALAXY_LOC_MAP[params.world]) {
          sp.set('world', params.world);
        } else if (selLocs.length === 1) {
          sp.set('world', selLocs[0]);
        } else if (selLocs.length > 1) {
          sp.set('locs', selLocs.join(','));
        }
      } else {
        if (params.era && ERA_MAP[params.era]) {
          sp.set('era', params.era);
        } else if (tab === 'graph' || tab === 'table' || tab === 'primer') {
          const eScope = params.eraScope !== undefined ? params.eraScope : state.eraScope;
          if (eScope === '30k' || eScope === 'all') sp.set('era', eScope);
        }
        if (params.world && GALAXY_LOC_MAP[params.world]) sp.set('world', params.world);
      }
      if (params.faction && FACTION_GUIDE_MAP[params.faction]) sp.set('faction', params.faction);
      if (params.vibe && BOOK_MAP[params.vibe]) sp.set('vibe', params.vibe);
      if (params.path && READING_PATHS.some(p => p.id === params.path)) sp.set('path', params.path);
      if (params.book && BOOK_MAP[params.book]) sp.set('book', params.book);
      if (params.omni && OMNI_MAP[params.omni]) sp.set('omni', params.omni);
      if (tab === 'shifts') {
        const sTab = (params.shiftsTab === 'canon' || params.shiftsTab === 'm42' || params.shiftsTab === 'chain')
          ? params.shiftsTab
          : (params.mode === 'state' ? 'm42' : (state.shiftsMode === 'canon' || state.shiftsMode === 'm42' ? state.shiftsMode : 'chain'));
        sp.set('tab', sTab);
      }
      if ((tab === 'graph' || tab === 'table') && (params.scope === 'all' || params.scope === 'essential')) sp.set('scope', params.scope);
      const q = sp.toString();
      const preserveHash = (params.preserveHash && window.location.hash) ? window.location.hash : ('#' + tab);
      return (q ? '?' + q : '') + preserveHash;
    }

    function pushAppUrl(params, replace) {
      try {
        const nextUrl = buildAppUrl(params);
        const curUrl = window.location.search + window.location.hash;
        if (nextUrl === curUrl) return;
        if (replace) history.replaceState(null, '', nextUrl);
        else history.pushState(null, '', nextUrl);
      } catch (e) {}
    }

    function syncMapUrl(replace) {
      if (state.activeTab !== 'map') return;
      pushAppUrl({ tab: 'map' }, replace !== false);
    }

    function getTabShortLabel(tab) {
      const m = {
        start: ['Start Here', '入坑指引'],
        graph: ['Story Timeline', '故事时间线'],
        table: ['Full Catalog', '全部书目'],
        primer: ['Reading Paths', '阅读路线'],
        tiers: ['Top Books', '高分书单'],
        map: ['Galaxy Map', '银河星图'],
        shifts: ['Lore Changes', '设定变迁']
      };
      const pair = m[tab] || ['View', '视图'];
      return isZh() ? pair[1] : pair[0];
    }

    function snapshotNavOrigin(customLabel, customZhLabel) {
      const tab = state.activeTab || 'start';
      let label = customLabel || getTabShortLabel(tab);
      let zhLabel = customZhLabel || getTabShortLabel(tab);
      if (!customLabel) {
        if (state.selectedId && BOOK_MAP[state.selectedId]) {
          const bk = BOOK_MAP[state.selectedId];
          label = `${tBookTitle(bk, true)} (${getTabShortLabel(tab)})`;
          zhLabel = `《${tBookTitle(bk, true)}》（${getTabShortLabel(tab)}）`;
        } else if (state.pinnedOmniId && OMNI_MAP[state.pinnedOmniId]) {
          const om = OMNI_MAP[state.pinnedOmniId];
          label = `${tOmniTitle(om)} (${getTabShortLabel(tab)})`;
          zhLabel = `《${tOmniTitle(om)}》（${getTabShortLabel(tab)}）`;
        } else if (tab === 'map' && state.selectedMapLocId && GALAXY_LOC_MAP[state.selectedMapLocId]) {
          const l = GALAXY_LOC_MAP[state.selectedMapLocId];
          label = `${tLoc(l, 'short')} (Map)`;
          zhLabel = `${tLoc(l, 'short')}（星图）`;
        } else if (tab === 'table' && state.tableSubTab === 'author' && state.tableAuthorName) {
          label = `${state.tableAuthorName} (Authors)`;
          zhLabel = `${state.tableAuthorName}（作者）`;
        } else if (tab === 'table' && state.tableSubTab === 'author-lanes') {
          label = 'Author Roles';
          zhLabel = '作者分工';
        }
      }
      return {
        tab,
        label,
        zhLabel,
        bookId: state.selectedId || null,
        omniId: state.pinnedOmniId || null,
        factionGuideId: state.selectedFactionGuideId || null,
        locId: state.selectedMapLocId || null,
        locIds: Array.isArray(state.selectedMapLocIds) ? state.selectedMapLocIds.slice() : [],
        mapEra: state.mapTimelineEra || 'era6',
        mapMode: state.mapTimelineMode || 'only',
        mapSeg: state.mapSegmentum || 'all',
        shiftsMode: state.shiftsMode || 'chain',
        tableSubTab: state.tableSubTab || 'books',
        authorName: state.tableAuthorName || null,
        tierMode: state.tierMode || 'tiers',
        eraScope: state.eraScope || '40k',
        era: state.era || 'all',
        scrollY: window.scrollY || 0
      };
    }

    function renderCrossViewTrailBar() {
      const bar = document.getElementById('cross-view-trail-bar');
      if (!bar) return;
      const stack = Array.isArray(state.navOriginStack) ? state.navOriginStack : [];
      if (!stack.length) {
        bar.classList.add('hidden');
        bar.innerHTML = '';
        return;
      }
      const prev = stack[stack.length - 1];
      const trailNames = stack.slice(-3).map(s => isZh() ? s.zhLabel : s.label).concat([getTabShortLabel(state.activeTab)]);
      bar.innerHTML = `
        <div class="flex flex-wrap items-center gap-2 min-w-0">
          <button type="button" id="cross-trail-return-btn" class="cross-view-trail-btn">
            <span aria-hidden="true">←</span>
            <span>${ui('Return to ', '返回 ')}${escapeHtml(isZh() ? prev.zhLabel : prev.label)}</span>
          </button>
          <span class="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-[var(--muted-foreground)] truncate max-w-[460px]">
            ${trailNames.map((nm, i) => i === trailNames.length - 1
              ? `<strong class="text-[var(--foreground)]">${escapeHtml(nm)}</strong>`
              : `<span>${escapeHtml(nm)}</span><span aria-hidden="true" opacity="0.5">›</span>`).join('')}
          </span>
        </div>
        <button type="button" id="cross-trail-dismiss-btn" class="text-[11px] font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] px-2 py-0.5 cursor-pointer" aria-label="${ui('Dismiss trail', '关闭返回条')}">×</button>
      `;
      bar.classList.remove('hidden');
      const retBtn = document.getElementById('cross-trail-return-btn');
      if (retBtn) retBtn.addEventListener('click', () => returnToNavOrigin());
      const disBtn = document.getElementById('cross-trail-dismiss-btn');
      if (disBtn) disBtn.addEventListener('click', () => { state.navOriginStack = []; renderCrossViewTrailBar(); });
    }

    function recordNavOrigin(customLabel, customZhLabel) {
      if (!Array.isArray(state.navOriginStack)) state.navOriginStack = [];
      const snap = snapshotNavOrigin(customLabel, customZhLabel);
      const top = state.navOriginStack[state.navOriginStack.length - 1];
      if (top && top.tab === snap.tab && top.bookId === snap.bookId && top.omniId === snap.omniId && top.locId === snap.locId && top.authorName === snap.authorName) {
        renderCrossViewTrailBar();
        return;
      }
      state.navOriginStack.push(snap);
      if (state.navOriginStack.length > 5) state.navOriginStack.shift();
      renderCrossViewTrailBar();
    }

    function returnToNavOrigin() {
      if (!Array.isArray(state.navOriginStack) || !state.navOriginStack.length) return;
      const snap = state.navOriginStack.pop();
      state.eraScope = snap.eraScope || state.eraScope;
      state.era = snap.era || 'all';
      syncEraSelectOptions();
      state.selectedId = snap.bookId && BOOK_MAP[snap.bookId] ? snap.bookId : null;
      state.pinnedOmniId = snap.omniId && OMNI_MAP[snap.omniId] ? snap.omniId : null;
      state.selectedFactionGuideId = snap.factionGuideId && FACTION_GUIDE_MAP[snap.factionGuideId] ? snap.factionGuideId : null;
      state.selectedMapLocId = snap.locId && GALAXY_LOC_MAP[snap.locId] ? snap.locId : null;
      state.selectedMapLocIds = Array.isArray(snap.locIds) ? snap.locIds.filter(id => Boolean(GALAXY_LOC_MAP[id])) : [];
      if (snap.tab === 'map') {
        state.mapTimelineEra = snap.mapEra || 'era6';
        state.mapTimelineMode = snap.mapMode || 'only';
        state.mapSegmentum = snap.mapSeg || 'all';
      }
      if (snap.tab === 'shifts') state.shiftsMode = snap.shiftsMode || 'chain';
      if (snap.tab === 'table') {
        state.tableSubTab = snap.tableSubTab || 'books';
        state.tableAuthorName = snap.authorName || null;
      }
      if (snap.tab === 'tiers') state.tierMode = snap.tierMode || 'tiers';
      state.drawerOpen = Boolean(state.selectedId || state.pinnedOmniId || state.selectedFactionGuideId || (snap.tab === 'map' && state.selectedMapLocIds.length === 1));
      lastDrawerKey = null;
      switchTab(snap.tab, { fromHash: true });
      pushAppUrl({
        tab: snap.tab,
        book: state.selectedId || undefined,
        omni: state.pinnedOmniId || undefined,
        world: (snap.tab === 'map' && state.selectedMapLocIds.length === 1) ? state.selectedMapLocIds[0] : undefined,
        shiftsTab: snap.tab === 'shifts' ? state.shiftsMode : undefined
      }, true);
      updateAllViews();
      if (snap.tab === 'map' && state.mapSegmentum !== 'all') frameMapSegmentum(state.mapSegmentum);
      else if (snap.tab === 'map' && state.selectedMapLocIds.length >= 1 && state.selectedMapLocIds[0] !== 'galaxy-wide') frameMapLocations(state.selectedMapLocIds, { maxZoom: 1.9 });
      else if (snap.scrollY) requestAnimationFrame(() => window.scrollTo({ top: snap.scrollY, behavior: 'smooth' }));
      renderCrossViewTrailBar();
    }

    function openBookOnGalaxyMap(bookId, focusLocId) {
      const bk = bookId ? BOOK_MAP[bookId] : null;
      const allIds = bk
        ? getBookAllGalaxyLocIds(bk).filter(id => Boolean(GALAXY_LOC_MAP[id]))
        : ((focusLocId && GALAXY_LOC_MAP[focusLocId]) ? [focusLocId] : []);
      const realIds = allIds.filter(id => id !== 'galaxy-wide');
      const finalIds = realIds.length ? realIds : (focusLocId && GALAXY_LOC_MAP[focusLocId] ? [focusLocId] : []);
      if (!finalIds.length) return;
      recordNavOrigin();
      if (state.mapSegmentum !== 'all' && !finalIds.some(id => getLocSegmentumId(GALAXY_LOC_MAP[id]) === state.mapSegmentum)) {
        state.mapSegmentum = 'all';
      }
      if (bk) {
        const curFiltered = getMapFilteredBooks(false);
        const visibleInEra = curFiltered.some(x => x.id === bk.id);
        if (!visibleInEra && state.mapTimelineEra !== 'all') state.mapTimelineEra = 'all';
      } else {
        const curFiltered = getMapFilteredBooks(false);
        const anyAtWorld = curFiltered.some(x => getBookGalaxyLocId(x) === finalIds[0]);
        if (!anyAtWorld && state.mapTimelineEra !== 'all') state.mapTimelineEra = 'all';
      }
      state.selectedMapLocIds = finalIds;
      state.selectedMapLocId = finalIds[0];
      state.planetDrawerTab = 'overview';
      state.planetBackId = null;
      state.selectedId = bk ? bk.id : null;
      state.pinnedOmniId = null;
      state.focusedGraphId = null;
      state.drawerOpen = Boolean(bk) || finalIds.length === 1;
      lastDrawerKey = null;
      switchTab('map', { fromHash: true });
      syncMapUrl(true);
      renderGalaxyMap();
      renderInspector();
      syncDrawerDom();
      requestAnimationFrame(() => frameMapLocations(finalIds, { maxZoom: 1.9, singleZoom: 1.75 }));
    }

    function resolveShiftTabForId(sid) {
      const d = MAJOR_SHIFTS_DATA || {};
      if (!sid) return 'chain';
      if (Array.isArray(d.shifts) && d.shifts.some(s => s.id === sid)) return 'chain';
      if (Array.isArray(d.retcons) && d.retcons.some(r => r.id === sid)) return 'canon';
      if (Array.isArray(d.nonShifts) && d.nonShifts.some(n => n.id === sid)) return 'canon';
      if (Array.isArray(d.mysteries) && d.mysteries.some(m => m.id === sid)) return 'm42';
      if (d.editionPacingGap && Array.isArray(d.editionPacingGap.editions) && d.editionPacingGap.editions.some(e => e.id === sid)) return 'm42';
      return 'chain';
    }

    function getBookCrossConnections(b, prevEdges, nextEdges, omniList, validMapAnchors) {
      const paths = READING_PATHS.filter(p => Array.isArray(p.books) && p.books.includes(b.id));
      const spineStep = M42_SPINE_STEP_MAP[b.id] || null;
      const parallelEntry = PARALLEL_ENTRY_MAP[b.id] || null;
      const authorBuckets = parseBookAuthorBuckets(b.author || '');
      const primaryAuthor = authorBuckets.find(n => n !== VARIOUS_AUTHORS_BUCKET) || null;
      const authorLane = primaryAuthor ? (AUTHOR_LANES.find(l => l.authorName === primaryAuthor) || null) : null;
      const authorBookCount = primaryAuthor
        ? BOOKS.filter(x => parseBookAuthorBuckets(x.author || '').includes(primaryAuthor)).length
        : 0;
      const directTier = TIER_ENTRIES.find(te => te.kind === 'book' && te.id === b.id) || null;
      const omniTier = (!directTier && omniList.length)
        ? (TIER_ENTRIES.find(te => te.kind === 'omni' && omniList.some(o => o.id === te.id)) || null)
        : null;
      const tierEntry = directTier || omniTier;
      const cues = getBookLoreCues(b);
      const pacingHit = (MAJOR_SHIFTS_DATA && MAJOR_SHIFTS_DATA.editionPacingGap && Array.isArray(MAJOR_SHIFTS_DATA.editionPacingGap.editions))
        ? (MAJOR_SHIFTS_DATA.editionPacingGap.editions.find(ed => Array.isArray(ed.anchorBooks) && ed.anchorBooks.some(a => a.id === b.id)) || null)
        : null;
      const shiftId = cues.shiftId || null;
      const shiftTab = shiftId ? resolveShiftTabForId(shiftId) : (pacingHit ? 'm42' : 'chain');
      const mapIds = Array.isArray(validMapAnchors) ? validMapAnchors.filter(id => id !== 'galaxy-wide') : [];
      return {
        graphCount: (prevEdges ? prevEdges.length : 0) + (nextEdges ? nextEdges.length : 0),
        omniCount: omniList ? omniList.length : 0,
        paths,
        spineStep,
        parallelEntry,
        pathCount: paths.length + (spineStep ? 1 : 0) + (parallelEntry ? 1 : 0),
        mapCount: mapIds.length,
        mapIds,
        primaryAuthor,
        authorLane,
        authorBookCount,
        tierEntry,
        shiftId,
        shiftTab,
        pacingHit
      };
    }

    function buildBookStoryWebHtml(b, cx) {
      const tr = TRACK_MAP[b.track];
      const centerColor = tr ? tr.colorVar : 'var(--primary)';
      const shortTitle = tBookTitle(b, true);
      const centerLabel = shortTitle.length > 16 ? shortTitle.slice(0, 15) + '…' : shortTitle;
      const nodes = [
        { key: 'graph', x: 52, y: 34, color: 'var(--primary)', label: ui('Graph', '图谱'), sub: cx.graphCount ? `${cx.graphCount} ${ui(cx.graphCount === 1 ? 'link' : 'links', '关联')}` : ui('Standalone', '独立'), active: true },
        { key: 'omni', x: 268, y: 34, color: 'var(--chart-6)', label: ui('Omnibus', '合集'), sub: cx.omniCount ? `${cx.omniCount} ${ui('vol', '卷')}` : ui('Single', '单本'), active: cx.omniCount > 0 },
        { key: 'paths', x: 40, y: 88, color: 'var(--chart-2)', label: ui('Paths', '路线'), sub: cx.spineStep ? `#${cx.spineStep.step}/8 ${ui('Spine', '主线')}` : (cx.pathCount ? `${cx.pathCount} ${ui('route', '路线')}` : ui('None', '暂无')), active: cx.pathCount > 0 },
        { key: 'map', x: 280, y: 88, color: 'var(--chart-3)', label: ui('Map', '星图'), sub: cx.mapCount ? `${cx.mapCount} ${ui(cx.mapCount === 1 ? 'world' : 'worlds', '星区')}` : ui('Void', '跨星区'), active: cx.mapCount > 0 },
        { key: 'author', x: 60, y: 142, color: 'var(--warning)', label: ui('Author', '作者'), sub: cx.authorBookCount ? `${cx.authorBookCount} ${ui('works', '部')}` : ui('Various', '合著'), active: Boolean(cx.primaryAuthor) },
        { key: 'rank', x: 260, y: 142, color: 'var(--chart-4)', label: cx.shiftId ? ui('Shift', '剧变') : ui('Tier', '口碑'), sub: cx.tierEntry ? `${cx.tierEntry.tier}-${ui('Tier', '级')}` : (cx.shiftId ? ui('Major', '重大') : (cx.pacingHit ? cx.pacingHit.edition.split(' ')[0] : ui('Unranked', '未上榜'))), active: Boolean(cx.tierEntry || cx.shiftId || cx.pacingHit) }
      ];
      return `
        <div class="story-web-card space-y-1.5" aria-label="${ui('Interactive Story Web connecting this book across views', '跨视图故事关联星图')}">
          <div class="flex items-center justify-between gap-2 px-1">
            <span class="ui-section-label">${ui('Story Web · Cross-View Map', '故事关联星图 · 跨视图直达')}</span>
            <span class="text-[10.5px] font-medium text-[var(--muted-foreground)]">${ui('Click any node', '点击节点跳转')}</span>
          </div>
          <svg viewBox="0 0 320 176" class="story-web-svg" role="group" aria-label="${ui('Connections for ', '关联视图：')}${escapeHtml(shortTitle)}">
            ${nodes.map(n => {
              const mx = (160 + n.x) / 2;
              const my = (88 + n.y) / 2 + (n.y < 88 ? -8 : (n.y > 88 ? 8 : 0));
              const d = `M 160 88 Q ${mx.toFixed(0)} ${my.toFixed(0)} ${n.x} ${n.y}`;
              return `<path class="story-web-spoke" d="${d}" fill="none" stroke="${n.active ? n.color : 'var(--muted-foreground)'}" stroke-width="${n.active ? '1.7' : '1'}" stroke-opacity="${n.active ? '0.62' : '0.28'}" ${n.active ? '' : 'stroke-dasharray="3 4"'} />`;
            }).join('')}
            ${nodes.map(n => {
              const labelW = 74;
              const rx = Math.max(2, Math.min(320 - labelW - 2, n.x - labelW / 2));
              const ry = n.y - 17;
              return `
                <g class="story-web-node ${n.active ? '' : 'is-inactive'}" ${n.active ? `role="button" tabindex="0" data-storyweb-action="${n.key}" data-book="${escapeHtml(b.id)}" aria-label="${escapeHtml(n.label + ': ' + n.sub)}"` : 'aria-disabled="true"'}>
                  <rect class="story-web-pill" x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${labelW}" height="34" rx="10" fill="var(--background)" stroke="${n.active ? n.color : 'var(--card-border)'}" stroke-opacity="${n.active ? '0.78' : '0.5'}" stroke-width="1.2" />
                  <text x="${(rx + labelW / 2).toFixed(1)}" y="${(n.y - 2).toFixed(1)}" text-anchor="middle" fill="${n.active ? 'var(--foreground)' : 'var(--muted-foreground)'}" font-size="10.5" font-weight="700">${escapeHtml(n.label)}</text>
                  <text x="${(rx + labelW / 2).toFixed(1)}" y="${(n.y + 11).toFixed(1)}" text-anchor="middle" fill="${n.active ? n.color : 'var(--muted-foreground)'}" font-size="9.5" font-weight="700" font-family="ui-monospace, monospace">${escapeHtml(n.sub)}</text>
                </g>
              `;
            }).join('')}
            <circle cx="160" cy="88" r="30" fill="${centerColor}" opacity="0.16" />
            <rect x="112" y="69" width="96" height="38" rx="12" fill="var(--card)" stroke="${centerColor}" stroke-width="2" />
            <text x="160" y="85" text-anchor="middle" fill="var(--foreground)" font-size="9.5" font-weight="800">${escapeHtml(centerLabel)}</text>
            <text x="160" y="98" text-anchor="middle" fill="${centerColor}" font-size="8.5" font-weight="700">${escapeHtml(ui('THIS BOOK', '当前书目'))}</text>
          </svg>
        </div>
      `;
    }

    function navigateToGuideTarget(target) {
      if (!target) {
        switchTab('primer', { fromHash: true });
        pushAppUrl({ tab: 'primer' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      state.selectedId = null;
      state.pinnedOmniId = null;
      state.selectedFactionGuideId = null;
      state.factionBackId = null;
      state.drawerOpen = false;
      syncDrawerDom();
      switchTab('primer', { fromHash: true });
      renderPrimerStarters();
      renderReadingPaths();
      const urlParams = { tab: 'primer' };
      let elId = 'm42-spine-parallel-section';
      if (target.type === 'faction' && FACTION_GUIDE_MAP[target.id]) {
        state.factionGuideCategory = FACTION_GUIDE_MAP[target.id].category || 'all';
        state.factionGuideSearch = '';
        renderPrimerStarters();
        urlParams.faction = target.id;
        elId = 'guide-faction-' + target.id;
      } else if (target.type === 'vibe' && BOOK_MAP[target.id]) {
        urlParams.vibe = target.id;
        elId = 'guide-vibe-' + target.id;
      } else if (target.type === 'path' && READING_PATHS.some(p => p.id === target.id)) {
        urlParams.path = target.id;
        elId = 'guide-path-' + target.id;
      }
      pushAppUrl(urlParams);
      requestAnimationFrame(() => {
        const el = document.getElementById(elId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          pulseElement(el);
        }
      });
    }

    function navigateToGraphSelection(opts) {
      const o = opts || {};
      const skipUrl = Boolean(o.skipUrl);
      state.search = '';
      const si = document.getElementById('search-input');
      if (si) si.value = '';
      if (o.eraScope === '30k' || o.eraScope === 'all' || o.eraScope === '40k') {
        state.eraScope = o.eraScope;
      } else if (o.era === 'era1' || o.era === 'era2') {
        state.eraScope = '30k';
      } else if (o.era === 'era3') {
        state.eraScope = 'all';
      } else if (o.era && ERA_MAP[o.era]) {
        state.eraScope = '40k';
      }
      state.subEra30k = 'all';
      state.era = (o.era && ERA_MAP[o.era]) ? o.era : 'all';
      syncEraSelectOptions();
      state.track = 'all';
      state.formats = new Set(ALL_FORMATS);
      state.cueFilter = 'all';
      state.entryOnly = false;
      const et = document.getElementById('entry-only-toggle');
      if (et) et.checked = false;
      state.catalogSort = 'chronological';
      const cs = document.getElementById('catalog-sort-select');
      if (cs) cs.value = 'chronological';
      state.pathTargetId = null;
      state.selectedMapLocId = null;
      state.selectedMapLocIds = [];
      state.planetBackId = null;
      state.factionBackId = null;

      state.activeFactionGuideId = (o.faction && FACTION_GUIDE_MAP[o.faction]) ? o.faction : null;
      state.activePathId = (o.path && READING_PATHS.some(p => p.id === o.path)) ? o.path : null;
      state.pinnedOmniId = (o.omni && OMNI_MAP[o.omni]) ? o.omni : null;
      state.activeVibeGlowId = (o.vibe && BOOK_MAP[o.vibe]) ? o.vibe : null;

      const targetBookId = (o.book && BOOK_MAP[o.book]) ? o.book : ((o.vibe && BOOK_MAP[o.vibe]) ? o.vibe : null);

      // Deep-link safety: auto-expand scope if target book, omnibus, path, or faction includes hidden items
      if (o.scope === 'all' || o.scope === 'core' || o.scope === 'essential') {
        state.scopeMode = o.scope;
        state.autoExpandedNotice = null;
      }
      if (targetBookId) ensureBookVisibleForJump(targetBookId);
      if (state.pinnedOmniId) ensureOmniVisibleForJump(state.pinnedOmniId);
      if (state.activePathId) {
        const pObj = READING_PATHS.find(p => p.id === state.activePathId);
        if (pObj) ensurePathVisibleForJump(pObj);
      }
      if (state.activeFactionGuideId) {
        const fgCheck = FACTION_GUIDE_MAP[state.activeFactionGuideId];
        if (fgCheck && !targetBookId) {
          const fgBooks = getFactionGuideBooks(fgCheck);
          const has30 = fgBooks.some(is30kPrequelBook);
          const has40 = fgBooks.some(b => !is30kPrequelBook(b));
          if (!has40 && has30 && state.eraScope === '40k') {
            state.eraScope = '30k';
            syncEraSelectOptions();
          } else if (has30 && fgCheck.startId && is30kPrequelBook(BOOK_MAP[fgCheck.startId]) && state.eraScope === '40k') {
            state.eraScope = 'all';
            syncEraSelectOptions();
          }
        }
        if (state.scopeMode !== 'all') {
          state.scopeMode = 'all';
          state.autoExpandedNotice = { kind: 'faction', id: state.activeFactionGuideId, scope: 'all' };
        }
      }

      if (o.vibe && BOOK_MAP[o.vibe]) {
        state.starterMode = 'vibe';
        try { localStorage.setItem('w40k_starter_mode', 'vibe'); } catch (e) {}
      } else if (o.faction && FACTION_GUIDE_MAP[o.faction]) {
        state.starterMode = 'faction';
        state.factionGuideCategory = FACTION_GUIDE_MAP[o.faction].category || 'all';
        state.factionGuideSearch = '';
        try { localStorage.setItem('w40k_starter_mode', 'faction'); } catch (e) {}
      }

      if (state.pinnedOmniId) {
        state.selectedId = null;
        state.selectedFactionGuideId = null;
        state.focusedGraphId = null;
        state.drawerOpen = true;
      } else if (targetBookId) {
        state.selectedId = targetBookId;
        state.selectedFactionGuideId = null;
        state.focusedGraphId = targetBookId;
        state.drawerOpen = true;
      } else if (state.activeFactionGuideId) {
        state.selectedId = null;
        state.selectedFactionGuideId = state.activeFactionGuideId;
        state.focusedGraphId = null;
        state.drawerOpen = true;
      } else {
        state.selectedId = null;
        state.selectedFactionGuideId = null;
        state.focusedGraphId = null;
        state.drawerOpen = false;
      }

      switchTab('graph', { fromHash: true });
      if (!skipUrl) {
        pushAppUrl({
          tab: 'graph',
          era: state.era !== 'all' ? state.era : undefined,
          faction: state.activeFactionGuideId || undefined,
          vibe: (o.vibe && BOOK_MAP[o.vibe]) ? o.vibe : undefined,
          path: state.activePathId || undefined,
          book: targetBookId || undefined,
          omni: state.pinnedOmniId || undefined,
          scope: state.scopeMode !== 'core' ? state.scopeMode : undefined
        });
      }
      lastDrawerKey = null;
      renderStartHereBanner(true);
      updateAllViews();

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (state.pinnedOmniId) {
            scrollToOmniInGraph(state.pinnedOmniId, true);
          } else if (targetBookId) {
            scrollToBookInGraph(targetBookId, true);
          } else if (state.activePathId) {
          const pObj = READING_PATHS.find(p => p.id === state.activePathId);
          if (pObj && pObj.books[0]) {
            scrollToBookInGraph(pObj.books[0], true);
            pulseElement(document.querySelector(`[data-book-card="${pObj.books[0]}"]`));
          }
        } else if (state.activeFactionGuideId) {
          const fg = FACTION_GUIDE_MAP[state.activeFactionGuideId];
          scrollToFilteredFactionBooks(state.activeFactionGuideId, { instant: true });
          if (fg) pulseElement(document.querySelector(`[data-faction-guide="${fg.id}"]`));
          } else if (state.era !== 'all') {
            const firstTrack = document.querySelector('#faction-tracks-container > section[id^="track-section-"]');
            if (firstTrack) {
              const rect = firstTrack.getBoundingClientRect();
              window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - 24), behavior: 'auto' });
              pulseElement(firstTrack);
            }
          }
        });
      });
    }

    function navigateFromShiftJump(jump) {
      if (!jump) return;
      if (jump.view === 'table') {
        state.search = '';
        const si = document.getElementById('search-input');
        if (si) si.value = '';
        if (jump.era === 'era1' || jump.era === 'era2') state.eraScope = '30k';
        else if (jump.era === 'era3') state.eraScope = 'all';
        else if (jump.era && ERA_MAP[jump.era]) state.eraScope = '40k';
        state.subEra30k = 'all';
        state.era = (jump.era && ERA_MAP[jump.era]) ? jump.era : 'all';
        syncEraSelectOptions();
        state.track = 'all';
        state.formats = new Set(ALL_FORMATS);
        state.cueFilter = 'all';
        state.entryOnly = false;
        const et = document.getElementById('entry-only-toggle');
        if (et) et.checked = false;
        state.activeFactionGuideId = (jump.faction && FACTION_GUIDE_MAP[jump.faction]) ? jump.faction : null;
        if (jump.scope === 'all' || state.activeFactionGuideId) {
          state.scopeMode = 'all';
          if (state.activeFactionGuideId) state.autoExpandedNotice = { kind: 'faction', id: state.activeFactionGuideId, scope: 'all' };
        }
        if (jump.book && BOOK_MAP[jump.book]) ensureBookVisibleForJump(jump.book);
        state.selectedFactionGuideId = null;
        state.activeVibeGlowId = null;
        state.activePathId = null;
        state.selectedId = (jump.book && BOOK_MAP[jump.book]) ? jump.book : null;
        state.pinnedOmniId = null;
        state.focusedGraphId = null;
        state.drawerOpen = Boolean(state.selectedId);
        switchTab('table', { fromHash: true });
        pushAppUrl({
          tab: 'table',
          era: state.era !== 'all' ? state.era : undefined,
          faction: state.activeFactionGuideId || undefined,
          book: state.selectedId || undefined,
          scope: state.scopeMode !== 'core' ? state.scopeMode : undefined
        });
        updateAllViews();
        const tbl = document.getElementById('view-table');
        if (tbl) tbl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (jump.view === 'map') {
        state.selectedFactionGuideId = null;
        state.activeVibeGlowId = null;
        state.factionBackId = null;
        state.selectedId = null;
        state.pinnedOmniId = null;
        state.focusedGraphId = null;
        state.selectedMapLocId = (jump.world && GALAXY_LOC_MAP[jump.world]) ? jump.world : null;
        state.mapTimelineEra = (jump.mapEra && ERA_MAP[jump.mapEra]) ? jump.mapEra : 'all';
        state.mapTimelineMode = 'only';
        state.planetDrawerTab = 'overview';
        state.planetBackId = null;
        state.drawerOpen = Boolean(state.selectedMapLocId);
        lastDrawerKey = null;
        switchTab('map', { fromHash: true });
        pushAppUrl({
          tab: 'map',
          world: state.selectedMapLocId || undefined,
          era: state.mapTimelineEra !== 'all' ? state.mapTimelineEra : undefined
        });
        renderGalaxyMap();
        renderInspector();
        syncDrawerDom();
        const mapEl = document.getElementById('view-map');
        if (mapEl) mapEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      navigateToGraphSelection({
        era: jump.era,
        faction: jump.faction,
        path: jump.path,
        book: jump.book,
        omni: jump.omni,
        scope: jump.scope
      });
    }

    function getPowerStatusAccent(statusKey) {
      if (statusKey === 'sanctus' || statusKey === 'active') return 'var(--primary)';
      if (statusKey === 'nihilus' || statusKey === 'partial') return 'var(--chart-2)';
      if (statusKey === 'daemon') return 'var(--chart-4)';
      if (statusKey === 'missing') return 'var(--warning)';
      if (statusKey === 'mystery') return 'var(--chart-6)';
      return 'var(--muted-foreground)';
    }

    function renderMajorShifts() {
      const root = document.getElementById('view-shifts');
      if (!root) return;
      const data = MAJOR_SHIFTS_DATA || {};
      const cats = data.categories || [];
      const dominoChain = data.dominoChain || [];
      const allShifts = (data.shifts || []).slice().sort((a, b) => a.order - b.order);
      const nonShifts = data.nonShifts || [];
      const pm = data.powerMatrix || { primarchs: [], movers: [] };
      const mysteries = data.mysteries || [];
      const retcons = data.retcons || [];
      const mode = (state.shiftsMode === 'canon' || state.shiftsMode === 'm42') ? state.shiftsMode : 'chain';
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
              <span>${ui('Structural Lore Archive · 1993 – 2026', '结构剧变档案 · 1993 – 2026')}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-medium normal-case tracking-normal bg-[var(--content)] text-[var(--muted-foreground)]">${ui('10th-Ed Canon Snapshot · Dec 2026', '第10版设定基准 · 2026年12月')}</span>
            </div>
            <h2 class="text-lg sm:text-2xl font-bold tracking-tight text-[var(--foreground)]">
              ${ui('Major Shifts — Structural Shifts & M42 Power Board', '重大剧变 — 宇宙结构重构与 M42 银河现势')}
            </h2>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
              ${ui(
                'Trace the causal domino chain, compare canon vs. overwritten retcons, or inspect the live M42 power matrix and open plot threads.',
                '追踪重大剧变的因果多米诺链，对比现行正史与吃书更迭，或速览 M42 银河权力矩阵与未解悬念。'
              )}
            </p>
          </div>
        </div>
      `;

      // Sticky 3-sub-tab bar with persistent Spoiler-Shield on the right
      const subTabBarHtml = `
        <div class="shifts-subtab-bar" role="region" aria-label="${ui('Major Shifts navigation', '重大剧变子标签导航')}">
          <div class="shifts-mode-group ui-seg-group shrink-0" role="tablist" aria-label="${ui('Major Shifts sub-tabs', '重大剧变子视图')}">
            <button type="button" role="tab" id="shifts-mode-chain" data-shifts-mode="chain" aria-selected="${mode === 'chain'}" class="ui-seg-btn px-3 ${mode === 'chain' ? 'is-active' : ''}">
              ${ui('How We Got Here', '事件脉络')}
            </button>
            <button type="button" role="tab" id="shifts-mode-canon" data-shifts-mode="canon" aria-selected="${mode === 'canon'}" class="ui-seg-btn px-3 ${mode === 'canon' ? 'is-active' : ''}">
              ${ui('Canon vs. Retcon', '正史 vs. 吃书')}
            </button>
            <button type="button" role="tab" id="shifts-mode-m42" data-shifts-mode="m42" aria-selected="${mode === 'm42'}" class="ui-seg-btn px-3 ${mode === 'm42' ? 'is-active' : ''}">
              ${ui('Current M42', '当前 M42')}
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
            <span class="text-[var(--muted-foreground)]">${ui('End-state outcomes and M42 twists are blurred across all 3 tabs. Click any blurred card to reveal it individually.', '结局与 M42 关键反转已在全部 3 个子标签中模糊隐藏，点击任意模糊区块即可单独查看。')}</span>
          </div>
        ` : ''}
      `;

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

        const nonShiftRowsHtml = nonShifts.map(ns => `
          <tr>
            <td>
              <div class="font-semibold text-[var(--foreground)]">${escapeHtml(zh ? ns.zhCampaign : ns.campaign)}</div>
              <div class="text-xs font-mono tabular-nums text-[var(--muted-foreground)] mt-0.5">${escapeHtml(ns.year)}</div>
            </td>
            <td class="text-[var(--muted-foreground)]">${escapeHtml(zh ? ns.zhApparentStakes : ns.apparentStakes)}</td>
            <td class="text-[var(--foreground)]">${escapeHtml(zh ? ns.zhOutcome : ns.outcome)}</td>
            <td>
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[var(--content)] text-[var(--muted-foreground)] border border-[var(--card-border)]">${escapeHtml(zh ? ns.zhVerdict : ns.verdict)}</span>
            </td>
          </tr>
        `).join('');

        bodyHtml = `
          <div class="ui-panel p-4 sm:p-5 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="ui-section-label">${ui('Domino Effect Chain · Click any milestone to jump', '多米诺连锁链 · 点击节点直达对应剧变')}</span>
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
          { id: 'true-shift', label: ui('True Shift', '真正剧变'), cnt: allShifts.length },
          { id: 'retcon', label: ui('Retcon', '设定吃书'), cnt: retcons.length },
          { id: 'non-shift', label: ui('Non-Shift', '非剧变'), cnt: nonShifts.length }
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
      } else {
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
          const jumpsHtml = (item.jumps || []).map((j, idx) => `
            <button type="button" data-power-jump="${escapeHtml(kindPrefix)}:${escapeHtml(item.id)}:${idx}" class="shift-jump-btn ui-btn-ghost text-xs px-2.5 py-1">
              <span>${escapeHtml(zh ? j.zhLabel : j.label)}</span>
              <span aria-hidden="true">→</span>
            </button>
          `).join('');

          return `
            <div class="power-card" data-power-card="${escapeHtml(item.id)}" style="--status-accent: ${accent};">
              <div class="space-y-2">
                <div class="flex flex-wrap items-start justify-between gap-2">
                  <div class="min-w-0">
                    <h4 class="text-sm font-bold text-[var(--foreground)] leading-snug">${escapeHtml(zh ? item.zhName : item.name)}</h4>
                    <div class="text-xs text-[var(--muted-foreground)]">${escapeHtml(zh ? item.zhFaction : item.faction)}</div>
                  </div>
                  <span class="status-pill${blurThis ? ' spoiler-pill is-blurred' : ''}"${blurThis ? ` data-reveal-spoiler="${escapeHtml(cardKey)}"` : ''}>
                    <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${accent};"></span>
                    ${escapeHtml(zh ? item.zhStatus : item.status)}
                  </span>
                </div>
                <div class="spoiler-wrap${blurThis ? ' spoiler-shielded' : ''}">
                  <p class="spoiler-content text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(zh ? item.zhNote : item.note)}</p>
                  ${blurThis ? `
                    <button type="button" data-reveal-spoiler="${escapeHtml(cardKey)}" class="spoiler-overlay-btn">
                      <span class="spoiler-overlay-pill">👁 ${ui('Reveal M42 status', '查看 M42 现况')}</span>
                    </button>
                  ` : ''}
                </div>
              </div>
              ${jumpsHtml ? `<div class="pt-2 border-t border-[var(--card-border)] flex flex-wrap gap-1.5">${jumpsHtml}</div>` : ''}
            </div>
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

        const pacingGap = data.editionPacingGap || null;
        const pacingEditions = (pacingGap && Array.isArray(pacingGap.editions)) ? pacingGap.editions : [];
        const pacingAccentFor = (st) => {
          if (st === 'wrapping_up') return 'var(--chart-2)';
          if (st === 'in_progress') return 'var(--warning)';
          if (st === 'early_tie_in') return 'var(--chart-3)';
          return 'var(--muted-foreground)';
        };
        const colLblEdition = ui('Edition & Years', '版本与年份');
        const colLblCampaign = ui('Tabletop Main Events / Campaigns', '桌面核心事件 / 战役');
        const colLblStatus = ui('Black Library Status', '黑图书馆小说进度');
        const colLblNovels = ui('Key Novels & Lag Note', '关键锚点小说与滞后说明');

        const pacingRowsHtml = pacingEditions.map(ed => {
          const pacingKey = 'pacing:' + ed.id;
          const blurRow = Boolean(ed.spoilerSensitive) && !isRevealed(pacingKey);
          const pAccent = pacingAccentFor(ed.novelStatus);
          const pct = Number.isFinite(ed.progressPct) ? Math.max(0, Math.min(100, ed.progressPct)) : 0;

          const campaignMain = escapeHtml(zh ? ed.zhCampaignFocus : ed.campaignFocus);
          const campaignSpoilerText = zh ? (ed.zhCampaignFocusSpoiler || '') : (ed.campaignFocusSpoiler || '');
          const campaignHtml = campaignSpoilerText
            ? (blurRow
                ? `${campaignMain}<button type="button" data-reveal-spoiler="${escapeHtml(pacingKey)}" class="pacing-spoiler-inline" aria-label="${escapeHtml(ui('Click to reveal M42 spoilers', '点击显示 M42 剧透'))}" title="${escapeHtml(ui('Click to reveal M42 spoilers', '点击显示 M42 剧透'))}">${escapeHtml(campaignSpoilerText)}</button>`
                : `${campaignMain}${escapeHtml(campaignSpoilerText)}`)
            : campaignMain;

          const summaryText = escapeHtml(zh ? ed.zhStatusSummary : ed.statusSummary);
          const summaryHtml = blurRow
            ? `
              <div class="spoiler-wrap spoiler-shielded">
                <p class="spoiler-content text-xs text-[var(--muted-foreground)] leading-relaxed">${summaryText}</p>
                <button type="button" data-reveal-spoiler="${escapeHtml(pacingKey)}" class="spoiler-overlay-btn">
                  <span class="spoiler-overlay-pill">👁 ${ui('Click to reveal M42 spoilers', '点击显示 M42 剧透')}</span>
                </button>
              </div>
            `
            : `<p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${summaryText}</p>`;

          const anchors = Array.isArray(ed.anchorBooks) ? ed.anchorBooks : [];
          let anchorsHtml = '';
          if (anchors.length > 0) {
            anchorsHtml = anchors.map(ab => {
              const book = ab && ab.id ? BOOK_MAP[ab.id] : null;
              const prefix = zh ? (ab.zhPrefix || '') : (ab.prefix || '');
              const label = book
                ? (prefix + tBookTitle(book))
                : (zh ? (ab.zhFallbackTitle || ab.fallbackTitle || '') : (ab.fallbackTitle || ''));
              if (blurRow && ab.spoiler) {
                return `<button type="button" data-reveal-spoiler="${escapeHtml(pacingKey)}" class="pacing-book-pill spoiler-pill is-blurred" aria-label="${escapeHtml(ui('Click to reveal M42 spoilers', '点击显示 M42 剧透'))}" title="${escapeHtml(ui('Click to reveal M42 spoilers', '点击显示 M42 剧透'))}">${escapeHtml(label)}</button>`;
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
            <tr data-pacing-row="${escapeHtml(ed.id)}" style="--pacing-accent: ${pAccent};">
              <td data-label="${escapeHtml(colLblEdition)}">
                <div class="font-bold text-[var(--foreground)] leading-snug">${escapeHtml(zh ? ed.zhEdition : ed.edition)}</div>
                <div class="mt-1 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold text-[var(--muted-foreground)] bg-[var(--content)] border border-[var(--card-border)]">${escapeHtml(ed.years)}</div>
              </td>
              <td data-label="${escapeHtml(colLblCampaign)}">
                <div class="text-xs sm:text-[13px] text-[var(--foreground)] leading-relaxed">${campaignHtml}</div>
              </td>
              <td data-label="${escapeHtml(colLblStatus)}">
                <div>
                  <span class="pacing-status-badge pacing-status-badge--${escapeHtml(ed.novelStatus)}">
                    <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${pAccent};"></span>
                    ${escapeHtml(zh ? ed.zhStatusLabel : ed.statusLabel)}
                  </span>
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

        const pacingModuleHtml = pacingEditions.length ? `
          <section id="edition-pacing-module" class="ui-panel p-5 sm:p-6 space-y-4" aria-labelledby="edition-pacing-title">
            <div class="space-y-2">
              <div class="space-y-1 prose-measure">
                <div class="ui-section-label">${ui('Temporal Lag · Tabletop vs. Black Library', '叙事时间差 · 桌面版本 vs. 黑图书馆')}</div>
                <h3 id="edition-pacing-title" class="text-base sm:text-lg font-bold text-[var(--foreground)]">${ui('Edition vs. Novel Pacing (The Temporal Lag)', '版本周期 vs. 小说进度（叙事时间差）')}</h3>
              </div>
              <div class="pacing-context-banner">
                ${escapeHtml(zh ? pacingGap.zhContextBanner : pacingGap.contextBanner)}
              </div>
            </div>
            <div class="pacing-gap-wrap">
              <table class="pacing-gap-table">
                <caption class="sr-only">${ui('Comparison of Warhammer 40,000 tabletop editions against Black Library novel completion status', '战锤 40,000 桌面大版本周期与黑图书馆小说收官进度对比表')}</caption>
                <colgroup>
                  <col style="width: 16%;" />
                  <col style="width: 24%;" />
                  <col style="width: 32%;" />
                  <col style="width: 28%;" />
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
                  ${pacingRowsHtml}
                </tbody>
              </table>
            </div>
          </section>
        ` : '';

        bodyHtml = `
          ${pacingModuleHtml}
          <div class="ui-panel p-5 sm:p-6 space-y-5">
            <div class="space-y-3">
              <div class="space-y-1 prose-measure">
                <div class="ui-section-label">${ui('M42 Power Matrix', 'M42 银河权力矩阵')}</div>
                <h3 class="text-base sm:text-lg font-bold text-[var(--foreground)]">${ui('Primarchs & Key Galactic Movers', '基因原体与非原体核心推手')}</h3>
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
            </div>

            ${sections.map(sec => `
              <div class="space-y-3 pt-2 border-t border-[var(--card-border)]">
                <div class="flex items-center justify-between gap-2">
                  <h4 class="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">${escapeHtml(sec.title)}</h4>
                  <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${sec.count}</span>
                </div>
                ${sec.count ? `<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">${sec.html}</div>`
                  : `<div class="py-4 text-center text-xs text-[var(--muted-foreground)]">${ui('No figures match the selected status filter.', '当前状态筛选下暂无匹配人物。')}</div>`}
              </div>
            `).join('')}
          </div>

          <div class="ui-panel p-5 sm:p-6 space-y-4">
            <div class="space-y-1 prose-measure">
              <div class="ui-section-label">${ui('Open Threads Ledger · M42', '未解悬念账本 · M42')}</div>
              <h3 class="text-base sm:text-lg font-bold text-[var(--foreground)]">${ui('Unresolved Mysteries Grouped by Status', '按状态分组的未解谜团与主线')}</h3>
              <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                ${ui('Major narrative Chekhov’s guns grouped by progression status across Black Library and campaign lore.', '黑图书馆小说与战役书中目前仍在推进、部分兑现或长期悬置的核心伏笔。')}
              </p>
            </div>
            ${mysteryGroupsHtml}
          </div>
        `;
      }

      root.innerHTML = headerHtml + subTabBarHtml + bodyHtml;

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
          const nextMode = (raw === 'canon' || raw === 'm42') ? raw : 'chain';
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
          lastDrawerKey = null;
          openDetailDrawer();
        });
      });
    }

    function applyUrlState() {
      const sp = new URLSearchParams(window.location.search || '');
      const rawHash = (window.location.hash || '').replace(/^#/, '').trim();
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
          state.eraScope = 'all';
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
      const parsedPath = window.W40K_SLICER
        ? window.W40K_SLICER.parsePathUrlParams(window.location.search || '', window.location.hash || '', BOOKS)
        : null;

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
          const cleanSp = new URLSearchParams(window.location.search || '');
          cleanSp.delete('target');
          cleanSp.delete('depth');
          cleanSp.delete('ctx');
          cleanSp.delete('core');
          const cq = cleanSp.toString();
          history.replaceState(null, '', (cq ? '?' + cq : window.location.pathname) + (window.location.hash || ''));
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
        if (shiftsTabParam === 'chain' || shiftsTabParam === 'canon' || shiftsTabParam === 'm42') {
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
        lastDrawerKey = null;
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
            <button type="button"${idAttr} ${dataAttr} aria-pressed="${isSel}" class="faction-card${isSel || isFilt ? ' is-active' : ''}">
              <div class="w-full space-y-1 min-w-0">
                <span class="inline-flex items-center gap-1.5 text-xs font-bold leading-tight w-full min-w-0">
                  <span class="w-2 h-2 rounded-full shrink-0" style="background: ${fg.color};"></span>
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

    const START_ACCENTS = {
      'main-galaxy': '#E11D48',
      'ultramarines': '#2563EB',
      'blood-angels': '#DC2626',
      'dark-angels': '#15803D',
      'black-templars': '#E2E8F0',
      'space-wolves': '#60A5FA',
      'inquisition': '#D97706',
      'custodes-terra': '#F59E0B',
      'astra-militarum': '#65A30D',
      'adeptus-mechanicus': '#EF4444',
      'adepta-sororitas': '#E11D48',
      'imperial-fists': '#EAB308',
      'crimson-fists': '#DC2626',
      'white-scars': '#F8FAFC',
      'raven-guard': '#64748B',
      'salamanders': '#16A34A',
      'iron-hands': '#94A3B8',
      'imperial-knights': '#CA8A04',
      'grey-knights': '#94A3B8',
      'deathwatch': '#64748B',
      'soul-drinkers': '#A855F7',
      'death-guard': '#84CC16',
      'black-legion': '#F59E0B',
      'night-lords': '#3B82F6',
      'thousand-sons': '#0284C7',
      'world-eaters': '#DC2626',
      'emperors-children': '#D946EF',
      'alpha-legion': '#06B6D4',
      'red-corsairs': '#EF4444',
      'fabius-bile': '#A855F7',
      'iron-warriors': '#A8A29E',
      'word-bearers': '#B91C1C',
      'sons-of-horus': '#14B8A6',
      'necrons': '#10B981',
      'orks': '#22C55E',
      'tyranids': '#A855F7',
      'aeldari': '#06B6D4',
      'tau-empire': '#F97316',
      'drukhari': '#8B5CF6',
      'ynnari': '#E11D48',
      'genestealer-cults': '#9333EA',
      'leagues-of-votann': '#EA580C'
    };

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
      return START_ACCENTS[pick] || '#E11D48';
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
      const curSp = new URLSearchParams(window.location.search || '');
      const curSpoiler = curSp.get('spoiler');
      if (curSpoiler === 'safe' || curSpoiler === 'full') {
        sp.set('view', 'start');
        sp.set('spoiler', curSpoiler);
      }
      const q = sp.toString();
      const nextUrl = q ? ('?' + q) : window.location.pathname;
      try {
        const cur = q ? (window.location.search + window.location.hash) : (window.location.pathname + window.location.search + window.location.hash);
        if (nextUrl === cur) return;
        if (replace) history.replaceState(null, '', nextUrl);
        else history.pushState(null, '', nextUrl);
      } catch (e) {}
    }

    function renderStartFactionPills(container) {
      if (!container) return;
      const zh = isZh();
      const q = (state.startSearch || '').trim().toLowerCase();
      const activePick = resolveStartPick(state.startPick);
      const showClassic = Boolean(state.startShowClassic);
      let ids = [];
      let hiddenClassicMatches = 0;
      if (q) {
        for (const g of START_GROUPS) {
          for (const fid of g.ids) {
            const fg = FACTION_GUIDE_MAP[fid];
            if (!fg) continue;
            const hay = [fg.name, fg.zhName, fg.id, fg.lineageLabel || ''].join(' ').toLowerCase();
            if (!hay.includes(q)) continue;
            if (!showClassic && isClassicStartPick(fid)) { hiddenClassicMatches++; continue; }
            ids.push(fid);
          }
        }
      } else {
        ids = getStartGroupVisibleIds(state.startCat);
      }

      if (!ids.length) {
        if (hiddenClassicMatches > 0 && !showClassic) {
          container.innerHTML = `<div class="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)] py-1.5">
            <span>${ui(`${hiddenClassicMatches} matching faction(s) live in Pre-Rift Classics.`, `匹配到 ${hiddenClassicMatches} 个大裂隙前经典/30K 阵营。`)}</span>
            <button type="button" id="start-enable-classic-inline" class="font-semibold text-[var(--warning)] hover:underline cursor-pointer">${ui('Enable Pre-Rift Classics →', '开启大裂隙前经典 →')}</button>
          </div>`;
          const inlineBtn = container.querySelector('#start-enable-classic-inline');
          if (inlineBtn) {
            inlineBtn.addEventListener('click', () => {
              state.startShowClassic = true;
              syncStartUrl(true);
              renderStartHome();
            });
          }
        } else {
          container.innerHTML = `<div class="text-xs text-[var(--muted-foreground)] py-2">${ui('No factions match your filter. Try another name or clear search.', '没有匹配的阵营，请清空搜索词重试。')}</div>`;
        }
        return;
      }

      container.innerHTML = ids.map(fid => {
        const fg = FACTION_GUIDE_MAP[fid];
        const cfg = START_M42_PATHS[fid];
        const accent = getStartAccent(fid);
        const isSel = activePick === fid;
        const name = zh ? (fg.zhName || fg.name) : fg.name;
        const hPair = START_FACTION_HINTS[fid];
        const hint = hPair ? (zh ? hPair[1] : hPair[0]) : '';
        const tag = cfg && cfg.mode === 'omnibus'
          ? ui('Omnibus', '合集')
          : (cfg && cfg.preRift ? ui('Pre-2017', '2017前') : (cfg && cfg.origin30k ? '30K' : ''));
        return `
          <button type="button"
            data-start-pick="${escapeHtml(fid)}"
            aria-pressed="${isSel}"
            style="--faction-accent:${escapeHtml(accent)};"
            class="start-fcard ${isSel ? 'is-selected' : ''}">
            <span class="start-fcard-dot" aria-hidden="true"></span>
            <span>${escapeHtml(name)}</span>
            ${hint ? `<span class="start-fcard-hint">· ${escapeHtml(hint)}</span>` : ''}
            ${tag ? `<span class="start-fcard-subtag">${escapeHtml(tag)}</span>` : ''}
          </button>
        `;
      }).join('');

      container.querySelectorAll('[data-start-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextPick = resolveStartPick(btn.dataset.startPick);
          state.startMode = 'faction';
          state.startFactionPick = nextPick;
          state.startPick = nextPick;
          if (nextPick !== 'main-galaxy') state.startCat = getStartGroupForFaction(nextPick);
          syncStartUrl(false);
          renderStartHome();
        });
      });
    }

    function renderStartVibePills(container) {
      if (!container) return;
      const zh = isZh();
      const activeVibe = resolveStartVibe(state.startVibePick || state.startPick);
      container.innerHTML = START_VIBE_ORDER.map(vid => {
        const v = START_VIBE_PATHS[vid];
        if (!v) return '';
        const isSel = activeVibe === vid;
        const label = zh ? (v.zhLabel || v.label) : v.label;
        const eraTxt = zh ? (v.zhEraPill || v.eraPill) : v.eraPill;
        return `
          <button type="button"
            data-start-vibe="${escapeHtml(vid)}"
            aria-pressed="${isSel}"
            style="--faction-accent:${escapeHtml(v.accent)};--vibe-accent:${escapeHtml(v.accent)};"
            class="start-fcard ${isSel ? 'is-selected' : ''}">
            <span class="start-fcard-dot" aria-hidden="true"></span>
            <span>${escapeHtml(label)}</span>
            <span class="start-fcard-subtag">${escapeHtml(eraTxt)}</span>
          </button>
        `;
      }).join('');

      container.querySelectorAll('[data-start-vibe]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nv = resolveStartVibe(btn.dataset.startVibe);
          state.startMode = 'vibe';
          state.startVibePick = nv;
          state.startPick = nv;
          syncStartUrl(false);
          renderStartHome();
        });
      });
    }

    function renderStartHome() {
      const root = document.getElementById('view-start');
      if (!root) return;
      const zh = isZh();
      const shieldOn = Boolean(state.spoilerShield);
      const isVibeMode = state.startMode === 'vibe';
      let showClassic = !isVibeMode && Boolean(state.startShowClassic);

      let activePick = '';
      let cfg = null;
      let accent = '#E11D48';
      let cardHeading = '';
      let statusText = '';
      let formatLabel = '';
      let pitchText = '';
      let totalVisibleCount = 0;
      let isMainSel = false;
      let eraBadgeHtml = '';
      let vibeMetaHtml = '';

      if (isVibeMode) {
        activePick = resolveStartVibe(state.startVibePick || state.startPick);
        state.startVibePick = activePick;
        state.startPick = activePick;
        cfg = START_VIBE_PATHS[activePick] || START_VIBE_PATHS[START_VIBE_ORDER[0]];
        accent = cfg.accent || '#D97706';
        cardHeading = zh ? (cfg.zhLabel || cfg.label) : cfg.label;
        statusText = shieldOn
          ? (zh ? (cfg.zhStatusSafe || cfg.statusSafe) : cfg.statusSafe)
          : (zh ? (cfg.zhStatusM42 || cfg.statusM42) : cfg.statusM42);
        formatLabel = zh ? (cfg.zhFormatLabel || cfg.formatLabel) : cfg.formatLabel;
        pitchText = zh ? (cfg.zhPitch || cfg.pitch) : cfg.pitch;
        const eraTxt = zh ? (cfg.zhEraPill || cfg.eraPill) : cfg.eraPill;
        eraBadgeHtml = `<span class="start-era-pill">${escapeHtml(eraTxt)}</span>`;
        const feelsTxt = zh ? (cfg.zhFeelsLike || cfg.feelsLike) : cfg.feelsLike;
        const toneTxt = zh ? (cfg.zhTone || cfg.tone) : cfg.tone;
        vibeMetaHtml = `
          <div class="start-vibe-meta">
            <span><strong class="text-[var(--foreground)]">${ui('Feels like:', '氛围参考：')}</strong> ${escapeHtml(feelsTxt)}</span>
            <span aria-hidden="true">·</span>
            <span><strong class="text-[var(--foreground)]">${ui('Tone:', '基调：')}</strong> ${escapeHtml(toneTxt)}</span>
          </div>
        `;
      } else {
        activePick = resolveStartPick(state.startFactionPick || state.startPick);
        if (!showClassic && isClassicStartPick(activePick)) {
          activePick = 'main-galaxy';
        }
        state.startFactionPick = activePick;
        state.startPick = activePick;
        if (activePick !== 'main-galaxy' && !state.startSearch) {
          state.startCat = getStartGroupForFaction(activePick);
        }
        totalVisibleCount = START_GROUPS.reduce((acc, g) => acc + getStartGroupVisibleIds(g.id).length, 0);
        cfg = START_M42_PATHS[activePick] || START_M42_PATHS['main-galaxy'];
        accent = getStartAccent(activePick);
        const fg = activePick === 'main-galaxy' ? null : FACTION_GUIDE_MAP[activePick];
        cardHeading = activePick === 'main-galaxy'
          ? ui('Main Galaxy Story', '银河主线剧情')
          : (zh ? (fg.zhName || fg.name) : fg.name);
        statusText = shieldOn
          ? (zh ? (cfg.zhStatusSafe || cfg.statusSafe) : cfg.statusSafe)
          : (zh ? (cfg.zhStatusM42 || cfg.statusM42) : cfg.statusM42);
        formatLabel = zh ? (cfg.zhFormatLabel || cfg.formatLabel) : cfg.formatLabel;
        pitchText = zh ? (cfg.zhPitch || cfg.pitch) : cfg.pitch;
        isMainSel = activePick === 'main-galaxy';
        if (cfg.preRift) {
          eraBadgeHtml = `<span class="start-prerift-badge">${ui('Pre-Rift Classic (Still Canon, Best Entry)', '大裂隙前经典（正史最佳入口）')}</span>`;
        } else if (cfg.origin30k) {
          eraBadgeHtml = `<span class="start-prerift-badge">${ui('30K Origin (Horus Heresy)', '30K 起源纪元')}</span>`;
        }
      }

      // Build Mode A (Omnibus) or Mode B (1-3 single-author books)
      let pathContentHtml = '';
      let graphJumpTarget = isVibeMode ? {} : { faction: activePick === 'main-galaxy' ? 'ultramarines' : activePick };
      let prereqBookId = null;
      const activeOmniObj = (cfg.mode === 'omnibus' && OMNI_MAP[cfg.omniId]) ? OMNI_MAP[cfg.omniId] : null;
      const activeBooksList = activeOmniObj
        ? (activeOmniObj.bookIds || []).map(id => BOOK_MAP[id]).filter(Boolean)
        : (cfg.bookIds || []).map(id => BOOK_MAP[id]).filter(Boolean);
      const commitmentText = getStartCommitmentMeta(cfg, activeOmniObj, activeBooksList);
      const buyerTipText = getStartBuyerTip(activePick, cfg, activeOmniObj, activeBooksList);
      const storeLinks = getStartStoreLinks(cfg, activeOmniObj, activeBooksList);
      const buyerStripHtml = buildSharedBuyerStripHtml({
        tip: buyerTipText,
        commitment: commitmentText,
        links: storeLinks,
        compact: false
      });

      if (cfg.mode === 'omnibus' && OMNI_MAP[cfg.omniId]) {
        const omni = OMNI_MAP[cfg.omniId];
        const omniPages = getOmnibusPageTotals(omni);
        const includedBooks = (omni.bookIds || []).map(id => BOOK_MAP[id]).filter(Boolean);
        const novels = includedBooks.filter(b => b.format === 'Novel');
        const capstoneBook = novels[novels.length - 1] || includedBooks[includedBooks.length - 1] || includedBooks[0] || null;
        prereqBookId = capstoneBook ? capstoneBook.id : null;
        graphJumpTarget = { omni: omni.id };

        const includedListHtml = includedBooks.length
          ? `<ol class="space-y-1.5 mt-2">
              ${includedBooks.map((b, i) => {
                const bp = b.scope ? parseBookPageRange(b.scope) : null;
                const bpTxt = bp ? (bp.min === bp.max ? `~${bp.min.toLocaleString('en-US')}p` : `~${bp.min.toLocaleString('en-US')}–${bp.max.toLocaleString('en-US')}p`) + (bp.plus ? '+' : '') : '';
                return `
                <li class="flex items-center justify-between gap-2 text-xs py-1 px-2 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="font-mono text-[10.5px] font-bold px-1.5 py-0.5 rounded bg-[var(--content)] text-[var(--muted-foreground)] shrink-0">${i + 1}</span>
                    <button type="button" data-start-open-book="${escapeHtml(b.id)}" class="font-semibold text-[var(--foreground)] hover:text-[var(--link)] truncate text-left cursor-pointer">${escapeHtml(tBookTitle(b))}</button>
                  </div>
                  <span class="text-[10.5px] font-mono text-[var(--muted-foreground)] shrink-0">${escapeHtml(b.format === 'Novel' ? ui('Novel', '长篇') : b.format)}${bpTxt ? ` · ${escapeHtml(bpTxt)}` : ''}</span>
                </li>
              `;
              }).join('')}
            </ol>`
          : (omni.extraContents ? `<p class="text-xs text-[var(--muted-foreground)] mt-2 leading-relaxed">${escapeHtml(omni.extraContents)}</p>` : '');

        const footerNoteHtml = cfg.nextByAuthor
          ? `<div class="pt-2 mt-1 border-t border-[var(--card-border)]">
              <button type="button"
                ${cfg.nextByAuthor.pick ? `data-start-jump-pick="${escapeHtml(cfg.nextByAuthor.pick)}"` : `data-start-open-book="${escapeHtml(cfg.nextByAuthor.bookId)}"`}
                class="text-xs font-semibold text-[var(--link)] hover:underline text-left cursor-pointer">
                ${escapeHtml(zh ? cfg.nextByAuthor.zh : cfg.nextByAuthor.en)}
              </button>
            </div>`
          : (cfg.altNote
            ? `<div class="pt-2 mt-1 border-t border-[var(--card-border)]">
                <button type="button" data-start-jump-pick="${escapeHtml(cfg.altNote.pick)}" data-start-jump-mode="${escapeHtml(cfg.altNote.mode || 'faction')}" class="text-xs font-semibold text-[var(--link)] hover:underline text-left cursor-pointer">
                  ${escapeHtml(zh ? cfg.altNote.zh : cfg.altNote.en)}
                </button>
              </div>`
            : '');

        pathContentHtml = `
          <div class="start-omni-layout">
            <div class="start-book-tile">
              <div class="space-y-2.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="start-step-badge">${ui('Buy 1 Book · Full Arc', '买 1 本 · 全篇章')}</span>
                  ${omni.pubYear ? `<span class="text-[11px] font-mono text-[var(--muted-foreground)]">${escapeHtml(omni.pubYear)}</span>` : ''}
                  ${omniPages ? `<span class="text-[11px] font-mono font-semibold text-[var(--foreground)]" title="${escapeHtml(ui(omniPages.noteEn, omniPages.noteZh))}">${escapeHtml(omniPages.label)}</span>` : ''}
                </div>
                <div>
                  <h3 class="text-lg sm:text-xl font-extrabold text-[var(--foreground)] leading-snug">${escapeHtml(omni.title)}</h3>
                  <div class="text-xs text-[var(--muted-foreground)] mt-0.5">${ui('By', '作者：')} <strong class="text-[var(--foreground)]">${escapeHtml(cfg.author)}</strong></div>
                </div>
                <p class="text-xs sm:text-[13px] text-[var(--foreground)]/90 leading-relaxed">
                  <strong class="text-[var(--muted-foreground)] font-semibold">${ui('Why start here:', '推荐理由：')}</strong> ${escapeHtml(pitchText)}
                </p>
              </div>
              <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--card-border)]">
                <button type="button" id="start-open-graph-btn" class="ui-btn ui-btn-primary text-xs px-3.5 py-2 cursor-pointer">${ui('Open in Chronology Graph →', '在编年史图谱中打开 →')}</button>
                ${prereqBookId ? `<button type="button" data-start-prereq="${escapeHtml(prereqBookId)}" class="ui-btn ui-btn-ghost text-xs px-3 py-2 cursor-pointer">${ui('See Story Connections', '查看故事关联图')}</button>` : ''}
              </div>
            </div>

            <div class="start-book-tile">
              <div>
                <div class="text-[11px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                  ${ui(`Included Inside This Omnibus (${includedBooks.length})`, `合集收录内容（${includedBooks.length} 篇）`)}
                </div>
                ${includedListHtml}
              </div>
              ${footerNoteHtml}
            </div>
          </div>
        `;
      } else {
        const books = (cfg.bookIds || []).map(id => BOOK_MAP[id]).filter(Boolean);
        const firstBook = books[0] || null;
        const lastBook = books[books.length - 1] || firstBook;
        prereqBookId = lastBook ? lastBook.id : null;
        graphJumpTarget = isVibeMode
          ? {
              book: firstBook ? firstBook.id : undefined,
              vibe: firstBook && STARTER_VIBES.some(v => v.id === firstBook.id) ? firstBook.id : undefined
            }
          : {
              faction: activePick === 'main-galaxy' ? 'ultramarines' : activePick,
              book: firstBook ? firstBook.id : undefined
            };

        pathContentHtml = `
          <div class="space-y-3">
            <p class="text-xs sm:text-[13px] text-[var(--foreground)]/90 leading-relaxed">
              <strong class="text-[var(--muted-foreground)] font-semibold">${ui('Why start here:', '推荐理由：')}</strong> ${escapeHtml(pitchText)}
            </p>
            <div class="start-arc-grid" style="--book-cols:${Math.max(1, Math.min(3, books.length))};">
              ${books.map((b, idx) => {
                const bp = cfg.bookPitches && cfg.bookPitches[b.id];
                const bWhy = bp ? (zh ? bp[1] : bp[0]) : (zh ? tBookField(b, 'synopsis') : b.synopsis);
                const stepLbl = books.length === 1
                  ? ui('Standalone Read', '独立单行本')
                  : ui(`Book ${idx + 1} of ${books.length}`, `第 ${idx + 1} / ${books.length} 部`);
                return `
                  <article class="start-book-tile">
                    <div class="space-y-2">
                      <div class="flex items-center justify-between gap-2">
                        <span class="start-step-badge">${escapeHtml(stepLbl)}</span>
                        <span class="text-[11px] font-mono text-[var(--muted-foreground)]">${escapeHtml(b.pubYear || '')}</span>
                      </div>
                      <div>
                        <h3 class="text-base font-extrabold text-[var(--foreground)] leading-snug">${escapeHtml(tBookTitle(b))}</h3>
                        <div class="text-xs text-[var(--muted-foreground)] mt-0.5">${escapeHtml(b.author)}</div>
                      </div>
                      <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(bWhy)}</p>
                    </div>
                    <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--card-border)]">
                      <button type="button" data-start-open-book="${escapeHtml(b.id)}" class="text-[11.5px] font-semibold text-[var(--link)] hover:underline cursor-pointer">${ui('Inspect in Graph →', '图谱定位 →')}</button>
                      <button type="button" data-start-prereq="${escapeHtml(b.id)}" class="text-[11.5px] font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer ml-auto">${ui('Connections', '关联图')}</button>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
            <div class="flex flex-wrap items-center gap-2 pt-1">
              <button type="button" id="start-open-graph-btn" class="ui-btn ui-btn-primary text-xs px-3.5 py-2 cursor-pointer">${ui('Open in Chronology Graph →', '在编年史图谱中打开 →')}</button>
              ${prereqBookId ? `<button type="button" data-start-prereq="${escapeHtml(prereqBookId)}" class="ui-btn ui-btn-ghost text-xs px-3 py-2 cursor-pointer">${ui('See Story Connections', '查看故事关联图')}</button>` : ''}
            </div>
          </div>
        `;
      }

      const orient2Body = shieldOn
        ? ui('Legendary Imperial commanders have returned to rally a fractured humanity across both halves of the galaxy.', '传奇帝国统帅回归，试图在分裂的银河两岸重整人类防线。')
        : ui('Guilliman and Lion El’Jonson are back to lead a fractured Imperium.', '基里曼与狮王莱恩·艾尔庄森先后回归，统领分裂的人类帝国。');
      const orient3Body = shieldOn
        ? ui('The Indomitus Crusade pushes outward while massive alien and Chaos threats converge on key worlds.', '不屈远征向星海推进，各大异形与混沌强敌在关键战区交汇。')
        : ui('The Indomitus Crusade, the Fourth Tyrannic War, 500 Worlds, and Armageddon.', '不屈远征、第四次泰伦战争、五百世界重光与阿米吉多顿战线。');

      const classicOmnis = ['omni-eisenhorn', 'omni-gaunts-founding', 'omni-cain-hero', 'omni-night-lords']
        .map(id => OMNI_MAP[id]).filter(Boolean);
      const origin30kBooks = [
        { id: 'horus-rising', label: ui('Horus Rising (30K Start)', '《荷鲁斯崛起》（30K 起点）') },
        { id: 'end-and-the-death', label: ui('Siege of Terra: The End and the Death', '《泰拉围城：终结与死亡》') },
        { id: 'ashes-of-imperium', label: ui('The Scouring: Ashes of the Imperium', '《大清洗：帝国灰烬》') }
      ].filter(x => Boolean(BOOK_MAP[x.id]));

      const selectorInnerHtml = isVibeMode
        ? `<div id="start-vibe-grid" class="start-fcard-grid"></div>`
        : `
            <div class="start-selector-top">
              <div class="flex flex-wrap items-center gap-2">
                <button type="button"
                  data-start-pick="main-galaxy"
                  aria-pressed="${isMainSel}"
                  style="--faction-accent:#E11D48;"
                  class="start-fcard ${isMainSel ? 'is-selected' : ''}">
                  <span class="start-fcard-dot" aria-hidden="true"></span>
                  <span>${ui('★ Main Galaxy Story', '★ 银河主线剧情')}</span>
                </button>
                <div class="ui-seg-group" role="tablist" aria-label="${ui('Faction groups', '阵营分类')}">
                  ${START_GROUPS.map(g => {
                    const isAct = !state.startSearch && state.startCat === g.id;
                    const cnt = getStartGroupVisibleIds(g.id).length;
                    return `<button type="button" role="tab" aria-selected="${isAct}" data-start-cat="${g.id}" class="ui-seg-btn px-3 text-xs inline-flex items-center gap-1.5 ${isAct ? 'is-active' : ''}" title="${escapeHtml(zh ? g.zhSubLabel : g.subLabel)}"><span>${escapeHtml(zh ? g.zhLabel : g.label)}</span><span class="opacity-70 text-[10.5px] hidden md:inline">· ${escapeHtml(zh ? g.zhSubLabel : g.subLabel)}</span><span class="opacity-65 font-mono text-[10.5px]">${cnt}</span></button>`;
                  }).join('')}
                </div>
              </div>
              <input id="start-faction-search" type="search" value="${escapeHtml(state.startSearch || '')}" placeholder="${ui(`Filter ${totalVisibleCount} factions...`, `筛选 ${totalVisibleCount} 个阵营...`)}" class="ui-input text-xs py-1.5 px-2.5 w-full sm:w-48" aria-label="${ui('Filter factions', '筛选阵营')}" />
            </div>
            <div id="start-faction-grid" class="start-fcard-grid"></div>
          `;

      const heroSubtext = isVibeMode
        ? ui('Era-agnostic, best-in-class picks chosen purely for mood and reader acclaim — jump straight into the story that matches your taste.', '不限纪元、严选高口碑代表作——只按你喜欢的氛围与故事质感推荐最对胃口的一本或合集。')
        : (showClassic
          ? ui('Showing Modern M42 alongside Pre-Rift Classics & 30K origins. Toggle Pre-Rift Classics back off anytime for a streamlined M42-only view.', '当前已同时显示现代 M42、大裂隙前经典与 30K 起源路线；可随时关闭右侧开关恢复极简现代 M42 视图。')
          : ui('Skip the 30-year backlog. Pick a faction for an M42 fast-track, or switch to Pick by Vibe for top-reviewed reads across any era.', '跳过 30 年庞杂旧坑。选阵营直通现代 M42 主线，或切换“按风格”不限纪元挑选口碑神作。'));

      root.innerHTML = `
        <div class="start-m42-shell">
          <!-- 1. Hero + 15-Second State of the Galaxy Orientation Strip -->
          <section class="start-hero-band">
            <div class="flex flex-wrap items-end justify-between gap-3">
              <div class="space-y-1.5 max-w-3xl">
                <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--foreground)] leading-tight">
                  ${isVibeMode
                    ? ui('Find Your First Warhammer 40,000 Book, Fast.', '快速找到你的第一本战锤 40,000。')
                    : ui('Get Caught Up on Modern Warhammer 40,000, Fast.', '快速入坑现代战锤 40,000（M42）。')}
                </h1>
                <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                  ${heroSubtext}
                </p>
              </div>
              <div class="flex flex-wrap items-center gap-2 shrink-0">
                ${!isVibeMode ? `
                  <button type="button" id="start-classic-toggle-btn" role="switch" aria-checked="${showClassic}" class="ui-btn ui-btn-ghost text-xs px-3 py-1.5 cursor-pointer ${showClassic ? 'border-[var(--warning)] text-[var(--warning)] bg-[color-mix(in_srgb,var(--warning)_10%,var(--content))]' : ''}" title="${ui('Show or hide older pre-2017 classic factions, 30K origins, and classic omnibuses', '开启或隐藏 2017 大裂隙前的经典阵营、30K 起源与经典合集')}">
                    <span class="inline-block w-2 h-2 rounded-full mr-1.5 ${showClassic ? 'bg-[var(--warning)]' : 'bg-[var(--muted-foreground)]/50'}" aria-hidden="true"></span>
                    ${showClassic ? ui('Pre-2017 Classics: ON', '2017 前经典：已开启') : ui('Pre-2017 Classics: OFF', '2017 前经典：已隐藏')}
                  </button>
                ` : ''}
                <button type="button" id="start-spoiler-toggle-btn" aria-pressed="${shieldOn}" class="ui-btn ui-btn-ghost text-xs px-3 py-1.5 cursor-pointer ${shieldOn ? 'border-[var(--warning)] text-[var(--warning)]' : ''}">
                  ${shieldOn ? ui('🛡️ Spoiler-Shield: ON', '🛡️ 防剧透护盾：已开启') : ui('🛡️ Spoiler-Shield: OFF', '🛡️ 防剧透护盾：关闭')}
                </button>
              </div>
            </div>

            <details class="start-orient-details"${window.innerWidth > 720 ? ' open' : ''}>
              <summary class="start-orient-summary">
                <span>${isVibeMode
                  ? ui('Optional Context · 3 Key Shifts in Modern 40K', '可选背景 · 15 秒了解现代 40K 格局')
                  : ui('15-Second State of the Galaxy (3 Key Shifts)', '15 秒看懂现代银河格局（3 个关键节点）')}</span>
                <span class="text-[var(--muted-foreground)] text-xs">▾</span>
              </summary>
              <div class="start-orient-grid">
                <div class="start-orient-card">
                  <div class="start-orient-media">
                    ${SCENE_ART_DATA['chaos-traitors'] ? `<img src="${SCENE_ART_DATA['chaos-traitors']}" alt="${ui('Abstract magenta and orange rift palette motif', '抽象洋红与橙色裂隙配色几何图')}" width="136" height="82" loading="eager" decoding="async" />` : ''}
                    <div class="start-orient-media-scrim" aria-hidden="true"></div>
                    <span class="start-orient-step" aria-hidden="true">1</span>
                  </div>
                  <div class="start-orient-body">
                    <div class="text-xs font-extrabold text-[var(--foreground)]">${ui('1. The Great Rift (2017 Reset)', '1. 大裂隙（2017 设定重启）')}</div>
                    <p class="text-[11.5px] text-[var(--muted-foreground)] leading-snug">${ui('Cadia fell and tore the galaxy in two. This is where modern 40K starts.', '卡迪亚陷落并将银河劈成两半，这就是现代 40K 的起点。')}</p>
                  </div>
                </div>
                <div class="start-orient-card">
                  <div class="start-orient-media start-orient-media--split">
                    ${SCENE_ART_DATA['ultramarines-primarch'] ? `<img src="${SCENE_ART_DATA['ultramarines-primarch']}" alt="${ui('Abstract cobalt orbital palette motif', '抽象钴蓝轨道配色几何图')}" width="68" height="82" loading="eager" decoding="async" />` : ''}
                    ${SCENE_ART_DATA['lion-dark-angels'] ? `<img src="${SCENE_ART_DATA['lion-dark-angels']}" alt="${ui('Abstract emerald light-beam palette motif', '抽象翠绿光束配色几何图')}" width="68" height="82" loading="eager" decoding="async" />` : ''}
                    <div class="start-orient-media-scrim" aria-hidden="true"></div>
                    <span class="start-orient-step" aria-hidden="true">2</span>
                  </div>
                  <div class="start-orient-body">
                    <div class="text-xs font-extrabold text-[var(--foreground)]">${ui('2. The Primarchs Return', '2. 原体归来')}</div>
                    <p class="text-[11.5px] text-[var(--muted-foreground)] leading-snug">${escapeHtml(orient2Body)}</p>
                  </div>
                </div>
                <div class="start-orient-card">
                  <div class="start-orient-media">
                    ${SCENE_ART_DATA['tyranids-swarm'] ? `<img src="${SCENE_ART_DATA['tyranids-swarm']}" alt="${ui('Abstract violet wave palette motif', '抽象紫罗兰波形配色几何图')}" width="136" height="82" loading="eager" decoding="async" />` : ''}
                    <div class="start-orient-media-scrim" aria-hidden="true"></div>
                    <span class="start-orient-step" aria-hidden="true">3</span>
                  </div>
                  <div class="start-orient-body">
                    <div class="text-xs font-extrabold text-[var(--foreground)]">${ui('3. Current Fronts (M42)', '3. 当前战线（M42）')}</div>
                    <p class="text-[11.5px] text-[var(--muted-foreground)] leading-snug">${escapeHtml(orient3Body)}</p>
                  </div>
                </div>
              </div>
            </details>
          </section>

          <!-- 2. Unified [ Pick by Faction | Pick by Vibe ] Compact Selector with Animated Border Beam -->
          <section class="start-selector-box" aria-label="${ui('Starter selector', '入门选择器')}">
            <div class="start-mode-bar">
              <div class="ui-seg-group" role="tablist" aria-label="${ui('Selection mode', '选择方式')}">
                <button type="button" role="tab" aria-selected="${!isVibeMode}" data-start-mode="faction" class="ui-seg-btn px-3.5 text-xs ${!isVibeMode ? 'is-active' : ''}">
                  ${ui('Pick by Faction', '按阵营挑选')}
                </button>
                <button type="button" role="tab" aria-selected="${isVibeMode}" data-start-mode="vibe" class="ui-seg-btn px-3.5 text-xs ${isVibeMode ? 'is-active' : ''}">
                  ${ui('Pick by Vibe', '按风格挑选')}
                </button>
              </div>
              <span class="text-[11.5px] text-[var(--muted-foreground)]">
                ${isVibeMode
                  ? ui('Era-agnostic · Best-reviewed mood picks across Classic 40k & M42', '不限纪元 · 严选经典 40K 与现代 M42 最高口碑氛围佳作')
                  : ui('M42 Fast-Track · Post-Great Rift single-author starting paths', 'M42 速通 · 大裂隙后的单作者连贯入门路线')}
              </span>
            </div>

            ${selectorInnerHtml}
          </section>

          <!-- 3. Shared Simple Starter Path Card (Omnibus-First, Single Author) -->
          <section id="start-path-card" class="start-path-card" style="--path-accent:${escapeHtml(accent)};" aria-live="polite">
            <div class="start-path-accent-bar" aria-hidden="true"></div>
            <div class="p-4 sm:p-5 space-y-4">
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div class="space-y-1 max-w-3xl">
                  <div class="flex flex-wrap items-center gap-2">
                    <h2 class="text-xl sm:text-2xl font-extrabold text-[var(--foreground)] tracking-tight">${escapeHtml(cardHeading)}</h2>
                    ${eraBadgeHtml}
                  </div>
                  <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(statusText)}</p>
                  ${vibeMetaHtml}
                </div>
                <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span class="px-2.5 py-1 rounded-full bg-[var(--content)] border border-[var(--card-border)] text-[var(--foreground)] font-semibold">${ui('Author:', '单作者：')} ${escapeHtml(cfg.author)}</span>
                  <span class="px-2.5 py-1 rounded-full bg-[var(--content)] border border-[var(--card-border)] text-[var(--foreground)] font-semibold">${ui('Format:', '形式：')} ${escapeHtml(formatLabel)}</span>
                  <span class="px-2.5 py-1 rounded-full bg-[var(--content)] border border-[var(--card-border)] text-[var(--muted-foreground)] font-semibold">${ui('No prior reading needed', '无需前置阅读')}</span>
                </div>
              </div>

              ${pathContentHtml}
              ${buyerStripHtml}
            </div>
          </section>

          ${!isVibeMode && showClassic ? `
          <!-- 4. Collapsed-by-Default Pre-Rift Classics & 30k Origins Drawer (Faction mode, enabled by toggle) -->
          <details id="start-classic-drawer" class="start-classic-drawer">
            <summary>
              <div class="space-y-0.5">
                <div class="text-sm font-extrabold text-[var(--foreground)]">
                  ${ui('Want the All-Time Classics or 30k Origins Instead? (Optional)', '想看大裂隙前永恒经典或 30K 荷鲁斯之乱起源？（可选）')}
                </div>
                <p class="text-xs text-[var(--muted-foreground)]">
                  ${ui('These are legendary standalone stories and the 10,000-year prequel. You don’t need them to understand modern M42, so save them for after your first series.', '这些都是传奇独立神作与一万年前的前传，理解现代 M42 并不强制要求先读它们，建议读完首个现代系列后再来探索。')}
                </p>
              </div>
              <span class="start-drawer-chev text-sm text-[var(--muted-foreground)]" aria-hidden="true">▾</span>
            </summary>
            <div class="start-classic-grid">
              <div class="start-book-tile">
                <div class="space-y-2">
                  <div class="text-xs font-extrabold uppercase tracking-wider text-[var(--muted-foreground)]">${ui('Classic Pre-Rift Omnibuses', '大裂隙前经典合集')}</div>
                  <ul class="space-y-1.5">
                    ${classicOmnis.map(o => `
                      <li class="flex items-center justify-between gap-2 text-xs">
                        <button type="button" data-start-open-omni="${escapeHtml(o.id)}" class="font-semibold text-[var(--foreground)] hover:text-[var(--link)] text-left cursor-pointer">${escapeHtml(o.title)}</button>
                        <span class="text-[11px] text-[var(--muted-foreground)] shrink-0">${escapeHtml(o.author)}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
                <div class="pt-2 border-t border-[var(--card-border)]">
                  <button type="button" id="start-explore-classic-btn" class="ui-btn ui-btn-ghost text-xs px-3 py-1.5 cursor-pointer">${ui('Explore Classic 40k in Graph →', '在图谱中探索经典 40K →')}</button>
                </div>
              </div>

              <div class="start-book-tile">
                <div class="space-y-2">
                  <div class="text-xs font-extrabold uppercase tracking-wider text-[var(--muted-foreground)]">${ui('The Origin Story (30k)', '起源史诗（30K 荷鲁斯之乱）')}</div>
                  <ol class="space-y-1.5">
                    ${origin30kBooks.map((item, i) => `
                      <li class="flex items-center gap-2 text-xs">
                        <span class="font-mono text-[10.5px] font-bold px-1.5 py-0.5 rounded bg-[var(--card)] border border-[var(--card-border)] text-[var(--muted-foreground)]">${i + 1}</span>
                        <button type="button" data-start-open-book="${escapeHtml(item.id)}" class="font-semibold text-[var(--foreground)] hover:text-[var(--link)] text-left cursor-pointer">${escapeHtml(item.label)}</button>
                      </li>
                    `).join('')}
                  </ol>
                </div>
                <div class="pt-2 border-t border-[var(--card-border)]">
                  <button type="button" id="start-explore-30k-btn" class="ui-btn ui-btn-ghost text-xs px-3 py-1.5 cursor-pointer">${ui('Explore 30k Spine in Graph →', '在图谱中探索 30K 主线 →')}</button>
                </div>
              </div>
            </div>
          </details>
          ` : ''}

          <!-- Compact Utility Footer Strip -->
          <div class="flex flex-wrap items-center justify-between gap-2.5 text-xs pt-0.5">
            <div class="flex flex-wrap items-center gap-3">
              <button type="button" id="start-open-ranked-btn" class="font-semibold text-[var(--warning)] hover:underline underline-offset-4 cursor-pointer">
                ${ui(`★ Complete Catalog Ranked by Reviews (${BOOKS.length}) →`, `★ 查看全目录读者口碑总榜（${BOOKS.length} 部） →`)}
              </button>
              <button type="button" id="start-open-paths-btn" class="font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] underline underline-offset-4 cursor-pointer">
                ${ui('Curated Multi-Book Paths →', '精选多书阅读路线 →')}
              </button>
              <button type="button" id="start-open-shifts-btn" class="font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] underline underline-offset-4 cursor-pointer">
                ${ui('Major Lore Shifts →', '银河重大设定剧变 →')}
              </button>
            </div>
            <button type="button" id="start-veteran-bypass-btn" class="font-semibold text-[var(--link)] hover:underline cursor-pointer">
              ${ui('Already know 40K? Jump to Chronology Graph →', '老粉直达编年史图谱 →')}
            </button>
          </div>
        </div>
      `;

      // Bind unified [ Pick by Faction | Pick by Vibe ] mode toggle
      root.querySelectorAll('[data-start-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextMode = btn.dataset.startMode === 'vibe' ? 'vibe' : 'faction';
          if (state.startMode === nextMode) return;
          state.startMode = nextMode;
          state.startPick = nextMode === 'vibe'
            ? resolveStartVibe(state.startVibePick)
            : resolveStartPick(state.startFactionPick);
          syncStartUrl(false);
          renderStartHome();
        });
      });

      if (isVibeMode) {
        renderStartVibePills(root.querySelector('#start-vibe-grid'));
      } else {
        renderStartFactionPills(root.querySelector('#start-faction-grid'));

        // Bind Main Galaxy Story pill
        const mainBtn = root.querySelector('[data-start-pick="main-galaxy"]');
        if (mainBtn) {
          mainBtn.addEventListener('click', () => {
            state.startMode = 'faction';
            state.startFactionPick = 'main-galaxy';
            state.startPick = 'main-galaxy';
            syncStartUrl(false);
            renderStartHome();
          });
        }

        // Bind 3 Category tabs
        root.querySelectorAll('[data-start-cat]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.startCat = btn.dataset.startCat || 'imperium';
            state.startSearch = '';
            const si = root.querySelector('#start-faction-search');
            if (si) si.value = '';
            root.querySelectorAll('[data-start-cat]').forEach(tb => {
              const act = tb.dataset.startCat === state.startCat;
              tb.classList.toggle('is-active', act);
              tb.setAttribute('aria-selected', String(act));
            });
            renderStartFactionPills(root.querySelector('#start-faction-grid'));
          });
        });

        // IME-safe search (updates only #start-faction-grid)
        const searchEl = root.querySelector('#start-faction-search');
        if (searchEl) {
          searchEl.addEventListener('input', (ev) => {
            state.startSearch = ev.target.value;
            const qAct = Boolean(state.startSearch.trim());
            root.querySelectorAll('[data-start-cat]').forEach(tb => {
              const act = !qAct && tb.dataset.startCat === state.startCat;
              tb.classList.toggle('is-active', act);
              tb.setAttribute('aria-selected', String(act));
            });
            renderStartFactionPills(root.querySelector('#start-faction-grid'));
          });
        }

        // Bind Pre-Rift Classics toggle button
        const classicToggleBtn = root.querySelector('#start-classic-toggle-btn');
        if (classicToggleBtn) {
          classicToggleBtn.addEventListener('click', () => {
            state.startShowClassic = !state.startShowClassic;
            if (!state.startShowClassic && isClassicStartPick(state.startFactionPick)) {
              state.startFactionPick = 'main-galaxy';
              state.startPick = 'main-galaxy';
            }
            syncStartUrl(true);
            renderStartHome();
          });
        }
      }

      // Bind Spoiler-Shield toggle
      const shieldBtn = root.querySelector('#start-spoiler-toggle-btn');
      if (shieldBtn) {
        shieldBtn.addEventListener('click', () => {
          state.spoilerShield = !state.spoilerShield;
          if (state.spoilerShield) {
            state.revealedSpoilers = new Set();
            state.pathRevealedSpoilers = new Set();
          }
          try { localStorage.setItem('w40k_spoiler_shield', state.spoilerShield ? '1' : '0'); } catch (e) {}
          renderStartHome();
        });
      }

      // Bind shared Copy Title & Author + Store Region selector
      bindSharedBuyerStrip(root, () => { renderStartHome(); renderInspector(); });

      // Bind Path Card primary actions
      const openGraphBtn = root.querySelector('#start-open-graph-btn');
      if (openGraphBtn) {
        openGraphBtn.addEventListener('click', () => navigateToGraphSelection(graphJumpTarget));
      }
      root.querySelectorAll('[data-start-prereq]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.startPrereq;
          if (bid && BOOK_MAP[bid]) openPathSlicer(bid, { tab: 'graph', coreOnly: false });
        });
      });
      root.querySelectorAll('[data-start-open-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.startOpenBook;
          if (bid && BOOK_MAP[bid]) navigateToGraphSelection({ book: bid });
        });
      });
      root.querySelectorAll('[data-start-open-omni]').forEach(btn => {
        btn.addEventListener('click', () => {
          const oid = btn.dataset.startOpenOmni;
          if (oid && OMNI_MAP[oid]) navigateToGraphSelection({ omni: oid });
        });
      });
      root.querySelectorAll('[data-start-jump-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          const jm = btn.dataset.startJumpMode === 'vibe' ? 'vibe' : 'faction';
          state.startMode = jm;
          if (jm === 'vibe') {
            const nv = resolveStartVibe(btn.dataset.startJumpPick);
            state.startVibePick = nv;
            state.startPick = nv;
          } else {
            const np = resolveStartPick(btn.dataset.startJumpPick);
            state.startFactionPick = np;
            state.startPick = np;
            if (np !== 'main-galaxy') {
              if (isClassicStartPick(np)) state.startShowClassic = true;
              state.startCat = getStartGroupForFaction(np);
            }
          }
          syncStartUrl(true);
          renderStartHome();
        });
      });

      // Bind Classic & 30k Drawer graph buttons
      const expClassic = root.querySelector('#start-explore-classic-btn');
      if (expClassic) expClassic.addEventListener('click', () => navigateToGraphSelection({ era: 'era4' }));
      const exp30k = root.querySelector('#start-explore-30k-btn');
      if (exp30k) exp30k.addEventListener('click', () => navigateToGraphSelection({ era: 'era1' }));

      // Bind utility footer links
      const openRankedBtn = root.querySelector('#start-open-ranked-btn');
      if (openRankedBtn) {
        openRankedBtn.addEventListener('click', () => {
          state.tierMode = 'ranked';
          switchTab('tiers');
          try { history.replaceState(null, '', '?view=tiers&mode=ranked#tiers'); } catch (e) {}
        });
      }
      const openPathsBtn = root.querySelector('#start-open-paths-btn');
      if (openPathsBtn) openPathsBtn.addEventListener('click', () => switchTab('primer'));
      const openShiftsBtn = root.querySelector('#start-open-shifts-btn');
      if (openShiftsBtn) openShiftsBtn.addEventListener('click', () => switchTab('shifts'));
      const vetBtn = root.querySelector('#start-veteran-bypass-btn');
      if (vetBtn) vetBtn.addEventListener('click', () => switchTab('graph'));
    }

    function openFactionGuide(factionId, opts) {
      const fg = FACTION_GUIDE_MAP[factionId];
      if (!fg) return;
      const allowToggle = opts && opts.toggle;
      if (allowToggle && state.drawerOpen && !state.selectedId && !state.pinnedOmniId && state.selectedFactionGuideId === factionId) {
        closeDetailDrawer();
        return;
      }
      state.selectedFactionGuideId = factionId;
      state.selectedId = null;
      state.pinnedOmniId = null;
      state.focusedGraphId = null;
      state.activeVibeGlowId = null;
      state.activePathId = null;
      state.factionBackId = null;
      state.planetBackId = null;
      state.factionShowAllBooks = false;
      state.drawerOpen = true;
      lastDrawerKey = null;
      renderStartHereBanner(false);
      openDetailDrawer();
      applyHighlightClasses();
      if (state.activeTab === 'tiers') renderTierList();
      if (state.activeTab === 'map') renderGalaxyMap();
    }

    function renderStartHereBanner(forceRebuild) {
      const btn = document.getElementById('graph-open-start-btn');
      if (btn && !btn.dataset.wired) {
        btn.addEventListener('click', () => switchTab('start'));
        btn.dataset.wired = '1';
      }
      const pBtn = document.getElementById('primer-open-start-btn');
      if (pBtn && !pBtn.dataset.wired) {
        pBtn.addEventListener('click', () => switchTab('start'));
        pBtn.dataset.wired = '1';
      }
      const txt = document.getElementById('graph-start-link-text');
      if (txt) {
        txt.textContent = isZh()
          ? '初入战锤 40,000？前往“新手启程”使用互动阵营、风格与阅读目标选择器。'
          : 'New to Warhammer 40,000? Use the interactive Faction, Vibe & Reading Goal picker on Start.';
      }
    }

    function renderPrimerStarters() {
      const pBtn = document.getElementById('primer-open-start-btn');
      if (pBtn && !pBtn.dataset.wired) {
        pBtn.addEventListener('click', () => switchTab('start'));
        pBtn.dataset.wired = '1';
      }
    }

    function renderCuePills() {
      const container = document.getElementById('cue-pills');
      if (!container) return;
      const scopePool = getScopePoolBooks();
      let shiftCnt = 0, sequelCnt = 0, crossCnt = 0;
      scopePool.forEach(b => {
        const c = getBookLoreCues(b);
        if (c.isMajorShift) shiftCnt++;
        if (c.hasDirectSequel) sequelCnt++;
        if (c.isCrossFaction) crossCnt++;
      });
      const opts = [
        { key: 'all', label: ui('All', '全部'), count: scopePool.length, color: 'var(--primary)' },
        { key: 'shift', label: ui('✦ Major Shift', '✦ 重大剧变'), count: shiftCnt, color: 'var(--chart-6)' },
        { key: 'sequel', label: ui('→ Direct Sequel', '→ 正传续作'), count: sequelCnt, color: 'var(--link)' },
        { key: 'cross', label: ui('⇄ Cross-Faction', '⇄ 跨阵营'), count: crossCnt, color: 'var(--chart-3)' }
      ];
      container.innerHTML = `
        <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-0.5" title="${ui('Filter by story & universe relationship cues', '按宇宙剧变与关联线索筛选')}">${ui('Lore Cues:', '线索筛选：')}</span>
        ${opts.map(o => {
          const active = state.cueFilter === o.key;
          return `
            <button type="button" data-cue-filter="${o.key}" aria-pressed="${active}"
              class="filter-pill ${active ? 'bg-[var(--card)] text-[var(--foreground)] font-semibold border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--muted-foreground)] font-medium hover:text-[var(--foreground)] hover:border-[var(--border)]'}">
              <span>${o.label}</span>
              <span class="font-mono tabular-nums text-[var(--muted-foreground)]">${o.count}</span>
            </button>
          `;
        }).join('')}
      `;
      container.querySelectorAll('[data-cue-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.cueFilter = btn.dataset.cueFilter;
          updateAllViews();
        });
      });
    }

    // Adjacency lists for fast BFS upstream/downstream tracing
    const ADJ_OUT = {};
    const ADJ_IN = {};
    BOOKS.forEach(b => { ADJ_OUT[b.id] = []; ADJ_IN[b.id] = []; });
    EDGES.forEach(e => {
      ADJ_OUT[e.from].push(e);
      ADJ_IN[e.to].push(e);
    });

    function getConnectedSet(startId) {
      const upstream = new Set();
      const downstream = new Set();
      const qUp = [startId];
      while (qUp.length) {
        const cur = qUp.shift();
        for (const e of ADJ_IN[cur]) {
          if (!upstream.has(e.from)) {
            upstream.add(e.from);
            qUp.push(e.from);
          }
        }
      }
      const qDown = [startId];
      while (qDown.length) {
        const cur = qDown.shift();
        for (const e of ADJ_OUT[cur]) {
          if (!downstream.has(e.to)) {
            downstream.add(e.to);
            qDown.push(e.to);
          }
        }
      }
      const all = new Set([startId, ...upstream, ...downstream]);
      return { all, upstream, downstream };
    }

    function getBookFormat(b) {
      if (b.format) return b.format;
      if (b.title.includes('(Short Story)')) return 'Short Story';
      if (b.title.includes('(Novella)')) return 'Novella';
      return 'Novel';
    }

    function normalizeSearchText(str) {
      return String(str || '')
        .toLowerCase()
        .replace(/\b(?:vol|volume|book|pt|part)\.?\s*#?\s*(\d+)\b/g, '#$1')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function getFilteredBooks() {
      const q = normalizeSearchText(state.search);
      return BOOKS.filter(b => {
        if (!bookMatchesEraScope(b)) return false;
        if (!bookMatchesScope(b)) return false;
        if (!bookMatchesActiveFaction(b)) return false;
        if (state.era !== 'all' && b.era !== state.era) return false;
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

    // =========================================================================
    // 6. SVG SWIMLANE GRAPH LAYOUT & RENDERING
    // =========================================================================
    let layoutMeta = { eraX: {}, nodePos: {}, omniPos: {}, omniRowY: 0, omniRowH: 0, totalWidth: 0, totalHeight: 0 };

    function computeGraphLayout() {
      const LABEL_COL_W = 148;
      const HEADER_H = 74;
      const FORMAT_DIMS = {
        'Novel': { w: 256, h: 86, stripe: 7, imgW: 62, imgH: 72 },
        'Anthology': { w: 244, h: 78, stripe: 6, imgW: 56, imgH: 64 },
        'Novella': { w: 224, h: 70, stripe: 5, imgW: 50, imgH: 56 },
        'Short Story': { w: 194, h: 54, stripe: 4, imgW: 38, imgH: 40 }
      };
      const SLOT_W = 256;
      const SLOT_H = 86;
      const OMNI_W = 256;
      const OMNI_H = 82;
      const CELL_PAD_X = 18;
      const CELL_PAD_Y = 14;
      const GAP_X = 22;
      const GAP_Y = 12;
      const MAX_ROWS_PER_CELL = 7;
      const OMNI_MAX_ROWS = 2;

      // Group books by era -> track
      const grid = {};
      const omniGrid = {};
      ERAS.forEach(e => {
        grid[e.id] = {};
        omniGrid[e.id] = [];
        TRACKS.forEach(t => { grid[e.id][t.id] = []; });
      });
      BOOKS.forEach(b => { grid[b.era][b.track].push(b); });
      OMNIBUSES.forEach(o => { omniGrid[o.era].push(o); });

      // Sub-columns per era (accounting for both books and omnibuses)
      const eraSubCols = {};
      const eraWidths = {};
      ERAS.forEach(e => {
        let maxBookInEra = 1;
        TRACKS.forEach(t => {
          const cnt = grid[e.id][t.id].length;
          if (cnt > maxBookInEra) maxBookInEra = cnt;
        });
        const bookSubCols = Math.ceil(maxBookInEra / MAX_ROWS_PER_CELL);
        const omniSubCols = Math.ceil(omniGrid[e.id].length / OMNI_MAX_ROWS);
        const subCols = Math.max(1, bookSubCols, omniSubCols);
        eraSubCols[e.id] = subCols;
        eraWidths[e.id] = CELL_PAD_X * 2 + subCols * SLOT_W + (subCols - 1) * GAP_X;
      });

      // Row heights per track (compact: only as many rows as needed)
      const trackRows = {};
      const trackHeights = {};
      TRACKS.forEach(t => {
        let maxRows = 1;
        ERAS.forEach(e => {
          const cnt = grid[e.id][t.id].length;
          const sc = eraSubCols[e.id];
          const needed = cnt > 0 ? Math.min(MAX_ROWS_PER_CELL, Math.ceil(cnt / sc)) : 1;
          if (needed > maxRows) maxRows = needed;
        });
        trackRows[t.id] = maxRows;
        trackHeights[t.id] = CELL_PAD_Y * 2 + maxRows * SLOT_H + (maxRows - 1) * GAP_Y;
      });

      // Compute era X offsets
      const eraX = {};
      let curX = LABEL_COL_W;
      ERAS.forEach(e => {
        eraX[e.id] = { x: curX, w: eraWidths[e.id], subCols: eraSubCols[e.id] };
        curX += eraWidths[e.id];
      });
      const totalWidth = curX + 20;

      // Compute track Y offsets
      const trackY = {};
      let curY = HEADER_H;
      TRACKS.forEach(t => {
        trackY[t.id] = { y: curY, h: trackHeights[t.id], rows: trackRows[t.id] };
        curY += trackHeights[t.id];
      });

      // Compute separate Omnibus row geometry
      let omniMaxRows = 1;
      ERAS.forEach(e => {
        const cnt = omniGrid[e.id].length;
        const sc = eraSubCols[e.id];
        const needed = cnt > sc ? Math.ceil(cnt / sc) : 1;
        if (needed > omniMaxRows) omniMaxRows = needed;
      });
      const omniRowY = curY + 8;
      const omniRowH = CELL_PAD_Y * 2 + omniMaxRows * OMNI_H + (omniMaxRows - 1) * GAP_Y;
      const totalHeight = omniRowY + omniRowH + 18;

      // Place each book node with format-proportional dimensions (zero overlap)
      const nodePos = {};
      ERAS.forEach(e => {
        const ex = eraX[e.id];
        TRACKS.forEach(t => {
          const ty = trackY[t.id];
          const list = grid[e.id][t.id];
          if (!list.length) return;
          const sc = ex.subCols;
          const rowsInCell = Math.max(1, Math.min(MAX_ROWS_PER_CELL, Math.ceil(list.length / sc)));
          const blockH = rowsInCell * SLOT_H + (rowsInCell - 1) * GAP_Y;
          const topPad = (ty.h - blockH) / 2;
          list.forEach((b, idx) => {
            const fmt = getBookFormat(b);
            const dim = FORMAT_DIMS[fmt] || FORMAT_DIMS['Novel'];
            const colIdx = rowsInCell === 1 ? idx : Math.floor(idx / rowsInCell);
            const rowIdx = rowsInCell === 1 ? 0 : (idx % rowsInCell);
            const nx = ex.x + CELL_PAD_X + colIdx * (SLOT_W + GAP_X);
            const ny = ty.y + topPad + rowIdx * (SLOT_H + GAP_Y) + (SLOT_H - dim.h) / 2;
            nodePos[b.id] = { x: nx, y: ny, w: dim.w, h: dim.h, fmt, stripe: dim.stripe, imgW: dim.imgW, imgH: dim.imgH };
          });
        });
      });

      // Place each Omnibus node cleanly in the separate Omnibus row
      const omniPos = {};
      ERAS.forEach(e => {
        const ex = eraX[e.id];
        const list = omniGrid[e.id];
        if (!list.length) return;
        const sc = ex.subCols;
        const rowsInCell = Math.max(1, Math.min(OMNI_MAX_ROWS, Math.ceil(list.length / sc)));
        const blockH = rowsInCell * OMNI_H + (rowsInCell - 1) * GAP_Y;
        const topPad = (omniRowH - blockH) / 2;
        list.forEach((o, idx) => {
          const colIdx = rowsInCell === 1 ? idx : Math.floor(idx / rowsInCell);
          const rowIdx = rowsInCell === 1 ? 0 : (idx % rowsInCell);
          const ox = ex.x + CELL_PAD_X + colIdx * (SLOT_W + GAP_X);
          const oy = omniRowY + topPad + rowIdx * (OMNI_H + GAP_Y);
          omniPos[o.id] = { x: ox, y: oy, w: OMNI_W, h: OMNI_H };
        });
      });

      layoutMeta = { LABEL_COL_W, HEADER_H, eraX, trackY, nodePos, omniPos, omniRowY, omniRowH, totalWidth, totalHeight };
    }

    function wrapTextLines(str, maxChars, maxLines) {
      const words = str.split(' ');
      const lines = [];
      let current = '';
      for (const w of words) {
        const test = current ? current + ' ' + w : w;
        if (test.length <= maxChars) {
          current = test;
        } else {
          if (current) lines.push(current);
          current = w;
          if (lines.length === maxLines - 1) break;
        }
      }
      if (current && lines.length < maxLines) lines.push(current);
      if (lines.length === maxLines) {
        const joined = lines.join(' ');
        if (joined.length < str.length) {
          let last = lines[maxLines - 1];
          if (last.length > maxChars - 1) last = last.slice(0, maxChars - 2);
          lines[maxLines - 1] = last.replace(/[.,;:\s]+$/, '') + '…';
        }
      }
      return lines;
    }

    // =========================================================================
    // 7. VERTICAL OMNIBUS SHELF & FACTION TRACKS RENDERING
    // =========================================================================
    function buildOfficialLinksHtml(title, author) {
      const qTitle = encodeURIComponent(title.replace(/\s*\((Short Story|Novella)\)\s*$/i, ''));
      const qFull = encodeURIComponent(title.replace(/\s*\((Short Story|Novella)\)\s*$/i, '') + (author && !author.includes('Various') ? ' ' + author.split(',')[0].trim() : ''));
      return `
        <div class="flex flex-wrap items-center gap-1.5 pt-1">
          <a href="https://www.warhammer.com/en-WW/shop?query=${qTitle}" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--link)] transition-colors">
            Warhammer.com ↗
          </a>
          <a href="https://wh40k.lexicanum.com/wiki/Special:Search?search=${qTitle}" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--link)] transition-colors">
            Lexicanum Cover ↗
          </a>
          <a href="https://warhammer40k.fandom.com/wiki/Special:Search?query=${qTitle}" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--link)] transition-colors">
            Fandom Wiki ↗
          </a>
          <a href="https://www.goodreads.com/search?q=${qFull}" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--link)] transition-colors">
            Goodreads ↗
          </a>
        </div>
      `;
    }

    function getLatestEditionYear(obj) {
      const text = String((obj && obj.pubYear) || '') + ' ' + String((obj && obj.editionNote) || '');
      const yrs = [...text.matchAll(/\b(19\d{2}|20\d{2})\b/g)].map(m => parseInt(m[1], 10));
      if (obj && Number.isFinite(obj.pubYearNum)) yrs.push(obj.pubYearNum);
      return yrs.length ? Math.max(...yrs) : 0;
    }
    function getBookGwStatus(b) {
      if (!b) return 'classic';
      if (b.gwStatus === 'oop') return 'oop';
      if (b.gwStatus === 'pre-retcon' || b.gwStatus === 'outdated') return 'pre-retcon';
      if (b.gwStatus === 'current' || b.gwStatus === 'classic') return b.gwStatus;
      if ((b.loreRole || []).includes('pre-retcon')) return 'pre-retcon';
      if (b.era === 'era1' || b.era === 'era2' || b.era === 'era3' || b.era === 'era6' || b.era === 'era7') return 'current';
      if (getLatestEditionYear(b) >= 2017) return 'current';
      return 'classic';
    }
    function getOmniGwStatus(o) {
      if (!o) return 'classic';
      if (o.gwStatus === 'oop' || /out of print/i.test(o.status || '')) return 'oop';
      if (o.gwStatus === 'pre-retcon' || o.gwStatus === 'outdated') return 'pre-retcon';
      if (o.gwStatus === 'current' || o.gwStatus === 'classic') return o.gwStatus;
      if (o.era === 'era1' || o.era === 'era2' || o.era === 'era3' || o.era === 'era6' || o.era === 'era7') return 'current';
      if (getLatestEditionYear(o) >= 2017) return 'current';
      return 'classic';
    }
    function renderGwBadgeHtml(status, showCurrent) {
      if (status === 'current') {
        if (!showCurrent) return '';
        return `<span class="gw-badge gw-badge--current" title="${escapeHtml(ui('Post-2017 M42/30K era or recently reprinted edition (editorial classification, not live store stock)', '2017年后现行纪元或近年再版作品（编辑分类，非实时官网库存）'))}">${ui('Current Era (Post-2017)', '现行纪元 (2017+)')}</span>`;
      }
      if (status === 'pre-retcon') return `<span class="gw-badge gw-badge--pre-retcon" title="${escapeHtml(ui('Contains classic lore superseded by later editions (may still be reprinted as a collector edition)', '含已被新版设定覆盖的早期旧设定（仍可能推出纪念再版）'))}">${ui('Pre-Retcon', '旧设定')}</span>`;
      if (status === 'oop') return `<span class="gw-badge gw-badge--oop" title="${escapeHtml(ui('Discontinued or pulled from active Black Library circulation', '已被黑图书馆停印或移出活跃目录'))}">${ui('Out of Print', '已绝版')}</span>`;
      return `<span class="gw-badge gw-badge--classic" title="${escapeHtml(ui('Classic pre-Rift M41 heritage fiction (valid background, optional for M42)', '大裂隙前经典 M41 作品（背景有效，非 M42 主线前置）'))}">${ui('Classic', '经典')}</span>`;
    }
    function renderGwFilterBarHtml(counts, activeFilter, dataAttr, labelEn, labelZh) {
      const disclaimer = ui(
        'Editorial classification based on edition era, original/reprint year & retcon history — not live Warhammer.com store stock.',
        '分类依据版本纪元、首版/再版年份与吃书历史，非官网实时库存状态。'
      );
      const pill = (key, en, zh) => {
        if (key !== 'all' && !counts[key]) return '';
        const act = activeFilter === key;
        const cls = act
          ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold'
          : 'bg-[var(--content)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]';
        return `<button type="button" data-${dataAttr}="${key}" aria-pressed="${act}" class="filter-pill text-xs ${cls}">${ui(en, zh)} <span class="font-mono tabular-nums opacity-80">${counts[key]}</span></button>`;
      };
      return `
        <span class="inline-flex items-center gap-1 text-xs font-semibold text-[var(--muted-foreground)] mr-0.5">${ui(labelEn, labelZh)}<button type="button" class="inline-flex items-center justify-center w-4 h-4 rounded-full text-[10px] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-help" title="${escapeHtml(disclaimer)}" aria-label="${escapeHtml(disclaimer)}">?</button></span>
        ${pill('all', 'All', '全部')}
        ${pill('current', 'Current Era (Post-2017)', '现行纪元 (2017+)')}
        ${pill('classic', 'Classic (Pre-Rift)', '经典（裂隙前）')}
        ${pill('pre-retcon', 'Pre-Retcon', '旧设定')}
        ${pill('oop', 'Out of Print', '已绝版')}
      `;
    }

    function renderOmnibusShelf() {
      const grid = document.getElementById('omnibus-grid');
      const countBadge = document.getElementById('omni-count-badge');
      if (!grid) return;

      const omniMatchesEraScope = (o) => o.bookIds.some(bid => BOOK_MAP[bid] && bookMatchesEraScope(BOOK_MAP[bid]));
      const eraScopeOmnis = OMNIBUSES.filter(o => (state.pinnedOmniId && o.id === state.pinnedOmniId) || omniMatchesEraScope(o));
      const baseOmnis = eraScopeOmnis.filter(o => {
        if (state.pinnedOmniId && o.id === state.pinnedOmniId) return true;
        if (state.era !== 'all' && !(o.era === state.era || o.bookIds.some(bid => BOOK_MAP[bid] && BOOK_MAP[bid].era === state.era))) return false;
        if (state.scopeMode !== 'all' && !o.bookIds.some(bid => BOOK_MAP[bid] && bookMatchesScope(BOOK_MAP[bid]))) return false;
        return true;
      });
      const oGwCounts = { all: baseOmnis.length, current: 0, classic: 0, 'pre-retcon': 0, oop: 0 };
      baseOmnis.forEach(o => { oGwCounts[getOmniGwStatus(o)]++; });
      const ogBar = document.getElementById('omni-gw-bar');
      if (ogBar) {
        ogBar.innerHTML = renderGwFilterBarHtml(oGwCounts, state.omniGwFilter || 'all', 'omni-gw', 'Era & Print Status:', '纪元与再版：');
        ogBar.querySelectorAll('[data-omni-gw]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.omniGwFilter = btn.dataset.omniGw;
            renderOmnibusShelf();
          });
        });
      }
      const eraOmnis = eraScopeOmnis.filter(o => state.era === 'all' || o.era === state.era || o.bookIds.some(bid => BOOK_MAP[bid] && BOOK_MAP[bid].era === state.era));
      const hiddenByScopeCount = Math.max(0, eraOmnis.length - baseOmnis.length);
      if (ogBar && hiddenByScopeCount > 0) {
        const showBtn = document.createElement('button');
        showBtn.type = 'button';
        showBtn.className = 'filter-pill text-xs font-semibold border border-[var(--primary)] text-[var(--link)] bg-[var(--card)] hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] transition-colors';
        showBtn.textContent = ui(`+${hiddenByScopeCount} hidden by scope (Show all)`, `有 ${hiddenByScopeCount} 部因精简模式隐藏（显示全部）`);
        showBtn.addEventListener('click', () => {
          state.scopeMode = 'all';
          state.autoExpandedNotice = null;
          pushAppUrl({ scope: 'all', tab: state.activeTab });
          updateAllViews();
        });
        ogBar.appendChild(showBtn);
      }
      const visibleOmnis = state.omniGwFilter && state.omniGwFilter !== 'all'
        ? baseOmnis.filter(o => (state.pinnedOmniId && o.id === state.pinnedOmniId) || getOmniGwStatus(o) === state.omniGwFilter)
        : baseOmnis;

      if (countBadge) {
        countBadge.textContent = visibleOmnis.length === eraScopeOmnis.length
          ? ui(`${eraScopeOmnis.length} editions`, `${eraScopeOmnis.length} 部合集`)
          : ui(`${visibleOmnis.length} of ${eraScopeOmnis.length}`, `${visibleOmnis.length} / ${eraScopeOmnis.length}`);
      }

      if (!visibleOmnis.length) {
        grid.innerHTML = `<div class="col-span-full text-xs text-[var(--muted-foreground)] py-4">${ui('No omnibus editions match the current scope and era.', '当前筛选范围内暂无合集版本。')}</div>`;
        return;
      }

      grid.innerHTML = visibleOmnis.map(o => {
        const isNew = o.status === 'New / Announced';
        const era = tEra(ERA_MAP[o.era]);
        const accent = isNew ? 'var(--warning)' : 'var(--chart-6)';
        const cntLabel = isZh() ? `${o.bookIds.length} 部` : (o.bookIds.length === 1 ? '1 work' : `${o.bookIds.length} works`);
        const omniPages = getOmnibusPageTotals(o);
        const yearLabel = tPubYear(o.pubYear.split('(')[0].trim());
        const omniAuthor = o.author.includes(',') ? o.author.split(',')[0].trim() + '+' : o.author;
        const relBg = isNew ? 'color-mix(in srgb, var(--warning) 24%, transparent)' : 'color-mix(in srgb, var(--primary) 22%, transparent)';
        const relFg = isNew ? 'var(--warning)' : 'var(--primary)';
        return `
          <button type="button" data-omni-card="${escapeHtml(o.id)}" class="omni-card" style="border-left: 5px solid ${accent};" aria-pressed="${state.drawerOpen && state.pinnedOmniId === o.id ? 'true' : 'false'}">
            <div class="flex items-center justify-between gap-2 w-full">
              <span class="inline-flex items-center gap-1.5 text-[14px] font-extrabold tracking-wide leading-none" style="color: ${accent};" title="${isNew ? ui('New or recently announced omnibus edition', '新作或近期公布的合集版本') : ui('Boxed omnibus collection — bundles multiple works (best value)', '系列合集版本 —— 打包收录多部作品（高性价比）')}">
                <span class="w-2 h-2 rounded-full shrink-0" style="background: ${accent};"></span>
                ${isNew ? ui('NEW', '新作') : ui('OMNI', '合集')}
              </span>
              <span class="px-2.5 py-0.5 rounded-full text-[15px] font-mono tabular-nums font-extrabold leading-tight" style="background: ${relBg}; color: ${relFg};" title="${ui('Release date', '出版年份')}">${escapeHtml(yearLabel)}</span>
            </div>
            <div class="flex-1 flex flex-col justify-between gap-2.5 w-full min-w-0 pt-1">
              <div class="space-y-1.5 min-w-0">
                <div class="text-[20px] font-extrabold text-[var(--foreground)] leading-tight line-clamp-3">${escapeHtml(tOmniTitle(o))}</div>
                <div class="text-[16px] font-bold text-[var(--secondary-foreground)] leading-snug line-clamp-1">${escapeHtml(omniAuthor)}</div>
                <div class="pt-0.5">${renderGwBadgeHtml(getOmniGwStatus(o))}</div>
              </div>
              <div class="pt-2 border-t border-[var(--card-border)] space-y-1">
                <div class="flex items-center justify-between gap-2 text-[14px] font-semibold text-[var(--secondary-foreground)]">
                  <span class="truncate">${escapeHtml(era ? era.short : '')}</span>
                  <span class="font-mono font-bold tabular-nums shrink-0 text-[var(--foreground)]">${cntLabel}</span>
                </div>
                ${omniPages ? `<div class="flex items-center justify-between gap-2 text-[13px] font-mono tabular-nums text-[var(--muted-foreground)]" title="${escapeHtml(ui(omniPages.noteEn, omniPages.noteZh))}"><span>${omniPages.verified ? ui('Pages', '页数') : ui('Pages (sum)', '页数合计')}</span><span class="font-bold text-[var(--foreground)]">${escapeHtml(omniPages.label)}</span></div>` : ''}
              </div>
            </div>
          </button>
        `;
      }).join('');

      grid.querySelectorAll('[data-omni-card]').forEach(card => {
        const oid = card.dataset.omniCard;
        card.addEventListener('mouseenter', () => {
          state.hoveredOmniId = oid;
          applyHighlightClasses();
        });
        card.addEventListener('mouseleave', () => {
          state.hoveredOmniId = null;
          applyHighlightClasses();
        });
        card.addEventListener('click', (ev) => {
          ev.stopPropagation();
          toggleOmniSelection(oid);
        });
      });
    }

    function renderFactionTracks() {
      const container = document.getElementById('faction-tracks-container');
      if (!container) return;

      const activeOmniFilter = state.pinnedOmniId && OMNI_MAP[state.pinnedOmniId] ? OMNI_MAP[state.pinnedOmniId] : null;
      const filtered = activeOmniFilter
        ? BOOKS.filter(b => activeOmniFilter.bookIds.includes(b.id) && (state.era === 'all' || b.era === state.era))
        : getFilteredBooks();

      if (!filtered.length) {
        const noFormats = state.formats && state.formats.size === 0;
        container.innerHTML = `
          <div class="ui-panel p-8 text-center space-y-3">
            <div class="text-sm font-semibold text-[var(--foreground)]">${noFormats ? ui('No formats selected.', '未选择任何体裁格式。') : ui('No books match your current filters.', '当前筛选条件下暂无匹配书目。')}</div>
            <p class="text-xs text-[var(--muted-foreground)]">${noFormats ? ui('Select at least one format (Novel, Anthology, Novella, or Short Story) to view works.', '请至少勾选一种体裁（长篇、故事集、中篇或短篇）以显示作品。') : ui('Try broadening your search query, era, format, or faction track.', '请尝试放宽搜索关键词、纪元、体裁或阵营筛选。')}</p>
            <button type="button" id="empty-reset-btn" class="ui-btn-secondary">${noFormats ? ui('Select all formats', '全选所有体裁') : ui('Reset all filters', '重置全部筛选')}</button>
          </div>
        `;
        const btn = document.getElementById('empty-reset-btn');
        if (btn) {
          btn.addEventListener('click', () => {
            if (noFormats) {
              state.formats = new Set(ALL_FORMATS);
              updateAllViews();
            } else {
              document.getElementById('reset-filters-btn').click();
            }
          });
        }
        return;
      }

      const activePathObj = state.activePathId ? READING_PATHS.find(p => p.id === state.activePathId) : null;
      const sortMode = state.catalogSort || 'chronological';

      // Bookstore-style flat sorted grid when sorting by Release Date or Title
      if (sortMode !== 'chronological') {
        const sortedBooks = sortBooksByCatalogMode(filtered);
        const sortLabels = isZh()
          ? { newest: '最新出版优先 (2026 → 1990)', oldest: '最早出版优先 (1990 → 2026)', title: '按书名排序' }
          : { newest: 'Newest Released (2026 → 1990)', oldest: 'Oldest Released (1990 → 2026)', title: 'Title A–Z' };
        const omniNote = activeOmniFilter ? ` · ${ui('Filtered to ', '仅显示合集：')}${escapeHtml(tOmniTitle(activeOmniFilter))}` : '';
        container.innerHTML = `
          <section id="sorted-catalog-section" class="ui-panel p-4 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--card-border)]">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <h2 class="text-base sm:text-lg font-bold text-[var(--foreground)]">${ui('Sorted Catalog', '排序书目视图')} · ${escapeHtml(sortLabels[sortMode] || sortMode)}</h2>
                  <span class="px-2 py-0.5 rounded-full text-xs font-mono tabular-nums bg-[var(--content)] text-[var(--muted-foreground)]">${sortedBooks.length}</span>
                </div>
                <p class="text-xs text-[var(--muted-foreground)]">
                  ${ui(`Browsing flat bookstore order${omniNote}. Connection lines are paused in non-chronological view.`, `当前为书店平铺排序视图${omniNote}。非编年排序模式下关联连线将暂停显示。`)}
                </p>
              </div>
              <button type="button" id="restore-chrono-sort-btn" class="ui-btn-secondary">
                ${ui('Back to In-Universe Timeline', '返回故事内编年时间线')}
              </button>
            </div>
            <div class="track-books-grid">
              ${sortedBooks.map(b => buildBookCardHtml(b, TRACK_MAP[b.track], activePathObj)).join('')}
            </div>
          </section>
        `;
        const restoreBtn = document.getElementById('restore-chrono-sort-btn');
        if (restoreBtn) {
          restoreBtn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            state.catalogSort = 'chronological';
            const sel = document.getElementById('catalog-sort-select');
            if (sel) sel.value = 'chronological';
            updateAllViews();
          });
        }
        container.querySelectorAll('[data-book-card]').forEach(card => {
          card.addEventListener('click', (ev) => {
            ev.stopPropagation();
            toggleBookSelection(card.dataset.bookCard);
          });
        });
        return;
      }

      const tracksToShow = activeOmniFilter
        ? TRACKS
        : (state.track === 'all' ? TRACKS : TRACKS.filter(t => t.id === state.track));
      const erasToShow = state.era === 'all' ? ERAS : ERAS.filter(e => e.id === state.era);

      const omniBannerHtml = activeOmniFilter ? `
        <div class="ui-panel px-4 py-3 flex flex-wrap items-center justify-between gap-2" style="border-color: var(--chart-6);">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${activeOmniFilter.status === 'New / Announced' ? 'var(--warning)' : 'var(--chart-6)'};"></span>
            <span class="font-semibold text-[var(--foreground)]">${ui('Omnibus Filter Active:', '当前合集筛选：')}</span>
            <span class="text-[var(--foreground)]">${escapeHtml(tOmniTitle(activeOmniFilter))}</span>
            <span class="text-[var(--muted-foreground)]">${isZh() ? `· 显示 ${filtered.length} 部收录作品（已隐藏非关联书目；保留纪元标题）` : `· Showing ${filtered.length} collected ${filtered.length === 1 ? 'work' : 'works'} (unrelated books hidden; Era sections kept)`}</span>
          </div>
          <button type="button" id="omni-show-all-btn" class="ui-btn-secondary">
            ${ui('Show all books', '显示全部书目')}
          </button>
        </div>
      ` : '';

      const sectionsHtml = tracksToShow.map(track => {
        const lTrack = tTrack(track);
        const trackBooks = filtered
          .filter(b => b.track === track.id || (!activeOmniFilter && state.track === track.id && b.secondaryTracks && b.secondaryTracks.includes(track.id)))
          .sort((a, b) => a.order - b.order);
        if (!trackBooks.length) return '';

        // Group chronologically by 30K Sub-Era when in 30K Prequel Era, otherwise by Era
        const eraGroups = (state.eraScope === '30k'
          ? (state.subEra30k && state.subEra30k !== 'all' ? THIRTY_K_SUB_ERAS.filter(s => s.id === state.subEra30k) : THIRTY_K_SUB_ERAS).map(se => {
              const booksInSub = trackBooks.filter(b => get30kSubEra(b) === se.id);
              if (!booksInSub.length) return '';
              const ts = tSubEra30k(se);
              return `
                <div class="era-milestone space-y-3" data-track-subera="${track.id}-${se.id}">
                  <span class="era-milestone-dot" style="background: var(--warning);"></span>
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap items-baseline gap-2.5">
                      <span class="text-[15px] font-mono font-bold" style="color: var(--warning);">${escapeHtml(ts.range)}</span>
                      <h3 class="text-[20px] font-extrabold text-[var(--foreground)]">${escapeHtml(ts.label)}</h3>
                      <span class="text-[14px] font-medium text-[var(--secondary-foreground)] hidden sm:inline">${escapeHtml(ts.desc)}</span>
                    </div>
                    <div class="flex items-center gap-2.5 shrink-0">
                      <span class="text-[15px] font-mono font-bold tabular-nums text-[var(--secondary-foreground)]">${isZh() ? `${booksInSub.length} 部` : `${booksInSub.length} ${booksInSub.length === 1 ? 'work' : 'works'}`}</span>
                      <button type="button" class="back-to-top-btn inline-flex items-center gap-1 px-3 py-1 rounded-full text-[14px] font-bold bg-[var(--content)] text-[var(--foreground)] hover:text-[var(--link)] border border-transparent hover:border-[var(--border)] cursor-pointer transition-colors">
                        ${ui('↑ Back to top', '↑ 返回顶部')}
                      </button>
                    </div>
                  </div>
                  <div class="track-books-grid">
                    ${booksInSub.map(b => buildBookCardHtml(b, track, activePathObj)).join('')}
                  </div>
                </div>
              `;
            }).filter(Boolean).join('')
          : erasToShow.map(era => {
          const lEra = tEra(era);
          const booksInEra = trackBooks.filter(b => b.era === era.id);
          if (!booksInEra.length) {
            if (!activeOmniFilter) return '';
            return `
              <div class="era-milestone py-1" data-track-era="${track.id}-${era.id}">
                <span class="era-milestone-dot" style="background: var(--card); border-color: var(--border);"></span>
                <div class="flex flex-wrap items-baseline justify-between gap-2 opacity-60">
                  <div class="flex flex-wrap items-baseline gap-2">
                    <span class="text-xs font-mono text-[var(--muted-foreground)]">${escapeHtml(lEra.range)}</span>
                    <h3 class="text-xs sm:text-sm font-medium text-[var(--muted-foreground)]">${escapeHtml(lEra.name)}</h3>
                  </div>
                  <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${ui('0 works', '0 部作品')}</span>
                </div>
              </div>
            `;
          }
          return `
            <div class="era-milestone space-y-3" data-track-era="${track.id}-${era.id}">
              <span class="era-milestone-dot" style="background: ${track.colorVar};"></span>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-baseline gap-2.5">
                  <span class="text-[16px] font-mono font-bold text-[var(--link)]">${escapeHtml(lEra.range)}</span>
                  <h3 class="text-[20px] font-extrabold text-[var(--foreground)]">${escapeHtml(lEra.name)}</h3>
                  <span class="text-[15px] font-medium text-[var(--secondary-foreground)] hidden sm:inline">${escapeHtml(lEra.subtitle)}</span>
                </div>
                <div class="flex items-center gap-2.5 shrink-0">
                  <span class="text-[15px] font-mono font-bold tabular-nums text-[var(--secondary-foreground)]">${isZh() ? `${booksInEra.length} 部` : `${booksInEra.length} ${booksInEra.length === 1 ? 'work' : 'works'}`}</span>
                  <button type="button" class="back-to-top-btn inline-flex items-center gap-1 px-3 py-1 rounded-full text-[14px] font-bold bg-[var(--content)] text-[var(--foreground)] hover:text-[var(--link)] border border-transparent hover:border-[var(--border)] cursor-pointer transition-colors">
                    ${ui('↑ Back to top', '↑ 返回顶部')}
                  </button>
                </div>
              </div>
              <div class="track-books-grid">
                ${booksInEra.map(b => buildBookCardHtml(b, track, activePathObj)).join('')}
              </div>
            </div>
          `;
        }).filter(Boolean).join(''));

        return `
          <section id="track-section-${track.id}" class="ui-panel p-4 sm:p-6 space-y-5" style="border-top: 4px solid ${track.colorVar};">
            <div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--card-border)]">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2.5">
                  <span class="w-3.5 h-3.5 rounded-full shrink-0" style="background: ${track.colorVar};"></span>
                  <h2 class="text-[24px] font-extrabold tracking-tight text-[var(--foreground)]">${escapeHtml(lTrack.name)}</h2>
                  <span class="px-2.5 py-0.5 rounded-full text-[16px] font-mono font-bold tabular-nums bg-[var(--content)] text-[var(--foreground)]">${trackBooks.length}</span>
                </div>
                <p class="text-[16px] font-medium text-[var(--secondary-foreground)] prose-measure">${escapeHtml(lTrack.desc)}</p>
              </div>
              <div class="flex flex-wrap items-center gap-2.5 shrink-0">
                <button type="button" data-track-guide="${escapeHtml(track.id)}" class="guide-link-btn">
                  ${ui('View in Reading Guide →', '查看阅读导览 →')}
                </button>
                <span class="text-[15px] text-[var(--secondary-foreground)] font-semibold">${ui('Chronological order ↓', '按时间先后排列 ↓')}</span>
              </div>
            </div>
            <div class="track-timeline ${activeOmniFilter ? 'space-y-4' : 'space-y-6'}">
              ${eraGroups}
            </div>
          </section>
        `;
      }).filter(Boolean).join('');

      container.innerHTML = omniBannerHtml + sectionsHtml;

      const showAllBtn = document.getElementById('omni-show-all-btn');
      if (showAllBtn) {
        showAllBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          closeDetailDrawer();
        });
      }

      container.querySelectorAll('.back-to-top-btn').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });

      container.querySelectorAll('[data-track-guide]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          navigateToGuideTarget(TRACK_TO_GUIDE_TARGET[btn.dataset.trackGuide]);
        });
      });

      container.querySelectorAll('[data-book-card]').forEach(card => {
        const bid = card.dataset.bookCard;
        card.addEventListener('mouseenter', () => {
          state.hoveredBookId = bid;
          applyHighlightClasses();
        });
        card.addEventListener('mouseleave', () => {
          if (state.hoveredBookId === bid) {
            state.hoveredBookId = null;
            applyHighlightClasses();
          }
        });
        card.addEventListener('click', (ev) => {
          ev.stopPropagation();
          toggleBookSelection(bid);
        });
      });

      // Keep SVG connectors aligned when scrolling horizontal shelves
      container.querySelectorAll('.track-books-grid').forEach(row => {
        row.addEventListener('scroll', () => {
          if (state.layoutMode === 'horizontal') scheduleDrawConnections();
        }, { passive: true });
      });
    }

    function buildBookCardHtml(b, currentTrack, activePathObj) {
      const fmt = getBookFormat(b);
      const isShort = fmt === 'Short Story';
      const isNovella = fmt === 'Novella';
      const isAnthology = fmt === 'Anthology';
      const modClass = isShort
        ? 'book-card--short'
        : (isNovella ? 'book-card--novella' : (isAnthology ? 'book-card--anthology' : 'book-card--novel'));
      const leftColor = isAnthology ? 'var(--link)' : currentTrack.colorVar;
      const cleanTitle = tBookTitle(b, true);
      const dispSeries = tBookSeries(b);
      const stepIdx = activePathObj ? activePathObj.books.indexOf(b.id) : -1;
      const isNumberedSeries = Boolean(b.series && /#\d+/.test(b.series));
      const omniCount = (BOOK_TO_OMNIS[b.id] || []).length;

      const badgeColor = isAnthology ? 'var(--link)' : currentTrack.colorVar;
      const badgeLabel = isShort ? ui('SHORT', '短篇') : (isNovella ? ui('NOV', '中篇') : (isAnthology ? ui('ANTH', '故事集') : `#${b.order}`));
      const writerLabel = b.author.includes(',') ? b.author.split(',')[0].trim() + '+' : b.author;
      const metaLeft = (!isShort && b.series && isNumberedSeries)
        ? `<span class="font-bold text-[var(--link)] truncate">${escapeHtml(dispSeries)}</span>`
        : `<span class="inline-flex items-center gap-1.5 font-mono font-bold tabular-nums shrink-0 text-[var(--foreground)]"><span class="w-2 h-2 rounded-full shrink-0" style="background: ${badgeColor};"></span>${escapeHtml(badgeLabel)}</span>`;

      const cardCues = getBookLoreCues(b);
      const topRightCue = stepIdx !== -1
        ? `<span class="inline-flex items-center justify-center min-w-[24px] h-6 px-2 rounded-full text-[14px] font-extrabold leading-none bg-[var(--primary)] text-[var(--primary-foreground)]">${stepIdx + 1}</span>`
        : (cardCues.isMajorShift
          ? `<span class="text-[14px] font-extrabold leading-none whitespace-nowrap" title="${ui('Tied to a Major Structural Shift', '关联重大宇宙剧变')}" style="color: var(--chart-6);">✦</span>`
          : (cardCues.isCrossFaction
            ? `<span class="text-[14px] font-extrabold leading-none whitespace-nowrap" title="${ui('Cross-Faction Link', '跨阵营联动')}" style="color: var(--chart-3);">⇄</span>`
            : (omniCount ? `<span class="w-2.5 h-2.5 rounded-full shrink-0" title="${ui('Collected in omnibus edition', '已收录于合集版本')}" style="background: var(--chart-6);"></span>` : '')));

      return `
        <button type="button" data-book-card="${escapeHtml(b.id)}" class="book-card ${modClass}" style="border-left: 5px solid ${leftColor};" aria-pressed="${state.drawerOpen && !state.pinnedOmniId && state.selectedId === b.id ? 'true' : 'false'}">
          <div class="flex items-center justify-between gap-2 w-full">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="px-2.5 py-0.5 rounded-full text-[15px] font-mono tabular-nums font-extrabold leading-tight" style="background: color-mix(in srgb, var(--primary) 22%, transparent); color: var(--link);" title="${ui('Release date', '出版年份')}">${escapeHtml(tPubYear(b.pubYear))}</span>
              ${renderEraBadgeHtml(b)}
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              ${topRightCue}
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-1.5 w-full min-w-0">
            ${renderLoreRoleBadgesHtml(b, { compact: true, max: 2 })}<div class="mt-1">${renderGwBadgeHtml(getBookGwStatus(b))}</div>
          </div>
          <div class="flex-1 flex flex-col justify-between gap-2.5 w-full min-w-0">
            <div class="space-y-1.5 min-w-0">
              <div class="${isShort ? 'text-[18px]' : 'text-[21px]'} font-extrabold text-[var(--foreground)] leading-tight line-clamp-3">${escapeHtml(cleanTitle)}</div>
              <div class="text-[16px] font-bold text-[var(--secondary-foreground)] leading-snug line-clamp-1">${escapeHtml(writerLabel)}</div>
            </div>
            <div class="flex items-center justify-between gap-2 text-[14px] font-semibold text-[var(--secondary-foreground)] pt-2 border-t border-[var(--card-border)] min-w-0">
              ${metaLeft}
              <span class="font-mono font-bold tabular-nums truncate">${escapeHtml(b.inUniverseDate)}</span>
            </div>
          </div>
        </button>
      `;
    }

    function applyHighlightClasses() {
      const statusPill = document.getElementById('omni-hover-status');
      const statusDot = document.getElementById('omni-status-dot');
      const clearBtn = document.getElementById('clear-focus-btn');
      const setStatusBar = (text, color, isActive) => {
        if (statusPill) {
          statusPill.textContent = text;
          statusPill.classList.toggle('text-[var(--foreground)]', isActive);
          statusPill.classList.toggle('font-semibold', isActive);
          statusPill.classList.toggle('text-[var(--muted-foreground)]', !isActive);
          statusPill.classList.toggle('font-medium', !isActive);
        }
        if (statusDot) statusDot.style.background = color;
      };
      const activeOmniId = state.hoveredOmniId || (!state.hoveredBookId ? state.pinnedOmniId : null);
      const activeBookId = !activeOmniId ? (state.hoveredBookId || (!state.activePathId ? state.focusedGraphId : null)) : null;
      const activeFactionGlowId = (!activeOmniId && !state.hoveredBookId && !state.activePathId && !state.focusedGraphId)
        ? ((state.drawerOpen && state.selectedFactionGuideId && FACTION_GUIDE_MAP[state.selectedFactionGuideId])
          ? state.selectedFactionGuideId
          : (state.activeFactionGuideId && FACTION_GUIDE_MAP[state.activeFactionGuideId] ? state.activeFactionGuideId : null))
        : null;

      const omniCards = document.querySelectorAll('[data-omni-card]');
      const bookCards = document.querySelectorAll('[data-book-card]');

      // Clear transient highlight classes first
      omniCards.forEach(el => {
        el.classList.remove('is-selected', 'is-dimmed');
        el.setAttribute('aria-pressed', 'false');
      });
      bookCards.forEach(el => {
        el.classList.remove('is-selected', 'is-related-omni', 'is-related-trace', 'is-related-upstream', 'is-related-parallel', 'is-edge-hover', 'is-dimmed', 'is-starter-glow', 'is-starter-glow-primary', 'is-path-required', 'is-path-context');
        el.style.removeProperty('--glow-color');
        el.style.removeProperty('--parallel-accent');
        el.removeAttribute('data-rel-badge');
        el.setAttribute('aria-pressed', 'false');
      });
      hideEdgeTooltip();

      const jumpStrip = document.getElementById('conn-jump-strip');
      const stickyBookId = (state.focusedGraphId && BOOK_MAP[state.focusedGraphId])
        ? state.focusedGraphId
        : (state.drawerOpen && !state.pinnedOmniId && state.selectedId && BOOK_MAP[state.selectedId] ? state.selectedId : null);
      if (jumpStrip) {
        if (stickyBookId) {
          const inSplit = getCrossEraEdgesForBook(stickyBookId, 'in');
          const outSplit = getCrossEraEdgesForBook(stickyBookId, 'out');
          const sIn = inSplit.visible;
          const sOut = outSplit.visible;
          const hIn = inSplit.hidden;
          const hOut = outSplit.hidden;
          const sOmnis = (BOOK_TO_OMNIS[stickyBookId] || []).filter(o => o.bookIds.some(bid => BOOK_MAP[bid] && bookMatchesEraScope(BOOK_MAP[bid], state.eraScope, true)));
          if (sIn.length || sOut.length || hIn.length || hOut.length || sOmnis.length) {
            const beforeChips = sIn.map(e => {
              const bk = BOOK_MAP[e.from];
              return bk ? `<button type="button" data-conn-jump="${escapeHtml(bk.id)}" class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--card)] text-[var(--foreground)] border cursor-pointer transition-colors" style="border-color: var(--warning);" title="${e.type === 'solid' ? ui('Direct prequel', '直接前作') : ui('Lore context', '背景铺垫')}"><span style="color: var(--warning);">←</span>${escapeHtml(tBookTitle(bk))}</button>` : '';
            }).join('') + renderCrossEraLinkPillsHtml(hIn, 'in');
            const nextChips = sOut.map(e => {
              const bk = BOOK_MAP[e.to];
              return bk ? `<button type="button" data-conn-jump="${escapeHtml(bk.id)}" class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--card)] text-[var(--foreground)] border border-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] cursor-pointer transition-colors" title="${e.type === 'solid' ? ui('Direct sequel', '直接续作') : ui('Lore consequence', '后续影响')}">${escapeHtml(tBookTitle(bk))} →</button>` : '';
            }).join('') + renderCrossEraLinkPillsHtml(hOut, 'out');
            const omniChips = sOmnis.map(o =>
              `<button type="button" data-conn-omni="${escapeHtml(o.id)}" class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--card)] text-[var(--foreground)] border cursor-pointer transition-colors" style="border-color: var(--chart-6);">${escapeHtml(tOmniTitle(o))}</button>`
            ).join('');
            const hasBefore = Boolean(sIn.length || hIn.length);
            const hasNext = Boolean(sOut.length || hOut.length);
            const nextKey = `${stickyBookId}:${state.lang}:${state.eraScope}`;
            jumpStrip.classList.remove('hidden');
            if (jumpStrip.dataset.bookKey !== nextKey) {
              jumpStrip.dataset.bookKey = nextKey;
              jumpStrip.innerHTML = `
                ${hasBefore ? `<span class="text-xs font-semibold shrink-0" style="color: var(--warning);">${ui('Before:', '前置：')}</span>${beforeChips}` : ''}
                ${hasBefore && (hasNext || omniChips) ? `<span class="ui-divider-v mx-1 shrink-0"></span>` : ''}
                ${hasNext ? `<span class="text-xs font-semibold text-[var(--link)] shrink-0">${ui('Up next:', '后续：')}</span>${nextChips}` : ''}
                ${hasNext && omniChips ? `<span class="ui-divider-v mx-1 shrink-0"></span>` : ''}
                ${omniChips ? `<span class="text-xs font-semibold shrink-0" style="color: var(--chart-6);">${ui('Omnibus:', '合集：')}</span>${omniChips}` : ''}
              `;
              jumpStrip.querySelectorAll('[data-cross-era-jump-book]').forEach(btn => {
                btn.addEventListener('click', (ev) => {
                  ev.stopPropagation();
                  jumpToCrossEraBook(btn.getAttribute('data-cross-era-jump-book'), btn.getAttribute('data-cross-era-jump-scope'));
                });
              });
              jumpStrip.querySelectorAll('[data-conn-jump]').forEach(btn => {
                btn.addEventListener('click', (ev) => {
                  ev.stopPropagation();
                  const bid = btn.dataset.connJump;
                  const expanded = ensureBookVisibleForJump(bid);
                  if (expanded) {
                    updateAllViews();
                    pushAppUrl({ tab: state.activeTab, book: bid, scope: 'all' });
                  }
                  toggleBookSelection(bid);
                  requestAnimationFrame(() => scrollToBookInGraph(bid));
                });
              });
              jumpStrip.querySelectorAll('[data-conn-omni]').forEach(btn => {
                btn.addEventListener('click', (ev) => {
                  ev.stopPropagation();
                  const oid = btn.dataset.connOmni;
                  ensureOmniVisibleForJump(oid);
                  toggleOmniSelection(oid);
                  updateStats();
                  requestAnimationFrame(() => scrollToOmniInGraph(oid));
                });
              });
            }
          } else {
            jumpStrip.classList.add('hidden');
            jumpStrip.innerHTML = '';
            delete jumpStrip.dataset.bookKey;
          }
        } else {
          jumpStrip.classList.add('hidden');
          jumpStrip.innerHTML = '';
          delete jumpStrip.dataset.bookKey;
        }
      }

      const activeSlice = (!state.hoveredOmniId && !state.hoveredBookId) ? getActivePathSlice() : null;
      if (activeSlice && activeSlice.targetBook) {
        const reqSet = new Set(activeSlice.required);
        const ctxSet = new Set(activeSlice.context);
        omniCards.forEach(el => el.classList.add('is-dimmed'));
        bookCards.forEach(el => {
          const bid = el.dataset.bookCard;
          if (bid === activeSlice.targetId) {
            el.classList.add('is-selected');
            el.setAttribute('aria-pressed', 'true');
          } else if (reqSet.has(bid)) {
            el.classList.add('is-path-required');
          } else if (ctxSet.has(bid)) {
            el.classList.add('is-path-context');
          } else {
            el.classList.add('is-dimmed');
          }
        });
        setStatusBar(
          isZh()
            ? `前置路线：${tBookTitle(activeSlice.targetBook)} · 必读 ${activeSlice.required.length} · 选读背景 ${activeSlice.context.length}`
            : `Path to ${tBookTitle(activeSlice.targetBook)} · ${activeSlice.required.length} required · ${activeSlice.context.length} context`,
          'var(--primary)',
          true
        );
      } else if (activeOmniId && OMNI_MAP[activeOmniId]) {
        const omni = OMNI_MAP[activeOmniId];
        const related = new Set(omni.bookIds);
        omniCards.forEach(el => {
          const id = el.dataset.omniCard;
          if (id === activeOmniId) {
            el.classList.add('is-selected');
            if (state.drawerOpen && state.pinnedOmniId === id) el.setAttribute('aria-pressed', 'true');
          } else {
            el.classList.add('is-dimmed');
          }
        });
        bookCards.forEach(el => {
          if (related.has(el.dataset.bookCard)) el.classList.add('is-related-omni');
          else el.classList.add('is-dimmed');
        });
        setStatusBar(
          `${state.hoveredOmniId ? ui('Previewing', '预览合集') : ui('Selected', '已选中')}: ${tOmniTitle(omni)} (${isZh() ? `${omni.bookIds.length} 部` : `${omni.bookIds.length} ${omni.bookIds.length === 1 ? 'work' : 'works'}`})`,
          omni.status === 'New / Announced' ? 'var(--warning)' : 'var(--chart-6)',
          true
        );
      } else if (activeFactionGlowId) {
        const fg = FACTION_GUIDE_MAP[activeFactionGlowId];
        const fgBooks = getFactionGuideBooks(fg);
        const allSet = new Set(fgBooks.map(b => b.id));
        const coreSet = new Set([fg.startId, ...(fg.coreArc || [])].filter(Boolean));
        const omniSet = new Set(fg.omniIds || []);
        const glowColor = fg.color || 'var(--primary)';

        omniCards.forEach(el => {
          const oid = el.dataset.omniCard;
          if (state.showOmniLinks && omniSet.has(oid)) el.classList.add('is-selected');
          else el.classList.add('is-dimmed');
        });
        bookCards.forEach(el => {
          const bid = el.dataset.bookCard;
          if (allSet.has(bid)) {
            el.style.setProperty('--glow-color', glowColor);
            el.classList.add('is-starter-glow');
            if (coreSet.has(bid)) el.classList.add('is-starter-glow-primary');
            if (bid === fg.startId) el.setAttribute('aria-pressed', 'true');
          } else {
            el.classList.add('is-dimmed');
          }
        });
        const tf = tFactionGuide(fg);
        setStatusBar(
          isZh()
            ? `高亮：${tf.name} · 核心 ${coreSet.size} / 共 ${allSet.size} 部`
            : `Glowing: ${tf.name} · ${coreSet.size} core · ${allSet.size} ${allSet.size === 1 ? 'work' : 'works'}`,
          glowColor,
          true
        );
      } else if (state.activePathId === 'm42-core-spine' && !state.hoveredBookId) {
        const spineSet = new Set(M42_CORE_SPINE.map(s => s.bookId));
        const showPar = Boolean(state.showParallelTracks);
        bookCards.forEach(el => {
          const bid = el.dataset.bookCard;
          const pInfo = PARALLEL_ENTRY_MAP[bid];
          if (state.drawerOpen && state.selectedId === bid) {
            el.classList.add('is-selected');
            el.setAttribute('aria-pressed', 'true');
          } else if (spineSet.has(bid)) {
            el.classList.add('is-related-trace');
          } else if (showPar && pInfo) {
            el.style.setProperty('--parallel-accent', pInfo.track.accent);
            el.classList.add('is-related-parallel');
          } else {
            el.classList.add('is-dimmed');
          }
        });
        setStatusBar(
          showPar
            ? ui('M42 Core Spine (8 books) + Parallel Tracks (16 side-reads)', 'M42 核心主线（8 部）+ 并行支线（16 部）')
            : ui('M42 Core Spine (8 books · Core Spine Only)', 'M42 核心主线（8 部 · 仅核心主线）'),
          'var(--primary)',
          true
        );
      } else if (state.activePathId && !state.hoveredBookId) {
        const pathObj = READING_PATHS.find(p => p.id === state.activePathId);
        const pathSet = new Set(pathObj ? pathObj.books : []);
        bookCards.forEach(el => {
          const bid = el.dataset.bookCard;
          if (state.drawerOpen && state.selectedId === bid) {
            el.classList.add('is-selected');
            el.setAttribute('aria-pressed', 'true');
          } else if (pathSet.has(bid)) {
            el.classList.add('is-related-trace');
          } else {
            el.classList.add('is-dimmed');
          }
        });
        setStatusBar(
          `${ui('Reading Path', '当前阅读路线')}: ${pathObj ? tPath(pathObj).name : ui('Active', '已启用')}`,
          'var(--primary)',
          true
        );
      } else if (activeBookId && BOOK_MAP[activeBookId]) {
        const directIn = (ADJ_IN[activeBookId] || []).filter(e => bookMatchesEraScope(BOOK_MAP[e.from], state.eraScope, true));
        const directOut = (ADJ_OUT[activeBookId] || []).filter(e => bookMatchesEraScope(BOOK_MAP[e.to], state.eraScope, true));
        const upstreamIds = new Set(directIn.map(e => e.from));
        const downstreamIds = new Set(directOut.map(e => e.to));
        const parentOmniIds = new Set((BOOK_TO_OMNIS[activeBookId] || []).map(o => o.id));
        const isSelectedFocus = Boolean(state.drawerOpen && !state.pinnedOmniId && state.selectedId === activeBookId);

        omniCards.forEach(el => {
          const oid = el.dataset.omniCard;
          if (state.showOmniLinks && parentOmniIds.has(oid)) el.classList.add('is-selected');
          else el.classList.add('is-dimmed');
        });
        bookCards.forEach(el => {
          const bid = el.dataset.bookCard;
          if (bid === activeBookId) {
            el.classList.add(isSelectedFocus ? 'is-selected' : 'is-edge-hover');
            if (isSelectedFocus) el.setAttribute('aria-pressed', 'true');
            if (isSelectedFocus && state.activeVibeGlowId === bid) {
              const vibeObj = STARTER_VIBES.find(v => v.id === bid);
              el.style.setProperty('--glow-color', (vibeObj && vibeObj.color) || 'var(--primary)');
              el.classList.add('is-starter-glow', 'is-starter-glow-primary');
            }
          } else if (upstreamIds.has(bid)) {
            el.classList.add('is-related-upstream');
            el.setAttribute('data-rel-badge', ui('← BEFORE', '← 前置'));
          } else if (downstreamIds.has(bid)) {
            el.classList.add('is-related-trace');
            el.setAttribute('data-rel-badge', ui('NEXT →', '后续 →'));
          } else if (PARALLEL_ENTRY_MAP[activeBookId] && PARALLEL_ENTRY_MAP[activeBookId].entry.anchorBookId === bid) {
            el.style.setProperty('--parallel-accent', PARALLEL_ENTRY_MAP[activeBookId].track.accent);
            el.classList.add('is-related-parallel');
          } else if (state.showParallelTracks && PARALLEL_BY_ANCHOR[activeBookId] && PARALLEL_BY_ANCHOR[activeBookId].some(x => x.entry.bookId === bid)) {
            const mp = PARALLEL_ENTRY_MAP[bid];
            if (mp) el.style.setProperty('--parallel-accent', mp.track.accent);
            el.classList.add('is-related-parallel');
          } else {
            el.classList.add('is-dimmed');
          }
        });

        const selBook = BOOK_MAP[activeBookId];
        const omniCnt = parentOmniIds.size;
        const isPreview = Boolean(state.hoveredBookId && state.hoveredBookId !== state.selectedId);
        setStatusBar(
          `${isPreview ? ui('Previewing', '预览') : ui('Selected', '已选中')}: ${tBookTitle(selBook)} · ${directIn.length} ${ui('before', '前置')} · ${directOut.length} ${ui('next', '后续')}${omniCnt ? ` · ${omniCnt} ${ui('omni', '合集')}` : ''}`,
          isPreview ? 'var(--warning)' : 'var(--primary)',
          true
        );
      } else {
        if (state.drawerOpen && state.selectedId) {
          bookCards.forEach(el => {
            if (el.dataset.bookCard === state.selectedId) {
              el.classList.add('is-selected');
              el.setAttribute('aria-pressed', 'true');
            }
          });
        }
        setStatusBar(
          ui('Ready · Hover or click any card to preview Sequel, Lore & Omnibus links', '就绪 · 悬停或点击任意卡片即可预览续作、背景及合集关联'),
          'var(--muted-foreground)',
          false
        );
      }

      if (clearBtn) {
        const canClear = Boolean(state.focusedGraphId || state.pinnedOmniId || state.activePathId || activeFactionGlowId || state.activeVibeGlowId);
        clearBtn.classList.toggle('invisible', !canClear);
        clearBtn.classList.toggle('pointer-events-none', !canClear);
        clearBtn.setAttribute('aria-hidden', String(!canClear));
      }

      scheduleDrawConnections();
    }

    let connRafId = null;
    function scheduleDrawConnections() {
      if (connRafId) cancelAnimationFrame(connRafId);
      connRafId = requestAnimationFrame(() => {
        connRafId = null;
        drawConnections();
      });
    }

    function connSvgEl(tag, attrs = {}) {
      const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      return el;
    }

    function buildCurvePath(r1, r2, sameTrack, fanIdx, fanTotal) {
      const idx = typeof fanIdx === 'number' ? fanIdx : 0;
      const total = typeof fanTotal === 'number' ? fanTotal : 1;
      const spread = total > 1 ? (idx - (total - 1) / 2) : 0;
      const maxX1 = Math.max(0, (r1.right - r1.left) * 0.34);
      const maxX2 = Math.max(0, (r2.right - r2.left) * 0.34);
      const offX1 = Math.max(-maxX1, Math.min(maxX1, spread * 26));
      const offX2 = Math.max(-maxX2, Math.min(maxX2, spread * 20));
      const lane = idx * 18;

      const cx1 = (r1.left + r1.right) / 2 + offX1;
      const cy1 = (r1.top + r1.bottom) / 2 + Math.max(-20, Math.min(20, spread * 14));
      const cx2 = (r2.left + r2.right) / 2 + offX2;
      const cy2 = (r2.top + r2.bottom) / 2 + Math.max(-20, Math.min(20, spread * 14));

      // Same horizontal row
      if (Math.abs(((r1.top + r1.bottom) / 2) - ((r2.top + r2.bottom) / 2)) < 48) {
        if (r2.left >= r1.right - 2 && r2.left - r1.right < 90) {
          return `M ${r1.right} ${cy1} L ${r2.left} ${cy2}`;
        }
        if (r1.left >= r2.right - 2 && r1.left - r2.right < 90) {
          return `M ${r1.left} ${cy1} L ${r2.right} ${cy2}`;
        }
        // Gentle elevated arc above the row with distinct lane height so parallel links never collide
        const archY = Math.min(r1.top, r2.top) - (sameTrack ? 26 : 36) - lane;
        return `M ${cx1} ${r1.top} C ${cx1} ${archY}, ${cx2} ${archY}, ${cx2} ${r2.top}`;
      }

      // Forward / downward vertical flow (fanned anchors + staggered Bézier bulge)
      if (r2.top >= r1.bottom - 4) {
        const dy = Math.max(32, Math.min(165, (r2.top - r1.bottom) * 0.5)) + lane * 0.7;
        return `M ${cx1} ${r1.bottom} C ${cx1} ${r1.bottom + dy}, ${cx2} ${r2.top - dy}, ${cx2} ${r2.top}`;
      }

      // Reverse / upward flow
      const dy = Math.max(32, Math.min(165, (r1.top - r2.bottom) * 0.5)) + lane * 0.7;
      return `M ${cx1} ${r1.top} C ${cx1} ${r1.top - dy}, ${cx2} ${r2.bottom + dy}, ${cx2} ${r2.bottom}`;
    }

    function appendAnimatedEdge(group, d, color, sw, markerId, delayMs) {
      const halo = connSvgEl('path', {
        d, stroke: color, 'stroke-width': String(sw + 3.2),
        class: 'conn-halo', style: `animation-delay: ${delayMs}ms;`
      });
      const line = connSvgEl('path', {
        d, stroke: color, 'stroke-width': String(sw),
        class: 'conn-flow', 'marker-end': markerId,
        style: `animation-delay: ${delayMs}ms, ${delayMs}ms;`
      });
      group.appendChild(halo);
      group.appendChild(line);
      return line;
    }

    function showEdgeTooltip(kindLabel, kindColor, text, hint, ev) {
      const tt = document.getElementById('edge-tooltip');
      if (!tt) return;
      const kindEl = document.getElementById('edge-tt-kind');
      const labelEl = document.getElementById('edge-tt-label');
      const hintEl = document.getElementById('edge-tt-hint');
      if (kindEl) {
        kindEl.textContent = kindLabel;
        kindEl.style.color = kindColor;
      }
      if (labelEl) labelEl.textContent = text;
      if (hintEl) hintEl.textContent = hint || ui('Click line to jump', '点击连线即可跳转');
      tt.classList.remove('hidden');
      moveEdgeTooltip(ev);
    }

    function moveEdgeTooltip(ev) {
      const tt = document.getElementById('edge-tooltip');
      if (!tt || tt.classList.contains('hidden')) return;
      const pad = 14;
      let left = ev.clientX + pad;
      let top = ev.clientY - 16;
      if (left + 310 > window.innerWidth) left = ev.clientX - 310;
      if (top + 88 > window.innerHeight) top = ev.clientY - 92;
      tt.style.left = Math.max(8, left) + 'px';
      tt.style.top = Math.max(8, top) + 'px';
    }

    function hideEdgeTooltip() {
      const tt = document.getElementById('edge-tooltip');
      if (tt) tt.classList.add('hidden');
    }

    function attachEdgeInteractions(group, d, visPath, baseSw, baseOpacity, fromId, toId, kindLabel, kindColor, isOmniArc) {
      const hit = connSvgEl('path', { d, class: 'conn-hit-path' });
      const bFrom = isOmniArc ? OMNI_MAP[fromId] : BOOK_MAP[fromId];
      const bTo = BOOK_MAP[toId];
      if (!bFrom || !bTo) return;
      const label = `${isOmniArc ? tOmniTitle(bFrom) : tBookTitle(bFrom)} → ${tBookTitle(bTo)}`;
      const jumpTarget = isOmniArc
        ? toId
        : (state.focusedGraphId === fromId ? toId : (state.focusedGraphId === toId ? fromId : toId));

      hit.addEventListener('mouseenter', (ev) => {
        visPath.setAttribute('stroke-width', String(baseSw + 1.6));
        visPath.setAttribute('opacity', '1');
        if (!isOmniArc) {
          const el1 = document.querySelector(`[data-book-card="${fromId}"]`);
          const el2 = document.querySelector(`[data-book-card="${toId}"]`);
          if (el1) el1.classList.add('is-edge-hover');
          if (el2) el2.classList.add('is-edge-hover');
        } else {
          const el2 = document.querySelector(`[data-book-card="${toId}"]`);
          if (el2) el2.classList.add('is-edge-hover');
        }
        const targetBook = BOOK_MAP[jumpTarget];
        showEdgeTooltip(kindLabel, kindColor, label, targetBook ? ui(`Click to jump to ${targetBook.title}`, `点击跳转至《${tBookTitle(targetBook)}》`) : ui('Click to jump', '点击跳转'), ev);
      });
      hit.addEventListener('mousemove', (ev) => moveEdgeTooltip(ev));
      hit.addEventListener('mouseleave', () => {
        visPath.setAttribute('stroke-width', String(baseSw));
        visPath.setAttribute('opacity', String(baseOpacity));
        document.querySelectorAll('.is-edge-hover').forEach(el => el.classList.remove('is-edge-hover'));
        hideEdgeTooltip();
      });
      hit.addEventListener('click', (ev) => {
        ev.stopPropagation();
        hideEdgeTooltip();
        document.querySelectorAll('.is-edge-hover').forEach(el => el.classList.remove('is-edge-hover'));
        if (isOmniArc) {
          scrollToBookInGraph(jumpTarget);
        } else {
          ensureBookVisibleForJump(jumpTarget);
          state.selectedId = jumpTarget;
          state.focusedGraphId = jumpTarget;
          state.pinnedOmniId = null;
          state.activePathId = null;
          openDetailDrawer();
          updateAllViews();
          requestAnimationFrame(() => scrollToBookInGraph(jumpTarget));
        }
      });
      group.appendChild(hit);
    }

    function drawConnections() {
      if (state.layoutMode === 'horizontal') {
        drawHorizontalEdges();
        return;
      }
      const svg = document.getElementById('connections-svg');
      const stage = document.getElementById('graph-conn-stage');
      if (!svg || !stage || state.activeTab !== 'graph') return;

      svg.innerHTML = '';
      if (!state.showConnections) return;
      if (state.catalogSort && state.catalogSort !== 'chronological') return;

      const stageRect = stage.getBoundingClientRect();
      const w = stage.clientWidth;
      const h = stage.scrollHeight;
      if (!w || !h) return;
      const scale = stage.offsetWidth ? (stageRect.width / stage.offsetWidth) : 1;

      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.setAttribute('width', String(w));
      svg.setAttribute('height', String(h));

      // Arrowhead markers
      const defs = connSvgEl('defs');
      const addMarker = (id, color) => {
        const m = connSvgEl('marker', {
          id, viewBox: '0 0 10 10', refX: '8.5', refY: '5',
          markerWidth: '5.5', markerHeight: '5.5', orient: 'auto-start-reverse'
        });
        m.appendChild(connSvgEl('path', { d: 'M 0 1.5 L 10 5 L 0 8.5 z', fill: color }));
        defs.appendChild(m);
      };
      addMarker('conn-solid', 'var(--foreground)');
      addMarker('conn-dashed', 'var(--muted-foreground)');
      addMarker('conn-active', 'var(--primary)');
      addMarker('conn-upstream', 'var(--warning)');
      addMarker('conn-omni', 'var(--chart-6)');
      addMarker('conn-parallel', 'var(--muted-foreground)');
      svg.appendChild(defs);

      const relRect = (el) => {
        const r = el.getBoundingClientRect();
        return {
          left: (r.left - stageRect.left) / scale,
          right: (r.right - stageRect.left) / scale,
          top: (r.top - stageRect.top) / scale,
          bottom: (r.bottom - stageRect.top) / scale
        };
      };

      // Cache visible book card rects (prefer primary track card; skip cards scrolled out of view in horizontal shelves)
      const isHoriz = state.activeTab === 'graph' && state.layoutMode === 'horizontal';
      const bookRects = {};
      stage.querySelectorAll('[data-book-card]').forEach(el => {
        const id = el.dataset.bookCard;
        if (bookRects[id]) return;
        const r = el.getBoundingClientRect();
        if (isHoriz) {
          const row = el.closest('.track-books-grid');
          if (row) {
            const rr = row.getBoundingClientRect();
            if (r.right < rr.left + 8 || r.left > rr.right - 8) return;
          }
        }
        bookRects[id] = {
          left: (r.left - stageRect.left) / scale,
          right: (r.right - stageRect.left) / scale,
          top: (r.top - stageRect.top) / scale,
          bottom: (r.bottom - stageRect.top) / scale
        };
      });

      const activeOmniId = state.hoveredOmniId || (!state.hoveredBookId ? state.pinnedOmniId : null);
      const activeBookId = !activeOmniId ? (state.hoveredBookId || (!state.activePathId ? state.focusedGraphId : null)) : null;
      const activeSlice = (!state.hoveredOmniId && !state.hoveredBookId) ? getActivePathSlice() : null;

      // Only draw links when hovering or selecting a card (or viewing an active Reading Path / Prerequisite Slice)
      if (!activeSlice && !activeOmniId && !activeBookId && !state.activePathId) return;

      const activeGroup = connSvgEl('g');
      let staggerIdx = 0;

      if (activeSlice && activeSlice.targetBook) {
        const edgeKeySet = new Set(activeSlice.activeEdgeKeys || []);
        const sliceEdges = EDGES.filter(e => edgeKeySet.has(e.from + '->' + e.to) && bookRects[e.from] && bookRects[e.to]);
        sliceEdges.forEach((e, idx) => {
          const r1 = bookRects[e.from];
          const r2 = bookRects[e.to];
          const b1 = BOOK_MAP[e.from];
          const b2 = BOOK_MAP[e.to];
          const isHard = e.weight === 'hard_prereq';
          const color = isHard ? 'var(--primary)' : 'var(--warning)';
          const marker = isHard ? 'url(#conn-active)' : 'url(#conn-upstream)';
          const sw = isHard ? 2.9 : 2.1;
          const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, sliceEdges.length);
          const p = appendAnimatedEdge(activeGroup, d, color, sw, marker, staggerIdx++ * 45);
          if (!isHard) p.setAttribute('stroke-dasharray', '6 4');
          attachEdgeInteractions(activeGroup, d, p, sw, 0.95, e.from, e.to, isHard ? ui('Required prerequisite', '必读前置') : ui('Optional context', '选读背景'), color, false);
        });
      } else if (activeOmniId && OMNI_MAP[activeOmniId]) {
        const omniObj = OMNI_MAP[activeOmniId];
        const oSet = new Set(omniObj.bookIds);

        // Internal sequel & lore links among the omnibus's collected works
        const intraEdges = EDGES.filter(e =>
          oSet.has(e.from) && oSet.has(e.to) && bookRects[e.from] && bookRects[e.to] &&
          !(e.type === 'solid' && !state.showSequel) && !(e.type === 'dashed' && !state.showLore)
        );
        intraEdges.forEach((e, idx) => {
          const r1 = bookRects[e.from];
          const r2 = bookRects[e.to];
          const b1 = BOOK_MAP[e.from];
          const b2 = BOOK_MAP[e.to];
          const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, intraEdges.length);
          const p = appendAnimatedEdge(activeGroup, d, 'var(--chart-6)', 2.4, 'url(#conn-omni)', staggerIdx++ * 45);
          attachEdgeInteractions(activeGroup, d, p, 2.4, 0.94, e.from, e.to, e.type === 'solid' ? ui('Omnibus · Sequel', '合集 · 正传续作') : ui('Omnibus · Lore link', '合集 · 背景关联'), 'var(--chart-6)', false);
        });

        // Fanned violet arcs from the omnibus card to each collected book
        if (state.showOmniLinks) {
          const oCard = stage.querySelector(`[data-omni-card="${activeOmniId}"]`);
          if (oCard) {
            const ro = relRect(oCard);
            const targets = omniObj.bookIds.filter(bid => bookRects[bid]);
            const omniW = ro.right - ro.left;
            const spreadStep = targets.length > 1 ? Math.min(28, Math.max(12, (omniW - 44) / (targets.length - 1))) : 0;
            targets.forEach((bid, idx) => {
              const rb = bookRects[bid];
              const ox = (ro.left + ro.right) / 2 + (idx - (targets.length - 1) / 2) * spreadStep;
              const oy = ro.bottom;
              const bx = (rb.left + rb.right) / 2;
              const by = rb.top;
              const dy = Math.max(44, Math.min(220, (by - oy) * 0.42)) + idx * 18;
              const d = `M ${ox} ${oy} C ${ox} ${oy + dy}, ${bx} ${by - dy}, ${bx} ${by}`;
              const p = appendAnimatedEdge(activeGroup, d, 'var(--chart-6)', 2.2, 'url(#conn-omni)', staggerIdx++ * 45);
              attachEdgeInteractions(activeGroup, d, p, 2.2, 0.94, activeOmniId, bid, ui(`Included in ${omniObj.title}`, `收录于合集《${tOmniTitle(omniObj)}》`), 'var(--chart-6)', true);
            });
          }
        }
      } else if (state.activePathId === 'm42-core-spine' && !activeBookId) {
        const spineSteps = [];
        for (let i = 0; i < M42_CORE_SPINE.length - 1; i++) {
          const f = M42_CORE_SPINE[i].bookId;
          const t = M42_CORE_SPINE[i + 1].bookId;
          if (bookRects[f] && bookRects[t]) spineSteps.push({ from: f, to: t });
        }
        spineSteps.forEach((e, idx) => {
          const r1 = bookRects[e.from], r2 = bookRects[e.to];
          const b1 = BOOK_MAP[e.from], b2 = BOOK_MAP[e.to];
          const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, spineSteps.length);
          const p = appendAnimatedEdge(activeGroup, d, 'var(--primary)', 3.0, 'url(#conn-active)', staggerIdx++ * 45);
          attachEdgeInteractions(activeGroup, d, p, 3.0, 0.95, e.from, e.to, ui('M42 Core Spine', 'M42 核心主线'), 'var(--primary)', false);
        });
        if (state.showParallelTracks) {
          const parEdges = [];
          PARALLEL_TRACKS.forEach(tr => {
            tr.entries.forEach(en => {
              if (bookRects[en.anchorBookId] && bookRects[en.bookId]) parEdges.push({ tr, en });
            });
          });
          parEdges.forEach(({ tr, en }, idx) => {
            const r1 = bookRects[en.anchorBookId], r2 = bookRects[en.bookId];
            const b1 = BOOK_MAP[en.anchorBookId], b2 = BOOK_MAP[en.bookId];
            const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, parEdges.length);
            const p = appendAnimatedEdge(activeGroup, d, tr.accent, 1.8, 'url(#conn-parallel)', staggerIdx++ * 28);
            p.setAttribute('stroke-dasharray', '5 4');
            p.setAttribute('opacity', '0.78');
            attachEdgeInteractions(activeGroup, d, p, 1.8, 0.78, en.anchorBookId, en.bookId, `${ui('Parallel Track', '并行支线')} · ${isZh() ? tr.zhShortLabel : tr.shortLabel}`, tr.accent, false);
          });
        }
      } else if (state.activePathId && !activeBookId) {
        const pObj = READING_PATHS.find(p => p.id === state.activePathId);
        if (pObj) {
          const steps = [];
          for (let i = 0; i < pObj.books.length - 1; i++) {
            const f = pObj.books[i];
            const t = pObj.books[i + 1];
            if (bookRects[f] && bookRects[t]) steps.push({ from: f, to: t });
          }
          steps.forEach((e, idx) => {
            const r1 = bookRects[e.from];
            const r2 = bookRects[e.to];
            const b1 = BOOK_MAP[e.from];
            const b2 = BOOK_MAP[e.to];
            const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, steps.length);
            const p = appendAnimatedEdge(activeGroup, d, 'var(--primary)', 2.8, 'url(#conn-active)', staggerIdx++ * 55);
            attachEdgeInteractions(activeGroup, d, p, 2.8, 0.94, e.from, e.to, ui('Reading Path Step', '阅读路线指引'), 'var(--primary)', false);
          });
        }
      } else if (activeBookId && BOOK_MAP[activeBookId]) {
        // Direct 1-hop incoming (amber) & outgoing (blue) links + parent Omnibus link(s) (violet)
        const inEdges = (ADJ_IN[activeBookId] || []).filter(e =>
          bookRects[e.from] && bookRects[e.to] &&
          !(e.type === 'solid' && !state.showSequel) && !(e.type === 'dashed' && !state.showLore)
        );
        const outEdges = (ADJ_OUT[activeBookId] || []).filter(e =>
          bookRects[e.from] && bookRects[e.to] &&
          !(e.type === 'solid' && !state.showSequel) && !(e.type === 'dashed' && !state.showLore)
        );
        const drawnPairs = new Set();

        inEdges.forEach((e, idx) => {
          drawnPairs.add(e.from + '->' + e.to);
          const r1 = bookRects[e.from];
          const r2 = bookRects[e.to];
          const b1 = BOOK_MAP[e.from];
          const b2 = BOOK_MAP[e.to];
          const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, inEdges.length);
          const sw = e.type === 'solid' ? 2.8 : 2.1;
          const lbl = e.type === 'solid' ? ui('Before · Direct prequel', '前置 · 直接前作') : ui('Before · Lore context', '前置 · 背景铺垫');
          const p = appendAnimatedEdge(activeGroup, d, 'var(--warning)', sw, 'url(#conn-upstream)', staggerIdx++ * 50);
          if (e.type !== 'solid') { p.setAttribute('stroke-dasharray', '6 4'); p.setAttribute('opacity', '0.82'); }
          attachEdgeInteractions(activeGroup, d, p, sw, e.type === 'solid' ? 0.94 : 0.82, e.from, e.to, lbl, 'var(--warning)', false);
        });

        outEdges.forEach((e, idx) => {
          drawnPairs.add(e.from + '->' + e.to);
          const r1 = bookRects[e.from];
          const r2 = bookRects[e.to];
          const b1 = BOOK_MAP[e.from];
          const b2 = BOOK_MAP[e.to];
          const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, outEdges.length);
          const sw = e.type === 'solid' ? 2.8 : 2.1;
          const lbl = e.type === 'solid' ? ui('Next · Direct sequel', '后续 · 直接续作') : ui('Next · Lore consequence', '后续 · 背景延展');
          const p = appendAnimatedEdge(activeGroup, d, 'var(--primary)', sw, 'url(#conn-active)', staggerIdx++ * 50);
          if (e.type !== 'solid') { p.setAttribute('stroke-dasharray', '6 4'); p.setAttribute('opacity', '0.82'); }
          attachEdgeInteractions(activeGroup, d, p, sw, e.type === 'solid' ? 0.94 : 0.82, e.from, e.to, lbl, 'var(--primary)', false);
        });

        const parInfo = PARALLEL_ENTRY_MAP[activeBookId];
        if (parInfo && bookRects[parInfo.entry.anchorBookId] && bookRects[activeBookId] && !drawnPairs.has(parInfo.entry.anchorBookId + '->' + activeBookId)) {
          const r1 = bookRects[parInfo.entry.anchorBookId], r2 = bookRects[activeBookId];
          const b1 = BOOK_MAP[parInfo.entry.anchorBookId], b2 = BOOK_MAP[activeBookId];
          const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), 0, 1);
          const p = appendAnimatedEdge(activeGroup, d, parInfo.track.accent, 1.9, 'url(#conn-parallel)', staggerIdx++ * 40);
          p.setAttribute('stroke-dasharray', '5 4');
          p.setAttribute('opacity', '0.82');
          attachEdgeInteractions(activeGroup, d, p, 1.9, 0.82, parInfo.entry.anchorBookId, activeBookId, `${ui('Parallel Anchor', '并行主线锚点')} · #${parInfo.anchorStep}`, parInfo.track.accent, false);
        }
        if (state.showParallelTracks && PARALLEL_BY_ANCHOR[activeBookId]) {
          const branches = PARALLEL_BY_ANCHOR[activeBookId].filter(x => bookRects[x.entry.bookId] && !drawnPairs.has(activeBookId + '->' + x.entry.bookId));
          branches.forEach(({ track: tr, entry: en }, idx) => {
            const r1 = bookRects[activeBookId], r2 = bookRects[en.bookId];
            const b1 = BOOK_MAP[activeBookId], b2 = BOOK_MAP[en.bookId];
            const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, branches.length);
            const p = appendAnimatedEdge(activeGroup, d, tr.accent, 1.8, 'url(#conn-parallel)', staggerIdx++ * 35);
            p.setAttribute('stroke-dasharray', '5 4');
            p.setAttribute('opacity', '0.78');
            attachEdgeInteractions(activeGroup, d, p, 1.8, 0.78, activeBookId, en.bookId, `${ui('Parallel Track', '并行支线')} · ${isZh() ? tr.zhShortLabel : tr.shortLabel}`, tr.accent, false);
          });
        }

        if (state.showOmniLinks && bookRects[activeBookId]) {
          const parentOmnis = BOOK_TO_OMNIS[activeBookId] || [];
          const rb = bookRects[activeBookId];
          parentOmnis.forEach((o, idx) => {
            const oCard = stage.querySelector(`[data-omni-card="${o.id}"]`);
            if (!oCard) return;
            const ro = relRect(oCard);
            const spread = parentOmnis.length > 1 ? (idx - (parentOmnis.length - 1) / 2) * 28 : 0;
            const ox = (ro.left + ro.right) / 2;
            const oy = ro.bottom;
            const bx = (rb.left + rb.right) / 2 + spread;
            const by = rb.top;
            const dy = Math.max(44, Math.min(200, (by - oy) * 0.42)) + idx * 18;
            const d = `M ${ox} ${oy} C ${ox} ${oy + dy}, ${bx} ${by - dy}, ${bx} ${by}`;
            const p = appendAnimatedEdge(activeGroup, d, 'var(--chart-6)', 2.4, 'url(#conn-omni)', staggerIdx++ * 50);
            attachEdgeInteractions(activeGroup, d, p, 2.4, 0.94, o.id, activeBookId, escapeHtml(ui(`Included in ${o.title}`, `收录于合集《${tOmniTitle(o)}》`)), 'var(--chart-6)', true);
          });
        }
      }

      svg.appendChild(activeGroup);
    }

    function renderGraph() {
      const vertStage = document.getElementById('graph-conn-stage');
      const horizScroll = document.getElementById('horiz-node-scroll');
      if (state.layoutMode === 'horizontal') {
        if (vertStage) vertStage.classList.add('hidden');
        if (horizScroll) horizScroll.classList.remove('hidden');
        renderHorizontalNodeGraph();
      } else {
        if (vertStage) vertStage.classList.remove('hidden');
        if (horizScroll) horizScroll.classList.add('hidden');
        renderOmnibusShelf();
        renderFactionTracks();
      }
      applyHighlightClasses();
    }

    // Horizontal Swimlane Node Graph Layout (all 5 tracks stacked vertically, all 7 eras left→right!)
    let horizLayout = { nodePos: {}, omniPos: {}, eraX: {}, trackY: {}, totalW: 0, totalH: 0 };
    function renderHorizontalNodeGraph() {
      const canvas = document.getElementById('horiz-canvas');
      if (!canvas) return;

      const LABEL_W = 164;
      const HEADER_H = 68;
      const PAD_X = 20;
      const PAD_Y = 16;
      const GAP_X = 36;
      const GAP_Y = 14;
      const SLOT_W = 248;
      const SLOT_H = 132;
      const MAX_ROWS = 6;
      const OMNI_MAX_ROWS = 2;

      const activeOmniFilter = state.pinnedOmniId && OMNI_MAP[state.pinnedOmniId] ? OMNI_MAP[state.pinnedOmniId] : null;
      const filteredBooks = getFilteredBooks();
      const filteredSet = new Set(filteredBooks.map(b => b.id));

      // Collapse deep cuts cleanly in Horizontal mode so remaining nodes stay tight & balanced
      const booksForLayout = activeOmniFilter
        ? BOOKS.filter(b => activeOmniFilter.bookIds.includes(b.id))
        : filteredBooks;

      const omnisForLayout = activeOmniFilter
        ? [activeOmniFilter]
        : OMNIBUSES.filter(o => {
            if (!o.bookIds.some(bid => BOOK_MAP[bid] && bookMatchesEraScope(BOOK_MAP[bid]))) return false;
            if (state.era !== 'all' && !(o.era === state.era || o.bookIds.some(bid => BOOK_MAP[bid] && BOOK_MAP[bid].era === state.era))) return false;
            if (state.scopeMode !== 'all' && !o.bookIds.some(bid => BOOK_MAP[bid] && bookMatchesScope(BOOK_MAP[bid]))) return false;
            return o.bookIds.some(bid => filteredSet.has(bid));
          });

      if (!booksForLayout.length && !omnisForLayout.length) {
        canvas.style.width = '100%';
        canvas.style.height = '260px';
        canvas.innerHTML = `<div style="padding:48px 24px;text-align:center;color:var(--muted-foreground);font-size:20px;">${ui('No books match your current filters.', '当前筛选条件下暂无匹配书目。')}</div>`;
        horizLayout = { nodePos: {}, omniPos: {}, eraX: {}, trackY: {}, totalW: 0, totalH: 0 };
        return;
      }

      const use30kCols = state.eraScope === '30k';
      const colDefs = use30kCols
        ? THIRTY_K_SUB_ERAS.map(se => {
            const ts = tSubEra30k(se);
            return { id: se.id, range: ts.range, name: ts.label, subtitle: ts.desc };
          })
        : ERAS.map(e => {
            const le = tEra(e);
            return { id: e.id, range: le.range, name: le.name, subtitle: le.subtitle };
          });
      const getBookCol = (b) => use30kCols ? get30kSubEra(b) : b.era;
      const getOmniCol = (o) => {
        if (!use30kCols) return o.era;
        const first = o.bookIds.map(bid => BOOK_MAP[bid]).find(bk => bk && is30kPrequelBook(bk));
        return first ? get30kSubEra(first) : 'early_heresy';
      };

      const grid = {};
      const omniGrid = {};
      colDefs.forEach(e => {
        grid[e.id] = {};
        omniGrid[e.id] = [];
        TRACKS.forEach(t => { grid[e.id][t.id] = []; });
      });
      booksForLayout.forEach(b => {
        const cid = getBookCol(b);
        if (grid[cid] && grid[cid][b.track]) grid[cid][b.track].push(b);
      });
      omnisForLayout.forEach(o => {
        const cid = getOmniCol(o);
        if (omniGrid[cid]) omniGrid[cid].push(o);
      });

      // Collapse empty Eras/Sub-Eras & Tracks cleanly
      const visibleEras = colDefs.filter(e =>
        omniGrid[e.id].length > 0 || TRACKS.some(t => grid[e.id][t.id].length > 0)
      );
      const visibleTracks = TRACKS.filter(t =>
        visibleEras.some(e => grid[e.id][t.id].length > 0)
      );

      // Column widths per visible Era
      const eraX = {};
      const eraSubCols = {};
      let curX = LABEL_W;
      visibleEras.forEach(e => {
        let maxCnt = 1;
        visibleTracks.forEach(t => { maxCnt = Math.max(maxCnt, grid[e.id][t.id].length); });
        const bookCols = Math.ceil(maxCnt / MAX_ROWS);
        const omniCols = Math.ceil(omniGrid[e.id].length / OMNI_MAX_ROWS);
        const subCols = Math.max(1, bookCols, omniCols);
        eraSubCols[e.id] = subCols;
        const w = PAD_X * 2 + subCols * SLOT_W + (subCols - 1) * GAP_X;
        eraX[e.id] = { x: curX, w };
        curX += w;
      });
      const totalW = curX;

      // Omnibus swimlane at the top (collapses when zero omnibuses match)
      const hasOmniLane = omnisForLayout.length > 0;
      let maxOmniRows = 0;
      if (hasOmniLane) {
        maxOmniRows = 1;
        visibleEras.forEach(e => {
          const rows = Math.min(OMNI_MAX_ROWS, omniGrid[e.id].length);
          if (rows > maxOmniRows) maxOmniRows = rows;
        });
      }
      const omniRowY = HEADER_H;
      const omniRowH = hasOmniLane ? (PAD_Y * 2 + maxOmniRows * SLOT_H + (maxOmniRows - 1) * GAP_Y) : 0;
      let curY = omniRowY + omniRowH;

      // Visible Faction Track swimlanes stacked vertically (empty tracks collapsed!)
      const trackY = {};
      visibleTracks.forEach(t => {
        let maxRows = 1;
        visibleEras.forEach(e => {
          const rows = Math.min(MAX_ROWS, grid[e.id][t.id].length);
          if (rows > maxRows) maxRows = rows;
        });
        const h = PAD_Y * 2 + maxRows * SLOT_H + (maxRows - 1) * GAP_Y;
        trackY[t.id] = { y: curY, h };
        curY += h;
      });
      const totalH = curY;

      // Compute exact node coordinates
      const nodePos = {};
      const omniPos = {};
      visibleEras.forEach(e => {
        const ex = eraX[e.id];
        omniGrid[e.id].forEach((o, i) => {
          const col = Math.floor(i / OMNI_MAX_ROWS);
          const row = i % OMNI_MAX_ROWS;
          omniPos[o.id] = {
            x: ex.x + PAD_X + col * (SLOT_W + GAP_X),
            y: omniRowY + PAD_Y + row * (SLOT_H + GAP_Y),
            w: SLOT_W,
            h: SLOT_H
          };
        });
        visibleTracks.forEach(t => {
          const ty = trackY[t.id];
          const list = grid[e.id][t.id].slice().sort((a, b) => a.order - b.order);
          list.forEach((b, i) => {
            const fmt = getBookFormat(b);
            const nw = fmt === 'Short Story' ? 220 : (fmt === 'Novella' ? 234 : (fmt === 'Anthology' ? 240 : SLOT_W));
            const nh = fmt === 'Short Story' ? 116 : (fmt === 'Novella' ? 122 : (fmt === 'Anthology' ? 126 : SLOT_H));
            const col = Math.floor(i / MAX_ROWS);
            const row = i % MAX_ROWS;
            nodePos[b.id] = {
              x: ex.x + PAD_X + col * (SLOT_W + GAP_X) + (SLOT_W - nw) / 2,
              y: ty.y + PAD_Y + row * (SLOT_H + GAP_Y) + (SLOT_H - nh) / 2,
              w: nw,
              h: nh,
              fmt
            };
          });
        });
      });

      horizLayout = { nodePos, omniPos, eraX, trackY, totalW, totalH };
      canvas.style.width = totalW + 'px';
      canvas.style.height = totalH + 'px';

      let html = '';
      visibleEras.forEach((e, idx) => {
        const ex = eraX[e.id];
        html += `<div style="position:absolute;left:${ex.x}px;top:0;width:${ex.w}px;height:${totalH}px;background:${idx % 2 === 0 ? 'color-mix(in srgb, var(--content) 42%, transparent)' : 'transparent'};border-right:1px solid color-mix(in srgb, var(--foreground) 9%, transparent);pointer-events:none;z-index:1;"></div>`;
      });
      if (hasOmniLane) {
        html += `<div style="position:absolute;left:0;top:${omniRowY}px;width:${totalW}px;height:${omniRowH}px;border-bottom:1px solid color-mix(in srgb, var(--foreground) 12%, transparent);pointer-events:none;z-index:2;"></div>`;
      }
      visibleTracks.forEach(t => {
        const ty = trackY[t.id];
        html += `<div style="position:absolute;left:0;top:${ty.y}px;width:${totalW}px;height:${ty.h}px;border-bottom:1px solid color-mix(in srgb, var(--foreground) 10%, transparent);pointer-events:none;z-index:2;"></div>`;
      });
      html += `<svg id="horiz-edges-svg" aria-hidden="true" style="position:absolute;left:0;top:0;width:${totalW}px;height:${totalH}px;pointer-events:none;z-index:6;overflow:visible;"></svg>`;

      // Top Era headers bar (sticky top)
      html += `<div style="position:sticky;top:0;left:0;width:${totalW}px;height:${HEADER_H}px;z-index:26;pointer-events:none;">`;
      html += `<div class="horiz-corner" style="position:sticky;left:0;width:${LABEL_W}px;height:${HEADER_H}px;pointer-events:auto;"><span class="ui-section-label">${ui('Tracks → Eras', '阵营线 → 纪元')}</span></div>`;
      visibleEras.forEach(e => {
        const ex = eraX[e.id];
        const topColor = use30kCols ? 'var(--warning)' : 'var(--primary)';
        html += `
          <div class="horiz-era-hdr" style="position:absolute;left:${ex.x}px;top:0;width:${ex.w}px;height:${HEADER_H}px;border-top:3px solid ${topColor};pointer-events:auto;">
            <span class="text-xs font-mono font-semibold leading-tight" style="color:${use30kCols ? 'var(--warning)' : 'var(--link)'};">${escapeHtml(e.range)}</span>
            <span class="text-xs font-bold text-[var(--foreground)] truncate">${escapeHtml(e.name)}</span>
            <span class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(e.subtitle)}</span>
          </div>
        `;
      });
      html += `</div>`;

      // Sticky left swimlane labels column (one wrapper at left:0 covering full vertical height)
      html += `<div style="position:sticky;left:0;top:0;width:${LABEL_W}px;height:${totalH - HEADER_H}px;z-index:22;pointer-events:none;">`;
      if (hasOmniLane) {
        html += `
          <div class="horiz-track-label" style="position:absolute;left:0;top:0;width:${LABEL_W}px;height:${omniRowH}px;border-left:4px solid var(--chart-6);pointer-events:auto;">
            <span class="text-xs font-bold text-[var(--foreground)]">${ui('Omnibus Editions', '合集版本')}</span>
            <span class="text-xs text-[var(--muted-foreground)]">${isZh() ? `${omnisForLayout.length} 部合集` : `${omnisForLayout.length} collections`}</span>
          </div>
        `;
      }
      visibleTracks.forEach(t => {
        const lt = tTrack(t);
        const ty = trackY[t.id];
        const totalInTrack = booksForLayout.filter(b => b.track === t.id).length;
        html += `
          <div class="horiz-track-label" style="position:absolute;left:0;top:${ty.y - HEADER_H}px;width:${LABEL_W}px;height:${ty.h}px;border-left:4px solid ${t.colorVar};pointer-events:auto;">
            <span class="text-xs font-bold text-[var(--foreground)] leading-snug">${escapeHtml(lt.name)}</span>
            <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${isZh() ? `${totalInTrack} 部作品` : `${totalInTrack} works`}</span>
          </div>
        `;
      });
      html += `</div>`;

      // Omnibus Node Cards (text-only high-contrast nodes for 60% zoomed overview)
      omnisForLayout.forEach(o => {
        const p = omniPos[o.id];
        if (!p) return;
        const isNew = o.status === 'New / Announced';
        const accent = isNew ? 'var(--warning)' : 'var(--chart-6)';
        const yearLabel = tPubYear(o.pubYear.split('(')[0].trim());
        const omniPages = getOmnibusPageTotals(o);
        const omniAuthor = o.author.includes(',') ? o.author.split(',')[0].trim() + '+' : o.author;
        const relBg = isNew ? 'color-mix(in srgb, var(--warning) 24%, transparent)' : 'color-mix(in srgb, var(--primary) 22%, transparent)';
        const relFg = isNew ? 'var(--warning)' : 'var(--primary)';
        html += `
          <button type="button" data-omni-card="${escapeHtml(o.id)}" class="horiz-node omni-node-card"
            style="left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px;border-left:5px solid ${accent};">
            <div class="flex items-center justify-between gap-2 w-full">
              <span class="text-[13px] font-extrabold tracking-wide leading-none" style="color:${accent};">${isNew ? ui('NEW', '新作') : ui('OMNI', '合集')}</span>
              <span class="px-2 py-0.5 rounded-full text-[13px] font-mono tabular-nums font-extrabold leading-tight" style="background:${relBg};color:${relFg};">${escapeHtml(yearLabel)}</span>
            </div>
            <div class="min-w-0 w-full space-y-1">
              <div class="text-[17px] font-extrabold text-[var(--foreground)] leading-tight line-clamp-2">${escapeHtml(tOmniTitle(o))}</div>
              <div class="flex items-center justify-between gap-1.5 text-[13px] font-bold text-[var(--secondary-foreground)]">
                <span class="truncate">${escapeHtml(omniAuthor)}</span>
                <span class="font-mono font-extrabold shrink-0 whitespace-nowrap" style="color:${accent};" title="${omniPages ? escapeHtml(ui(omniPages.noteEn, omniPages.noteZh)) : ''}">${o.bookIds.length}${ui('w', '部')}${omniPages ? ` · ${escapeHtml(omniPages.label)}` : ''}</span>
              </div>
            </div>
          </button>
        `;
      });

      // All Book Node Cards (296 total, text-only high-contrast nodes for 60% zoomed overview)
      booksForLayout.forEach(b => {
        const p = nodePos[b.id];
        if (!p) return;
        const tr = TRACK_MAP[b.track];
        const isShort = p.fmt === 'Short Story';
        const isNovella = p.fmt === 'Novella';
        const isAnthology = p.fmt === 'Anthology';
        const modCls = isShort ? 'is-short' : (isAnthology ? 'is-anthology' : '');
        const cleanTitle = tBookTitle(b, true);
        const writerLabel = b.author.includes(',') ? b.author.split(',')[0].trim() + '+' : b.author;
        const filterDim = '';
        const borderLeftColor = isAnthology ? 'var(--link)' : tr.colorVar;
        const fmtChip = isShort ? ui('SHORT', '短篇') : (isNovella ? ui('NOV', '中篇') : (isAnthology ? ui('ANTH', '故事集') : '#' + b.order));
        const cues = getBookLoreCues(b);
        const cueDot = cues.isMajorShift
          ? `<span class="text-[13px] font-extrabold leading-none" style="color:var(--chart-6);" title="${ui('Major Structural Shift', '重大剧变')}">✦</span>`
          : (cues.isCrossFaction
            ? `<span class="text-[12px] font-extrabold leading-none" style="color:var(--chart-3);" title="${ui('Cross-Faction Link', '跨阵营联动')}">⇄</span>`
            : '');
        html += `
          <button type="button" data-book-card="${escapeHtml(b.id)}" class="horiz-node ${modCls}"
            style="left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px;border-left:5px solid ${borderLeftColor};${filterDim}">
            <div class="flex items-center justify-between gap-2 w-full">
              <div class="flex items-center gap-1.5 min-w-0">
                <span class="text-[13px] font-mono font-extrabold text-[var(--secondary-foreground)] leading-none">${escapeHtml(fmtChip)}</span>
                ${cueDot}
              </div>
              <span class="px-2 py-0.5 rounded-full text-[13px] font-mono tabular-nums font-extrabold leading-tight" style="background:color-mix(in srgb, var(--primary) 22%, transparent);color: var(--link);">${escapeHtml(tPubYear(b.pubYear))}</span>
            </div>
            <div class="min-w-0 w-full space-y-0.5">
              <div class="${isShort ? 'text-[14px]' : 'text-[16px]'} font-extrabold text-[var(--foreground)] leading-tight line-clamp-2">${escapeHtml(cleanTitle)}</div>
              <div class="text-[13px] font-bold text-[var(--secondary-foreground)] truncate leading-snug">${escapeHtml(writerLabel)}</div>
            </div>
            <div class="flex items-center gap-1 w-full overflow-hidden">${renderLoreRoleBadgesHtml(b, { compact: true, max: 2, micro: true })}</div>
          </button>
        `;
      });

      canvas.innerHTML = html;

      canvas.querySelectorAll('[data-omni-card]').forEach(card => {
        const oid = card.dataset.omniCard;
        card.addEventListener('mouseenter', () => {
          state.hoveredOmniId = oid;
          applyHighlightClasses();
        });
        card.addEventListener('mouseleave', () => {
          state.hoveredOmniId = null;
          applyHighlightClasses();
        });
        card.addEventListener('click', (ev) => {
          ev.stopPropagation();
          toggleOmniSelection(oid);
        });
      });
      canvas.querySelectorAll('[data-book-card]').forEach(card => {
        const bid = card.dataset.bookCard;
        card.addEventListener('mouseenter', () => {
          state.hoveredBookId = bid;
          applyHighlightClasses();
        });
        card.addEventListener('mouseleave', () => {
          if (state.hoveredBookId === bid) {
            state.hoveredBookId = null;
            applyHighlightClasses();
          }
        });
        card.addEventListener('click', (ev) => {
          ev.stopPropagation();
          toggleBookSelection(bid);
        });
      });

      drawHorizontalEdges();
    }

    function buildHorizNodePath(p1, p2, fanIdx, fanTotal) {
      const idx = typeof fanIdx === 'number' ? fanIdx : 0;
      const total = typeof fanTotal === 'number' ? fanTotal : 1;
      const spread = total > 1 ? (idx - (total - 1) / 2) : 0;
      const offY1 = Math.max(-24, Math.min(24, spread * 14));
      const offY2 = Math.max(-24, Math.min(24, spread * 12));
      const lane = idx * 22;

      // Standard left-to-right horizontal cubic Bézier with fanned lane separation
      if (p2.x >= p1.x + p1.w - 4) {
        const x1 = p1.x + p1.w;
        const y1 = p1.y + p1.h / 2 + offY1;
        const x2 = p2.x;
        const y2 = p2.y + p2.h / 2 + offY2;
        const dx = Math.max(42, (x2 - x1) * 0.44) + lane;
        return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
      }
      // Same column vertical flow
      if (Math.abs(p1.x - p2.x) < 30 && p2.y > p1.y) {
        const offX = Math.max(-42, Math.min(42, spread * 24));
        return `M ${p1.x + p1.w / 2 + offX} ${p1.y + p1.h} L ${p2.x + p2.w / 2 + offX} ${p2.y}`;
      }
      // Cross-column / backward smooth curve with lane offset
      const offX = Math.max(-42, Math.min(42, spread * 22));
      const x1 = p1.x + p1.w / 2 + offX;
      const y1 = p1.y + p1.h;
      const x2 = p2.x + p2.w / 2 + offX;
      const y2 = p2.y;
      const midY = (y1 + y2) / 2 + (idx % 2 === 0 ? -lane * 0.6 : lane * 0.6);
      return `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
    }

    function drawHorizontalEdges() {
      const svg = document.getElementById('horiz-edges-svg');
      if (!svg) return;
      svg.innerHTML = '';
      if (!state.showConnections) return;
      if (state.catalogSort && state.catalogSort !== 'chronological') return;

      const { nodePos, omniPos } = horizLayout;
      const activeOmniId = state.hoveredOmniId || (!state.hoveredBookId ? state.pinnedOmniId : null);
      const activeBookId = !activeOmniId ? (state.hoveredBookId || (!state.activePathId ? state.focusedGraphId : null)) : null;
      const activeSlice = (!state.hoveredOmniId && !state.hoveredBookId) ? getActivePathSlice() : null;

      // Keep the Horizontal Swimlane completely clean at rest — links only animate on hover or selection
      if (!activeSlice && !activeOmniId && !activeBookId && !state.activePathId) return;

      const defs = connSvgEl('defs');
      const addMarker = (id, color) => {
        const m = connSvgEl('marker', {
          id, viewBox: '0 0 10 10', refX: '8.5', refY: '5',
          markerWidth: '6', markerHeight: '6', orient: 'auto-start-reverse'
        });
        m.appendChild(connSvgEl('path', { d: 'M 0 1.5 L 10 5 L 0 8.5 z', fill: color }));
        defs.appendChild(m);
      };
      addMarker('h-active', 'var(--primary)');
      addMarker('h-upstream', 'var(--warning)');
      addMarker('h-omni', 'var(--chart-6)');
      addMarker('h-parallel', 'var(--muted-foreground)');
      svg.appendChild(defs);

      const actG = connSvgEl('g');
      let staggerIdx = 0;

      if (activeSlice && activeSlice.targetBook) {
        const edgeKeySet = new Set(activeSlice.activeEdgeKeys || []);
        const sliceEdges = EDGES.filter(e => edgeKeySet.has(e.from + '->' + e.to) && nodePos[e.from] && nodePos[e.to]);
        sliceEdges.forEach((e, idx) => {
          const isHard = e.weight === 'hard_prereq';
          const color = isHard ? 'var(--primary)' : 'var(--warning)';
          const marker = isHard ? 'url(#h-active)' : 'url(#h-upstream)';
          const sw = isHard ? 2.9 : 2.1;
          const d = buildHorizNodePath(nodePos[e.from], nodePos[e.to], idx, sliceEdges.length);
          const p = appendAnimatedEdge(actG, d, color, sw, marker, staggerIdx++ * 45);
          if (!isHard) p.setAttribute('stroke-dasharray', '6 4');
          attachEdgeInteractions(actG, d, p, sw, 0.95, e.from, e.to, isHard ? ui('Required prerequisite', '必读前置') : ui('Optional context', '选读背景'), color, false);
        });
      } else if (activeOmniId && OMNI_MAP[activeOmniId]) {
        const omniObj = OMNI_MAP[activeOmniId];
        const oSet = new Set(omniObj.bookIds);

        const intraEdges = EDGES.filter(e =>
          oSet.has(e.from) && oSet.has(e.to) && nodePos[e.from] && nodePos[e.to] &&
          !(e.type === 'solid' && !state.showSequel) && !(e.type === 'dashed' && !state.showLore)
        );
        intraEdges.forEach((e, idx) => {
          const d = buildHorizNodePath(nodePos[e.from], nodePos[e.to], idx, intraEdges.length);
          const p = appendAnimatedEdge(actG, d, 'var(--chart-6)', 2.4, 'url(#h-omni)', staggerIdx++ * 45);
          attachEdgeInteractions(actG, d, p, 2.4, 0.94, e.from, e.to, e.type === 'solid' ? ui('Omnibus · Sequel', '合集 · 正传续作') : ui('Omnibus · Lore link', '合集 · 背景关联'), 'var(--chart-6)', false);
        });

        if (state.showOmniLinks && omniPos[activeOmniId]) {
          const po = omniPos[activeOmniId];
          const targets = omniObj.bookIds.filter(bid => nodePos[bid]);
          const stepX = targets.length > 1 ? Math.min(26, Math.max(12, (po.w - 40) / (targets.length - 1))) : 0;
          targets.forEach((bid, idx) => {
            const pb = nodePos[bid];
            const ox = po.x + po.w / 2 + (idx - (targets.length - 1) / 2) * stepX;
            const oy = po.y + po.h;
            const bx = pb.x + pb.w / 2;
            const by = pb.y;
            const dy = Math.max(48, Math.min(240, (by - oy) * 0.42)) + idx * 20;
            const d = `M ${ox} ${oy} C ${ox} ${oy + dy}, ${bx} ${by - dy}, ${bx} ${by}`;
            const p = appendAnimatedEdge(actG, d, 'var(--chart-6)', 2.2, 'url(#h-omni)', staggerIdx++ * 45);
            attachEdgeInteractions(actG, d, p, 2.2, 0.94, activeOmniId, bid, ui(`Included in ${omniObj.title}`, `收录于合集《${tOmniTitle(omniObj)}》`), 'var(--chart-6)', true);
          });
        }
      } else if (state.activePathId === 'm42-core-spine' && !activeBookId) {
        const spineSteps = [];
        for (let i = 0; i < M42_CORE_SPINE.length - 1; i++) {
          const f = M42_CORE_SPINE[i].bookId, t = M42_CORE_SPINE[i + 1].bookId;
          if (nodePos[f] && nodePos[t]) spineSteps.push({ from: f, to: t });
        }
        spineSteps.forEach((e, idx) => {
          const d = buildHorizNodePath(nodePos[e.from], nodePos[e.to], idx, spineSteps.length);
          const p = appendAnimatedEdge(actG, d, 'var(--primary)', 3.0, 'url(#h-active)', staggerIdx++ * 45);
          attachEdgeInteractions(actG, d, p, 3.0, 0.95, e.from, e.to, ui('M42 Core Spine', 'M42 核心主线'), 'var(--primary)', false);
        });
        if (state.showParallelTracks) {
          const parEdges = [];
          PARALLEL_TRACKS.forEach(tr => {
            tr.entries.forEach(en => {
              if (nodePos[en.anchorBookId] && nodePos[en.bookId]) parEdges.push({ tr, en });
            });
          });
          parEdges.forEach(({ tr, en }, idx) => {
            const d = buildHorizNodePath(nodePos[en.anchorBookId], nodePos[en.bookId], idx, parEdges.length);
            const p = appendAnimatedEdge(actG, d, tr.accent, 1.8, 'url(#h-parallel)', staggerIdx++ * 28);
            p.setAttribute('stroke-dasharray', '5 4');
            p.setAttribute('opacity', '0.78');
            attachEdgeInteractions(actG, d, p, 1.8, 0.78, en.anchorBookId, en.bookId, `${ui('Parallel Track', '并行支线')} · ${isZh() ? tr.zhShortLabel : tr.shortLabel}`, tr.accent, false);
          });
        }
      } else if (state.activePathId && !activeBookId) {
        const pObj = READING_PATHS.find(p => p.id === state.activePathId);
        if (pObj) {
          const steps = [];
          for (let i = 0; i < pObj.books.length - 1; i++) {
            const f = pObj.books[i], t = pObj.books[i + 1];
            if (nodePos[f] && nodePos[t]) steps.push({ from: f, to: t });
          }
          steps.forEach((e, idx) => {
            const d = buildHorizNodePath(nodePos[e.from], nodePos[e.to], idx, steps.length);
            const p = appendAnimatedEdge(actG, d, 'var(--primary)', 2.8, 'url(#h-active)', staggerIdx++ * 55);
            attachEdgeInteractions(actG, d, p, 2.8, 0.94, e.from, e.to, ui('Reading Path Step', '阅读路线指引'), 'var(--primary)', false);
          });
        }
      } else if (activeBookId && BOOK_MAP[activeBookId]) {
        const inEdges = (ADJ_IN[activeBookId] || []).filter(e =>
          nodePos[e.from] && nodePos[e.to] &&
          !(e.type === 'solid' && !state.showSequel) && !(e.type === 'dashed' && !state.showLore)
        );
        const outEdges = (ADJ_OUT[activeBookId] || []).filter(e =>
          nodePos[e.from] && nodePos[e.to] &&
          !(e.type === 'solid' && !state.showSequel) && !(e.type === 'dashed' && !state.showLore)
        );
        const drawnPairs = new Set();

        inEdges.forEach((e, idx) => {
          drawnPairs.add(e.from + '->' + e.to);
          const d = buildHorizNodePath(nodePos[e.from], nodePos[e.to], idx, inEdges.length);
          const sw = e.type === 'solid' ? 2.8 : 2.1;
          const lbl = e.type === 'solid' ? ui('Before · Direct prequel', '前置 · 直接前作') : ui('Before · Lore context', '前置 · 背景铺垫');
          const p = appendAnimatedEdge(actG, d, 'var(--warning)', sw, 'url(#h-upstream)', staggerIdx++ * 50);
          if (e.type !== 'solid') { p.setAttribute('stroke-dasharray', '6 4'); p.setAttribute('opacity', '0.82'); }
          attachEdgeInteractions(actG, d, p, sw, e.type === 'solid' ? 0.94 : 0.82, e.from, e.to, lbl, 'var(--warning)', false);
        });

        outEdges.forEach((e, idx) => {
          drawnPairs.add(e.from + '->' + e.to);
          const d = buildHorizNodePath(nodePos[e.from], nodePos[e.to], idx, outEdges.length);
          const sw = e.type === 'solid' ? 2.8 : 2.1;
          const lbl = e.type === 'solid' ? ui('Next · Direct sequel', '后续 · 直接续作') : ui('Next · Lore consequence', '后续 · 背景延展');
          const p = appendAnimatedEdge(actG, d, 'var(--primary)', sw, 'url(#h-active)', staggerIdx++ * 50);
          if (e.type !== 'solid') { p.setAttribute('stroke-dasharray', '6 4'); p.setAttribute('opacity', '0.82'); }
          attachEdgeInteractions(actG, d, p, sw, e.type === 'solid' ? 0.94 : 0.82, e.from, e.to, lbl, 'var(--primary)', false);
        });

        const parInfo = PARALLEL_ENTRY_MAP[activeBookId];
        if (parInfo && nodePos[parInfo.entry.anchorBookId] && nodePos[activeBookId] && !drawnPairs.has(parInfo.entry.anchorBookId + '->' + activeBookId)) {
          const d = buildHorizNodePath(nodePos[parInfo.entry.anchorBookId], nodePos[activeBookId], 0, 1);
          const p = appendAnimatedEdge(actG, d, parInfo.track.accent, 1.9, 'url(#h-parallel)', staggerIdx++ * 40);
          p.setAttribute('stroke-dasharray', '5 4');
          p.setAttribute('opacity', '0.82');
          attachEdgeInteractions(actG, d, p, 1.9, 0.82, parInfo.entry.anchorBookId, activeBookId, `${ui('Parallel Anchor', '并行主线锚点')} · #${parInfo.anchorStep}`, parInfo.track.accent, false);
        }
        if (state.showParallelTracks && PARALLEL_BY_ANCHOR[activeBookId]) {
          const branches = PARALLEL_BY_ANCHOR[activeBookId].filter(x => nodePos[x.entry.bookId] && !drawnPairs.has(activeBookId + '->' + x.entry.bookId));
          branches.forEach(({ track: tr, entry: en }, idx) => {
            const d = buildHorizNodePath(nodePos[activeBookId], nodePos[en.bookId], idx, branches.length);
            const p = appendAnimatedEdge(actG, d, tr.accent, 1.8, 'url(#h-parallel)', staggerIdx++ * 35);
            p.setAttribute('stroke-dasharray', '5 4');
            p.setAttribute('opacity', '0.78');
            attachEdgeInteractions(actG, d, p, 1.8, 0.78, activeBookId, en.bookId, `${ui('Parallel Track', '并行支线')} · ${isZh() ? tr.zhShortLabel : tr.shortLabel}`, tr.accent, false);
          });
        }

        if (state.showOmniLinks && nodePos[activeBookId]) {
          const parentOmnis = BOOK_TO_OMNIS[activeBookId] || [];
          const pb = nodePos[activeBookId];
          parentOmnis.forEach((o, idx) => {
            const po = omniPos[o.id];
            if (!po) return;
            const spread = parentOmnis.length > 1 ? (idx - (parentOmnis.length - 1) / 2) * 28 : 0;
            const ox = po.x + po.w / 2;
            const oy = po.y + po.h;
            const bx = pb.x + pb.w / 2 + spread;
            const by = pb.y;
            const dy = Math.max(48, Math.min(220, (by - oy) * 0.42)) + idx * 18;
            const d = `M ${ox} ${oy} C ${ox} ${oy + dy}, ${bx} ${by - dy}, ${bx} ${by}`;
            const p = appendAnimatedEdge(actG, d, 'var(--chart-6)', 2.4, 'url(#h-omni)', staggerIdx++ * 50);
            attachEdgeInteractions(actG, d, p, 2.4, 0.94, o.id, activeBookId, escapeHtml(ui(`Included in ${o.title}`, `收录于合集《${tOmniTitle(o)}》`)), 'var(--chart-6)', true);
          });
        }
      }

      svg.appendChild(actG);
    }

    // =========================================================================
    // 8. DATA TABLE RENDERING (Books + Authors Sub-Tab & Editorial Brief)
    // =========================================================================
    function syncAuthorsUrl(replace) {
      const sp = new URLSearchParams();
      sp.set('view', 'table');
      if (state.tableSubTab === 'author' && state.tableAuthorName) {
        sp.set('author', state.tableAuthorName);
      } else if (state.tableSubTab === 'authors') {
        sp.set('sub', 'authors');
        if (state.authorStatusFilter && state.authorStatusFilter !== 'all') {
          sp.set('authorStatus', state.authorStatusFilter);
        }
        if (state.authorCoreOnly) {
          sp.set('core', '1');
        }
      } else if (state.tableSubTab === 'author-lanes') {
        sp.set('sub', 'author-lanes');
        if (state.authorLaneTier && state.authorLaneTier !== 'active') {
          sp.set('tier', state.authorLaneTier);
        }
        if (state.scopeMode !== 'core') {
          sp.set('scope', state.scopeMode);
        }
      } else {
        if (state.tableAuthorFilter) {
          sp.set('filterAuthor', state.tableAuthorFilter);
        }
        if (state.scopeMode !== 'core') {
          sp.set('scope', state.scopeMode);
        }
        if (state.eraScope === '30k' || state.eraScope === 'all') {
          sp.set('era', state.eraScope);
        }
      }
      const nextHash = '#table';
      const nextUrl = '?' + sp.toString() + nextHash;
      try {
        const curUrl = window.location.search + window.location.hash;
        if (nextUrl === curUrl) return;
        if (replace) history.replaceState(null, '', nextUrl);
        else history.pushState(null, '', nextUrl);
      } catch (e) {}
    }

    const VARIOUS_AUTHORS_BUCKET = 'Various / Anthologies';

    function parseBookAuthorBuckets(authorStr) {
      const raw = String(authorStr || '').trim();
      if (!raw) return [VARIOUS_AUTHORS_BUCKET];
      if (/^ed\.|\(eds?\.\)|\bvarious\b|\bblack library\b|\bet al\.?/i.test(raw)) {
        return [VARIOUS_AUTHORS_BUCKET];
      }
      const parts = raw.split(/[,&]/).map(s => s.trim()).filter(Boolean);
      return parts.length ? parts : [VARIOUS_AUTHORS_BUCKET];
    }

    function getAuthorCatalogRows() {
      const map = new Map();
      for (let i = 0; i < BOOKS.length; i++) {
        const b = BOOKS[i];
        const parts = parseBookAuthorBuckets(b.author);
        const isCore = Array.isArray(b.loreRole) && b.loreRole.includes('core');
        const isEntry = Boolean(b.entryPoint);
        for (let j = 0; j < parts.length; j++) {
          const name = parts[j];
          let rec = map.get(name);
          if (!rec) {
            rec = { name, total: 0, core: 0, entry: 0, minYear: 9999, maxYear: 0, eras: new Set(), flagships: [] };
            map.set(name, rec);
          }
          rec.total++;
          if (isCore) rec.core++;
          if (isEntry) rec.entry++;
          if (b.pubYearNum < rec.minYear) rec.minYear = b.pubYearNum;
          if (b.pubYearNum > rec.maxYear) rec.maxYear = b.pubYearNum;
          rec.eras.add(b.era);
          if ((isCore || isEntry) && rec.flagships.length < 2) rec.flagships.push(b);
        }
      }
      const rosterByName = new Map(AUTHOR_LANES.map(l => [l.authorName, l]));
      return Array.from(map.values()).map(rec => {
        const rosterEntry = rosterByName.get(rec.name);
        const status = (rosterEntry && (rosterEntry.status === 'active' || rosterEntry.status === 'legacy'))
          ? rosterEntry.status
          : (rec.maxYear >= DATA_AS_OF_YEAR - 3
            ? 'active'
            : (rec.maxYear >= DATA_AS_OF_YEAR - 7 ? 'quiet' : 'legacy'));
        const statusRank = status === 'active' ? 3 : (status === 'quiet' ? 2 : 1);
        const eraLabels = ERAS.filter(e => rec.eras.has(e.id)).map(e => tEra(e).short);
        return {
          name: rec.name,
          status,
          statusRank,
          total: rec.total,
          core: rec.core,
          entry: rec.entry,
          minYear: rec.minYear,
          maxYear: rec.maxYear,
          eraLabels,
          flagships: rec.flagships
        };
      });
    }

    function renderAuthorsSubTab() {
      const root = document.getElementById('table-subview-authors');
      if (!root) return;
      const prevFocus = root.querySelector('#authors-search-input');
      const hadFocus = Boolean(prevFocus && document.activeElement === prevFocus);
      const selStart = hadFocus && typeof prevFocus.selectionStart === 'number' ? prevFocus.selectionStart : null;

      const allAuthors = getAuthorCatalogRows();
      const laneByName = new Map(AUTHOR_LANES.map(l => [l.authorName, l]));
      const cntActive = allAuthors.filter(a => a.status === 'active').length;
      const cntQuiet = allAuthors.filter(a => a.status === 'quiet').length;
      const cntLegacy = allAuthors.filter(a => a.status === 'legacy').length;
      const cntLegacyQuiet = cntQuiet + cntLegacy;
      const q = normalizeSearchText(state.authorSearchQuery || '');

      let filtered = allAuthors.filter(a => {
        if (state.authorStatusFilter === 'active' && a.status !== 'active') return false;
        if (state.authorStatusFilter === 'quiet' && a.status !== 'quiet') return false;
        if (state.authorStatusFilter === 'legacy' && a.status !== 'legacy') return false;
        if (state.authorStatusFilter === 'legacy_quiet' && a.status === 'active') return false;
        if (state.authorCoreOnly && a.core === 0) return false;
        if (q) {
          const lane = laneByName.get(a.name);
          const hay = normalizeSearchText([
            a.name,
            a.flagships.map(b => b.title + ' ' + tBookTitle(b)).join(' '),
            lane ? [lane.laneTitle, lane.zhLaneTitle, ...(lane.focusAreas || []), ...(lane.zhFocusAreas || [])].join(' ') : ''
          ].join(' '));
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      filtered.sort((a, b) => {
        if ((state.authorSortKey === 'total' || state.authorSortKey === 'core') && state.authorSortDir === 'desc') {
          const aVar = a.name === VARIOUS_AUTHORS_BUCKET ? 1 : 0;
          const bVar = b.name === VARIOUS_AUTHORS_BUCKET ? 1 : 0;
          if (aVar !== bVar) return aVar - bVar;
        }
        let va = a[state.authorSortKey];
        let vb = b[state.authorSortKey];
        if (state.authorSortKey === 'status') { va = a.statusRank; vb = b.statusRank; }
        if (typeof va === 'string') { va = va.toLowerCase(); vb = vb.toLowerCase(); }
        if (va < vb) return state.authorSortDir === 'asc' ? -1 : 1;
        if (va > vb) return state.authorSortDir === 'asc' ? 1 : -1;
        return b.total - a.total || b.core - a.core || a.name.localeCompare(b.name);
      });

      const countEl = document.getElementById('table-count-label');
      if (countEl) {
        countEl.textContent = isZh()
          ? `共显示 ${filtered.length} / ${allAuthors.length} 位作者`
          : `Showing ${filtered.length} of ${allAuthors.length} authors`;
      }

      const guideOpen = Boolean(state.authorGuideOpen);
      const statusBadgeMeta = {
        active: { label: ui(`Active (${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR})`, `活跃（${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR}）`), cls: 'author-status-badge--active', dot: 'var(--chart-2)' },
        quiet: { label: ui(`Quiet (${DATA_AS_OF_YEAR - 7}–${DATA_AS_OF_YEAR - 4})`, `沉寂期（${DATA_AS_OF_YEAR - 7}–${DATA_AS_OF_YEAR - 4}）`), cls: 'author-status-badge--quiet', dot: 'var(--warning)' },
        legacy: { label: ui(`Legacy (≤${DATA_AS_OF_YEAR - 8})`, `早期编目（≤${DATA_AS_OF_YEAR - 8}）`), cls: 'author-status-badge--legacy', dot: 'var(--muted-foreground)' }
      };

      const statusFilters = [
        { id: 'all', label: ui('All', '全部'), cnt: allAuthors.length },
        { id: 'active', label: ui('Active', '活跃'), cnt: cntActive },
        { id: 'quiet', label: ui('Quiet', '沉寂期'), cnt: cntQuiet },
        { id: 'legacy', label: ui('Legacy', '早期编目'), cnt: cntLegacy },
        { id: 'legacy_quiet', label: ui('Quiet & Legacy', '沉寂与早期'), cnt: cntLegacyQuiet }
      ];

      const isActiveCoreSelected = state.authorStatusFilter === 'active' && state.authorCoreOnly;
      const isLegacyCoreSelected = state.authorStatusFilter === 'legacy_quiet' && state.authorCoreOnly;

      const sortArrow = (k) => state.authorSortKey === k ? (state.authorSortDir === 'asc' ? ' ▲' : ' ▼') : '';

      const rowsHtml = filtered.length ? filtered.map(a => {
        const sm = statusBadgeMeta[a.status];
        const span = a.minYear === a.maxYear ? String(a.maxYear) : `${a.minYear}–${a.maxYear}`;
        const flagHtml = a.flagships.map(b => escapeHtml(tBookTitle(b, true))).join(' · ');
        const lane = laneByName.get(a.name);
        return `
          <tr class="hover:bg-[var(--content)] transition-colors">
            <td class="px-2.5 py-2 font-semibold whitespace-nowrap">
              <div class="inline-flex items-center gap-1.5">
                <button type="button" data-author-books="${escapeHtml(a.name)}" class="text-left text-[var(--link)] hover:underline cursor-pointer">${escapeHtml(a.name === VARIOUS_AUTHORS_BUCKET ? ui(VARIOUS_AUTHORS_BUCKET, '群星 / 选集') : a.name)}</button>
                ${lane ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[var(--content)] text-[var(--muted-foreground)] border border-[var(--card-border)]" title="${escapeHtml(isZh() ? lane.zhLaneTitle : lane.laneTitle)}">${ui('Lane', '专栏')}</span>` : ''}
              </div>
            </td>
            <td class="px-2.5 py-2 whitespace-nowrap">
              <span class="author-status-badge ${sm.cls}">
                <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${sm.dot};"></span>
                ${escapeHtml(sm.label)}
              </span>
            </td>
            <td class="px-2 py-2 text-right font-mono tabular-nums text-xs text-[var(--muted-foreground)] whitespace-nowrap">${escapeHtml(span)}</td>
            <td class="px-2 py-2 text-right font-mono tabular-nums text-xs font-bold text-[var(--foreground)] whitespace-nowrap">${a.total}</td>
            <td class="px-2 py-2 text-right font-mono tabular-nums text-xs whitespace-nowrap">
              <span class="${a.core > 0 ? 'font-bold text-[var(--link)]' : 'text-[var(--muted-foreground)]'}">${a.core}</span>
            </td>
            <td class="px-2.5 py-2 text-xs text-[var(--muted-foreground)]">
              <div class="truncate max-w-[200px] text-[var(--foreground)]">${flagHtml || (lane ? escapeHtml(isZh() ? lane.zhLaneTitle : lane.laneTitle) : '—')}</div>
              <div class="text-[11px] truncate max-w-[200px]">${escapeHtml(a.eraLabels.join(' · '))}</div>
            </td>
            <td class="px-2.5 py-2 text-right whitespace-nowrap">
              <button type="button" data-author-books="${escapeHtml(a.name)}" class="ui-btn-secondary text-xs px-2 py-1">
                ${ui('Author Page →', '作者专页 →')}
              </button>
            </td>
          </tr>
        `;
      }).join('') : `
        <tr><td colspan="7" class="px-4 py-8 text-center text-xs text-[var(--muted-foreground)]">${ui('No authors match the current filter.', '当前筛选下暂无匹配作者。')}</td></tr>
      `;

      root.innerHTML = `
        <!-- Collapsible Editorial Brief (above Authors filter bar; collapsed by default) -->
        <div class="editorial-guide-card space-y-3" role="region" aria-label="${ui('Editorial Guide on GW Lore and Author Activity', 'GW 剧情主导与作者活跃度指南')}">
          <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div class="space-y-1 editorial-guide-prose">
              <div class="flex flex-wrap items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider" style="color: var(--warning);">
                <span>${ui(`Editorial Guide · As of ${DATA_AS_OF_YEAR}`, `阅读指南 · 截至 ${DATA_AS_OF_YEAR}`)}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-medium normal-case tracking-normal bg-[var(--card)] text-[var(--muted-foreground)] border border-[var(--card-border)]">${ui('Spoiler-Free', '无剧透')}</span>
              </div>
              <h3 class="text-sm sm:text-base font-bold text-[var(--foreground)] leading-snug">
                ${ui('How GW Steers Lore & Why Author Activity Matters', 'GW 如何主导世界观，以及作者活跃度意味着什么')}
              </h3>
              ${!guideOpen ? `
                <p class="hidden sm:block text-xs text-[var(--muted-foreground)] leading-relaxed line-clamp-2">
                  ${ui(
                    'Games Workshop\'s Studio sets edition roadmaps while Black Library authors bring them to life. Catalog recency signals which fronts are actively expanding—never whether an earlier or quieter author\'s canon is less important.',
                    '战锤宇宙的宏观大纲由 GW 工作室制定，黑图书馆作者负责将其落地成小说。作者编目活跃度仅反映当前推进的战线重心，并不代表早期或沉寂作者的经典正史不再重要。'
                  )}
                </p>
              ` : ''}
            </div>
            <button type="button" id="author-guide-toggle-btn" aria-expanded="${guideOpen}" aria-controls="author-guide-body" class="ui-btn-secondary text-xs shrink-0 self-start">
              <span>${guideOpen ? ui('Hide Guide', '收起指南') : ui('Read Guide (1 min)', '展开指南（1 分钟）')}</span>
              <span aria-hidden="true">${guideOpen ? '▲' : '▼'}</span>
            </button>
          </div>

          <div id="author-guide-body" class="${guideOpen ? 'space-y-4 pt-3 border-t border-[var(--card-border)]' : 'hidden'}">
            <!-- Part 1: Older / Low-Impact Lore vs. Lasting Foundations -->
            <div class="space-y-2">
              <h4 class="text-xs font-bold uppercase tracking-wider text-[var(--foreground)]">
                ${ui('1. Older / Low-Impact Lore vs. Lasting Foundations', '1. 早期支线/旧设定 vs. 历久弥新的基石经典')}
              </h4>
              <div class="editorial-contrast-grid">
                <div class="rounded-lg p-3 bg-[var(--card)] border border-[var(--card-border)] space-y-1">
                  <div class="text-xs font-bold" style="color: var(--warning);">${ui('Superseded / Side Lore', '已被覆盖或局部支线')}</div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed editorial-guide-prose">
                    ${ui(
                      'Early-edition experiments, localized tie-ins, or pre-retcon snapshots later revised by newer codices. Worth sampling for curiosity or niche faction flavor, but optional when catching up to the current M42 status quo.',
                      '早期版本的设定尝试、局部战役配套或已被后续规则书修订的旧版故事。适合猎奇或补充阵营风味，但追赶 M42 主线时完全可选。'
                    )}
                  </p>
                </div>
                <div class="rounded-lg p-3 bg-[var(--card)] border border-[var(--card-border)] space-y-1">
                  <div class="text-xs font-bold" style="color: var(--link);">${ui('Foundational Classics', '历久弥新的基石经典')}</div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed editorial-guide-prose">
                    ${ui(
                      'Enduring pillars written by authors whose catalog peak sits in earlier years or who are currently quiet in Black Library schedules. Their characters, prose, and worldbuilding still anchor modern 40K—publication recency never diminishes foundational canon.',
                      '由早期高产或近期在黑图书馆较少出书的作者写就的核心名作。他们的人物塑造与世界观至今仍是 40K 的根基——出版年份靠前绝不意味着正史价值降低。'
                    )}
                  </p>
                </div>
              </div>
            </div>

            <!-- Part 2: Active Authors as a Signal of GW's Future Plans -->
            <div class="space-y-2">
              <h4 class="text-xs font-bold uppercase tracking-wider text-[var(--foreground)]">
                ${ui('2. Active Authors as a Signal of GW\'s Future Plans', '2. 活跃作者如何折射 GW 的未来布局')}
              </h4>
              <p class="text-xs text-[var(--muted-foreground)] leading-relaxed editorial-guide-prose">
                ${ui(
                  `Black Library authors do not unilaterally invent edition-defining plot shifts—Games Workshop's Studio sets the tabletop roadmap first. Watching where active writers are assigned (as of ${DATA_AS_OF_YEAR}) still gives newcomers a clear signal of three publishing lanes:`,
                  `黑图书馆作者并非单方面发明版本级大事件——GW 工作室先制定战棋版本路线图，再指派作者撰写配套小说。观察截至 ${DATA_AS_OF_YEAR} 年的活跃作者分布，可清晰分辨三条出版线：`
                )}
              </p>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                <div class="rounded-lg p-3 bg-[var(--card)] border border-[var(--card-border)] space-y-1">
                  <div class="text-xs font-bold text-[var(--foreground)]">${ui('Macro Spine Anchors', '宏观主线锚点')}</div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">
                    ${ui('Recurring lead writers assigned to multi-book tentpoles such as the Horus Heresy, Dawn of Fire, Dark Imperium, and The Scouring.', '承担多卷制主线支柱（如荷鲁斯之乱、烈焰黎明、黑暗帝国与大清洗）的核心执笔阵容。')}
                  </p>
                </div>
                <div class="rounded-lg p-3 bg-[var(--card)] border border-[var(--card-border)] space-y-1">
                  <div class="text-xs font-bold text-[var(--foreground)]">${ui('Faction Momentum', '阵营势头信号')}</div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">
                    ${ui(`Clusters of recent releases (${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR}) often align with factions receiving model refreshes, codex spotlights, or active M42 theaters.`, `近期（${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR}）集中推出的新书往往对应获得模型翻新、新圣典或主战场戏份的阵营。`)}
                  </p>
                </div>
                <div class="rounded-lg p-3 bg-[var(--card)] border border-[var(--card-border)] space-y-1">
                  <div class="text-xs font-bold text-[var(--foreground)]">${ui('Localized Side Fiction', '局部独立故事')}</div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">
                    ${ui('Self-contained novels and sub-series that deepen atmosphere and daily life without moving the galactic map—ideal for zero-homework reading.', '不强行推动银河大格局、但氛围与文笔极佳的独立作品与子系列——零门槛入坑首选。')}
                  </p>
                </div>
              </div>
            </div>

            <!-- Part 3: Practical Takeaway for New Readers -->
            <div class="space-y-1.5">
              <h4 class="text-xs font-bold uppercase tracking-wider text-[var(--foreground)]">
                ${ui('3. Practical Takeaway for New Readers', '3. 新手实用阅读建议')}
              </h4>
              <ul class="text-xs text-[var(--muted-foreground)] space-y-1.5 list-disc pl-4 leading-relaxed editorial-guide-prose">
                <li><strong class="text-[var(--foreground)]">${ui('Follow Core Spine first:', '先看核心主线：')}</strong> ${ui('Use the Core Spine filter to trace major galaxy-wide turning points across both active and foundational authors.', '用 Core Spine 筛选串联银河级转折点，无论作者近期是否高产。')}</li>
                <li><strong class="text-[var(--foreground)]">${ui(`Use Active (${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR}) to spot live fronts:`, `用活跃作者（${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR}）追踪当前前线：`)}</strong> ${ui('Recent clusters highlight which M42 storylines GW is currently building out.', '近期密集出书的作者组合往往指向 GW 正在重点推进的 M42 战线。')}</li>
                <li><strong class="text-[var(--foreground)]">${ui('Read Quiet & Legacy as catalog windows only:', '理性看待沉寂与早期标签：')}</strong> ${ui(`These buckets reflect publication dates in this catalog as of ${DATA_AS_OF_YEAR}—never whether an author has retired or how essential their classic books remain.`, `这些分组仅反映截至 ${DATA_AS_OF_YEAR} 年本目录中的出版时间窗口，绝不代表作者已隐退或经典作品过时。`)}</li>
              </ul>
            </div>

            <!-- Interactive Quick-Filter Buttons -->
            <div class="pt-3 border-t border-[var(--card-border)] flex flex-wrap items-center gap-2">
              <button type="button" id="guide-filter-active-core" aria-pressed="${isActiveCoreSelected}" class="${isActiveCoreSelected ? 'ui-btn-primary' : 'ui-btn-secondary'} text-xs">
                ${ui('Show Active Core-Spine Drivers', '筛选活跃核心主线作者')}
              </button>
              <button type="button" id="guide-filter-legacy-core" aria-pressed="${isLegacyCoreSelected}" class="${isLegacyCoreSelected ? 'ui-btn-primary' : 'ui-btn-secondary'} text-xs">
                ${ui('Show Legacy & Quiet Foundations', '筛选沉寂与早期基石作者')}
              </button>
            </div>
          </div>
        </div>

        <!-- Authors Filter & Search Bar -->
        <div class="flex flex-col md:flex-row md:flex-wrap md:items-center md:justify-between gap-2.5">
          <div class="shifts-filter-strip" role="tablist" aria-label="${ui('Filter authors by catalog publication window', '按编目活跃窗口筛选作者')}">
            <div class="ui-seg-group shrink-0">
              ${statusFilters.map(sf => `
                <button type="button" role="tab" aria-selected="${state.authorStatusFilter === sf.id}" data-author-status="${sf.id}" class="ui-seg-btn shrink-0 px-3 ${state.authorStatusFilter === sf.id ? 'is-active' : ''}">
                  <span>${escapeHtml(sf.label)}</span>
                  <span class="ml-1.5 font-mono text-[11px] tabular-nums opacity-75">${sf.cnt}</span>
                </button>
              `).join('')}
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <input id="authors-search-input" type="text" autocomplete="off" spellcheck="false"
              value="${escapeHtml(state.authorSearchQuery || '')}"
              placeholder="${ui(`Search ${allAuthors.length} authors (e.g. Nate Crowley)…`, `搜索全部 ${allAuthors.length} 位作者（如 Nate Crowley）…`)}"
              aria-label="${ui('Search authors', '搜索作者')}"
              class="ui-control px-3 w-full sm:w-64 shrink-0 text-xs" />
            <button type="button" id="authors-core-toggle-btn" aria-pressed="${Boolean(state.authorCoreOnly)}" class="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer border transition-colors whitespace-nowrap ${state.authorCoreOnly ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--content)] text-[var(--muted-foreground)] border-[var(--card-border)] hover:text-[var(--foreground)]'}">
              ${ui('Core Spine Only', '仅核心主线作者')}
            </button>
          </div>
        </div>

        <!-- Sortable Authors Table -->
        <div class="w-full table-scroll-wrap custom-scroll rounded-xl border border-[var(--card-border)] overflow-hidden">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)] bg-[var(--content)] border-b border-[var(--card-border)]">
                <th data-author-sort="name" class="px-2.5 py-2.5 cursor-pointer hover:text-[var(--foreground)] select-none whitespace-nowrap">${ui('Author', '作者')}${sortArrow('name')}</th>
                <th data-author-sort="status" class="px-2.5 py-2.5 cursor-pointer hover:text-[var(--foreground)] select-none whitespace-nowrap">${ui('Activity', '活跃度')}${sortArrow('status')}</th>
                <th data-author-sort="maxYear" class="px-2 py-2.5 text-right cursor-pointer hover:text-[var(--foreground)] select-none whitespace-nowrap">${ui('Span', '跨度')}${sortArrow('maxYear')}</th>
                <th data-author-sort="total" class="px-2 py-2.5 text-right cursor-pointer hover:text-[var(--foreground)] select-none whitespace-nowrap">${ui('Works', '作品数')}${sortArrow('total')}</th>
                <th data-author-sort="core" class="px-2 py-2.5 text-right cursor-pointer hover:text-[var(--foreground)] select-none whitespace-nowrap">${ui('Core', '核心')}${sortArrow('core')}</th>
                <th class="px-2.5 py-2.5 whitespace-nowrap">${ui('Flagships & Eras', '代表作与纪元')}</th>
                <th class="px-2.5 py-2.5 text-right whitespace-nowrap">${ui('Page', '专页')}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--card-border)]">
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      `;

      // Wire live author search input (preserving focus & caret)
      const searchInput = root.querySelector('#authors-search-input');
      if (searchInput) {
        if (hadFocus) {
          searchInput.focus();
          if (selStart !== null) {
            try { searchInput.setSelectionRange(selStart, selStart); } catch (e) {}
          }
        }
        searchInput.addEventListener('input', () => {
          state.authorSearchQuery = searchInput.value;
          renderAuthorsSubTab();
        });
      }

      // Wire collapsible guide toggle (session UI only — no URL change!)
      const toggleBtn = root.querySelector('#author-guide-toggle-btn');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          state.authorGuideOpen = !state.authorGuideOpen;
          renderAuthorsSubTab();
        });
      }

      // Wire quick-filter buttons inside the guide
      const activeCoreBtn = root.querySelector('#guide-filter-active-core');
      if (activeCoreBtn) {
        activeCoreBtn.addEventListener('click', () => {
          state.authorStatusFilter = 'active';
          state.authorCoreOnly = true;
          syncAuthorsUrl(true);
          renderAuthorsSubTab();
        });
      }
      const legacyCoreBtn = root.querySelector('#guide-filter-legacy-core');
      if (legacyCoreBtn) {
        legacyCoreBtn.addEventListener('click', () => {
          state.authorStatusFilter = 'legacy_quiet';
          state.authorCoreOnly = true;
          syncAuthorsUrl(true);
          renderAuthorsSubTab();
        });
      }

      // Wire status filter bar
      root.querySelectorAll('[data-author-status]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.authorStatusFilter = btn.dataset.authorStatus || 'all';
          syncAuthorsUrl(true);
          renderAuthorsSubTab();
        });
      });

      // Wire Core Spine Only toggle
      const coreBtn = root.querySelector('#authors-core-toggle-btn');
      if (coreBtn) {
        coreBtn.addEventListener('click', () => {
          state.authorCoreOnly = !state.authorCoreOnly;
          syncAuthorsUrl(true);
          renderAuthorsSubTab();
        });
      }

      // Wire column sorting
      root.querySelectorAll('[data-author-sort]').forEach(th => {
        th.addEventListener('click', () => {
          const k = th.dataset.authorSort;
          if (state.authorSortKey === k) {
            state.authorSortDir = state.authorSortDir === 'asc' ? 'desc' : 'asc';
          } else {
            state.authorSortKey = k;
            state.authorSortDir = k === 'name' ? 'asc' : 'desc';
          }
          renderAuthorsSubTab();
        });
      });

      // Wire Author name & Books -> open dedicated Author Works sub-page
      root.querySelectorAll('[data-author-books]').forEach(btn => {
        btn.addEventListener('click', () => {
          const authorName = btn.dataset.authorBooks || '';
          if (authorName) openAuthorWorksPage(authorName, { fromSub: 'authors' });
        });
      });
    }

    function openAuthorWorksPage(authorName, opts) {
      const o = opts || {};
      if (!authorName) return;
      if (state.tableSubTab !== 'author') {
        state.tableAuthorPrevSub = o.fromSub || (state.tableSubTab === 'authors' ? 'authors' : (state.tableSubTab === 'author-lanes' ? 'author-lanes' : 'books'));
      }
      state.tableSubTab = 'author';
      state.tableAuthorName = authorName;
      state.tableAuthorSearch = '';
      state.tableAuthorFormat = 'all';
      state.tableAuthorCoreOnly = false;
      state.tableAuthorSortKey = 'order';
      state.tableAuthorSortDir = 'asc';
      if (state.activeTab !== 'table') switchTab('table', { fromHash: true });
      syncAuthorsUrl(Boolean(o.replace));
      renderTable();
      const tbl = document.getElementById('view-table');
      if (tbl) tbl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function renderAuthorWorksSubPage() {
      const root = document.getElementById('table-subview-author');
      if (!root) return;
      const authorName = state.tableAuthorName;
      if (!authorName) {
        state.tableSubTab = 'authors';
        renderTable();
        return;
      }

      const authorBooks = BOOKS.filter(b => parseBookAuthorBuckets(b.author).includes(authorName));
      const years = authorBooks.map(b => b.pubYearNum).filter(y => typeof y === 'number' && y > 0);
      const minYear = years.length ? Math.min(...years) : null;
      const maxYear = years.length ? Math.max(...years) : null;
      const span = minYear && maxYear ? (minYear === maxYear ? String(maxYear) : `${minYear}–${maxYear}`) : '—';
      const coreCount = authorBooks.filter(b => getBookLoreRoles(b).includes('core')).length;
      const rosterEntry = AUTHOR_LANES.find(l => l.authorName === authorName) || null;
      const statusKey = (rosterEntry && (rosterEntry.status === 'active' || rosterEntry.status === 'legacy'))
        ? rosterEntry.status
        : (!maxYear ? 'legacy' : (maxYear >= DATA_AS_OF_YEAR - 3 ? 'active' : (maxYear >= DATA_AS_OF_YEAR - 7 ? 'quiet' : 'legacy')));
      const statusMeta = {
        active: { label: rosterEntry ? ui('Active · 2026 Roster', '活跃 · 2026 名录') : ui(`Active (${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR})`, `活跃（${DATA_AS_OF_YEAR - 3}–${DATA_AS_OF_YEAR}）`), cls: 'author-status-badge--active', dot: 'var(--chart-2)' },
        quiet: { label: ui(`Quiet (${DATA_AS_OF_YEAR - 7}–${DATA_AS_OF_YEAR - 4})`, `沉寂期（${DATA_AS_OF_YEAR - 7}–${DATA_AS_OF_YEAR - 4}）`), cls: 'author-status-badge--quiet', dot: 'var(--warning)' },
        legacy: { label: rosterEntry ? ui('Legacy · Reprints Only', '经典 · 仅再版') : ui(`Legacy (≤${DATA_AS_OF_YEAR - 8})`, `早期编目（≤${DATA_AS_OF_YEAR - 8}）`), cls: 'author-status-badge--legacy', dot: 'var(--muted-foreground)' }
      }[statusKey];

      const fmtCounts = {};
      authorBooks.forEach(b => {
        const f = getBookFormat(b);
        fmtCounts[f] = (fmtCounts[f] || 0) + 1;
      });
      const availableFmts = ALL_FORMATS.filter(f => fmtCounts[f] > 0);
      const eraLabels = [...new Set(authorBooks.map(b => tEra(ERA_MAP[b.era]).short))].filter(Boolean);
      const authorOmniCount = OMNIBUSES.filter(o => (o.bookIds || []).some(bid => authorBooks.some(b => b.id === bid))).length;

      // Filter & sort author's works locally
      const q = normalizeSearchText(state.tableAuthorSearch || '');
      let filtered = authorBooks.filter(b => {
        if (state.tableAuthorFormat !== 'all' && getBookFormat(b) !== state.tableAuthorFormat) return false;
        if (state.tableAuthorCoreOnly && !getBookLoreRoles(b).includes('core')) return false;
        if (q) {
          const hay = normalizeSearchText([b.title, tBookTitle(b), b.series, tBookSeries(b), b.inUniverseDate, b.pubYear, b.keyEvent].join(' '));
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const dir = state.tableAuthorSortDir === 'desc' ? -1 : 1;
      filtered.sort((a, b) => {
        const k = state.tableAuthorSortKey;
        if (k === 'title') return dir * tBookTitle(a, true).localeCompare(tBookTitle(b, true));
        if (k === 'pubYearNum') return dir * ((a.pubYearNum || 0) - (b.pubYearNum || 0)) || (a.order - b.order);
        return dir * (a.order - b.order);
      });

      const countEl = document.getElementById('table-count-label');
      if (countEl) {
        countEl.textContent = isZh()
          ? `显示 ${filtered.length} / ${authorBooks.length} 部（作者页）`
          : `Showing ${filtered.length} of ${authorBooks.length} works`;
      }

      const dispName = authorName === VARIOUS_AUTHORS_BUCKET ? ui(VARIOUS_AUTHORS_BUCKET, '群星 / 选集') : authorName;
      const authorLane = rosterEntry;
      const authorTierLabels = {
        core_pillar: ui('Core Pillar', '核心支柱'),
        modern_regular: ui('Modern Regular', '现代主力'),
        specialized_contributor: ui('Specialized', '专项 / 新锐'),
        other_active: ui('Active Catalog', '活跃书目'),
        legacy: ui('Legacy · Reprints Only', '经典 · 仅再版')
      };
      const authorLaneHtml = authorLane ? `
        <div class="pt-3 border-t border-[var(--card-border)] space-y-2" style="--lane-accent: ${authorLane.accent};">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[var(--card)] text-[var(--foreground)] border border-[var(--card-border)]">${escapeHtml(authorTierLabels[authorLane.tier] || authorLane.tier)}</span>
            <span class="text-xs sm:text-sm font-bold" style="color: ${authorLane.accent};">${escapeHtml(isZh() ? authorLane.zhLaneTitle : authorLane.laneTitle)}</span>
            <span class="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[var(--card)] text-[var(--muted-foreground)] border border-[var(--card-border)]">${escapeHtml(isZh() ? authorLane.zhEraStrength : authorLane.eraStrength)}</span>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            ${(isZh() ? (authorLane.zhSpecialty || authorLane.zhFocusAreas) : (authorLane.specialty || authorLane.focusAreas)).map(tag => `<span class="author-lane-focus-pill">${escapeHtml(tag)}</span>`).join('')}
          </div>
          <p class="text-xs sm:text-[13px] text-[var(--foreground)] leading-relaxed">${escapeHtml(isZh() ? (authorLane.zhFocusNote || authorLane.zhDescription) : (authorLane.focusNote || authorLane.description))}</p>
        </div>
      ` : '';
      const backLabel = state.tableAuthorPrevSub === 'books'
        ? ui('← Back to Books', '← 返回书目列表')
        : (state.tableAuthorPrevSub === 'author-lanes'
          ? ui('← Back to Author Roles', '← 返回作者分工')
          : ui('← Back to Authors', '← 返回作者总览'));

      const rowsHtml = filtered.length ? filtered.map(b => {
        const era = tEra(ERA_MAP[b.era]);
        const track = tTrack(TRACK_MAP[b.track]);
        const dispTitle = tBookTitle(b, true);
        const seriesLine = tBookSeries(b);
        const selectedCls = state.selectedId === b.id ? 'bg-[var(--content)]' : '';
        const scopeTxt = (typeof b.scope === 'string' && b.scope.trim()) ? b.scope.trim() : '';
        return `
          <tr data-author-row-id="${escapeHtml(b.id)}" class="table-row-item cursor-pointer transition-colors hover:bg-[var(--content)] ${selectedCls}">
            <td class="px-2.5 py-2.5 text-right font-mono tabular-nums text-xs text-[var(--muted-foreground)] whitespace-nowrap">${b.order}</td>
            <td class="px-2.5 py-2.5 text-left min-w-[220px]">
              <div class="font-semibold text-[var(--foreground)] leading-snug">${escapeHtml(dispTitle)}</div>
              <div class="text-[11px] text-[var(--muted-foreground)] truncate max-w-[340px]" title="${escapeHtml(seriesLine)}">${escapeHtml(seriesLine)}${scopeTxt ? ` · <span class="font-mono">${escapeHtml(scopeTxt)}</span>` : ''}</div>
            </td>
            <td class="px-2.5 py-2.5 text-left whitespace-nowrap">
              <div class="flex flex-col items-start gap-1">${renderLoreRoleBadgesHtml(b, { compact: true, max: 2 })}${renderGwBadgeHtml(getBookGwStatus(b))}</div>
            </td>
            <td class="px-2.5 py-2.5 text-right font-mono tabular-nums text-xs text-[var(--muted-foreground)] whitespace-nowrap">${escapeHtml(tPubYear(b.pubYear))}</td>
            <td class="px-2.5 py-2.5 text-left text-xs text-[var(--muted-foreground)] whitespace-nowrap">
              <div class="flex items-center gap-1.5">${renderEraBadgeHtml(b)}<span class="font-medium text-[var(--foreground)]">${escapeHtml(era.short)}</span></div>
            </td>
            <td class="px-2.5 py-2.5 text-left text-xs whitespace-nowrap">
              <span class="inline-flex items-center gap-1.5 text-[var(--foreground)]">
                <span class="w-2 h-2 rounded-full shrink-0" style="background: ${track.colorVar};"></span>
                <span>${escapeHtml(track.name)}</span>
              </span>
            </td>
            <td class="px-2.5 py-2.5 text-right whitespace-nowrap">
              <div class="inline-flex items-center gap-1">
                <button type="button" data-author-row-path="${escapeHtml(b.id)}" class="px-2 h-7 rounded-md text-[11px] font-semibold bg-[var(--content)] text-[var(--link)] border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer transition-colors">${ui('Path', '路线')}</button>
                <button type="button" data-author-row-graph="${escapeHtml(b.id)}" class="px-2 h-7 rounded-md text-[11px] font-semibold bg-[var(--content)] text-[var(--foreground)] border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer transition-colors">${ui('Graph →', '图谱 →')}</button>
              </div>
            </td>
          </tr>
        `;
      }).join('') : `
        <tr><td colspan="7" class="px-4 py-8 text-center text-xs text-[var(--muted-foreground)]">${ui('No works by this author match the current filter.', '当前筛选下暂无该作者的匹配作品。')}</td></tr>
      `;

      const sortVal = `${state.tableAuthorSortKey}:${state.tableAuthorSortDir}`;
      const prevFocus = root.querySelector('#author-page-search');
      const hadFocus = Boolean(prevFocus && document.activeElement === prevFocus);
      const selStart = hadFocus && typeof prevFocus.selectionStart === 'number' ? prevFocus.selectionStart : null;

      root.innerHTML = `
        <!-- Back Navigation Bar -->
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="author-page-back-btn" class="ui-btn-secondary text-xs">${backLabel}</button>
            ${state.tableAuthorPrevSub === 'books' ? `<button type="button" id="author-page-all-authors-btn" class="ui-btn-ghost text-xs">${ui('All Authors →', '查看全部作者 →')}</button>` : ''}
          </div>
          <span class="text-xs font-mono text-[var(--muted-foreground)]">${ui('Author Bibliography', '作者作品专页')}</span>
        </div>

        <!-- Author Summary Header Card -->
        <div class="rounded-xl p-4 sm:p-5 bg-[var(--content)] border border-[var(--card-border)] space-y-3">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <h2 class="text-lg sm:text-xl font-bold text-[var(--foreground)]">${escapeHtml(dispName)}</h2>
                <span class="author-status-badge ${statusMeta.cls}">
                  <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${statusMeta.dot};"></span>
                  ${escapeHtml(statusMeta.label)}
                </span>
              </div>
              <p class="text-xs text-[var(--muted-foreground)]">${escapeHtml(eraLabels.join(' · '))}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <div class="px-3 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
                <span class="text-[var(--muted-foreground)]">${ui('Works:', '作品：')}</span>
                <strong class="ml-1 font-mono tabular-nums text-[var(--foreground)]">${authorBooks.length}</strong>
              </div>
              <div class="px-3 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
                <span class="text-[var(--muted-foreground)]">${ui('Core:', '核心：')}</span>
                <strong class="ml-1 font-mono tabular-nums text-[var(--link)]">${coreCount}</strong>
              </div>
              <div class="px-3 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
                <span class="text-[var(--muted-foreground)]">${ui('Span:', '跨度：')}</span>
                <strong class="ml-1 font-mono tabular-nums text-[var(--foreground)]">${escapeHtml(span)}</strong>
              </div>
              ${authorOmniCount ? `
                <div class="px-3 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
                  <span class="text-[var(--muted-foreground)]">${ui('Omnibuses:', '合集：')}</span>
                  <strong class="ml-1 font-mono tabular-nums text-[var(--foreground)]">${authorOmniCount}</strong>
                </div>
              ` : ''}
            </div>
          </div>
          ${authorLaneHtml}
        </div>

        <!-- Author Local Filter Bar -->
        <div class="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2.5">
          <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto sm:flex-1 sm:min-w-[240px]">
            <input id="author-page-search" type="text" autocomplete="off" spellcheck="false"
              value="${escapeHtml(state.tableAuthorSearch || '')}"
              placeholder="${ui('Filter works by title, series, or date…', '按书名、系列或年代筛选该作者作品…')}"
              class="ui-control px-3 w-full sm:w-64 shrink-0" />
            <div class="flex flex-wrap items-center gap-1.5 w-full sm:w-auto" role="group" aria-label="${ui('Filter author works by format', '按体裁筛选作者作品')}">
              <button type="button" data-author-fmt="all" aria-pressed="${state.tableAuthorFormat === 'all'}" class="filter-pill whitespace-nowrap text-xs px-2.5 py-1 rounded-full cursor-pointer border ${state.tableAuthorFormat === 'all' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--content)] text-[var(--muted-foreground)] border-[var(--card-border)]'}">${ui('All', '全部')} ${authorBooks.length}</button>
              ${availableFmts.map(f => `
                <button type="button" data-author-fmt="${escapeHtml(f)}" aria-pressed="${state.tableAuthorFormat === f}" class="filter-pill whitespace-nowrap text-xs px-2.5 py-1 rounded-full cursor-pointer border ${state.tableAuthorFormat === f ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--content)] text-[var(--muted-foreground)] border-[var(--card-border)]'}">${escapeHtml(tFormat(f))} ${fmtCounts[f]}</button>
              `).join('')}
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button type="button" id="author-page-core-btn" aria-pressed="${Boolean(state.tableAuthorCoreOnly)}" class="whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer border transition-colors ${state.tableAuthorCoreOnly ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--content)] text-[var(--muted-foreground)] border-[var(--card-border)] hover:text-[var(--foreground)]'}">
              ${ui('Core Spine Only', '仅核心主线')}
            </button>
            <select id="author-page-sort" aria-label="${ui('Sort author works', '排序作者作品')}" class="ui-control px-2.5 text-xs">
              <option value="order:asc"${sortVal === 'order:asc' ? ' selected' : ''}>${ui('In-Universe Order', '故事内顺序')}</option>
              <option value="pubYearNum:desc"${sortVal === 'pubYearNum:desc' ? ' selected' : ''}>${ui('Newest First', '最新出版')}</option>
              <option value="pubYearNum:asc"${sortVal === 'pubYearNum:asc' ? ' selected' : ''}>${ui('Oldest First', '最早出版')}</option>
              <option value="title:asc"${sortVal === 'title:asc' ? ' selected' : ''}>${ui('Title A–Z', '按书名')}</option>
            </select>
          </div>
        </div>

        <!-- Author Works Table -->
        <div class="w-full table-scroll-wrap custom-scroll rounded-xl border border-[var(--card-border)] overflow-hidden">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)] bg-[var(--content)] border-b border-[var(--card-border)]">
                <th class="px-2.5 py-2.5 text-right whitespace-nowrap">#</th>
                <th class="px-2.5 py-2.5 text-left whitespace-nowrap">${ui('Title, Series &amp; Length', '书名、系列与篇幅')}</th>
                <th class="px-2.5 py-2.5 text-left whitespace-nowrap">${ui('Role', '定位')}</th>
                <th class="px-2.5 py-2.5 text-right whitespace-nowrap">${ui('Pub', '出版')}</th>
                <th class="px-2.5 py-2.5 text-left whitespace-nowrap">${ui('Era', '纪元')}</th>
                <th class="px-2.5 py-2.5 text-left whitespace-nowrap">${ui('Track', '阵营线')}</th>
                <th class="px-2.5 py-2.5 text-right whitespace-nowrap">${ui('Actions', '操作')}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--card-border)]">${rowsHtml}</tbody>
          </table>
        </div>
      `;

      const backBtn = root.querySelector('#author-page-back-btn');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          state.tableSubTab = state.tableAuthorPrevSub === 'books'
            ? 'books'
            : (state.tableAuthorPrevSub === 'author-lanes' ? 'author-lanes' : 'authors');
          state.tableAuthorName = null;
          syncAuthorsUrl(false);
          renderTable();
        });
      }
      const allAuthBtn = root.querySelector('#author-page-all-authors-btn');
      if (allAuthBtn) {
        allAuthBtn.addEventListener('click', () => {
          state.tableSubTab = 'authors';
          state.tableAuthorName = null;
          syncAuthorsUrl(false);
          renderTable();
        });
      }
      const sInp = root.querySelector('#author-page-search');
      if (sInp) {
        let composing = false;
        sInp.addEventListener('compositionstart', () => { composing = true; });
        sInp.addEventListener('compositionend', (ev) => { composing = false; state.tableAuthorSearch = ev.target.value; renderAuthorWorksSubPage(); });
        sInp.addEventListener('input', (ev) => {
          if (composing || ev.isComposing) return;
          state.tableAuthorSearch = ev.target.value;
          renderAuthorWorksSubPage();
        });
        if (hadFocus) {
          sInp.focus();
          if (selStart !== null) {
            try { sInp.setSelectionRange(selStart, selStart); } catch (e) {}
          }
        }
      }
      root.querySelectorAll('[data-author-fmt]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.tableAuthorFormat = btn.dataset.authorFmt;
          renderAuthorWorksSubPage();
        });
      });
      const coreBtn = root.querySelector('#author-page-core-btn');
      if (coreBtn) {
        coreBtn.addEventListener('click', () => {
          state.tableAuthorCoreOnly = !state.tableAuthorCoreOnly;
          renderAuthorWorksSubPage();
        });
      }
      const sortSel = root.querySelector('#author-page-sort');
      if (sortSel) {
        sortSel.addEventListener('change', (ev) => {
          const [k, d] = ev.target.value.split(':');
          state.tableAuthorSortKey = k || 'order';
          state.tableAuthorSortDir = d === 'desc' ? 'desc' : 'asc';
          renderAuthorWorksSubPage();
        });
      }
      root.querySelectorAll('[data-author-row-id]').forEach(tr => {
        tr.addEventListener('click', () => toggleBookSelection(tr.dataset.authorRowId));
      });
      root.querySelectorAll('[data-author-row-path]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          openPathSlicer(btn.dataset.authorRowPath, { tab: 'table' });
        });
      });
      root.querySelectorAll('[data-author-row-graph]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const bid = btn.dataset.authorRowGraph;
          const expanded = ensureBookVisibleForJump(bid);
          state.selectedId = bid;
          state.focusedGraphId = bid;
          state.pinnedOmniId = null;
          state.activePathId = null;
          switchTab('graph');
          if (expanded) pushAppUrl({ tab: 'graph', book: bid, scope: 'all' });
          else pushAppUrl({ tab: 'graph', book: bid });
          if (window.innerWidth >= 1024) openDetailDrawer();
          else { state.drawerOpen = false; syncDrawerDom(); }
          updateAllViews();
          requestAnimationFrame(() => requestAnimationFrame(() => scrollToBookInGraph(bid, true)));
        });
      });
    }

    function filterMainTableByAuthor(authorName) {
      if (!authorName) return;
      const authorBooks = BOOKS.filter(b => parseBookAuthorBuckets(b.author).includes(authorName));
      const cleared = [];

      if (state.search && state.search.trim()) {
        const q = normalizeSearchText(state.search);
        if (authorBooks.some(b => !getBookSearchHaystack(b).includes(q))) {
          state.search = '';
          const si = document.getElementById('search-input');
          if (si) si.value = '';
          cleared.push(ui('Search', '搜索词'));
        }
      }
      const authorHas30 = authorBooks.some(is30kPrequelBook);
      const authorHas40 = authorBooks.some(b => !is30kPrequelBook(b));
      if (authorHas30 && authorHas40 && state.eraScope !== 'all') {
        const prevLbl = state.eraScope === '30k' ? ui('30K Prequel Era', '30K 前传纪元') : ui('40K Only', '仅 40K');
        state.eraScope = 'all';
        state.subEra30k = 'all';
        syncEraSelectOptions();
        cleared.push(prevLbl);
      } else if (authorHas30 && !authorHas40 && state.eraScope === '40k') {
        state.eraScope = '30k';
        state.subEra30k = 'all';
        syncEraSelectOptions();
        cleared.push(ui('40K Only', '仅 40K'));
      } else if (authorHas40 && !authorHas30 && state.eraScope === '30k') {
        state.eraScope = '40k';
        state.subEra30k = 'all';
        syncEraSelectOptions();
        cleared.push(ui('30K Prequel Era', '30K 前传纪元'));
      } else if (state.eraScope === '30k' && state.subEra30k !== 'all' && authorBooks.some(b => get30kSubEra(b) !== state.subEra30k)) {
        state.subEra30k = 'all';
        cleared.push(ui('30K Sub-Era', '30K 子阶段'));
      }
      if (state.era !== 'all' && authorBooks.some(b => b.era !== state.era)) {
        state.era = 'all';
        syncEraSelectOptions();
        cleared.push(ui('Era', '纪元'));
      }
      if (state.track !== 'all' && authorBooks.some(b => b.track !== state.track && !(b.secondaryTracks && b.secondaryTracks.includes(state.track)))) {
        state.track = 'all';
        cleared.push(ui('Track', '阵营线'));
      }
      if (state.activeFactionGuideId && authorBooks.some(b => !bookMatchesActiveFaction(b))) {
        state.activeFactionGuideId = null;
        cleared.push(ui('Faction', '阵营'));
      }
      if (state.formats && state.formats.size < ALL_FORMATS.length && authorBooks.some(b => !state.formats.has(getBookFormat(b)))) {
        state.formats = new Set(ALL_FORMATS);
        state.format = 'all';
        cleared.push(ui('Format', '体裁'));
      }
      if (state.entryOnly && authorBooks.some(b => !b.entryPoint)) {
        state.entryOnly = false;
        const eo = document.getElementById('entry-only-toggle');
        if (eo) eo.checked = false;
        cleared.push(ui('Start Here only', '仅看入门'));
      }
      if (state.cueFilter && state.cueFilter !== 'all' && authorBooks.some(b => !bookMatchesCueFilter(b))) {
        state.cueFilter = 'all';
        cleared.push(ui('Lore cues', '设定线索'));
      }
      if (state.tableGwFilter && state.tableGwFilter !== 'all' && authorBooks.some(b => getBookGwStatus(b) !== state.tableGwFilter)) {
        state.tableGwFilter = 'all';
        cleared.push(ui('Era & Print Status', '纪元与再版'));
      }
      if (state.tableParallelFilter && state.tableParallelFilter !== 'all') {
        state.tableParallelFilter = 'all';
        cleared.push(ui('Parallel Track', '并行支线'));
      }
      if (state.scopeMode !== 'all' && authorBooks.some(b => !bookMatchesScope(b))) {
        const prevScopeLabel = state.scopeMode === 'essential' ? ui('Essential 29', '精简 29 部') : ui('Main & Starters', '核心与入门');
        state.scopeMode = 'all';
        state.autoExpandedNotice = null;
        cleared.push(prevScopeLabel);
      }

      state.tableSubTab = 'books';
      state.tableAuthorName = null;
      state.tableAuthorFilter = authorName;
      state.tableAuthorFilterNotice = cleared.length ? cleared : null;
      if (state.activeTab !== 'table') switchTab('table', { fromHash: true });
      syncScopeBar();
      syncAuthorsUrl(false);
      updateAllViews();
      const tbl = document.getElementById('view-table');
      if (tbl) tbl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function renderAuthorLanesSubTab() {
      const root = document.getElementById('table-subview-lanes');
      if (!root) return;
      const prevFocus = root.querySelector('#lanes-search-input');
      const hadFocus = Boolean(prevFocus && document.activeElement === prevFocus);
      const selStart = hadFocus && typeof prevFocus.selectionStart === 'number' ? prevFocus.selectionStart : null;

      const allAuthorRows = getAuthorCatalogRows();
      const authorRowMap = new Map(allAuthorRows.map(r => [r.name, r]));
      const filteredBooks = getFilteredBooks();
      const laneAuthorSet = new Set(AUTHOR_LANES.map(l => l.authorName));
      const uniqueLaneBookCount = BOOKS.filter(b => parseBookAuthorBuckets(b.author).some(n => laneAuthorSet.has(n))).length;

      const cntAllActive = AUTHOR_LANES.filter(l => l.status === 'active').length;
      const cntCore = AUTHOR_LANES.filter(l => l.tier === 'core_pillar').length;
      const cntModern = AUTHOR_LANES.filter(l => l.tier === 'modern_regular').length;
      const cntSpec = AUTHOR_LANES.filter(l => l.tier === 'specialized_contributor').length;
      const cntLegacy = AUTHOR_LANES.filter(l => l.status === 'legacy' || l.tier === 'legacy').length;

      const tierFilters = [
        { id: 'active', label: ui('All Active', '全部活跃'), cnt: cntAllActive },
        { id: 'core_pillar', label: ui('Core Pillars', '核心支柱'), cnt: cntCore },
        { id: 'modern_regular', label: ui('Modern Regulars', '现代主力'), cnt: cntModern },
        { id: 'specialized_contributor', label: ui('Specialized', '专项 / 新锐'), cnt: cntSpec },
        { id: 'legacy', label: ui('Legacy', '经典 / 仅再版'), cnt: cntLegacy }
      ];
      const activeTier = state.authorLaneTier || 'active';
      const q = normalizeSearchText(state.authorLaneSearch || '');

      const visibleLanes = AUTHOR_LANES.filter(lane => {
        if (activeTier === 'active') {
          if (lane.status !== 'active') return false;
        } else if (activeTier === 'legacy') {
          if (lane.status !== 'legacy' && lane.tier !== 'legacy') return false;
        } else if (lane.tier !== activeTier) {
          return false;
        }
        if (q) {
          const hay = normalizeSearchText([
            lane.authorName,
            lane.shortName,
            lane.laneTitle,
            lane.zhLaneTitle,
            lane.focusNote,
            lane.zhFocusNote,
            lane.toneGenre,
            lane.zhToneGenre,
            lane.description,
            lane.zhDescription,
            ...(lane.specialty || lane.focusAreas || []),
            ...(lane.zhSpecialty || lane.zhFocusAreas || [])
          ].join(' '));
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const countEl = document.getElementById('table-count-label');
      if (countEl) {
        countEl.textContent = isZh()
          ? `显示 ${visibleLanes.length} / ${AUTHOR_LANES.length} 位作者（2026 名录）· 覆盖 ${uniqueLaneBookCount} 部编目作品`
          : `Showing ${visibleLanes.length} of ${AUTHOR_LANES.length} roster authors · ${uniqueLaneBookCount} catalog works`;
      }

      const tierMeta = {
        core_pillar: { label: ui('Core Pillar', '核心支柱'), color: 'var(--primary)' },
        modern_regular: { label: ui('Modern Regular', '现代主力'), color: 'var(--chart-2)' },
        specialized_contributor: { label: ui('Specialized', '专项 / 新锐'), color: 'var(--chart-6)' },
        other_active: { label: ui('Active Catalog', '活跃书目'), color: 'var(--chart-3)' },
        legacy: { label: ui('Legacy · Reprints Only', '经典 · 仅再版'), color: 'var(--muted-foreground)' }
      };

      const rosterDisclaimerHtml = `
        <div class="rounded-xl px-3.5 py-2.5 bg-[var(--content)] border border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]" role="note">
          <span>
            <strong class="text-[var(--foreground)] font-semibold">${ui('2026 Active Black Library Roster:', '2026 黑图书馆活跃作者名录：')}</strong>
            ${ui(
              'Black Library uses a mix of GW staff writers, freelancers, and anthology contributors—this reflects the active roster rather than a fixed corporate headcount.',
              '黑图书馆由 GW 内部作者、自由撰稿人与选集作者共同构成——本表反映 2026 年实际活跃阵容，而非固定企业编制人数。'
            )}
          </span>
        </div>
      `;

      const laneById = Object.fromEntries(AUTHOR_LANES.map(l => [l.id, l]));
      const collabNodes = [
        { type: 'chip', lane: laneById['dan-abnett'], label: ui('Arc Bookends (Abnett)', '宏观起承 (Abnett)') },
        { type: 'sep', text: '→' },
        { type: 'chip', lane: laneById['guy-haley'], label: ui('Frontline & Tech (Haley)', '前线与科技 (Haley)') },
        { type: 'sep', text: '↔' },
        { type: 'chip', lane: laneById['chris-wraight'], label: ui('Terra Politics (Wraight)', '泰拉政治 (Wraight)') },
        { type: 'sep', text: '/' },
        { type: 'chip', lane: laneById['john-french'], label: ui('Espionage & Warp (French)', '谍战与亚空间 (French)') },
        { type: 'sep', text: '↔' },
        { type: 'chip', lane: laneById['aaron-dembski-bowden'], label: ui('Head of Narrative (ADB)', '叙事负责人 (ADB)') },
        { type: 'sep', text: '·' },
        { type: 'chip', lane: laneById['graham-mcneill'], label: ui('Heresy & Ventris (McNeill)', '经典大片 (McNeill)') },
        { type: 'sep', text: '·' },
        { type: 'chip', lane: laneById['gav-thorpe'], label: ui('Dark Angels & Aeldari (Thorpe)', '暗黑天使与灵族 (Thorpe)') }
      ];

      const collabStripHtml = `
        <div class="author-collab-strip space-y-2" role="region" aria-label="${ui('Core Pillars collaboration flow', '核心支柱作者协作链路')}">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-[11px] font-mono font-bold uppercase tracking-wider" style="color: var(--warning);">
              ${ui('Core Pillars · Main Narrative & Macro Arcs', '核心支柱 · 宏观主线叙事分工')}
            </div>
            <span class="text-[11px] text-[var(--muted-foreground)]">${ui('Click any pillar to jump to its card', '点击任意核心支柱定位至对应卡片')}</span>
          </div>
          <div class="author-collab-flow">
            ${collabNodes.map(n => {
              if (n.type === 'sep') return `<span class="author-collab-sep" aria-hidden="true">${n.text}</span>`;
              if (!n.lane) return '';
              return `<button type="button" data-lane-jump="lane-card-${escapeHtml(n.lane.id)}" class="author-collab-chip" style="--lane-accent: ${n.lane.accent};"><span class="w-2 h-2 rounded-full shrink-0" style="background: ${n.lane.accent};"></span><span>${escapeHtml(n.label)}</span></button>`;
            }).join('')}
          </div>
        </div>
      `;

      const filterBarHtml = `
        <div class="flex flex-col lg:flex-row lg:flex-wrap lg:items-center lg:justify-between gap-2.5">
          <div class="shifts-filter-strip" role="tablist" aria-label="${ui('Filter authors by 2026 roster tier', '按 2026 名录梯队筛选作者')}">
            <div class="ui-seg-group shrink-0">
              ${tierFilters.map(t => `
                <button type="button" role="tab" aria-selected="${activeTier === t.id}" data-lane-tier="${t.id}" class="ui-seg-btn shrink-0 px-2.5 sm:px-3 ${activeTier === t.id ? 'is-active' : ''}">
                  <span>${escapeHtml(t.label)}</span>
                  <span class="ml-1.5 font-mono text-[11px] tabular-nums opacity-75">(${t.cnt})</span>
                </button>
              `).join('')}
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            <input id="lanes-search-input" type="text" autocomplete="off" spellcheck="false"
              value="${escapeHtml(state.authorLaneSearch || '')}"
              placeholder="${ui('Search author, faction, or specialty…', '搜索作者、阵营或专长…')}"
              aria-label="${ui('Search author roster', '搜索作者名录')}"
              class="ui-control px-3 w-full sm:w-60 shrink-0 text-xs" />
            <button type="button" id="lanes-browse-all-authors-btn" class="ui-btn-ghost text-xs whitespace-nowrap">
              ${ui(`Browse all ${allAuthorRows.length} authors →`, `浏览全部 ${allAuthorRows.length} 位作者 →`)}
            </button>
          </div>
        </div>
      `;

      const legacyNoteHtml = activeTier === 'legacy' ? `
        <div class="rounded-xl px-3.5 py-2.5 bg-[var(--content)] border border-[var(--card-border)] text-xs text-[var(--muted-foreground)]" style="border-left: 3px solid var(--warning);">
          <strong class="text-[var(--foreground)] font-semibold">${ui('Legacy / Reprint-Only Authors:', '经典 / 仅再版作者说明：')}</strong>
          ${ui(
            'These authors (including Josh Reynolds and Anthony Reynolds) are no longer writing new Black Library books, though their reprints, omnibuses, and back-catalogue classics remain available and widely recommended.',
            '这些作者（包括乔什·雷诺兹、安东尼·雷诺兹等）已不再为黑图书馆撰写新书，但其再版合集与经典目录仍在流通且极具阅读价值。'
          )}
        </div>
      ` : '';

      const cardsHtml = visibleLanes.length ? visibleLanes.map(lane => {
        const rec = authorRowMap.get(lane.authorName) || null;
        const totalInCatalog = rec ? rec.total : 0;
        const coreInCatalog = rec ? rec.core : 0;
        const matchingFiltered = filteredBooks.filter(b => parseBookAuthorBuckets(b.author).includes(lane.authorName)).length;
        const isNarrowed = totalInCatalog > 0 && matchingFiltered < totalInCatalog;

        const isLegacy = lane.status === 'legacy' || lane.tier === 'legacy';
        const statusCls = isLegacy ? 'author-status-badge--legacy' : 'author-status-badge--active';
        const statusDot = isLegacy ? 'var(--muted-foreground)' : 'var(--chart-2)';
        const statusTxt = isLegacy ? ui('Legacy · Reprints Only', '经典 · 仅再版') : ui('Active · 2026', '活跃 · 2026');
        const tm = tierMeta[lane.tier] || tierMeta.other_active;

        const specialtyTags = isZh() ? (lane.zhSpecialty || lane.zhFocusAreas || []) : (lane.specialty || lane.focusAreas || []);
        const focusNote = isZh() ? (lane.zhFocusNote || lane.zhDescription) : (lane.focusNote || lane.description);
        const eraStrength = isZh() ? lane.zhEraStrength : lane.eraStrength;

        const countSummary = totalInCatalog === 0
          ? ui('0 in 40K catalog', '40K 目录收录 0 部')
          : (isZh()
            ? `40K 目录收录 ${totalInCatalog} 部 · 核心 ${coreInCatalog} 部`
            : `${totalInCatalog} ${totalInCatalog === 1 ? 'book' : 'books'} in catalog · ${coreInCatalog} Core`);
        const filteredNote = isNarrowed
          ? (isZh()
            ? `当前筛选下匹配 ${matchingFiltered} 部`
            : `${matchingFiltered} matching current filters`)
          : '';

        return `
          <article id="lane-card-${escapeHtml(lane.id)}" data-lane-tier-card="${escapeHtml(lane.tier)}" class="author-lane-card" style="--lane-accent: ${lane.accent};">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div class="space-y-1 min-w-0">
                <div class="flex flex-wrap items-center gap-1.5">
                  <h3 class="text-base font-bold text-[var(--foreground)] leading-snug">${escapeHtml(lane.authorName)}</h3>
                  <span class="author-status-badge ${statusCls}">
                    <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${statusDot};"></span>
                    ${escapeHtml(statusTxt)}
                  </span>
                </div>
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="px-2 py-0.5 rounded-full text-[10.5px] font-bold" style="background: color-mix(in srgb, ${tm.color} 16%, var(--content)); color: var(--foreground); border: 1px solid color-mix(in srgb, ${tm.color} 40%, transparent);">${escapeHtml(tm.label)}</span>
                  <span class="px-2 py-0.5 rounded-full text-[10.5px] font-mono font-semibold bg-[var(--content)] text-[var(--muted-foreground)] border border-[var(--card-border)]">${escapeHtml(eraStrength)}</span>
                </div>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-1.5">
              ${specialtyTags.slice(0, 3).map(tag => `<span class="author-lane-focus-pill">${escapeHtml(tag)}</span>`).join('')}
            </div>

            <p class="text-xs sm:text-[13px] text-[var(--foreground)] leading-relaxed">${escapeHtml(focusNote)}</p>

            <div class="mt-auto pt-3 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs min-w-0">
                <div class="font-mono font-semibold tabular-nums ${totalInCatalog === 0 ? 'text-[var(--muted-foreground)]' : 'text-[var(--foreground)]'}">${escapeHtml(countSummary)}</div>
                ${filteredNote ? `<div class="text-[11px] text-[var(--muted-foreground)]">${escapeHtml(filteredNote)}</div>` : ''}
              </div>
              <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                <button type="button" data-lane-view-books="${escapeHtml(lane.authorName)}" ${totalInCatalog === 0 ? 'disabled' : ''} class="${totalInCatalog === 0 ? 'ui-btn-secondary opacity-55 cursor-not-allowed' : 'ui-btn-primary'} text-xs px-3 py-1.5">
                  ${totalInCatalog === 0 ? ui('0 in 40K catalog', '40K 目录 0 部') : ui(`View Books (${totalInCatalog}) →`, `查看作品 (${totalInCatalog}) →`)}
                </button>
                ${totalInCatalog > 0 ? `
                  <button type="button" data-lane-open-page="${escapeHtml(lane.authorName)}" class="ui-btn-secondary text-xs px-2.5 py-1.5">
                    ${ui('Author Page', '作者专页')}
                  </button>
                ` : ''}
              </div>
            </div>
          </article>
        `;
      }).join('') : `
        <div class="col-span-full py-10 text-center text-xs text-[var(--muted-foreground)] rounded-xl border border-[var(--card-border)] bg-[var(--content)]">
          ${ui('No authors match your filter. Try clearing search or switching tiers.', '当前筛选下暂无匹配作者。请清空搜索或切换梯队。')}
        </div>
      `;

      root.innerHTML = `
        ${rosterDisclaimerHtml}
        ${collabStripHtml}
        ${filterBarHtml}
        ${legacyNoteHtml}
        <div class="author-lanes-grid">${cardsHtml}</div>
      `;

      const laneSearchInput = root.querySelector('#lanes-search-input');
      if (laneSearchInput) {
        if (hadFocus) {
          laneSearchInput.focus();
          if (selStart !== null) {
            try { laneSearchInput.setSelectionRange(selStart, selStart); } catch (e) {}
          }
        }
        laneSearchInput.addEventListener('input', () => {
          state.authorLaneSearch = laneSearchInput.value;
          renderAuthorLanesSubTab();
        });
      }

      root.querySelectorAll('[data-lane-tier]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.authorLaneTier = btn.dataset.laneTier || 'active';
          syncAuthorsUrl(true);
          renderAuthorLanesSubTab();
        });
      });

      const browseAllBtn = root.querySelector('#lanes-browse-all-authors-btn');
      if (browseAllBtn) {
        browseAllBtn.addEventListener('click', () => {
          state.tableSubTab = 'authors';
          state.tableAuthorName = null;
          syncAuthorsUrl(false);
          renderTable();
        });
      }

      root.querySelectorAll('[data-lane-jump]').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetId = btn.dataset.laneJump;
          if (!document.getElementById(targetId)) {
            state.authorLaneTier = 'active';
            state.authorLaneSearch = '';
            syncAuthorsUrl(true);
            renderAuthorLanesSubTab();
          }
          requestAnimationFrame(() => {
            const el = document.getElementById(targetId);
            if (!el) return;
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.classList.remove('is-pulse');
            void el.offsetWidth;
            el.classList.add('is-pulse');
            setTimeout(() => el.classList.remove('is-pulse'), 1500);
          });
        });
      });

      root.querySelectorAll('[data-lane-view-books]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (btn.disabled) return;
          filterMainTableByAuthor(btn.dataset.laneViewBooks);
        });
      });

      root.querySelectorAll('[data-lane-open-page]').forEach(btn => {
        btn.addEventListener('click', () => {
          openAuthorWorksPage(btn.dataset.laneOpenPage, { fromSub: 'author-lanes' });
        });
      });
    }

    function renderTable() {
      const booksWrap = document.getElementById('table-subview-books');
      const authorsWrap = document.getElementById('table-subview-authors');
      const authorPageWrap = document.getElementById('table-subview-author');
      const lanesWrap = document.getElementById('table-subview-lanes');
      const bTab = document.getElementById('table-subtab-books');
      const aTab = document.getElementById('table-subtab-authors');
      const lTab = document.getElementById('table-subtab-lanes');
      const subHint = document.getElementById('table-sub-hint');
      const authorFilterBar = document.getElementById('table-author-filter-bar');
      const isAuthors = state.tableSubTab === 'authors';
      const isLanes = state.tableSubTab === 'author-lanes';
      const isAuthorPage = state.tableSubTab === 'author' && Boolean(state.tableAuthorName);
      const isBooks = !isAuthors && !isLanes && !isAuthorPage;

      if (bTab) {
        bTab.classList.toggle('is-active', isBooks);
        bTab.setAttribute('aria-selected', String(isBooks));
        bTab.textContent = ui('Books', '书目列表');
      }
      if (aTab) {
        const aActive = isAuthors || (isAuthorPage && state.tableAuthorPrevSub !== 'author-lanes');
        aTab.classList.toggle('is-active', aActive);
        aTab.setAttribute('aria-selected', String(aActive));
        aTab.textContent = ui('Authors', '作者总览');
      }
      if (lTab) {
        const lActive = isLanes || (isAuthorPage && state.tableAuthorPrevSub === 'author-lanes');
        lTab.classList.toggle('is-active', lActive);
        lTab.setAttribute('aria-selected', String(lActive));
        lTab.textContent = ui('Author Roles', '作者分工');
      }
      if (booksWrap) booksWrap.classList.toggle('hidden', !isBooks);
      if (authorsWrap) authorsWrap.classList.toggle('hidden', !isAuthors);
      if (authorPageWrap) authorPageWrap.classList.toggle('hidden', !isAuthorPage);
      if (lanesWrap) lanesWrap.classList.toggle('hidden', !isLanes);
      const gwBarPre = document.getElementById('table-gw-bar');
      if (gwBarPre) gwBarPre.classList.toggle('hidden', !isBooks);
      const pBarPre = document.getElementById('table-parallel-bar');
      if (pBarPre) pBarPre.classList.toggle('hidden', !isBooks);
      if (authorFilterBar && !isBooks) authorFilterBar.classList.add('hidden');
      if (subHint) subHint.classList.toggle('sm:hidden', !isBooks);

      if (isAuthorPage) {
        renderAuthorWorksSubPage();
        return;
      }
      if (isAuthors) {
        renderAuthorsSubTab();
        return;
      }
      if (isLanes) {
        renderAuthorLanesSubTab();
        return;
      }

      const tbody = document.getElementById('books-table-body');
      let baseFiltered = getFilteredBooks().slice();
      if (state.tableAuthorFilter) {
        baseFiltered = baseFiltered.filter(b => parseBookAuthorBuckets(b.author).includes(state.tableAuthorFilter));
      }
      if (authorFilterBar) {
        if (state.tableAuthorFilter) {
          const totalByAuthor = BOOKS.filter(b => parseBookAuthorBuckets(b.author).includes(state.tableAuthorFilter)).length;
          const clearedNote = Array.isArray(state.tableAuthorFilterNotice) && state.tableAuthorFilterNotice.length
            ? (isZh()
              ? `已自动清除冲突筛选：${state.tableAuthorFilterNotice.join('、')}`
              : `Cleared conflicting filters: ${state.tableAuthorFilterNotice.join(', ')}`)
            : '';
          authorFilterBar.classList.remove('hidden');
          authorFilterBar.innerHTML = `
            <div class="flex flex-wrap items-center gap-2 min-w-0">
              <span class="font-semibold text-[var(--foreground)]">${ui('Author filter:', '作者筛选：')}</span>
              <span class="px-2.5 py-0.5 rounded-full font-semibold bg-[var(--card)] text-[var(--link)] border border-[var(--primary)]">${escapeHtml(state.tableAuthorFilter)}</span>
              <span class="font-mono tabular-nums text-[var(--muted-foreground)]">${isZh() ? `显示 ${baseFiltered.length} / ${totalByAuthor} 部` : `${baseFiltered.length} of ${totalByAuthor} catalog works`}</span>
              ${clearedNote ? `<span class="text-[11px] text-[var(--muted-foreground)]">· ${escapeHtml(clearedNote)}</span>` : ''}
            </div>
            <div class="flex flex-wrap items-center gap-1.5 shrink-0">
              <button type="button" id="table-back-to-lanes-btn" class="ui-btn-ghost text-xs px-2 py-1">${ui('← Author Roles', '← 作者分工')}</button>
              <button type="button" id="table-clear-author-filter-btn" class="ui-btn-secondary text-xs px-2.5 py-1">${ui('× Clear author filter', '× 清除作者筛选')}</button>
            </div>
          `;
          const backLanesBtn = authorFilterBar.querySelector('#table-back-to-lanes-btn');
          if (backLanesBtn) {
            backLanesBtn.addEventListener('click', () => {
              state.tableSubTab = 'author-lanes';
              syncAuthorsUrl(false);
              renderTable();
            });
          }
          const clrBtn = authorFilterBar.querySelector('#table-clear-author-filter-btn');
          if (clrBtn) {
            clrBtn.addEventListener('click', () => {
              state.tableAuthorFilter = null;
              state.tableAuthorFilterNotice = null;
              syncAuthorsUrl(true);
              renderTable();
            });
          }
        } else {
          authorFilterBar.classList.add('hidden');
          authorFilterBar.innerHTML = '';
        }
      }
      const gwCounts = { all: baseFiltered.length, current: 0, classic: 0, 'pre-retcon': 0, oop: 0 };
      baseFiltered.forEach(b => { gwCounts[getBookGwStatus(b)]++; });
      const gwBar = document.getElementById('table-gw-bar');
      if (gwBar) {
        gwBar.classList.toggle('hidden', !isBooks);
        gwBar.innerHTML = renderGwFilterBarHtml(gwCounts, state.tableGwFilter || 'all', 'gw-filter', 'Era & Print Status:', '纪元与再版：');
        gwBar.querySelectorAll('[data-gw-filter]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tableGwFilter = btn.dataset.gwFilter;
            renderTable();
          });
        });
      }
      const gwFiltered = state.tableGwFilter && state.tableGwFilter !== 'all'
        ? baseFiltered.filter(b => getBookGwStatus(b) === state.tableGwFilter)
        : baseFiltered;
      const pBar = document.getElementById('table-parallel-bar');
      if (pBar) {
        pBar.classList.toggle('hidden', !isBooks || state.eraScope === '30k');
        const matchesParallelFilter = (b, key) => {
          if (key === 'all') return true;
          if (key === 'm42-spine') return Boolean(M42_SPINE_STEP_MAP[b.id]);
          if (key === 'parallel-all') return Boolean(PARALLEL_ENTRY_MAP[b.id]);
          return Boolean(PARALLEL_ENTRY_MAP[b.id] && PARALLEL_ENTRY_MAP[b.id].track.id === key);
        };
        const pChoices = [
          { id: 'all', label: ui('All', '全部'), count: gwFiltered.length },
          { id: 'm42-spine', label: ui('M42 Core Spine', 'M42 核心主线'), count: gwFiltered.filter(b => matchesParallelFilter(b, 'm42-spine')).length },
          { id: 'parallel-all', label: ui('All Parallel', '全部并行支线'), count: gwFiltered.filter(b => matchesParallelFilter(b, 'parallel-all')).length },
          ...PARALLEL_TRACKS.map(tr => ({
            id: tr.id,
            label: isZh() ? tr.zhShortLabel : tr.shortLabel,
            count: gwFiltered.filter(b => matchesParallelFilter(b, tr.id)).length
          }))
        ];
        const curPF = state.tableParallelFilter || 'all';
        pBar.innerHTML = `<span class="text-[11px] font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('M42 Spine & Parallel:', 'M42 主线与并行支线：')}</span>` +
          pChoices.map(ch => `<button type="button" data-table-pfilter="${escapeHtml(ch.id)}" aria-pressed="${curPF === ch.id}" class="filter-pill text-[11px] px-2.5 py-0.5 rounded-full cursor-pointer border transition-colors ${curPF === ch.id ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--card-border)] hover:text-[var(--foreground)]'}">${escapeHtml(ch.label)} <span class="font-mono tabular-nums opacity-80">${ch.count}</span></button>`).join('');
        pBar.querySelectorAll('[data-table-pfilter]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tableParallelFilter = btn.dataset.tablePfilter;
            if (state.tableParallelFilter !== 'all' && state.tableParallelFilter !== 'm42-spine' && state.scopeMode !== 'all') {
              setShowParallelTracks(true, { skipUrl: true });
              return;
            }
            renderTable();
          });
        });
      }
      const filtered = state.tableParallelFilter && state.tableParallelFilter !== 'all'
        ? gwFiltered.filter(b => {
            if (state.tableParallelFilter === 'm42-spine') return Boolean(M42_SPINE_STEP_MAP[b.id]);
            if (state.tableParallelFilter === 'parallel-all') return Boolean(PARALLEL_ENTRY_MAP[b.id]);
            return Boolean(PARALLEL_ENTRY_MAP[b.id] && PARALLEL_ENTRY_MAP[b.id].track.id === state.tableParallelFilter);
          })
        : gwFiltered;

      filtered.sort((a, b) => {
        let va = a[state.sortKey];
        let vb = b[state.sortKey];
        if (state.sortKey === 'era') {
          va = ERA_MAP[a.era].index;
          vb = ERA_MAP[b.era].index;
        } else if (state.sortKey === 'loreRoleSort') {
          va = getBookLoreRoleSortRank(a);
          vb = getBookLoreRoleSortRank(b);
        } else if (typeof va === 'string') {
          va = va.toLowerCase();
          vb = vb.toLowerCase();
        }
        if (va < vb) return state.sortDir === 'asc' ? -1 : 1;
        if (va > vb) return state.sortDir === 'asc' ? 1 : -1;
        return a.order - b.order;
      });

      const tableEraTotal = getEraScopePoolBooks().length;
      document.getElementById('table-count-label').textContent = isZh()
        ? `共显示 ${filtered.length} / ${tableEraTotal} 条记录`
        : `Showing ${filtered.length} of ${tableEraTotal} entries`;

      // Update sort indicators & active column highlight
      document.querySelectorAll('.sort-th').forEach(th => {
        const ind = th.querySelector('.sort-ind');
        const active = th.dataset.sort === state.sortKey;
        th.style.color = active ? 'var(--foreground)' : '';
        if (active) {
          ind.textContent = state.sortDir === 'asc' ? '▲' : '▼';
          ind.style.color = 'var(--primary)';
        } else {
          ind.textContent = '';
          ind.style.color = '';
        }
      });

      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="9" class="px-4 py-8 text-center text-sm text-[var(--muted-foreground)]">${ui('No books match your current filters.', '当前筛选条件下暂无匹配书目。')}</td></tr>`;
        return;
      }

      const groupBy30kSubEra = state.eraScope === '30k' && state.sortKey === 'order' && state.sortDir === 'asc';
      if (groupBy30kSubEra) {
        const subEraOrder = { crusade: 0, early_heresy: 1, mid_heresy: 2, siege: 3, scouring: 4 };
        filtered.sort((a, b) => {
          const sa = subEraOrder[get30kSubEra(a)] ?? 99;
          const sb = subEraOrder[get30kSubEra(b)] ?? 99;
          if (sa !== sb) return sa - sb;
          return a.order - b.order;
        });
      }
      let prev30kSubEra = null;
      const subEraCountsInTable = {};
      if (groupBy30kSubEra) {
        filtered.forEach(bk => {
          const sid = get30kSubEra(bk);
          if (sid) subEraCountsInTable[sid] = (subEraCountsInTable[sid] || 0) + 1;
        });
      }
      tbody.innerHTML = filtered.map(b => {
        let subEraHeaderRow = '';
        if (groupBy30kSubEra) {
          const sid = get30kSubEra(b);
          if (sid && sid !== prev30kSubEra) {
            prev30kSubEra = sid;
            const se = tSubEra30k(THIRTY_K_SUB_ERA_MAP[sid]);
            subEraHeaderRow = `<tr class="subera-group-row"><td colspan="9"><div class="flex flex-wrap items-center justify-between gap-2"><div class="flex flex-wrap items-baseline gap-2"><span class="font-mono text-xs font-bold" style="color: var(--warning);">${escapeHtml(se.range)}</span><span class="text-xs sm:text-sm font-bold text-[var(--foreground)]">${escapeHtml(se.label)}</span><span class="text-xs text-[var(--muted-foreground)] hidden md:inline">${escapeHtml(se.desc)}</span></div><span class="font-mono text-xs tabular-nums text-[var(--muted-foreground)]">${isZh() ? `${subEraCountsInTable[sid] || 0} 部` : `${subEraCountsInTable[sid] || 0} ${(subEraCountsInTable[sid] || 0) === 1 ? 'work' : 'works'}`}</span></div></td></tr>`;
          }
        }
        const era = tEra(ERA_MAP[b.era]);
        const track = tTrack(TRACK_MAP[b.track]);
        const omnis = (BOOK_TO_OMNIS[b.id] || []).filter(o => o.bookIds.some(bid => BOOK_MAP[bid] && bookMatchesEraScope(BOOK_MAP[bid], state.eraScope, true)));
        const cues = getBookLoreCues(b);
        const selectedCls = (state.drawerOpen && !state.pinnedOmniId && state.selectedId === b.id) ? 'table-row-selected' : 'hover:bg-[var(--content)]';
        const firstOmni = omnis[0];
        const dispTitle = tBookTitle(b);
        const enSub = isZh() && dispTitle !== b.title ? `<span class="text-[11px] font-normal text-[var(--muted-foreground)]">(${escapeHtml(b.title)})</span>` : '';
        const seriesLine = `${tBookSeries(b)} · ${tFormat(getBookFormat(b))}${b.editionNote ? ' · ' + tBookField(b, 'editionNote') : ''}`;

        // Build compact Connected To relationship chips (Direct Sequel/Prequel, Omnibus, Map World, Cross-Era)
        const connChips = [];
        const tblOutSplit = getCrossEraEdgesForBook(b.id, 'out');
        const tblInSplit = getCrossEraEdgesForBook(b.id, 'in');
        const outEdge = tblOutSplit.visible.find(e => e.type === 'solid') || tblOutSplit.visible[0];
        const inEdge = !outEdge ? (tblInSplit.visible.find(e => e.type === 'solid') || tblInSplit.visible[0]) : null;
        if (outEdge && BOOK_MAP[outEdge.to]) {
          const nb = BOOK_MAP[outEdge.to];
          const isDupN = BOOKS.filter(x => x.title.toLowerCase() === nb.title.toLowerCase()).length > 1;
          const nt = tBookTitle(nb, true) + (isDupN ? ` (${nb.author.split(' ').slice(-1)[0]} '${String(nb.pubYearNum).slice(-2)})` : '');
          connChips.push(`
            <button type="button" data-table-book="${escapeHtml(nb.id)}" title="${escapeHtml(ui('Next: ', '后续：') + nt)}" class="table-conn-chip max-w-full inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--content)] text-[var(--foreground)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
              <span class="shrink-0" style="color: var(--link);">→</span>
              <span class="truncate">${escapeHtml(nt)}</span>
            </button>
          `);
        } else if (inEdge && BOOK_MAP[inEdge.from]) {
          const pb = BOOK_MAP[inEdge.from];
          const isDupP = BOOKS.filter(x => x.title.toLowerCase() === pb.title.toLowerCase()).length > 1;
          const pt = tBookTitle(pb, true) + (isDupP ? ` (${pb.author.split(' ').slice(-1)[0]} '${String(pb.pubYearNum).slice(-2)})` : '');
          connChips.push(`
            <button type="button" data-table-book="${escapeHtml(pb.id)}" title="${escapeHtml(ui('Before: ', '前置：') + pt)}" class="table-conn-chip max-w-full inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--content)] text-[var(--foreground)] border border-transparent hover:border-[var(--warning)] cursor-pointer transition-colors">
              <span class="shrink-0" style="color: var(--warning);">←</span>
              <span class="truncate">${escapeHtml(pt)}</span>
            </button>
          `);
        }
        if (firstOmni) {
          const ot = tOmniTitle(firstOmni);
          connChips.push(`
            <button type="button" data-table-omni="${escapeHtml(firstOmni.id)}" title="${escapeHtml(ot)}" class="table-omni-chip inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--content)] text-[var(--foreground)] cursor-pointer text-left border border-transparent hover:border-[var(--chart-6)] transition-colors">
              <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${firstOmni.status === 'New / Announced' ? 'var(--warning)' : 'var(--chart-6)'};"></span>
              <span>${escapeHtml(ot)}</span>
            </button>
          `);
        } else if (cues.mapLoc) {
          const wn = tLoc(cues.mapLoc, 'short');
          connChips.push(`
            <button type="button" data-table-world="${escapeHtml(cues.mapLoc.id)}" title="${escapeHtml(ui('View on Galaxy Map: ', '在星图中查看：') + tLoc(cues.mapLoc, 'name'))}" class="table-world-chip max-w-full inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--content)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
              <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${cues.mapLoc.color};"></span>
              <span class="truncate">${escapeHtml(wn)}</span>
            </button>
          `);
        }
        if (connChips.length < 2 && tblInSplit.hidden.length) {
          connChips.push(renderCrossEraLinkPillsHtml(tblInSplit.hidden, 'in'));
        } else if (connChips.length < 2 && tblOutSplit.hidden.length) {
          connChips.push(renderCrossEraLinkPillsHtml(tblOutSplit.hidden, 'out'));
        }
        const connectedCellHtml = connChips.length
          ? `<div class="flex flex-col items-start gap-1 min-w-0">${connChips.slice(0, 2).join('')}</div>`
          : `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] bg-[var(--content)] text-[var(--muted-foreground)]">${ui('Standalone', '独立单本')}</span>`;
        const mapLocId = getBookGalaxyLocId(b);
        return subEraHeaderRow + `
          <tr data-id="${b.id}" class="table-row-item cursor-pointer transition-colors ${selectedCls}">
            <td class="col-num text-right font-mono tabular-nums text-xs text-[var(--muted-foreground)]">${b.order}</td>
            <td class="col-title text-left">
              <div class="table-title-cell">
                <div class="table-book-title">
                  <span>${escapeHtml(dispTitle)}</span>
                  ${enSub ? ` ${enSub}` : ''}
                </div>
                <div class="table-book-series" title="${escapeHtml(seriesLine)}">${escapeHtml(seriesLine)}</div>
              </div>
            </td>
            <td class="col-role text-left">
              <div class="flex flex-col items-start gap-1 min-w-0">${renderLoreRoleBadgesHtml(b, { compact: true, max: 2 })}${renderGwBadgeHtml(getBookGwStatus(b))}${(() => {
                const pt = PARALLEL_ENTRY_MAP[b.id];
                if (pt) {
                  const ab = BOOK_MAP[pt.entry.anchorBookId];
                  const tip = `${isZh() ? pt.track.zhTitle : pt.track.title} (${ui('anchored to #', '锚定于第 ')}${pt.anchorStep} ${ab ? tBookTitle(ab) : ''})`;
                  return `<span class="parallel-track-pill" style="--track-accent: ${pt.track.accent};" title="${escapeHtml(tip)}">⇢ ${escapeHtml(isZh() ? pt.track.zhShortLabel : pt.track.shortLabel)}</span>`;
                }
                const sp = M42_SPINE_STEP_MAP[b.id];
                if (sp) {
                  return `<span class="m42-spine-chip" title="${escapeHtml(ui(`M42 Core Spine · Step #${sp.step} of 8`, `M42 核心主线 · 第 ${sp.step} / 8 步`))}">M42 #${sp.step}</span>`;
                }
                return '';
              })()}</div>
            </td>
            <td class="col-author text-left text-xs sm:text-sm text-[var(--foreground)] break-words" title="${escapeHtml(b.author)}">${parseBookAuthorBuckets(b.author).map(an => `<button type="button" data-open-author="${escapeHtml(an)}" class="text-left font-medium text-[var(--link)] hover:underline cursor-pointer">${escapeHtml(an === VARIOUS_AUTHORS_BUCKET ? b.author : an)}</button>`).join(', ')}</td>
            <td class="col-pub text-right font-mono tabular-nums text-xs text-[var(--muted-foreground)] break-words">${escapeHtml(tPubYear(b.pubYear))}</td>
            <td class="col-era text-left text-xs text-[var(--muted-foreground)] break-words">
              <div class="flex flex-col items-start gap-0.5">
                <div class="flex items-center gap-1.5 flex-wrap">${renderEraBadgeHtml(b)}<span class="font-medium text-[var(--foreground)]">${escapeHtml(era.short)}</span></div>
                <span class="font-mono tabular-nums text-[11px] text-[var(--muted-foreground)]">${escapeHtml(b.inUniverseDate)}</span>
              </div>
            </td>
            <td class="col-track text-left">
              <span class="inline-flex items-start gap-2 text-xs text-[var(--foreground)] min-w-0">
                <span class="w-2 h-2 rounded-full shrink-0 mt-1" style="background: ${track.colorVar};"></span>
                <span class="break-words min-w-0">${escapeHtml(track.name)}</span>
              </span>
            </td>
            <td class="col-connected text-left">${connectedCellHtml}</td>
            <td class="col-actions text-right relative whitespace-nowrap">
              <div class="inline-flex items-center justify-end gap-1">
                <button type="button" data-row-path="${b.id}" title="${escapeHtml(ui('Path to this book', '查看前置阅读路线'))}" aria-label="${escapeHtml(ui(`Path to ${b.title}`, `查看《${dispTitle}》前置路线`))}"
                  class="row-action-path -mt-1 inline-flex items-center justify-center px-2 h-7 rounded-md text-[11px] font-semibold bg-[var(--content)] text-[var(--link)] border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer transition-colors">
                  ${ui('Path', '路线')}
                </button>
                <button type="button" data-row-menu="${b.id}" aria-label="${escapeHtml(ui(`More actions for ${b.title}`, `更多操作：${dispTitle}`))}"
                  class="row-menu-btn -mt-1 inline-flex items-center justify-center w-8 h-8 rounded-md text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--content)] cursor-pointer">
                  ···
                </button>
              </div>
              <div class="row-menu-popover hidden" data-menu-panel="${b.id}">
                <button type="button" class="row-menu-item row-action-path-menu" data-id="${b.id}">${ui('Path to this book', '阅读前置路线')}</button>
                <button type="button" class="row-menu-item row-action-inspect" data-id="${b.id}">${ui('Inspect details', '查看详情')}</button>
                <button type="button" class="row-menu-item row-action-locate" data-id="${b.id}">${ui('Jump to Graph', '在图谱中定位')}</button>
                ${mapLocId ? `<button type="button" class="row-menu-item row-action-map" data-world="${escapeHtml(mapLocId)}">${ui('View on Map', '在星图中查看')}</button>` : ''}
                ${firstOmni ? `<button type="button" class="row-menu-item row-action-omni" data-omni="${firstOmni.id}">${ui('Pin ', '定位合集：')}${escapeHtml(tOmniTitle(firstOmni))}</button>` : ''}
              </div>
            </td>
          </tr>
        `;
      }).join('');

      tbody.querySelectorAll('.table-row-item').forEach(tr => {
        tr.addEventListener('click', () => {
          toggleBookSelection(tr.dataset.id);
        });
      });
      tbody.querySelectorAll('[data-open-author]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          openAuthorWorksPage(btn.dataset.openAuthor, { fromSub: 'books' });
        });
      });

      // Row overflow (...) menu handlers
      tbody.querySelectorAll('.row-menu-btn').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const id = btn.dataset.rowMenu;
          const panel = tbody.querySelector(`.row-menu-popover[data-menu-panel="${id}"]`);
          const wasOpen = panel && !panel.classList.contains('hidden');
          tbody.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
          if (panel && !wasOpen) panel.classList.remove('hidden');
        });
      });
      tbody.querySelectorAll('.row-action-path').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          openPathSlicer(btn.dataset.rowPath, { tab: 'table' });
        });
      });
      tbody.querySelectorAll('.row-action-path-menu').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          tbody.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
          openPathSlicer(btn.dataset.id, { tab: 'table' });
        });
      });
      tbody.querySelectorAll('.row-action-inspect').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          tbody.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
          state.selectedId = btn.dataset.id;
          state.focusedGraphId = btn.dataset.id;
          state.pinnedOmniId = null;
          openDetailDrawer();
          renderTable();
          applyHighlightClasses();
        });
      });
      tbody.querySelectorAll('.row-action-locate').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const bid = btn.dataset.id;
          tbody.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
          ensureBookVisibleForJump(bid);
          state.selectedId = bid;
          state.focusedGraphId = bid;
          state.activePathId = null;
          state.pinnedOmniId = null;
          switchTab('graph');
          updateAllViews();
          requestAnimationFrame(() => scrollToBookInGraph(bid));
        });
      });
      tbody.querySelectorAll('.row-action-map').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          tbody.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
          navigateFromShiftJump({ view: 'map', world: btn.dataset.world });
        });
      });
      tbody.querySelectorAll('.table-conn-chip').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const bid = btn.dataset.tableBook;
          const expanded = ensureBookVisibleForJump(bid);
          if (expanded) {
            updateAllViews();
            pushAppUrl({ tab: state.activeTab, book: bid, scope: 'all' });
          }
          toggleBookSelection(bid);
        });
      });
      tbody.querySelectorAll('[data-cross-era-jump-book]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          jumpToCrossEraBook(btn.getAttribute('data-cross-era-jump-book'), btn.getAttribute('data-cross-era-jump-scope'));
        });
      });
      tbody.querySelectorAll('.table-world-chip').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          navigateFromShiftJump({ view: 'map', world: btn.dataset.tableWorld });
        });
      });
      tbody.querySelectorAll('.row-action-omni').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const oid = btn.dataset.omni;
          tbody.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
          ensureOmniVisibleForJump(oid);
          state.pinnedOmniId = oid;
          state.selectedId = null;
          state.focusedGraphId = null;
          state.activePathId = null;
          switchTab('graph');
          openDetailDrawer();
          updateAllViews();
          requestAnimationFrame(() => scrollToOmniInGraph(oid));
        });
      });

      // Hovering an Omnibus chip in the table highlights all related book rows; clicking jumps to Graph
      tbody.querySelectorAll('.table-omni-chip').forEach(chip => {
        chip.addEventListener('mouseenter', () => {
          const o = OMNI_MAP[chip.dataset.tableOmni];
          if (!o) return;
          const set = new Set(o.bookIds);
          tbody.querySelectorAll('.table-row-item').forEach(r => {
            if (set.has(r.dataset.id)) {
              r.style.outline = '2px solid var(--chart-6)';
              r.style.outlineOffset = '-2px';
            } else {
              r.style.opacity = '0.4';
            }
          });
        });
        chip.addEventListener('mouseleave', () => {
          tbody.querySelectorAll('.table-row-item').forEach(r => {
            r.style.outline = '';
            r.style.outlineOffset = '';
            r.style.opacity = '';
          });
        });
        chip.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const oid = chip.dataset.tableOmni;
          state.pinnedOmniId = oid;
          state.selectedId = null;
          state.focusedGraphId = null;
          state.activePathId = null;
          switchTab('graph');
          openDetailDrawer();
          updateAllViews();
          requestAnimationFrame(() => scrollToOmniInGraph(oid));
        });
      });
    }

    // =========================================================================
    // 9. PRIMER & READING PATHS RENDERING
    // =========================================================================
    function setShowParallelTracks(enabled, opts) {
      const o = opts || {};
      const next = Boolean(enabled);
      state.showParallelTracks = next;
      if (next && state.scopeMode !== 'all') {
        state.scopeMode = 'all';
        state.autoExpandedNotice = null;
      } else if (!next && state.scopeMode === 'all') {
        state.scopeMode = 'core';
        state.autoExpandedNotice = null;
      }
      const pLegBtn = document.getElementById('toggle-parallel-link-btn');
      if (pLegBtn) {
        pLegBtn.classList.toggle('is-off', !state.showParallelTracks);
        pLegBtn.setAttribute('aria-pressed', String(state.showParallelTracks));
      }
      if (!o.skipUrl) {
        pushAppUrl({
          tab: state.activeTab,
          era: state.era !== 'all' ? state.era : undefined,
          faction: state.activeFactionGuideId || undefined,
          scope: state.scopeMode !== 'core' ? state.scopeMode : undefined
        }, true);
      }
      updateAllViews();
    }

    const M42_FACTION_META = {
      custodes:      { color: '#D97706', ink: '#0f172a', en: 'Custodes / Terra', zh: '禁军 / 泰拉' },
      inquisition:   { color: '#F59E0B', ink: '#0f172a', en: 'Inquisition',      zh: '审判庭' },
      'death-guard': { color: '#84CC16', ink: '#0f172a', en: 'Death Guard',      zh: '死亡守卫' },
      navy:          { color: '#38BDF8', ink: '#0f172a', en: 'Imperial Navy',    zh: '帝国海军' },
      'blood-angels':{ color: '#DC2626', ink: '#ffffff', en: 'Blood Angels',     zh: '圣血天使' },
      ultramarines:  { color: '#2563EB', ink: '#ffffff', en: 'Ultramarines',     zh: '极限战士' },
      mechanicus:    { color: '#E11D48', ink: '#ffffff', en: 'Mechanicus',       zh: '机械教' },
      spears:        { color: '#60A5FA', ink: '#0f172a', en: "Emperor's Spears", zh: '帝皇之矛' },
      'dark-angels': { color: '#15803D', ink: '#ffffff', en: 'Dark Angels',      zh: '黑暗天使' },
      necrons:       { color: '#10B981', ink: '#0f172a', en: 'Necrons',          zh: '太空死灵' },
      tyranids:      { color: '#A855F7', ink: '#ffffff', en: 'Tyranids',         zh: '泰伦虫族' },
      chaos:         { color: '#7C3AED', ink: '#ffffff', en: 'Chaos Legions',    zh: '混沌军团' },
      guard:         { color: '#64748B', ink: '#ffffff', en: 'Astra Militarum',  zh: '星界军' },
      aeldari:       { color: '#06B6D4', ink: '#0f172a', en: 'Aeldari',          zh: '艾达灵族' },
      orks:          { color: '#22C55E', ink: '#0f172a', en: 'Orks',             zh: '欧克蛮人' },
      tau:           { color: '#F97316', ink: '#0f172a', en: "T'au Empire",      zh: '钛帝国' },
      templars:      { color: '#94A3B8', ink: '#0f172a', en: 'Black Templars',   zh: '黑色圣堂' },
      sisters:       { color: '#EC4899', ink: '#ffffff', en: 'Sisters of Battle',zh: '战斗修女' },
      default:       { color: '#6366F1', ink: '#ffffff', en: 'Imperium',         zh: '人类帝国' }
    };

    function getBookFactionColorMeta(bk) {
      if (!bk) return M42_FACTION_META.default;
      const matchFactionStr = (s) => {
        if (!s) return null;
        if (/custodes|high lords|sisters of silence/.test(s)) return M42_FACTION_META.custodes;
        if (/inquisition/.test(s)) return M42_FACTION_META.inquisition;
        if (/death guard|nurgle/.test(s)) return M42_FACTION_META['death-guard'];
        if (/imperial navy/.test(s)) return M42_FACTION_META.navy;
        if (/blood angels|flesh tearers/.test(s)) return M42_FACTION_META['blood-angels'];
        if (/black templars/.test(s)) return M42_FACTION_META.templars;
        if (/dark angels|fallen/.test(s)) return M42_FACTION_META['dark-angels'];
        if (/ultramarines|primaris marines/.test(s)) return M42_FACTION_META.ultramarines;
        if (/mechanicus|mechanicum/.test(s)) return M42_FACTION_META.mechanicus;
        if (/emperor's spears/.test(s)) return M42_FACTION_META.spears;
        if (/necron/.test(s)) return M42_FACTION_META.necrons;
        if (/tyranid|genestealer/.test(s)) return M42_FACTION_META.tyranids;
        if (/aeldari|drukhari|ynnari|harlequin/.test(s)) return M42_FACTION_META.aeldari;
        if (/\bork/.test(s)) return M42_FACTION_META.orks;
        if (/t'au/.test(s)) return M42_FACTION_META.tau;
        if (/sororitas|sisters of battle/.test(s)) return M42_FACTION_META.sisters;
        if (/astra militarum|cadian|krieg|tanith|valhallan/.test(s)) return M42_FACTION_META.guard;
        if (/chaos|night lords|black legion|word bearers|thousand sons|world eaters|iron warriors|emperor's children|alpha legion|red corsairs/.test(s)) return M42_FACTION_META.chaos;
        return null;
      };
      const list = Array.isArray(bk.factions) ? bk.factions : [];
      for (let i = 0; i < list.length; i++) {
        const hit = matchFactionStr(String(list[i] || '').toLowerCase());
        if (hit) return hit;
      }
      return M42_FACTION_META.default;
    }

    // Same-author cohesive M42 reading arcs (read 1 author voice straight through,
    // with faction color coding instead of uniform numbered blue circles!)
    const M42_AUTHOR_ARCS = [
      {
        id: 'chris-wraight',
        author: 'Chris Wraight',
        title: 'Part 1 · Holy Terra, Inquisition & The Great Rift',
        zhTitle: '第一部分 · 神圣泰拉、审判庭与大裂隙',
        subtitle: 'One author voice across Terra politics, Golden Throne conspiracies, and the Rift opening.',
        zhSubtitle: '同一作者视角贯穿泰拉政治、黄金王座阴谋与大裂隙开启。',
        lanes: [
          {
            factionKey: 'custodes',
            arcLabel: 'Watchers of the Throne',
            zhArcLabel: '《王座守望者》双部曲',
            timing: 'Cadia Falls → Indomitus Launch',
            zhTiming: '卡迪亚陨落 → 远征启航',
            bookIds: ['emperors-legion', 'regents-shadow']
          },
          {
            factionKey: 'inquisition',
            arcLabel: 'Vaults of Terra (Same-Author Trilogy)',
            zhArcLabel: '《泰拉地库》同作者三部曲',
            timing: 'Concurrent w/ Watchers of the Throne',
            zhTiming: '与《王座守望者》并行',
            bookIds: ['carrion-throne', 'hollow-dark-city', 'the-dark-city']
          },
          {
            factionKey: 'death-guard',
            arcLabel: 'Chaos POV · Great Rift Opens',
            zhArcLabel: '混沌视角 · 大裂隙开启',
            timing: 'Same Rift Moment (Traitor Side)',
            zhTiming: '同一大裂隙时刻（叛军视角）',
            bookIds: ['lords-of-silence']
          },
          {
            factionKey: 'navy',
            arcLabel: 'Optional Standalone (Same Author)',
            zhArcLabel: '同作者可选独立篇',
            timing: 'Indomitus Fleet Gothic Horror',
            zhTiming: '不屈远征舰队哥特恐怖',
            bookIds: ['sea-of-souls']
          }
        ]
      },
      {
        id: 'guy-haley',
        author: 'Guy Haley',
        title: 'Part 2 · Baal, Indomitus, Plague Wars & Cawl',
        zhTitle: '第二部分 · 巴尔、不屈远征、瘟疫战争与考尔',
        subtitle: 'One continuous macro-plot author from Dante & Baal through Guilliman, Plague War, and Archmagos.',
        zhSubtitle: '单一主线作者连贯串联但丁与巴尔、基里曼、瘟疫战争与《大贤者》。',
        lanes: [
          {
            factionKey: 'blood-angels',
            arcLabel: 'Lords of Blood Trilogy',
            zhArcLabel: '《鲜血领主》三部曲',
            timing: 'Imperium Nihilus Front',
            zhTiming: '暗黑帝国前线',
            bookIds: ['dante', 'devastation-of-baal', 'darkness-in-the-blood']
          },
          {
            factionKey: 'ultramarines',
            arcLabel: 'Dawn of Fire Key Picks → Dark Imperium Trilogy',
            zhArcLabel: '《烈焰黎明》精选 → 《黑暗帝国》三部曲',
            timing: 'Indomitus Crusade → Plague War',
            zhTiming: '不屈远征 → 瘟疫战争',
            bookIds: ['avenging-son', 'throne-of-light', 'the-silent-king-novel', 'dark-imperium', 'plague-war', 'godblight']
          },
          {
            factionKey: 'mechanicus',
            arcLabel: 'Belisarius Cawl Arc',
            zhArcLabel: '贝利撒留·考尔三部曲',
            timing: 'Post-Plague War → Latest M42',
            zhTiming: '瘟疫战争后 → M42 最新前沿',
            bookIds: ['cawl-great-work', 'genefather', 'archmagos']
          }
        ]
      }
    ];

    function renderM42CoreSpineSection() {
      const root = document.getElementById('m42-spine-parallel-section');
      if (!root) return;

      // Dedicated 30K Prequel Era sub-era roadmap when viewing 30K mode
      if (state.eraScope === '30k') {
        const subCounts = {};
        THIRTY_K_SUB_ERAS.forEach(s => { subCounts[s.id] = 0; });
        BOOKS.filter(is30kPrequelBook).forEach(b => {
          const sid = get30kSubEra(b);
          if (sid && subCounts[sid] !== undefined) subCounts[sid]++;
        });
        root.innerHTML = `
          <div class="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 pb-4 border-b border-[var(--card-border)]">
            <div class="space-y-1.5 prose-measure">
              <div class="flex flex-wrap items-center gap-2">
                <h2 class="text-base sm:text-lg font-bold text-[var(--foreground)]">
                  ${ui('30K Prequel Era (M30–M31) — 5 Historical Phases', '30K 前传纪元（M30–M31）— 五大历史阶段')}
                </h2>
                <span class="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold" style="background: color-mix(in srgb, var(--warning) 18%, var(--content)); color: var(--foreground); border: 1px solid color-mix(in srgb, var(--warning) 45%, transparent);">
                  ${BOOKS.filter(is30kPrequelBook).length} ${ui('catalog works', '部收录作品')}
                </span>
              </div>
              <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                ${ui(
                  'Isolated from the modern M41–M42 timeline so Horus Heresy, Siege of Terra, and The Scouring never clutter current 40K reading lists. Jump directly into any phase below.',
                  '已与现代 M41–M42 时间线隔离，避免荷鲁斯之乱、泰拉围城与大清洗干扰当代 40K 阅读顺序。点击下方任意阶段即可直达对应书单。'
                )}
              </p>
            </div>
            <button type="button" id="primer-back-40k-btn" class="ui-btn-secondary text-xs shrink-0">
              ${ui('← Back to M41–M42', '← 返回 M41–M42')}
            </button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
            ${THIRTY_K_SUB_ERAS.map((se, i) => {
              const ts = tSubEra30k(se);
              const cnt = subCounts[se.id] || 0;
              return `
                <div class="subera-overview-card">
                  <div class="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span style="color: var(--warning);" class="font-bold">0${i + 1} · ${escapeHtml(ts.range)}</span>
                    <span class="text-[var(--muted-foreground)] tabular-nums">${cnt}</span>
                  </div>
                  <h3 class="text-sm font-bold text-[var(--foreground)] leading-snug">${escapeHtml(ts.label)}</h3>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed flex-1">${escapeHtml(ts.desc)}</p>
                  <div class="pt-2 flex flex-wrap gap-1.5">
                    <button type="button" data-open-subera-tab="graph" data-open-subera-id="${se.id}" class="ui-btn-secondary text-[11px] px-2.5 py-1 flex-1">${ui('Graph →', '图谱 →')}</button>
                    <button type="button" data-open-subera-tab="table" data-open-subera-id="${se.id}" class="ui-btn-ghost text-[11px] px-2 py-1">${ui('Table', '表格')}</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
        const b40 = root.querySelector('#primer-back-40k-btn');
        if (b40) b40.addEventListener('click', () => setEraScope('40k', { scrollToTop: true }));
        root.querySelectorAll('[data-open-subera-tab]').forEach(btn => {
          btn.addEventListener('click', () => {
            const tab = btn.getAttribute('data-open-subera-tab');
            const sid = btn.getAttribute('data-open-subera-id');
            state.eraScope = '30k';
            state.subEra30k = sid;
            state.era = 'all';
            state.scopeMode = 'all';
            syncEraSelectOptions();
            switchTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
        });
        return;
      }

      const spineMode = state.primerSpineMode === 'chrono8' ? 'chrono8' : 'author';
      const showParallel = Boolean(state.showParallelTracks);
      const activeCat = state.primerParallelCategory || 'all';
      const totalParallel = Object.keys(PARALLEL_ENTRY_MAP).length;
      const trackCounts = {};
      PARALLEL_TRACKS.forEach(tr => {
        trackCounts[tr.id] = tr.entries.filter(en => Boolean(BOOK_MAP[en.bookId])).length;
      });

      const catPills = [
        { id: 'all', label: ui('All Tracks', '全部支线'), count: totalParallel, accent: 'var(--primary)' },
        ...PARALLEL_TRACKS.map(tr => ({
          id: tr.id,
          label: isZh() ? tr.zhShortLabel : tr.shortLabel,
          count: trackCounts[tr.id] || 0,
          accent: tr.accent
        }))
      ];

      // Faction color key across all colors used in the M42 highway
      const legendKeys = ['custodes', 'inquisition', 'death-guard', 'navy', 'blood-angels', 'ultramarines', 'mechanicus', 'spears', 'dark-angels', 'necrons', 'tyranids'];
      const factionLegendHtml = `
        <div class="flex flex-wrap items-center gap-1.5" aria-label="${ui('Faction color key', '阵营配色图例')}">
          <span class="text-[11px] font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('Faction Colors:', '阵营配色：')}</span>
          ${legendKeys.map(k => {
            const fm = M42_FACTION_META[k];
            return `<span class="m42-faction-pill" style="--faction-accent: ${fm.color};"><span class="m42-faction-dot"></span><span>${escapeHtml(isZh() ? fm.zh : fm.en)}</span></span>`;
          }).join('')}
        </div>
      `;

      // Parallel tracks (other authors & fronts) shelf displayed AFTER same-author runs
      const otherAuthorTrackIds = ['nihilus', 'xenos'];
      const otherParallelEntries = PARALLEL_TRACKS
        .filter(tr => spineMode === 'author' ? otherAuthorTrackIds.includes(tr.id) : true)
        .filter(tr => activeCat === 'all' || tr.id === activeCat)
        .map(tr => ({
          track: tr,
          entries: tr.entries.filter(en => {
            const pb = BOOK_MAP[en.bookId];
            if (!pb) return false;
            if (spineMode === 'author' && (en.bookId === 'darkness-in-the-blood')) return false;
            return true;
          })
        }))
        .filter(g => g.entries.length > 0);

      const renderAuthorArcsHtml = () => M42_AUTHOR_ARCS.map(arc => {
        const totalInArc = arc.lanes.reduce((s, l) => s + l.bookIds.filter(id => Boolean(BOOK_MAP[id])).length, 0);
        return `
          <div class="m42-author-block space-y-3">
            <div class="flex flex-wrap items-start justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
              <div class="space-y-0.5">
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="text-sm sm:text-base font-bold text-[var(--foreground)]">${escapeHtml(isZh() ? arc.zhTitle : arc.title)}</h3>
                  <span class="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[var(--card)] text-[var(--foreground)] border border-[var(--card-border)]">${escapeHtml(arc.author)} · ${totalInArc} ${ui('books', '部')}</span>
                </div>
                <p class="text-xs text-[var(--muted-foreground)]">${escapeHtml(isZh() ? arc.zhSubtitle : arc.subtitle)}</p>
              </div>
            </div>
            <div class="space-y-2.5">
              ${arc.lanes.map(lane => {
                const fm = M42_FACTION_META[lane.factionKey] || M42_FACTION_META.default;
                const bks = lane.bookIds.map(id => BOOK_MAP[id]).filter(Boolean);
                return `
                  <div class="m42-faction-lane space-y-2" style="--faction-accent: ${fm.color};">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <div class="flex flex-wrap items-center gap-2">
                        <span class="m42-faction-pill" style="--faction-accent: ${fm.color};"><span class="m42-faction-dot"></span><span>${escapeHtml(isZh() ? fm.zh : fm.en)}</span></span>
                        <span class="text-xs font-bold text-[var(--foreground)]">${escapeHtml(isZh() ? lane.zhArcLabel : lane.arcLabel)}</span>
                      </div>
                      <span class="text-[11px] font-mono text-[var(--muted-foreground)]">${escapeHtml(isZh() ? lane.zhTiming : lane.timing)}</span>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      ${bks.map((bk, idx) => {
                        const isSel = state.drawerOpen && !state.pinnedOmniId && state.selectedId === bk.id;
                        const coreStep = M42_SPINE_STEP_MAP[bk.id];
                        return `
                          <div class="m42-author-book-card ${isSel ? 'ring-2' : ''}" style="--faction-accent: ${fm.color}; ${isSel ? `box-shadow: 0 0 0 2px ${fm.color};` : ''}">
                            <div class="flex items-start justify-between gap-2">
                              <button type="button" data-m42-inspect="${escapeHtml(bk.id)}" class="text-left text-xs font-bold text-[var(--foreground)] hover:text-[var(--link)] leading-snug cursor-pointer">
                                <span class="inline-flex items-center justify-center w-4 h-4 rounded-full text-[10px] font-mono font-extrabold mr-1 align-middle" style="background: ${fm.color}; color: ${fm.ink};">${idx + 1}</span>
                                ${escapeHtml(tBookTitle(bk))}
                              </button>
                              <span class="text-[10.5px] font-mono tabular-nums text-[var(--muted-foreground)] shrink-0">${escapeHtml(tPubYear(bk.pubYear))}</span>
                            </div>
                            <div class="flex flex-wrap items-center gap-1.5 text-[10.5px] text-[var(--muted-foreground)]">
                              ${coreStep ? `<span class="px-1.5 py-0 rounded font-mono font-bold" style="background: color-mix(in srgb, ${fm.color} 16%, transparent); color: var(--foreground);">Core #${coreStep.step}</span>` : ''}
                              ${bk.scope ? `<span class="font-mono">${escapeHtml(bk.scope)}</span>` : ''}
                              <button type="button" data-m42-graph="${escapeHtml(bk.id)}" class="ml-auto font-semibold text-[var(--link)] hover:underline cursor-pointer">${ui('Timeline →', '时间线 →')}</button>
                            </div>
                          </div>
                        `;
                      }).join('')}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('');

      const parallelShelfHtml = showParallel ? `
        <div class="m42-parallel-shelf space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm font-bold text-[var(--foreground)]">${ui('Parallel Tracks — Other Authors & Fronts', '并行支线 — 其他作者与外围战线')}</h3>
              <p class="text-xs text-[var(--muted-foreground)]">${ui('Branch into these side-fronts anytime after finishing Chris Wraight or Guy Haley’s arcs above.', '读完上方 Chris Wraight 与 Guy Haley 同作者主线后，可随时按阵营自由切入下列并行战线。')}</p>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${otherParallelEntries.map(grp => `
              <div class="m42-parallel-card space-y-2" style="--track-accent: ${grp.track.accent};">
                <div class="text-xs font-bold text-[var(--foreground)]">${escapeHtml(isZh() ? grp.track.zhTitle : grp.track.title)}</div>
                <div class="space-y-1.5">
                  ${grp.entries.map(en => {
                    const pb = BOOK_MAP[en.bookId];
                    if (!pb) return '';
                    const fm = getBookFactionColorMeta(pb);
                    return `
                      <div class="rounded-lg px-2.5 py-2 bg-[var(--card)] border border-[var(--card-border)] flex flex-col gap-1" style="border-left: 3px solid ${fm.color};">
                        <div class="flex items-start justify-between gap-2">
                          <button type="button" data-m42-inspect="${escapeHtml(pb.id)}" class="text-left text-xs font-bold text-[var(--foreground)] hover:text-[var(--link)] leading-snug cursor-pointer">${escapeHtml(tBookTitle(pb))}</button>
                          <span class="m42-faction-pill shrink-0" style="--faction-accent: ${fm.color}; padding: 0 6px; font-size: 10px;"><span class="m42-faction-dot" style="width:6px;height:6px;"></span><span>${escapeHtml(isZh() ? fm.zh : fm.en)}</span></span>
                        </div>
                        <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
                          <span>${escapeHtml(pb.author)}</span><span>·</span><span class="font-mono">${escapeHtml(tPubYear(pb.pubYear))}</span>
                          ${pb.scope ? `<span>·</span><span class="font-mono">${escapeHtml(pb.scope)}</span>` : ''}
                          <button type="button" data-m42-graph="${escapeHtml(pb.id)}" class="ml-auto font-semibold text-[var(--link)] hover:underline cursor-pointer">${ui('Timeline →', '时间线 →')}</button>
                        </div>
                        <p class="text-[11px] text-[var(--muted-foreground)] leading-snug">${escapeHtml(isZh() ? en.zhNote : en.note)}</p>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : '';

      const rowsHtml = M42_CORE_SPINE.map(sp => {
        const bk = BOOK_MAP[sp.bookId];
        if (!bk) return '';
        const rawParallels = (PARALLEL_BY_ANCHOR[sp.bookId] || []).filter(item =>
          activeCat === 'all' || item.track.id === activeCat
        );
        const allAnchorParallels = PARALLEL_BY_ANCHOR[sp.bookId] || [];

        // Group parallel entries by track for clean side-cards
        const byTrack = [];
        const seenTrack = new Map();
        rawParallels.forEach(item => {
          let grp = seenTrack.get(item.track.id);
          if (!grp) {
            grp = { track: item.track, entries: [] };
            seenTrack.set(item.track.id, grp);
            byTrack.push(grp);
          }
          grp.entries.push(item.entry);
        });

        const renderTrackCardInner = (grp) => {
          const tr = grp.track;
          const trShort = isZh() ? tr.zhShortLabel : tr.shortLabel;
          const trTitle = isZh() ? tr.zhTitle : tr.title;
          const timingTxt = grp.entries[0] ? (isZh() ? grp.entries[0].zhTiming : grp.entries[0].timing) : '';
          return `
            <div class="m42-parallel-card space-y-2" style="--track-accent: ${tr.accent};">
              <div class="flex flex-wrap items-center justify-between gap-1.5">
                <span class="parallel-track-pill" style="--track-accent: ${tr.accent};">⇢ ${escapeHtml(trShort)}</span>
                <span class="text-[11px] font-mono text-[var(--muted-foreground)]">${escapeHtml(timingTxt)}</span>
              </div>
              <div class="text-[11px] font-semibold text-[var(--muted-foreground)]">${escapeHtml(trTitle)}</div>
              <div class="space-y-1.5">
                ${grp.entries.map(en => {
                  const pb = BOOK_MAP[en.bookId];
                  if (!pb) return '';
                  const note = isZh() ? en.zhNote : en.note;
                  return `
                    <div class="rounded-lg px-2.5 py-2 bg-[var(--card)] border border-[var(--card-border)] flex flex-col gap-1">
                      <div class="flex items-start justify-between gap-2">
                        <button type="button" data-m42-inspect="${escapeHtml(pb.id)}" class="text-left text-xs font-bold text-[var(--foreground)] hover:text-[var(--link)] leading-snug cursor-pointer">
                          ${escapeHtml(tBookTitle(pb))}
                        </button>
                        <button type="button" data-m42-graph="${escapeHtml(pb.id)}" class="text-[11px] font-semibold text-[var(--link)] hover:underline shrink-0 cursor-pointer">
                          ${ui('Graph →', '图谱 →')}
                        </button>
                      </div>
                      <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
                        <span>${escapeHtml(pb.author)}</span>
                        <span>·</span>
                        <span class="font-mono tabular-nums">${escapeHtml(tPubYear(pb.pubYear))}</span>
                        ${pb.scope ? `<span>·</span><span class="font-mono">${escapeHtml(pb.scope)}</span>` : ''}
                      </div>
                      <p class="text-[11px] text-[var(--muted-foreground)] leading-snug">${escapeHtml(note)}</p>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        };

        const desktopBranchHtml = showParallel && byTrack.length
          ? `<div class="m42-parallel-branch m42-parallel-desktop flex-col gap-2.5">${byTrack.map(renderTrackCardInner).join('')}</div>`
          : (showParallel ? `<div class="m42-parallel-desktop items-center text-[11px] text-[var(--muted-foreground)] italic pt-3">${ui('Pure Core Spine milestone — stay on the main highway.', '纯主线节点 —— 顺着主干继续阅读即可。')}</div>` : '');

        const mobileAccordionHtml = showParallel && byTrack.length
          ? `
            <details class="parallel-mobile-accordion mt-2">
              <summary class="cursor-pointer select-none flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold bg-[var(--content)] text-[var(--foreground)] border border-dashed border-[var(--card-border)]">
                <span class="inline-flex items-center gap-1.5">
                  <span>+ ${rawParallels.length} ${isZh() ? '部并行支线读物' : (rawParallels.length === 1 ? 'parallel read' : 'parallel reads')}</span>
                </span>
                <span class="inline-flex flex-wrap items-center gap-1">
                  ${byTrack.map(g => `<span class="parallel-track-pill" style="--track-accent: ${g.track.accent};">${escapeHtml(isZh() ? g.track.zhShortLabel : g.track.shortLabel)}</span>`).join('')}
                </span>
              </summary>
              <div class="mt-2 space-y-2">${byTrack.map(renderTrackCardInner).join('')}</div>
            </details>
          `
          : '';

        const isSel = state.drawerOpen && !state.pinnedOmniId && state.selectedId === bk.id;
        const fm = getBookFactionColorMeta(bk);
        return `
          <div class="m42-highway-row">
            <div class="min-w-0">
              <div class="m42-spine-card ${isSel ? 'ring-2' : ''}" style="--faction-accent: ${fm.color}; --faction-ink: ${fm.ink}; ${isSel ? `box-shadow: 0 0 0 2px ${fm.color};` : ''}">
                <div class="flex items-start gap-3">
                  <span class="m42-step-num shrink-0" style="--faction-accent: ${fm.color}; --faction-ink: ${fm.ink};" aria-label="${ui(`Step ${sp.step} of 8`, `第 ${sp.step} / 8 步`)}">${sp.step}</span>
                  <div class="min-w-0 flex-1 space-y-1.5">
                    <div class="flex flex-wrap items-start justify-between gap-2">
                      <button type="button" data-m42-inspect="${escapeHtml(bk.id)}" class="text-left text-sm sm:text-[15px] font-bold text-[var(--foreground)] hover:text-[var(--link)] leading-snug cursor-pointer">
                        ${escapeHtml(tBookTitle(bk))}
                      </button>
                      <span class="font-mono text-[11px] tabular-nums text-[var(--muted-foreground)] shrink-0">${escapeHtml(tPubYear(bk.pubYear))}</span>
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
                      <span class="m42-faction-pill" style="--faction-accent: ${fm.color};"><span class="m42-faction-dot"></span><span>${escapeHtml(isZh() ? fm.zh : fm.en)}</span></span>
                      <span class="font-semibold text-[var(--secondary-foreground)]">${escapeHtml(bk.author)}</span>
                      <span>·</span>
                      <span class="font-mono text-[11px]">${escapeHtml(bk.inUniverseDate)}</span>
                      ${bk.scope ? `<span>·</span><span class="font-mono text-[11px]">${escapeHtml(bk.scope)}</span>` : ''}
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5">
                      ${renderLoreRoleBadgesHtml(bk, { compact: true, max: 2 })}
                      ${!showParallel && allAnchorParallels.length ? `
                        <button type="button" data-m42-expand-parallel="1" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--content)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] border border-dashed border-[var(--card-border)] cursor-pointer transition-colors">
                          + ${allAnchorParallels.length} ${isZh() ? '部并行支线' : (allAnchorParallels.length === 1 ? 'parallel read' : 'parallel reads')}
                        </button>
                      ` : ''}
                    </div>
                    <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(isZh() ? sp.zhRoleNote : sp.roleNote)}</p>
                    <div class="pt-1 flex flex-wrap items-center gap-2 text-xs">
                      <button type="button" data-m42-inspect="${escapeHtml(bk.id)}" class="ui-btn-secondary text-[11px] px-2.5 py-1">${ui('Details', '查看详情')}</button>
                      <button type="button" data-m42-slice="${escapeHtml(bk.id)}" class="ui-btn-ghost text-[11px] px-2 py-1">${ui('Path', '前置路线')}</button>
                      <button type="button" data-m42-graph="${escapeHtml(bk.id)}" class="text-[11px] font-semibold text-[var(--link)] hover:underline ml-auto cursor-pointer">${ui('Open in Graph →', '在图谱中查看 →')}</button>
                    </div>
                  </div>
                </div>
              </div>
              ${mobileAccordionHtml}
            </div>
            ${desktopBranchHtml}
          </div>
        `;
      }).join('');

      root.innerHTML = `
        <div class="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 pb-4 border-b border-[var(--card-border)]">
          <div class="space-y-1.5 prose-measure">
            <div class="flex flex-wrap items-center gap-2">
              <h2 class="text-base sm:text-lg font-bold text-[var(--foreground)]">
                ${spineMode === 'author'
                  ? ui('M42 Reading Path — By Same Author, Then Parallel Tracks', 'M42 阅读路线 — 先读同作者主线，再看并行支线')
                  : ui('M42 Core Spine (8 Books) & Parallel Tracks', 'M42 核心主线（8 部）与并行支线')}
              </h2>
            </div>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
              ${spineMode === 'author'
                ? ui(
                  'Grouped by author so the tone and characters stay seamless — color-coded by faction so you can spot Custodes, Inquisition, Blood Angels, Ultramarines, and Mechanicus at a glance.',
                  '按同一作者串联阅读，保持文风与人物连贯；并使用阵营配色区分禁军、审判庭、圣血天使、极限战士与机械教，一眼辨识。'
                )
                : ui(
                  'Strict chronological order across the 8 core books — color-coded by faction so every step stands apart cleanly.',
                  '按时间顺序排列 8 部核心主线，并以阵营配色区分每一步。'
                )}
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <div class="ui-seg-group shrink-0" role="group" aria-label="${ui('M42 path layout', 'M42 路线排列方式')}">
              <button type="button" data-primer-spine-mode="author" aria-pressed="${spineMode === 'author'}" class="ui-seg-btn px-2.5 text-xs ${spineMode === 'author' ? 'is-active' : ''}">${ui('By Author (19)', '按作者 (19)')}</button>
              <button type="button" data-primer-spine-mode="chrono8" aria-pressed="${spineMode === 'chrono8'}" class="ui-seg-btn px-2.5 text-xs ${spineMode === 'chrono8' ? 'is-active' : ''}">${ui('Core 8 Timeline', '核心 8 部')}</button>
            </div>
            <button type="button" id="primer-parallel-toggle" aria-pressed="${showParallel}" class="${showParallel ? 'ui-btn-primary' : 'ui-btn-secondary'} text-xs">
              <span>${ui('Parallel Tracks', '并行支线')}</span>
              <span class="ml-1 font-mono tabular-nums opacity-85">${showParallel ? ui('ON', '开') : ui('OFF', '关')}</span>
            </button>
            <button type="button" id="primer-highlight-m42-btn" class="ui-btn-secondary text-xs">
              ${ui('Highlight in Timeline →', '在时间线高亮 →')}
            </button>
          </div>
        </div>

        ${factionLegendHtml}

        ${spineMode === 'author'
          ? `
            <div class="space-y-4">
              ${renderAuthorArcsHtml()}
              ${showParallel
                ? parallelShelfHtml
                : `<div class="text-xs text-[var(--muted-foreground)] bg-[var(--content)] rounded-lg px-3 py-2 border border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2">
                    <span>${ui('Read Chris Wraight → Guy Haley straight through first. Parallel Tracks (Nihilus, The Lion, Necrons, Tyranids) stay tucked below.', '先顺读 Chris Wraight → Guy Haley 同作者主线。暗黑帝国、狮王、死灵与泰伦支线折叠于下方。')}</span>
                    <button type="button" data-m42-expand-parallel="1" class="text-[var(--link)] font-semibold hover:underline cursor-pointer shrink-0">${ui('Show Parallel Tracks →', '展开并行支线 →')}</button>
                  </div>`
              }
            </div>
          `
          : `
            ${showParallel ? `
              <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="${ui('Filter parallel tracks by category', '按类别筛选并行支线')}">
                <span class="text-[11px] font-semibold text-[var(--muted-foreground)] mr-1">${ui('Parallel Track:', '并行支线：')}</span>
                ${catPills.map(cp => `
                  <button type="button" data-primer-pcat="${escapeHtml(cp.id)}" aria-pressed="${activeCat === cp.id}" class="filter-pill text-xs px-2.5 py-1 rounded-full cursor-pointer border transition-colors ${activeCat === cp.id ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--content)] text-[var(--muted-foreground)] border-[var(--card-border)] hover:text-[var(--foreground)]'}">
                    <span>${escapeHtml(cp.label)}</span>
                    <span class="ml-1 font-mono tabular-nums opacity-80">${cp.count}</span>
                  </button>
                `).join('')}
              </div>
            ` : `
              <div class="text-xs text-[var(--muted-foreground)] bg-[var(--content)] rounded-lg px-3 py-2 border border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2">
                <span>${ui('Core Spine Only — Parallel Tracks are tucked away to keep the 8-book main highway clean.', '当前处于核心主线精简模式 —— 并行支线已折叠，保持 8 部主干清晰易读。')}</span>
                <button type="button" data-m42-expand-parallel="1" class="text-[var(--link)] font-semibold hover:underline cursor-pointer shrink-0">${ui(`Reveal all ${totalParallel} parallel reads →`, `展开全部 ${totalParallel} 部并行支线 →`)}</button>
              </div>
            `}
            <div class="m42-highway ${showParallel ? '' : 'is-spine-only'} space-y-3.5">
              ${rowsHtml}
            </div>
          `
        }

        <aside class="era-bridge-callout flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4" role="note" aria-label="${ui('30K Prequel Era bridge note', '30K 前传纪元跳转提示')}">
          <p class="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed prose-measure">
            ${isZh()
              ? '想了解基里曼、莱昂、阿巴顿或考尔背后的神话往史？切换到 <strong>30K 前传纪元（M30–M31）</strong>视图即可探索《荷鲁斯之乱》《泰拉围城》与《大清洗》，且不会干扰 M42 主线顺序。'
              : 'Looking for the mythic backstory behind Guilliman, the Lion, Abaddon, or Cawl? Switch to the <strong>30K Prequel Era (M30–M31)</strong> view to explore the Horus Heresy, Siege of Terra, and The Scouring without cluttering M42.'}
          </p>
          <button type="button" id="primer-switch-30k-bridge-btn" class="ui-btn-secondary text-xs shrink-0 self-start sm:self-center" style="border-color: var(--warning);">
            ${ui('30K Prequel Era (M30–M31) →', '切换至 30K 前传纪元 →')}
          </button>
        </aside>
      `;

      const bridge30kBtn = root.querySelector('#primer-switch-30k-bridge-btn');
      if (bridge30kBtn) {
        bridge30kBtn.addEventListener('click', () => setEraScope('30k', { scrollToTop: true }));
      }
      const toggleBtn = root.querySelector('#primer-parallel-toggle');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => setShowParallelTracks(!state.showParallelTracks));
      }
      root.querySelectorAll('[data-primer-spine-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.primerSpineMode = btn.getAttribute('data-primer-spine-mode') === 'chrono8' ? 'chrono8' : 'author';
          renderM42CoreSpineSection();
        });
      });
      root.querySelectorAll('[data-m42-expand-parallel]').forEach(btn => {
        btn.addEventListener('click', () => setShowParallelTracks(true));
      });
      root.querySelectorAll('[data-primer-pcat]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.primerParallelCategory = btn.dataset.primerPcat;
          renderM42CoreSpineSection();
        });
      });
      const hiBtn = root.querySelector('#primer-highlight-m42-btn');
      if (hiBtn) {
        hiBtn.addEventListener('click', () => {
          state.activePathId = 'm42-core-spine';
          state.focusedGraphId = null;
          state.pinnedOmniId = null;
          state.activeFactionGuideId = null;
          state.selectedFactionGuideId = null;
          state.activeVibeGlowId = null;
          switchTab('graph');
          updateAllViews();
          requestAnimationFrame(() => requestAnimationFrame(() => scrollToBookInGraph('emperors-legion', true)));
        });
      }
      root.querySelectorAll('[data-m42-inspect]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.m42Inspect;
          if (!BOOK_MAP[bid]) return;
          state.pinnedOmniId = null;
          state.selectedFactionGuideId = null;
          state.pathTargetId = null;
          state.selectedId = bid;
          openDetailDrawer();
          renderM42CoreSpineSection();
        });
      });
      root.querySelectorAll('[data-m42-slice]').forEach(btn => {
        btn.addEventListener('click', () => {
          openPathSlicer(btn.dataset.m42Slice, { tab: 'graph', coreOnly: !state.showParallelTracks });
        });
      });
      root.querySelectorAll('[data-m42-graph]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.m42Graph;
          const expanded = ensureBookVisibleForJump(bid);
          if (expanded && state.scopeMode === 'all') state.showParallelTracks = true;
          state.selectedId = bid;
          state.focusedGraphId = bid;
          state.pinnedOmniId = null;
          state.activePathId = null;
          switchTab('graph');
          if (window.innerWidth >= 1024) openDetailDrawer();
          else { state.drawerOpen = false; syncDrawerDom(); }
          updateAllViews();
          requestAnimationFrame(() => requestAnimationFrame(() => scrollToBookInGraph(bid, true)));
        });
      });
    }

    const PATH_CATEGORY_MAP = {
      'newcomer': 'starter',
      'inquisition-noir-saga': 'starter',
      'indomitus': 'm42',
      'cawl-blackstone-arc': 'm42',
      'terra-and-nihilus': 'm42',
      'heresy-spine': '30k',
      'scouring-bridge': '30k',
      'chaos-long-war': 'faction',
      'xenos-perspectives': 'faction',
      'black-templars-crusade': 'faction'
    };
    const PATH_SHORT_TAGLINES = {
      'newcomer': ['5 flavors of 40K — zero homework required.', '5 种代表性风味，零门槛入门。'],
      'heresy-spine': ['64-book Heresy condensed to 10 key milestones.', '将 64 部荷鲁斯之乱浓缩为 10 个核心节点。'],
      'scouring-bridge': ['From Siege aftermath straight into the Long War.', '从围城余波一路衔接到漫长战争。'],
      'indomitus': ['Modern M42 plot from Cadia to Lion El’Jonson.', '从卡迪亚到莱昂归来的现代 M42 主线。'],
      'cawl-blackstone-arc': ['Cawl’s direct sequel chain to Archmagos.', '考尔通往《大贤者》的直连续作链。'],
      'chaos-long-war': ['10,000 years of betrayal from the traitor side.', '从叛军视角横跨一万年的漫长战争。'],
      'xenos-perspectives': ['Necrons, Aeldari, Orks & T’au beyond the Imperium.', '帝国之外的死灵、灵族、欧克与钛帝国。'],
      'inquisition-noir-saga': ['Abnett’s noir trilogy linking to the King in Yellow.', '阿布内特的黑色侦探三部曲。'],
      'black-templars-crusade': ['Helsreach through modern Indomitus crusades.', '从赫尔斯里奇到现代不屈远征。'],
      'terra-and-nihilus': ['Golden Throne intrigue vs. darkened Nihilus survival.', '黄金王座阴谋与暗黑帝国求生双线。']
    };

    function renderReadingPaths() {
      renderM42CoreSpineSection();
      const curScope = state.eraScope || '40k';
      const curCat = state.primerPathFilter || 'all';
      const eraPaths = READING_PATHS.filter(p => {
        const cnt30 = p.books.filter(bid => BOOK_MAP[bid] && is30kPrequelBook(BOOK_MAP[bid])).length;
        const cnt40 = p.books.filter(bid => BOOK_MAP[bid] && !is30kPrequelBook(BOOK_MAP[bid])).length;
        if (curScope === 'all') return true;
        if (curScope === '30k') return cnt30 > 0;
        return cnt40 > cnt30;
      });
      const filterBar = document.getElementById('primer-path-filter-bar');
      const filterDefs = [
        { id: 'all', en: 'All', zh: '全部' },
        { id: 'starter', en: 'Starter', zh: '入门' },
        { id: 'm42', en: 'M42', zh: 'M42 主线' },
        { id: '30k', en: '30K', zh: '30K 前传' },
        { id: 'faction', en: 'Faction', zh: '阵营视角' }
      ];
      const pathsToShow = curCat === 'all'
        ? eraPaths
        : eraPaths.filter(p => (PATH_CATEGORY_MAP[p.id] || 'faction') === curCat);
      if (filterBar) {
        filterBar.innerHTML = filterDefs.map(fd => {
          const cnt = fd.id === 'all' ? eraPaths.length : eraPaths.filter(p => (PATH_CATEGORY_MAP[p.id] || 'faction') === fd.id).length;
          if (fd.id !== 'all' && cnt === 0) return '';
          const act = curCat === fd.id;
          return `<button type="button" data-path-cat="${fd.id}" aria-pressed="${act}" class="px-2.5 py-1 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${act ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-[var(--content)] text-[var(--muted-foreground)] border-[var(--card-border)] hover:text-[var(--foreground)]'}">${isZh() ? fd.zh : fd.en} <span class="font-mono tabular-nums opacity-75">${cnt}</span></button>`;
        }).join('');
        filterBar.querySelectorAll('[data-path-cat]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.primerPathFilter = btn.getAttribute('data-path-cat') || 'all';
            renderReadingPaths();
          });
        });
      }
      const hidden30kPathsCount = curScope === '40k'
        ? READING_PATHS.length - eraPaths.length
        : 0;
      const heading = document.getElementById('primer-paths-heading');
      if (heading) {
        heading.textContent = curScope === '30k'
          ? (isZh() ? `${pathsToShow.length} 条 30K 前传路线` : `${pathsToShow.length} 30K Reading Paths`)
          : (curScope === '40k'
            ? (isZh() ? `${pathsToShow.length} 条 40K 精选路线` : `${pathsToShow.length} 40K Reading Paths`)
            : (isZh() ? `${pathsToShow.length} 条精选路线` : `${pathsToShow.length} Curated Reading Paths`));
      }
      const container = document.getElementById('reading-paths-grid');
      const cardsMarkup = pathsToShow.map(rawPath => {
        const path = tPath(rawPath);
        const hidden30Books = curScope === '40k'
          ? path.books.filter(bid => BOOK_MAP[bid] && is30kPrequelBook(BOOK_MAP[bid]))
          : [];
        const displayBooks = curScope === '40k'
          ? path.books.filter(bid => BOOK_MAP[bid] && !is30kPrequelBook(BOOK_MAP[bid]))
          : path.books;
        const lastBookId = displayBooks[displayBooks.length - 1] || rawPath.books[rawPath.books.length - 1];
        const tagPair = PATH_SHORT_TAGLINES[rawPath.id];
        const shortDesc = tagPair ? (isZh() ? tagPair[1] : tagPair[0]) : path.desc;
        return `
        <div id="guide-path-${escapeHtml(path.id)}" data-guide-path="${escapeHtml(path.id)}" class="bg-[var(--content)] rounded-xl p-3.5 border border-[var(--card-border)] flex flex-col justify-between gap-3 transition-colors">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-bold text-[var(--foreground)]">${escapeHtml(path.name)}</h3>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--card)] text-[var(--muted-foreground)] border border-[var(--card-border)]">
                ${escapeHtml(path.badge)} · <span class="font-mono tabular-nums">${displayBooks.length}</span>
              </span>
            </div>
            <p class="text-xs text-[var(--muted-foreground)] leading-snug" title="${escapeHtml(path.desc)}">${escapeHtml(shortDesc)}</p>
            ${hidden30Books.length ? `
              <button type="button" data-path-jump-30k="${escapeHtml(hidden30Books[0])}" class="cross-era-pill">
                <span>↶</span>
                <span>${isZh() ? `含 ${hidden30Books.length} 部 30K 前传步骤（点击切换）` : `+${hidden30Books.length} in 30K Era`}</span>
                <span>→</span>
              </button>
            ` : ''}
            <div class="flex flex-wrap items-center gap-1.5 pt-1">
              ${displayBooks.map((bid, i) => {
                const bk = BOOK_MAP[bid];
                const is30 = is30kPrequelBook(bk);
                const eraTag = (curScope !== '40k' && is30)
                  ? '<span class="era-badge era-badge--30k" style="font-size:9px;padding:0 5px;">30K</span>'
                  : (curScope === '30k' && !is30 ? '<span class="era-badge era-badge--40k" style="font-size:9px;padding:0 5px;">40K</span>' : '');
                const fmChip = getBookFactionColorMeta(bk);
                return `
                  <button type="button" data-book="${bid}" data-path-id="${escapeHtml(path.id)}" style="--chip-accent: ${fmChip.color};" title="${escapeHtml(isZh() ? fmChip.zh : fmChip.en)}" class="path-book-chip inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs bg-[var(--card)] hover:bg-[var(--background)] text-[var(--foreground)] cursor-pointer transition-colors">
                    <span class="w-2 h-2 rounded-full shrink-0" style="background: ${fmChip.color};"></span>
                    <span class="font-mono tabular-nums font-semibold text-[var(--muted-foreground)]">${i + 1}.</span>
                    <span>${escapeHtml(tBookTitle(bk))}</span>
                    ${eraTag}
                  </button>
                `;
              }).join('<span class="text-[11px] text-[var(--muted-foreground)]">→</span>')}
            </div>
          </div>
          <div class="pt-2 border-t border-[var(--card-border)] flex flex-wrap items-center justify-end gap-2">
            ${lastBookId ? `
              <button type="button" data-slice-book="${escapeHtml(lastBookId)}" class="slice-path-btn ui-btn-secondary text-xs py-1">
                ${ui('Slice Finale', '切片终章')}
              </button>
            ` : ''}
            <button type="button" data-highlight-path="${path.id}" class="highlight-path-btn ui-btn-primary text-xs py-1">
              ${ui('Highlight Path →', '高亮路线 →')}
            </button>
          </div>
        </div>
      `;
      }).join('');
      const hiddenNoticeMarkup = hidden30kPathsCount > 0 ? `
        <div class="col-span-full flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs bg-[var(--content)] border border-dashed border-[var(--warning)]/50 text-[var(--muted-foreground)]">
          <span>${isZh() ? `另有 ${hidden30kPathsCount} 条《荷鲁斯之乱》/《大清洗》路线收纳在 30K 前传纪元中。` : `${hidden30kPathsCount} Horus Heresy / Scouring ${hidden30kPathsCount === 1 ? 'path is' : 'paths are'} tucked inside 30K Prequel Era.`}</span>
          <button type="button" id="paths-switch-30k-btn" class="cross-era-pill">${ui('View 30K Prequel Paths →', '查看 30K 前传路线 →')}</button>
        </div>
      ` : '';
      container.innerHTML = cardsMarkup + hiddenNoticeMarkup;
      const p30Btn = container.querySelector('#paths-switch-30k-btn');
      if (p30Btn) p30Btn.addEventListener('click', () => setEraScope('30k', { scrollToTop: true }));
      container.querySelectorAll('[data-path-jump-30k]').forEach(btn => {
        btn.addEventListener('click', () => setEraScope('30k', { scrollToTop: true }));
      });

      container.querySelectorAll('.path-book-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          navigateToGraphSelection({ path: btn.dataset.pathId, book: btn.dataset.book });
        });
      });

      container.querySelectorAll('.slice-path-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          openPathSlicer(btn.dataset.sliceBook, { tab: 'graph', coreOnly: false });
        });
      });

      container.querySelectorAll('.highlight-path-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          navigateToGraphSelection({ path: btn.dataset.highlightPath });
        });
      });
    }

    // =========================================================================
    // 9B. COMMUNITY TIER LIST (WELL-REVIEWED BOOKS & OMNIBUSES)
    // =========================================================================
    const TIER_DEFS = [
      {
        id: 'S',
        label: 'S',
        title: 'Masterpieces',
        subtitle: 'Universally acclaimed Black Library peaks',
        color: 'var(--warning)'
      },
      {
        id: 'A',
        label: 'A',
        title: 'Fan Favorites',
        subtitle: 'Elite craft & defining faction stories',
        color: 'var(--primary)'
      },
      {
        id: 'B',
        label: 'B',
        title: 'Highly Recommended',
        subtitle: 'Beloved genre reads & classic arcs',
        color: 'var(--chart-2)'
      },
      {
        id: 'Watch',
        label: 'NEW',
        title: 'Watchlist & New Releases',
        subtitle: 'Recent releases & announced bundles pending wider consensus',
        color: 'var(--chart-6)'
      }
    ];

    const TIER_ENTRIES = window.W40K_CATALOG.TIER_ENTRIES;

    function getTierEntryTrack(entry) {
      if (entry.kind === 'book' && BOOK_MAP[entry.id]) return BOOK_MAP[entry.id].track;
      if (entry.kind === 'omni' && OMNI_MAP[entry.id]) {
        const o = OMNI_MAP[entry.id];
        const firstBk = o.bookIds.map(bid => BOOK_MAP[bid]).find(Boolean);
        return firstBk ? firstBk.track : 'core';
      }
      return 'core';
    }

    function getTierEntryRealm(entry) {
      const obj = entry.kind === 'book' ? BOOK_MAP[entry.id] : OMNI_MAP[entry.id];
      if (!obj) return '40k';
      if (obj.era === 'era1' || obj.era === 'era2') return 'hh';
      if (/horus heresy|siege of terra|the scouring/i.test(obj.series || '')) return 'hh';
      return '40k';
    }

    const TIER_REALM_DEFS = [
      {
        id: '40k',
        accent: 'var(--primary)',
        title: 'Warhammer 40,000',
        zhTitle: '战锤 40,000',
        tag: 'M41–M42',
        zhTag: 'M41–M42',
        desc: 'The present day of the 41st Millennium — standalones, grimdark noir, alien empires, and galaxy-splitting wars. No 50-book homework required.',
        zhDesc: '第41个千年的主舞台：独立佳作、冷硬派侦探、异形帝国与撕裂银河的史诗战役——无需先啃50本前作。'
      },
      {
        id: 'hh',
        accent: 'var(--warning)',
        title: 'The Horus Heresy',
        zhTitle: '荷鲁斯之乱',
        tag: '30K · Civil War & Scouring',
        zhTag: '30K · 内战与清剿战争',
        desc: '10,000 years earlier: the tragedy that broke the galaxy. Primarchs clash, brothers betray brothers, and the Imperium burns.',
        zhDesc: '一万年前毁灭银河的源头悲剧：基因原体陨落、手足相残，帝国在泰拉之火中迎来暮光。'
      }
    ];

    const IA_SPOTLIGHT_BOOK_IDS = ['xenos', 'malleus', 'hereticus', 'infinite-and-divine', 'assassinorum-kingmaker'];

    const TIER_40K_ERAS = [
      { id: 'era3', label: 'M31–M32', zhLabel: 'M31–M32', sub: 'Scouring & Beast', zhSub: '大清洗与野兽战争' },
      { id: 'era4', label: 'Mid M41', zhLabel: 'M41 中期', sub: 'Age of Imperium', zhSub: '帝国时代' },
      { id: 'era5', label: 'Late M41', zhLabel: 'M41 晚期', sub: 'Time of Ending', zhSub: '终末时代' },
      { id: 'era6', label: 'Early M42', zhLabel: 'M42 早期', sub: 'Era Indomitus', zhSub: '不屈纪元' },
      { id: 'era7', label: 'M42+', zhLabel: 'M42+', sub: 'Dark Imperium', zhSub: '黑暗帝国' }
    ];
    const TIER_40K_ERA_IDS = TIER_40K_ERAS.map(e => e.id);

    function getTierEntryEra(entry) {
      const obj = entry.kind === 'book' ? BOOK_MAP[entry.id] : OMNI_MAP[entry.id];
      return obj ? obj.era : 'era5';
    }

    function formatSelected40kEraTag() {
      const sel = TIER_40K_ERAS.filter(e => state.tier40kEras.has(e.id));
      if (sel.length === TIER_40K_ERAS.length) return ui('M31–M42+ · All 5 Eras', 'M31–M42+ · 全部 5 纪元');
      if (sel.length === 0) return ui('0 Eras Selected', '未选择纪元');
      if (sel.length <= 3) return sel.map(e => (isZh() ? e.zhLabel : e.label)).join(' · ');
      return isZh() ? `已选 ${sel.length} / ${TIER_40K_ERAS.length} 纪元` : `${sel.length} of ${TIER_40K_ERAS.length} Eras`;
    }

    function render40kEraToggleBarHtml(eraCounts, barId) {
      const selCount = state.tier40kEras.size;
      const allOn = selCount === TIER_40K_ERAS.length;
      const m42Only = selCount === 2 && state.tier40kEras.has('era6') && state.tier40kEras.has('era7');
      return `
        <div id="${barId || 'tier-40k-era-bar'}" class="tier-era-bar" role="group" aria-label="${ui('Select or deselect Warhammer 40,000 eras', '勾选或取消勾选战锤 40,000 各纪元')}">
          <span class="text-[11px] font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('40K Eras:', '40K 纪元：')}</span>
          ${TIER_40K_ERAS.map(er => {
            const on = state.tier40kEras.has(er.id);
            const cnt = eraCounts[er.id] || 0;
            return `
              <button type="button" data-tier-40k-era="${er.id}" aria-pressed="${on}" class="tier-era-toggle-pill ${on ? 'is-on' : 'is-off'}" title="${escapeHtml(isZh() ? er.zhSub : er.sub)}">
                <span aria-hidden="true" class="text-[11px] font-bold">${on ? '✓' : '○'}</span>
                <span>${escapeHtml(isZh() ? er.zhLabel : er.label)}</span>
                <span class="font-mono text-[10.5px] tabular-nums opacity-80">${cnt}</span>
              </button>
            `;
          }).join('')}
          <span class="mx-0.5 text-[var(--card-border)]" aria-hidden="true">|</span>
          <button type="button" data-tier-40k-era-action="all" aria-pressed="${allOn}" class="tier-era-action-btn ${allOn ? 'is-active' : ''}">${ui('All', '全选')}</button>
          <button type="button" data-tier-40k-era-action="m42" aria-pressed="${m42Only}" class="tier-era-action-btn ${m42Only ? 'is-active' : ''}">${ui('M42 Only', '仅 M42')}</button>
          <button type="button" data-tier-40k-era-action="clear" aria-pressed="${selCount === 0}" class="tier-era-action-btn">${ui('Clear', '清空')}</button>
        </div>
      `;
    }

    function bind40kEraToggleEvents(rootEl) {
      if (!rootEl) return;
      rootEl.querySelectorAll('[data-tier-40k-era]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-tier-40k-era');
          if (!id) return;
          if (state.tier40kEras.has(id)) state.tier40kEras.delete(id);
          else state.tier40kEras.add(id);
          syncTiersUrl(true);
          renderTierList();
        });
      });
      rootEl.querySelectorAll('[data-tier-40k-era-action]').forEach(btn => {
        btn.addEventListener('click', () => {
          const act = btn.getAttribute('data-tier-40k-era-action');
          if (act === 'all') state.tier40kEras = new Set(TIER_40K_ERA_IDS);
          else if (act === 'm42') state.tier40kEras = new Set(['era6', 'era7']);
          else if (act === 'clear') state.tier40kEras = new Set();
          syncTiersUrl(true);
          renderTierList();
        });
      });
    }

    function syncTiersUrl(replace) {
      try {
        const sp = new URLSearchParams();
        sp.set('view', 'tiers');
        if (state.tierMode === 'ranked') sp.set('mode', 'ranked');
        if (state.tierRealm && state.tierRealm !== 'all') sp.set('realm', state.tierRealm);
        if (state.tier40kEras && state.tier40kEras.size < TIER_40K_ERA_IDS.length) {
          const ordered = TIER_40K_ERA_IDS.filter(id => state.tier40kEras.has(id));
          sp.set('eras', ordered.length ? ordered.join(',') : 'none');
        }
        const nextUrl = '?' + sp.toString() + '#tiers';
        if (replace) history.replaceState(null, '', nextUrl);
        else history.pushState(null, '', nextUrl);
      } catch (e) {}
    }

    function renderIaSpotlight() {
      const slot = document.getElementById('tier-ia-spotlight');
      if (!slot) return;
      const open = Boolean(state.iaGuideOpen);
      const chipsHtml = IA_SPOTLIGHT_BOOK_IDS.map(id => {
        const b = BOOK_MAP[id];
        if (!b) return '';
        const isFirst = id === 'xenos';
        return `
          <button type="button" data-ia-book="${escapeHtml(id)}" class="px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors bg-[var(--content)] text-[var(--foreground)] border border-[var(--card-border)] hover:border-[var(--warning)] inline-flex items-center gap-1.5">
            <span style="color: var(--warning);">✦</span>
            <span>${escapeHtml(tBookTitle(b, true))}</span>
            ${isFirst ? `<span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--card)]" style="color: var(--warning);">${ui('Feb 2022 · #1', '2022.2 · 首部')}</span>` : ''}
          </button>
        `;
      }).join('');

      slot.innerHTML = `
        <aside class="ia-spotlight-card space-y-3" aria-label="${ui("Black Library Illustrated & Annotated Edition Spotlight", "黑图书馆插图注释精装版专题")}">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div class="space-y-0.5 min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="ia-edition-badge">✦ ${ui("Collector's Line · Since Feb 2022", '官方典藏线 · 始于 2022年2月')}</span>
                <h3 class="text-xs sm:text-sm font-bold text-[var(--foreground)]">
                  ${ui("GW's Illustrated & Annotated Editions — Started with Eisenhorn: Xenos", 'GW 黑图书馆“插图注释精装版”系列 —— 从《艾森霍恩：异形》启航')}
                </h3>
              </div>
              ${!open ? `
                <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">
                  ${ui(
                    'Launched during Black Library Celebration (Feb 2022) for Xenos’s 20th anniversary with ~15 illustrations & Dan Abnett’s margin notes — now GW’s official stamp of an evergreen canon classic.',
                    '2022年2月“黑图书馆庆典”以《异形》20周年纪念版首发（含约15幅插画与丹·阿布内特亲笔批注），现已成为 GW 认证常青经典的旗舰收藏线。'
                  )}
                </p>
              ` : ''}
            </div>
            <button type="button" id="ia-spotlight-toggle-btn" aria-expanded="${open}" aria-controls="ia-spotlight-body" class="ui-btn-secondary text-xs shrink-0 self-start sm:self-center">
              <span>${open ? ui('Hide Origin', '收起详情') : ui('Why GW Started It & Sources', '了解缘由与出处')}</span>
              <span aria-hidden="true">${open ? '▲' : '▼'}</span>
            </button>
          </div>

          <div id="ia-spotlight-body" class="${open ? 'space-y-3 pt-3 border-t border-[var(--card-border)] text-xs text-[var(--muted-foreground)] leading-relaxed' : 'hidden'}">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div class="bg-[var(--content)] rounded-xl p-3 space-y-1.5">
                <div class="font-bold text-[var(--foreground)]">${ui('How It Started (February 2022)', '起源（2022年2月）')}</div>
                <p>
                  ${ui(
                    'Games Workshop launched Black Library’s Illustrated & Annotated Edition hardback format during Black Library Celebration 2022 (pre-order February 19, 2022), beginning with Dan Abnett’s Eisenhorn: Xenos to commemorate the 20th anniversary of the 2001 classic. The prestige hardback pairs ~15 black, white, and red interior illustrations, colored page edges, and a ribbon bookmark with Abnett’s afterword and extensive margin annotations unpacking his writing and lore choices.',
                    'Games Workshop 于 2022 年 2 月 19 日“黑图书馆庆典”预售期间正式开启插图注释精装版（Illustrated & Annotated Edition）产品线，首部作品正是为庆祝 2001 年经典问世 20 周年的《艾森霍恩：异形》。该典藏精装本收录约 15 幅黑白红三色内页插画、刷边书口、丝带书签，并附带丹·阿布内特的后记与大量亲笔页边批注，详解创作幕后与设定脉络。'
                  )}
                </p>
              </div>
              <div class="bg-[var(--content)] rounded-xl p-3 space-y-1.5">
                <div class="font-bold text-[var(--foreground)]">${ui('Why GW Expanded It — & What It Signals for Newbies', 'GW 扩充该系列的原因 —— 以及对新手的意义')}</div>
                <p>
                  ${ui(
                    'At first readers treated Xenos as a one-off anniversary curiosity, but when Malleus followed in late 2024 collectors realized it was a permanent range — sending original 2022 Xenos copies to $200–$400+ secondhand. Seeing strong demand for prestige evergreen editions, GW expanded the line (adding Print-on-Demand waves for the Eisenhorn trilogy plus modern hits like The Infinite and the Divine and Assassinorum: Kingmaker). For newcomers, any book given this edition is effectively GW’s own seal of a must-read, evergreen starter classic.',
                    '发售初期读者一度以为《异形》只是单次周年纪念品；直到 2024 年末《神锤》接棒推出，收藏圈才意识到这是一条常驻产品线，2022 年初版《异形》在二手市场一度飙升至 200–400+ 美元。看到玩家对常青经典典藏版的强烈需求后，GW 将其升级为常驻旗舰线——不仅为《艾森霍恩》三部曲开放按需印刷（PoD），更将《无尽与神圣》《刺客庭：造王者》等新锐口碑神作纳入其中。对新手而言，获得插图注释版的书目基本等于 GW 官方盖章的“必读常青经典”。'
                  )}
                </p>
              </div>
            </div>
            <div class="space-y-1.5">
              <div class="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">${ui('Inspect Featured Illustrated & Annotated Titles', '点击查看插图注释精装版代表书目')}</div>
              <div class="flex flex-wrap items-center gap-1.5">${chipsHtml}</div>
            </div>
            <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--card-border)] text-[11px]">
              <span class="font-semibold text-[var(--foreground)]">${ui('Sources:', '参考出处：')}</span>
              <a href="https://www.ozdestro.com/beardy-hammer-blog/black-library-celebration-2022-pre-orders" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">
                ${ui('Black Library Celebration 2022 Pre-orders (Feb 19, 2022)', '黑图书馆庆典 2022 预售记录（2022年2月19日）')} ↗
              </a>
              <span aria-hidden="true">·</span>
              <a href="https://www.warhammerwordforge.com/p/black-library-weekly-black-library" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">
                ${ui('The Warhammer Wordforge — Illustrated & Annotated Range & PoD', 'The Warhammer Wordforge — 插图注释精装线与 PoD 报道')} ↗
              </a>
            </div>
          </div>
        </aside>
      `;

      const tBtn = slot.querySelector('#ia-spotlight-toggle-btn');
      if (tBtn) {
        tBtn.addEventListener('click', () => {
          state.iaGuideOpen = !state.iaGuideOpen;
          renderIaSpotlight();
        });
      }
      slot.querySelectorAll('[data-ia-book]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          toggleBookSelection(btn.dataset.iaBook);
        });
      });
    }

    const RANKED_BAND_META = {
      S: { rank: 1, badge: 'S · Masterpiece', zhBadge: 'S · 传世神作', color: 'var(--warning)' },
      A: { rank: 2, badge: 'A · Fan Favorite', zhBadge: 'A · 读者力荐', color: 'var(--primary)' },
      B: { rank: 3, badge: 'B · Recommended', zhBadge: 'B · 广受好评', color: 'var(--chart-2)' },
      omni: { rank: 4, badge: 'Omnibus-Acclaimed', zhBadge: '口碑合集收录', color: 'var(--chart-6)' },
      Watch: { rank: 5, badge: 'NEW · Watchlist', zhBadge: '新作观察', color: 'var(--chart-3)' },
      core: { rank: 6, badge: 'Core & Starter', zhBadge: '主线与入门', color: 'var(--link)' },
      deep: { rank: 7, badge: 'Deep Cut', zhBadge: '进阶拓展', color: 'var(--muted-foreground)' },
      preretcon: { rank: 8, badge: 'Pre-Retcon Classic', zhBadge: '旧版经典', color: 'var(--warning)' }
    };

    let _rankedCache = null;
    function getCompleteRankedBooks() {
      if (_rankedCache) return _rankedCache;
      const directTierByBook = new Map();
      const omniTierByOmni = new Map();
      for (let i = 0; i < TIER_ENTRIES.length; i++) {
        const te = TIER_ENTRIES[i];
        if (te.kind === 'book') directTierByBook.set(te.id, { entry: te, idx: i });
        else if (te.kind === 'omni') omniTierByOmni.set(te.id, { entry: te, idx: i });
      }
      const tierPri = { S: 1, A: 2, B: 3, Watch: 5 };
      const bestOmniByBook = new Map();
      for (const o of OMNIBUSES) {
        const ot = omniTierByOmni.get(o.id);
        if (!ot) continue;
        const p = tierPri[ot.entry.tier] || 9;
        for (const bid of o.bookIds) {
          const prev = bestOmniByBook.get(bid);
          if (!prev || p < prev.pri) bestOmniByBook.set(bid, { pri: p, omni: o, tierEntry: ot.entry });
        }
      }
      const edgeDegree = new Map();
      for (const e of EDGES) {
        edgeDegree.set(e.from, (edgeDegree.get(e.from) || 0) + 1);
        edgeDegree.set(e.to, (edgeDegree.get(e.to) || 0) + 1);
      }

      const rows = BOOKS.map(b => {
        const dt = directTierByBook.get(b.id);
        const bo = bestOmniByBook.get(b.id);
        const roles = getBookLoreRoles(b);
        const isPre = roles.includes('pre-retcon');
        const isCore = roles.includes('core');
        const isEntry = Boolean(b.entryPoint);
        const deg = edgeDegree.get(b.id) || 0;
        let band = 'deep';
        let subScore = 0;
        if (dt) {
          band = dt.entry.tier;
          subScore = dt.idx;
        } else if (bo && bo.tierEntry.tier !== 'Watch') {
          band = 'omni';
          subScore = bo.pri * 1000 - (isEntry ? 200 : 0) - (isCore ? 100 : 0) - deg * 5;
        } else if (bo && bo.tierEntry.tier === 'Watch') {
          band = 'Watch';
          subScore = 500 - (isEntry ? 50 : 0);
        } else if (isPre) {
          band = 'preretcon';
          subScore = -deg * 10;
        } else if (isCore || isEntry) {
          band = 'core';
          subScore = (isEntry && isCore ? 0 : (isEntry ? 100 : 200)) - (b.illustratedAnnotated ? 40 : 0) - deg * 5;
        } else {
          band = 'deep';
          subScore = -deg * 10 - (b.pubYearNum >= 2020 ? 30 : 0);
        }
        const realm = (b.era === 'era1' || b.era === 'era2' || /horus heresy|siege of terra|the scouring/i.test(b.series || '')) ? 'hh' : '40k';
        const isAcclaimed = band === 'S' || band === 'A' || band === 'B' || band === 'omni' || band === 'Watch';
        return {
          book: b,
          band,
          bandRank: RANKED_BAND_META[band].rank,
          subScore,
          tierEntry: dt ? dt.entry : null,
          parentOmni: bo ? bo.omni : null,
          parentOmniTier: bo ? bo.tierEntry.tier : null,
          realm,
          isAcclaimed,
          isEntry,
          isCore,
          deg
        };
      });

      rows.sort((a, b) => {
        if (a.bandRank !== b.bandRank) return a.bandRank - b.bandRank;
        if (a.subScore !== b.subScore) return a.subScore - b.subScore;
        if ((b.book.pubYearNum || 0) !== (a.book.pubYearNum || 0)) return (b.book.pubYearNum || 0) - (a.book.pubYearNum || 0);
        return a.book.order - b.book.order;
      });
      rows.forEach((r, idx) => { r.rank = idx + 1; });
      _rankedCache = rows;
      return rows;
    }

    function renderRankedRowsInto(tbodyEl, countBadgeEl, visibleRows, totalPool) {
      if (!tbodyEl) return;
      if (countBadgeEl) {
        countBadgeEl.textContent = isZh()
          ? `${visibleRows.length} / ${totalPool} 部`
          : `${visibleRows.length} of ${totalPool} ranked`;
      }
      if (!visibleRows.length) {
        tbodyEl.innerHTML = `<tr><td colspan="4" class="px-4 py-8 text-center text-xs text-[var(--muted-foreground)]">${ui('No books match these filters. Try clearing search or switching Setting/Track back to All.', '当前筛选下没有匹配书目，请清空搜索或将时代/阵营切回全部。')}</td></tr>`;
        return;
      }
      tbodyEl.innerHTML = visibleRows.map(r => {
        const b = r.book;
        const bm = RANKED_BAND_META[r.band];
        const art = getSceneArt(b);
        const tr = TRACK_MAP[b.track];
        const isSelected = state.drawerOpen && !state.pinnedOmniId && state.selectedId === b.id;
        const cleanTitle = tBookTitle(b, true);
        const reasonHtml = r.tierEntry
          ? `<span class="text-[var(--foreground)]">${escapeHtml(tTierWhy(r.tierEntry))}</span> <span class="text-[11px] text-[var(--muted-foreground)]">(${escapeHtml(tTierSource(r.tierEntry.source))})</span>`
          : (r.parentOmni
            ? `<span class="text-[var(--foreground)]">${ui(`Collected in ${r.parentOmni.title} (${r.parentOmniTier}-Tier Omnibus)`, `收录于 ${tOmniTitle(r.parentOmni)}（${r.parentOmniTier} 级口碑合集）`)}</span> — ${escapeHtml(tBookField(b, 'loreSignificance'))}`
            : escapeHtml(tBookField(b, 'loreSignificance')));
        const bandText = isZh()
          ? (r.band === 'omni' ? `${r.parentOmniTier} 级合集收录` : bm.zhBadge)
          : (r.band === 'omni' ? `Via ${r.parentOmniTier}-Tier Omni` : bm.badge);
        return `
          <tr data-ranked-book="${escapeHtml(b.id)}" tabindex="0" role="button" aria-pressed="${isSelected}" class="ranked-row-btn ${isSelected ? 'is-selected' : ''}">
            <td class="px-3 py-3 align-top font-mono tabular-nums text-xs font-bold text-[var(--muted-foreground)] whitespace-nowrap w-14">#${r.rank}</td>
            <td class="px-3 py-3 align-top min-w-[240px]">
              <div class="flex items-start gap-2.5">
                ${art.src ? `<img src="${art.src}" alt="" width="38" height="38" loading="lazy" decoding="async" class="w-9 h-9 object-cover rounded-lg shrink-0 mt-0.5" style="border: 1px solid color-mix(in srgb, var(--foreground) 12%, transparent);" />` : ''}
                <div class="min-w-0 flex-1 space-y-1">
                  <div class="text-sm font-bold text-[var(--foreground)] leading-snug">${escapeHtml(cleanTitle)}</div>
                  <div class="text-xs text-[var(--muted-foreground)] truncate" title="${escapeHtml(tBookSeries(b))}">${escapeHtml(tBookSeries(b))} · ${escapeHtml(b.author)} · <span class="font-mono tabular-nums">${escapeHtml(tPubYear(String(b.pubYear).split('(')[0].trim()))}</span></div>
                  <div class="flex flex-wrap items-center gap-1 pt-0.5">
                    ${renderLoreRoleBadgesHtml(b, { compact: true, max: 2 })}${renderGwBadgeHtml(getBookGwStatus(b))}${b.illustratedAnnotated ? `<span class="ia-edition-badge">✦ I&amp;A</span>` : ''}
                  </div>
                </div>
              </div>
            </td>
            <td class="px-3 py-3 align-top whitespace-nowrap">
              <div class="flex flex-col items-start gap-1">
                <span class="ranked-band-pill" style="background: color-mix(in srgb, ${bm.color} 15%, transparent); color: ${bm.color}; border-color: color-mix(in srgb, ${bm.color} 32%, transparent);">
                  ${escapeHtml(bandText)}
                </span>
                <span class="inline-flex items-center gap-1 text-[11px] text-[var(--muted-foreground)]">
                  <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${tr ? tr.colorVar : 'var(--primary)'};"></span>
                  ${escapeHtml(tEra(ERA_MAP[b.era]).short)}
                </span>
              </div>
            </td>
            <td class="px-3 py-3 align-top text-xs text-[var(--muted-foreground)] leading-relaxed min-w-[260px]">${reasonHtml}</td>
          </tr>
        `;
      }).join('');

      tbodyEl.querySelectorAll('[data-ranked-book]').forEach(row => {
        const open = (ev) => {
          ev.stopPropagation();
          toggleBookSelection(row.dataset.rankedBook);
        };
        row.addEventListener('click', open);
        row.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); open(ev); }
        });
      });
    }

    function renderCompleteRankedCatalog(realmPillsEl, tierGwPillsEl, pillsEl, badgeEl) {
      const container = document.getElementById('tier-ranked-container');
      if (!container) return;
      const allRanked = getCompleteRankedBooks();

      const preGw = allRanked.filter(r => {
        if (state.tierBeginnerOnly && !r.isEntry) return false;
        if (state.tierTrack !== 'all' && r.book.track !== state.tierTrack) return false;
        return true;
      });
      const gwCounts = { all: preGw.length, current: 0, classic: 0, 'pre-retcon': 0, oop: 0 };
      preGw.forEach(r => { gwCounts[getBookGwStatus(r.book)]++; });
      if (tierGwPillsEl) {
        tierGwPillsEl.innerHTML = renderGwFilterBarHtml(gwCounts, state.tierGwFilter || 'all', 'tier-gw', 'Era & Print Status:', '纪元与再版：');
        tierGwPillsEl.querySelectorAll('[data-tier-gw]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tierGwFilter = btn.dataset.tierGw;
            renderTierList();
          });
        });
      }
      const afterGw = (state.tierGwFilter && state.tierGwFilter !== 'all')
        ? preGw.filter(r => getBookGwStatus(r.book) === state.tierGwFilter)
        : preGw;
      const ranked40kAll = afterGw.filter(r => r.realm === '40k');
      const ranked40kEraCounts = {};
      TIER_40K_ERA_IDS.forEach(id => { ranked40kEraCounts[id] = 0; });
      ranked40kAll.forEach(r => { if (ranked40kEraCounts[r.book.era] !== undefined) ranked40kEraCounts[r.book.era]++; });
      const ranked40kFiltered = ranked40kAll.filter(r => state.tier40kEras.has(r.book.era));
      const rankedHh = afterGw.filter(r => r.realm === 'hh');
      const cnt40k = ranked40kFiltered.length;
      const cnt40kTotal = ranked40kAll.length;
      const cntHh = rankedHh.length;
      const rankedAfterEra = afterGw.filter(r => r.realm !== '40k' || state.tier40kEras.has(r.book.era));

      if (realmPillsEl) {
        realmPillsEl.innerHTML = `
          <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('Setting:', '时代背景：')}</span>
          <button type="button" data-tier-realm="all" aria-pressed="${state.tierRealm === 'all'}" class="tier-realm-btn filter-pill ${state.tierRealm === 'all' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--muted-foreground)] font-medium hover:text-[var(--foreground)]'}">
            <span>${ui('Both Settings', '全部时代')}</span>
            <span class="font-mono tabular-nums opacity-80">${rankedAfterEra.length}</span>
          </button>
          <button type="button" data-tier-realm="40k" aria-pressed="${state.tierRealm === '40k'}" class="tier-realm-btn filter-pill ${state.tierRealm === '40k' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
            <span class="w-2 h-2 rounded-full shrink-0" style="background: ${state.tierRealm === '40k' ? 'var(--primary-foreground)' : 'var(--primary)'};"></span>
            <span>${ui('Warhammer 40,000', '战锤 40,000')}</span>
            <span class="font-mono tabular-nums opacity-80">${cnt40k < cnt40kTotal ? `${cnt40k}/${cnt40kTotal}` : cnt40k}</span>
          </button>
          <button type="button" data-tier-realm="hh" aria-pressed="${state.tierRealm === 'hh'}" class="tier-realm-btn filter-pill ${state.tierRealm === 'hh' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
            <span class="w-2 h-2 rounded-full shrink-0" style="background: ${state.tierRealm === 'hh' ? 'var(--primary-foreground)' : 'var(--warning)'};"></span>
            <span>${ui('Horus Heresy (30K)', '荷鲁斯之乱 (30K)')}</span>
            <span class="font-mono tabular-nums opacity-80">${cntHh}</span>
          </button>
        `;
        realmPillsEl.querySelectorAll('.tier-realm-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tierRealm = btn.dataset.tierRealm;
            syncTiersUrl(true);
            renderTierList();
          });
        });
      }

      if (pillsEl) {
        pillsEl.innerHTML = `
          <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('Track:', '阵营线：')}</span>
          <button type="button" data-tier-track="all" class="tier-track-btn filter-pill ${state.tierTrack === 'all' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--muted-foreground)] font-medium hover:text-[var(--foreground)]'}">
            ${ui('All Tracks', '全部阵营')}
          </button>
          ${TRACKS.map(t => {
            const active = state.tierTrack === t.id;
            return `
              <button type="button" data-tier-track="${t.id}" class="tier-track-btn filter-pill ${active ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
                <span class="w-2 h-2 rounded-full shrink-0" style="background: ${active ? 'var(--primary-foreground)' : t.colorVar};"></span>
                <span>${escapeHtml(tTrack(t).name)}</span>
              </button>
            `;
          }).join('')}
        `;
        pillsEl.querySelectorAll('.tier-track-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tierTrack = btn.dataset.tierTrack;
            renderTierList();
          });
        });
      }

      const pool = state.tierRealm === 'all' ? rankedAfterEra : rankedAfterEra.filter(r => r.realm === state.tierRealm);
      const cntAcclaimed = pool.filter(r => r.isAcclaimed).length;
      const cntStarter = pool.filter(r => r.isEntry).length;
      const cntIa = pool.filter(r => Boolean(r.book.illustratedAnnotated)).length;

      const filterAndSort = () => {
        const q = normalizeSearchText(state.rankedSearch || '');
        let out = pool.filter(r => {
          if (state.rankedBand === 'acclaimed' && !r.isAcclaimed) return false;
          if (state.rankedBand === 'starter' && !r.isEntry) return false;
          if (state.rankedBand === 'ia' && !r.book.illustratedAnnotated) return false;
          if (q && !getBookSearchHaystack(r.book).includes(q)) return false;
          return true;
        });
        if (state.rankedSort === 'newest') {
          out = [...out].sort((a, b) => (b.book.pubYearNum || 0) - (a.book.pubYearNum || 0) || a.rank - b.rank);
        } else if (state.rankedSort === 'chrono') {
          out = [...out].sort((a, b) => a.book.order - b.book.order);
        }
        return out;
      };

      const bandButtons = [
        { id: 'all', label: ui(`All (${pool.length})`, `全部 (${pool.length})`) },
        { id: 'acclaimed', label: ui(`Acclaimed S–B + Omnibus (${cntAcclaimed})`, `口碑佳作 S–B 及合集 (${cntAcclaimed})`) },
        { id: 'starter', label: ui(`★ Safe First Reads (${cntStarter})`, `★ 零门槛入门 (${cntStarter})`) },
        { id: 'ia', label: ui(`✦ Illustrated & Annotated (${cntIa})`, `✦ 插图注释版 (${cntIa})`) }
      ];

      container.innerHTML = `
        <div class="ui-panel p-4 sm:p-5 space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2.5">
            <div class="space-y-0.5">
              <h3 class="text-sm sm:text-base font-bold text-[var(--foreground)]">${ui('Complete Catalog Ranked by Reader Consensus', '全目录读者口碑总榜')}</h3>
              <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">
                ${ui(
                  'Every book in our catalog ordered from S-tier masterpieces and acclaimed omnibus staples down to core lore, deep cuts, and pre-retcon classics — ranked by community consensus across r/40kLore, r/Blacklibrary, and Goodreads (no invented numeric scores).',
                  '将目录中全部作品按读者共识由高到低排序：从 S 级传世神作、口碑合集成员到核心主线、进阶拓展与旧版经典——依据 r/40kLore、r/Blacklibrary 与 Goodreads 社区评价整理（绝不虚构星级数字）。'
                )}
              </p>
            </div>
          </div>

          ${(state.tierRealm === 'all' || state.tierRealm === '40k') ? render40kEraToggleBarHtml(ranked40kEraCounts, 'tier-ranked-40k-era-bar') : ''}
          <div class="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-[var(--card-border)]">
            <div class="flex flex-wrap items-center gap-1.5">
              ${bandButtons.map(bb => `
                <button type="button" data-ranked-band="${bb.id}" aria-pressed="${state.rankedBand === bb.id}" class="filter-pill ${state.rankedBand === bb.id ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
                  ${escapeHtml(bb.label)}
                </button>
              `).join('')}
            </div>
            <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <input id="ranked-search-input" type="search" value="${escapeHtml(state.rankedSearch || '')}" placeholder="${ui('Filter ranked books…', '搜索总榜书目、作者、阵营…')}"
                class="flex-1 sm:w-56 px-3 py-1.5 rounded-lg text-xs bg-[var(--content)] text-[var(--foreground)] border border-[var(--card-border)] focus:outline-none focus:border-[var(--primary)]" />
              <select id="ranked-sort-select" aria-label="${ui('Sort complete ranked catalog', '全目录排序方式')}"
                class="px-2.5 py-1.5 rounded-lg text-xs bg-[var(--content)] text-[var(--foreground)] border border-[var(--card-border)] cursor-pointer">
                <option value="rank" ${state.rankedSort === 'rank' ? 'selected' : ''}>${ui('Sort: Reader Consensus', '排序：读者口碑')}</option>
                <option value="newest" ${state.rankedSort === 'newest' ? 'selected' : ''}>${ui('Sort: Newest Published', '排序：最新出版')}</option>
                <option value="chrono" ${state.rankedSort === 'chrono' ? 'selected' : ''}>${ui('Sort: Chronology (M30→M42)', '排序：时间线 (M30→M42)')}</option>
              </select>
            </div>
          </div>

          <div class="w-full table-scroll-wrap custom-scroll rounded-xl border border-[var(--card-border)] overflow-hidden">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)] bg-[var(--content)] border-b border-[var(--card-border)]">
                  <th class="px-3 py-2.5 whitespace-nowrap">${ui('Rank', '排名')}</th>
                  <th class="px-3 py-2.5 whitespace-nowrap">${ui('Book, Series & Author', '书名、系列与作者')}</th>
                  <th class="px-3 py-2.5 whitespace-nowrap">${ui('Consensus Band', '口碑分级')}</th>
                  <th class="px-3 py-2.5 whitespace-nowrap">${ui('Why Readers Recommend It / Lore Role', '推荐理由 / 宇宙地位')}</th>
                </tr>
              </thead>
              <tbody id="ranked-catalog-tbody" class="divide-y divide-[var(--card-border)]"></tbody>
            </table>
          </div>
        </div>
      `;

      const tbodyEl = container.querySelector('#ranked-catalog-tbody');
      renderRankedRowsInto(tbodyEl, badgeEl, filterAndSort(), BOOKS.length);

      // IME-safe surgical search update (never destroys the <input>)
      const searchInput = container.querySelector('#ranked-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', (ev) => {
          state.rankedSearch = ev.target.value || '';
          renderRankedRowsInto(tbodyEl, badgeEl, filterAndSort(), BOOKS.length);
        });
      }
      const sortSel = container.querySelector('#ranked-sort-select');
      if (sortSel) {
        sortSel.addEventListener('change', (ev) => {
          state.rankedSort = ev.target.value || 'rank';
          renderRankedRowsInto(tbodyEl, badgeEl, filterAndSort(), BOOKS.length);
        });
      }
      bind40kEraToggleEvents(container);
      container.querySelectorAll('[data-ranked-band]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.rankedBand = btn.dataset.rankedBand;
          renderCompleteRankedCatalog(realmPillsEl, tierGwPillsEl, pillsEl, badgeEl);
        });
      });
    }

    function renderTierList() {
      const rowsEl = document.getElementById('tier-rows-container');
      const realmPillsEl = document.getElementById('tier-realm-pills');
      const tierGwPillsEl = document.getElementById('tier-gw-pills');
      const pillsEl = document.getElementById('tier-track-pills');
      const badgeEl = document.getElementById('tier-count-badge');
      const begLabel = document.getElementById('tier-beginner-label');
      if (!rowsEl) return;

      const isRanked = state.tierMode === 'ranked';
      const rankedEl = document.getElementById('tier-ranked-container');
      const typeGrpEl = document.getElementById('tier-type-group');
      document.querySelectorAll('.tier-mode-btn').forEach(btn => {
        const active = btn.dataset.tierMode === state.tierMode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      if (typeGrpEl) typeGrpEl.classList.toggle('hidden', isRanked);
      rowsEl.classList.toggle('hidden', isRanked);
      if (rankedEl) rankedEl.classList.toggle('hidden', !isRanked);
      renderIaSpotlight();

      if (begLabel) begLabel.classList.toggle('is-checked', state.tierBeginnerOnly);
      document.querySelectorAll('.tier-type-btn').forEach(btn => {
        const active = btn.dataset.tierType === state.tierType;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      if (isRanked) {
        renderCompleteRankedCatalog(realmPillsEl, tierGwPillsEl, pillsEl, badgeEl);
        return;
      }

      const preGwEntries = TIER_ENTRIES.filter(e => {
        if (e.kind === 'book' && !BOOK_MAP[e.id]) return false;
        if (e.kind === 'omni' && !OMNI_MAP[e.id]) return false;
        if (state.tierType !== 'all' && e.kind !== state.tierType) return false;
        if (state.tierBeginnerOnly && !e.beginner) return false;
        if (state.tierTrack !== 'all' && getTierEntryTrack(e) !== state.tierTrack) return false;
        return true;
      });
      const getTierEntryGw = (e) => e.kind === 'omni' ? getOmniGwStatus(OMNI_MAP[e.id]) : getBookGwStatus(BOOK_MAP[e.id]);
      const tGwCounts = { all: preGwEntries.length, current: 0, classic: 0, 'pre-retcon': 0, oop: 0 };
      preGwEntries.forEach(e => { tGwCounts[getTierEntryGw(e)]++; });
      if (tierGwPillsEl) {
        tierGwPillsEl.innerHTML = renderGwFilterBarHtml(tGwCounts, state.tierGwFilter || 'all', 'tier-gw', 'Era & Print Status:', '纪元与再版：');
        tierGwPillsEl.querySelectorAll('[data-tier-gw]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tierGwFilter = btn.dataset.tierGw;
            renderTierList();
          });
        });
      }
      const baseEntries = (state.tierGwFilter && state.tierGwFilter !== 'all')
        ? preGwEntries.filter(e => getTierEntryGw(e) === state.tierGwFilter)
        : preGwEntries;
      const base40kAll = baseEntries.filter(e => getTierEntryRealm(e) === '40k');
      const era40kCounts = {};
      TIER_40K_ERA_IDS.forEach(id => { era40kCounts[id] = 0; });
      base40kAll.forEach(e => {
        const er = getTierEntryEra(e);
        if (era40kCounts[er] !== undefined) era40kCounts[er]++;
      });
      const filtered40k = base40kAll.filter(e => state.tier40kEras.has(getTierEntryEra(e)));
      const baseHh = baseEntries.filter(e => getTierEntryRealm(e) === 'hh');
      const count40k = filtered40k.length;
      const count40kTotal = base40kAll.length;
      const countHh = baseHh.length;
      const eraFilteredEntries = baseEntries.filter(e => getTierEntryRealm(e) !== '40k' || state.tier40kEras.has(getTierEntryEra(e)));

      if (realmPillsEl) {
        realmPillsEl.innerHTML = `
          <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('Setting:', '时代背景：')}</span>
          <button type="button" data-tier-realm="all" aria-pressed="${state.tierRealm === 'all'}" class="tier-realm-btn filter-pill ${state.tierRealm === 'all' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--muted-foreground)] font-medium hover:text-[var(--foreground)]'}">
            <span>${ui('Both Settings', '全部时代')}</span>
            <span class="font-mono tabular-nums opacity-80">${eraFilteredEntries.length}</span>
          </button>
          <button type="button" data-tier-realm="40k" aria-pressed="${state.tierRealm === '40k'}" class="tier-realm-btn filter-pill ${state.tierRealm === '40k' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
            <span class="w-2 h-2 rounded-full shrink-0" style="background: ${state.tierRealm === '40k' ? 'var(--primary-foreground)' : 'var(--primary)'};"></span>
            <span>${ui('Warhammer 40,000', '战锤 40,000')}</span>
            <span class="font-mono tabular-nums opacity-80">${count40k < count40kTotal ? `${count40k}/${count40kTotal}` : count40k}</span>
          </button>
          <button type="button" data-tier-realm="hh" aria-pressed="${state.tierRealm === 'hh'}" class="tier-realm-btn filter-pill ${state.tierRealm === 'hh' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
            <span class="w-2 h-2 rounded-full shrink-0" style="background: ${state.tierRealm === 'hh' ? 'var(--primary-foreground)' : 'var(--warning)'};"></span>
            <span>${ui('Horus Heresy (30K)', '荷鲁斯之乱 (30K)')}</span>
            <span class="font-mono tabular-nums opacity-80">${countHh}</span>
          </button>
        `;
        realmPillsEl.querySelectorAll('.tier-realm-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tierRealm = btn.dataset.tierRealm;
            syncTiersUrl(true);
            renderTierList();
          });
        });
      }

      if (pillsEl) {
        pillsEl.innerHTML = `
          <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('Track:', '阵营线：')}</span>
          <button type="button" data-tier-track="all" class="tier-track-btn filter-pill ${state.tierTrack === 'all' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--muted-foreground)] font-medium hover:text-[var(--foreground)]'}">
            ${ui('All Tracks', '全部阵营')}
          </button>
          ${TRACKS.map(t => {
            const active = state.tierTrack === t.id;
            return `
              <button type="button" data-tier-track="${t.id}" class="tier-track-btn filter-pill ${active ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
                <span class="w-2 h-2 rounded-full shrink-0" style="background: ${active ? 'var(--primary-foreground)' : t.colorVar};"></span>
                <span>${escapeHtml(tTrack(t).name)}</span>
              </button>
            `;
          }).join('')}
        `;
        pillsEl.querySelectorAll('.tier-track-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tierTrack = btn.dataset.tierTrack;
            renderTierList();
          });
        });
      }

      const validEntries = state.tierRealm === 'all'
        ? eraFilteredEntries
        : eraFilteredEntries.filter(e => getTierEntryRealm(e) === state.tierRealm);
      const hasAnyPool = state.tierRealm === 'all'
        ? baseEntries.length > 0
        : (state.tierRealm === '40k' ? base40kAll.length > 0 : baseHh.length > 0);

      if (badgeEl) badgeEl.textContent = isZh() ? `${validEntries.length} 部精选` : `${validEntries.length} ${validEntries.length === 1 ? 'pick' : 'picks'}`;

      if (!hasAnyPool) {
        rowsEl.innerHTML = `<div class="ui-panel p-8 text-center text-sm text-[var(--muted-foreground)]">${ui('No tier list picks match these filters. Try switching to Both Settings / All or clearing Start Here only.', '当前筛选下没有符合条件的榜单作品，请切换回“全部时代/全部”或取消“仅看推荐入门”。')}</div>`;
        return;
      }

      const renderTierCardsRow = (rawTd, items) => {
        const td = tTierDef(rawTd);
        if (!items.length) return '';
        return `
          <div class="tier-row">
            <div class="tier-badge-col" style="background: color-mix(in srgb, ${td.color} 14%, transparent);">
              <div class="tier-badge-sticky">
                <span class="tier-letter" style="color: ${td.color};">${escapeHtml(td.label)}</span>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-[var(--foreground)] leading-tight">${escapeHtml(td.title)}</div>
                  <div class="text-xs text-[var(--muted-foreground)] leading-snug mt-0.5">${escapeHtml(td.subtitle)}</div>
                </div>
              </div>
            </div>
            <div class="flex-1 p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              ${items.map(e => {
                const isOmni = e.kind === 'omni';
                const obj = isOmni ? OMNI_MAP[e.id] : BOOK_MAP[e.id];
                const art = isOmni ? getOmniArt(obj) : getSceneArt(obj);
                const tr = TRACK_MAP[getTierEntryTrack(e)];
                const cleanTitle = isOmni ? tOmniTitle(obj) : tBookTitle(obj, true);
                const authorStr = obj.author.includes(',') ? obj.author.split(',')[0].trim() + '+' : obj.author;
                const yearStr = tPubYear(String(obj.pubYear).split('(')[0].trim());
                const isSelected = state.drawerOpen && (isOmni ? state.pinnedOmniId === obj.id : (!state.pinnedOmniId && state.selectedId === obj.id));
                const omniPages = isOmni ? getOmnibusPageTotals(obj) : null;
                const kindPill = isOmni
                  ? `<span class="px-2 py-0.5 rounded-full text-xs font-semibold leading-tight" style="background: color-mix(in srgb, var(--chart-6) 18%, transparent); color: var(--chart-6);" title="${omniPages ? escapeHtml(ui(omniPages.noteEn, omniPages.noteZh)) : ''}">${ui(`Omnibus · ${obj.bookIds.length}w`, `合集 · ${obj.bookIds.length}部`)}${omniPages ? ` · ${escapeHtml(omniPages.label)}` : ''}</span>`
                  : `<span class="px-2 py-0.5 rounded-full text-xs font-medium leading-tight bg-[var(--card)] text-[var(--muted-foreground)]">${escapeHtml(tFormat(getBookFormat(obj)))}</span>`;
                const loreCue = isOmni
                  ? `<span class="font-mono text-[11px] text-[var(--muted-foreground)]">${escapeHtml(tEra(ERA_MAP[obj.era]).short)}</span>`
                  : (() => {
                      const c = getBookLoreCues(obj);
                      return `${renderEraBadgeHtml(obj)}${c.totalLinks ? ` <span class="font-mono text-[11px] text-[var(--link)]">→ ${c.totalLinks}</span>` : ''}`;
                    })();
                return `
                  <button type="button" data-tier-kind="${e.kind}" data-tier-id="${escapeHtml(obj.id)}"
                    class="tier-card ${isOmni ? 'is-omni' : ''} ${isSelected ? 'is-selected' : ''}" aria-pressed="${isSelected}">
                    <div class="flex items-start gap-2.5 w-full">
                      ${art.src
                        ? `<img src="${art.src}" alt="" width="44" height="44" loading="lazy" decoding="async" class="w-11 h-11 object-cover rounded-[10px] shrink-0" style="border: 1px solid color-mix(in srgb, var(--foreground) 12%, transparent);" />`
                        : `<span class="w-11 h-11 rounded-[10px] shrink-0 bg-[var(--card)]"></span>`}
                      <div class="min-w-0 flex-1 space-y-1">
                        <div class="flex flex-wrap items-center gap-1.5">
                          ${kindPill}
                          <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${escapeHtml(yearStr)}</span>
                          ${isOmni ? (e.beginner ? `<span class="role-badge role-badge--entry">${ui('Entry Point', '入坑起点')}</span>` : '') : renderLoreRoleBadgesHtml(obj, { compact: true, max: 2 })}${renderGwBadgeHtml(getTierEntryGw(e))}
                        </div>
                        <div class="text-sm font-bold text-[var(--foreground)] leading-snug line-clamp-2">${escapeHtml(cleanTitle)}</div>
                        <div class="text-xs font-medium text-[var(--secondary-foreground)] truncate">${escapeHtml(authorStr)}</div>
                      </div>
                    </div>
                    <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(tTierWhy(e))}</p>
                    <div class="mt-auto pt-2 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-1.5 text-xs">
                      <span class="inline-flex items-center gap-1.5 text-[var(--muted-foreground)] truncate">
                        <span class="w-2 h-2 rounded-full shrink-0" style="background: ${tr ? tr.colorVar : 'var(--primary)'};"></span>
                        <span class="truncate">${escapeHtml(tTierSource(e.source))}</span>
                      </span>
                      <span class="inline-flex items-center gap-1 shrink-0">${loreCue}</span>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      };

      const activeRealms = TIER_REALM_DEFS.filter(rd => {
        if (state.tierRealm !== 'all' && rd.id !== state.tierRealm) return false;
        if (rd.id === '40k') return base40kAll.length > 0;
        return validEntries.some(e => getTierEntryRealm(e) === rd.id);
      });
      const showJumpButtons = activeRealms.length === 2;

      rowsEl.innerHTML = activeRealms.map(rd => {
        const is40k = rd.id === '40k';
        const realmItems = validEntries.filter(e => getTierEntryRealm(e) === rd.id);
        const rowsHtml = realmItems.length
          ? TIER_DEFS.map(rawTd => renderTierCardsRow(rawTd, realmItems.filter(e => e.tier === rawTd.id))).filter(Boolean).join('')
          : `<div class="ui-panel p-6 text-center space-y-2.5">
              <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">${ui('No Warhammer 40,000 eras are currently selected. Toggle any era pill above to view picks.', '当前未勾选任何战锤 40,000 纪元。请点击上方任意纪元按钮查看榜单。')}</p>
              <button type="button" data-tier-40k-era-action="all" class="ui-btn-primary text-xs px-3 py-1.5">${ui('Select All 40K Eras', '全选 40K 纪元')}</button>
            </div>`;
        const jumpHtml = showJumpButtons
          ? (is40k
            ? `<button type="button" data-tier-jump="tier-section-hh" class="tier-realm-jump">${ui('Jump to Horus Heresy ↓', '前往荷鲁斯之乱 ↓')}</button>`
            : `<button type="button" data-tier-jump="tier-section-40k" class="tier-realm-jump">${ui('Back to 40,000 ↑', '返回 40,000 ↑')}</button>`)
          : '';
        const tagText = is40k ? formatSelected40kEraTag() : (isZh() ? rd.zhTag : rd.tag);
        const countText = is40k
          ? (realmItems.length < count40kTotal
            ? (isZh() ? `${realmItems.length} / ${count40kTotal} 部` : `${realmItems.length} / ${count40kTotal} picks`)
            : (isZh() ? `${realmItems.length} 部` : `${realmItems.length} picks`))
          : (isZh() ? `${realmItems.length} 部` : `${realmItems.length} picks`);
        return `
          <section id="tier-section-${rd.id}" class="tier-realm-section" aria-label="${escapeHtml(isZh() ? rd.zhTitle : rd.title)}">
            <div class="tier-realm-header" style="--realm-accent: ${rd.accent};">
              <div class="flex flex-wrap items-center justify-between gap-3 w-full">
                <div class="space-y-1 min-w-0 max-w-2xl">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${rd.accent};"></span>
                    <h3 class="text-base sm:text-lg font-bold text-[var(--foreground)] tracking-tight">${escapeHtml(isZh() ? rd.zhTitle : rd.title)}</h3>
                    <span class="px-2 py-0.5 rounded-full text-xs font-mono font-semibold" style="background: color-mix(in srgb, ${rd.accent} 18%, transparent); color: ${rd.accent};">${escapeHtml(tagText)}</span>
                    <span class="px-2 py-0.5 rounded-full text-xs font-mono tabular-nums bg-[var(--content)] text-[var(--muted-foreground)]">${escapeHtml(countText)}</span>
                  </div>
                  <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(isZh() ? rd.zhDesc : rd.desc)}</p>
                </div>
                ${jumpHtml}
              </div>
              ${is40k ? render40kEraToggleBarHtml(era40kCounts) : ''}
            </div>
            <div class="space-y-4">
              ${rowsHtml}
            </div>
          </section>
        `;
      }).join('');

      bind40kEraToggleEvents(rowsEl);

      rowsEl.querySelectorAll('[data-tier-jump]').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = document.getElementById(btn.dataset.tierJump);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      rowsEl.querySelectorAll('[data-tier-id]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          if (btn.dataset.tierKind === 'omni') toggleOmniSelection(btn.dataset.tierId);
          else toggleBookSelection(btn.dataset.tierId);
        });
      });
    }

    // =========================================================================
    // 9C. THE GALAXY OF WARHAMMER 40,000 INTERACTIVE MAP
    // =========================================================================
    const GALAXY_LOCATIONS = window.W40K_CATALOG.GALAXY_LOCATIONS;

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

    // Maps each canonical world to its homeworld / resident faction patterns so
    // non-homeworld ("visiting / contesting") faction appearances are derived
    // cleanly from BOOKS without hardcoding duplicate lore lists.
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

    const BOOK_GALAXY_MAP = window.W40K_CATALOG.BOOK_GALAXY_MAP;

    function getBookGalaxyLocId(b) {
      return (b && BOOK_GALAXY_MAP[b.id]) || 'galaxy-wide';
    }

    // Lore-linked neighboring worlds & campaign routes (used in Planet Side Card "Related Connections")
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

    // Independent filter for Galaxy Map so its M30 -> M42+ timeline stays separate from the Graph/Table Era dropdown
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
        lastDrawerKey = null;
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

    // Resolves Multi-Sector ("galaxy-wide") anthologies & fleet novels to real
    // faction anchor worlds on the map without double-counting primary counts.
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
        lastDrawerKey = null;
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
      lastDrawerKey = null;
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
                            <span class="map-visitor-pill">${escapeHtml(tFaction(v.name))}</span>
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
                      ? selBrk.homeFactions.map(h => `<span class="map-home-pill">${escapeHtml(tFaction(h.name))} <span class="font-mono tabular-nums opacity-75">${h.count}</span></span>`).join('')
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
                      <div class="text-sm font-bold text-[var(--foreground)] leading-snug line-clamp-2">${escapeHtml(cleanTitle)}</div>
                      <div class="text-xs font-medium text-[var(--secondary-foreground)] truncate">${escapeHtml(writerLabel)}</div>
                      <div class="flex flex-wrap items-center gap-1.5 w-full">
                        ${renderLoreRoleBadgesHtml(b, { compact: true, max: 2 })}
                        ${renderLocationTypeBadgeHtml(b)}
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
                      <span class="map-visitor-pill">${escapeHtml(tFaction(f.name))}</span>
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
                            <span class="map-visitor-pill">${escapeHtml(tFaction(v.name))}</span>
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
                      <button type="button" data-planet-faction="${escapeHtml(h.name)}" class="map-home-pill hover:border-[var(--primary)] cursor-pointer transition-colors">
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
                          <button type="button" data-planet-faction="${escapeHtml(v.name)}" class="map-visitor-pill hover:border-[var(--primary)] cursor-pointer transition-colors">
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

    // =========================================================================
    // 10. BOOK & LORE INSPECTOR
    // =========================================================================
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

    function buildInspectorHtml(b) {
      if (!b) {
        return `<div class="text-xs sm:text-sm text-[var(--muted-foreground)] py-8 text-center">${ui('Select any book to inspect its full metadata, synopsis, and universe connections.', '请选择任意作品以查看完整元数据、剧情梗概与宇宙关联。')}</div>`;
      }
      const era = ERA_MAP[b.era];
      const track = TRACK_MAP[b.track];
      const prevSplit = getCrossEraEdgesForBook(b.id, 'in');
      const nextSplit = getCrossEraEdgesForBook(b.id, 'out');
      const prevEdges = prevSplit.visible;
      const nextEdges = nextSplit.visible;
      const hiddenPrevEdges = prevSplit.hidden;
      const hiddenNextEdges = nextSplit.hidden;

      const lEra = tEra(era);
      const lTrack = tTrack(track);
      const renderConnList = (edges, key, arrow) => {
        const valid = (edges || []).filter(e => e && BOOK_MAP[e[key]]);
        if (!valid.length) return '';
        return `<div class="flex flex-wrap gap-2">${valid.map(e => {
          const target = BOOK_MAP[e[key]];
          const badge = e.type === 'solid' ? ui('Series', '正传') : ui('Lore', '背景');
          return `
            <button type="button" data-jump-book="${escapeHtml(target.id)}" class="inspector-jump-btn inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs bg-[var(--content)] hover:bg-[var(--background)] text-[var(--foreground)] border border-transparent hover:border-[var(--primary)] cursor-pointer text-left transition-colors">
              <span class="text-[var(--muted-foreground)]">${arrow}</span>
              <span class="font-medium">${escapeHtml(tBookTitle(target))}</span>
              <span class="text-xs text-[var(--muted-foreground)]">· ${badge}</span>
            </button>
          `;
        }).join('')}</div>`;
      };

      const art = getSceneArt(b);
      const artKey = art.key;
      const dispCaption = tCaption(artKey, art.caption);
      const cues = getBookLoreCues(b);
      const backPlanet = state.planetBackId && GALAXY_LOC_MAP[state.planetBackId] ? GALAXY_LOC_MAP[state.planetBackId] : null;
      const backFaction = !backPlanet && state.factionBackId && FACTION_GUIDE_MAP[state.factionBackId] ? FACTION_GUIDE_MAP[state.factionBackId] : null;
      const dispTitle = tBookTitle(b);

      // Mapped optional decision-first schema fields (100% backward-compatible)
      const dispYear = (typeof b.year === 'number' && Number.isFinite(b.year))
        ? String(b.year)
        : (b.pubYear ? tPubYear(b.pubYear) : '');
      const dispFormat = typeof b.format === 'string' ? b.format.trim() : '';
      const dispHook = (!isZh() && typeof b.hook === 'string' && b.hook.trim())
        ? b.hook.trim()
        : (tBookField(b, 'synopsis') || '').trim();

      const gridCells = [];
      const eraLabel = (era && lEra.short) ? lEra.short : (typeof b.era === 'string' && !/^era\d+$/.test(b.era) ? b.era.trim() : '');
      if (eraLabel) gridCells.push({ label: ui('Era', '所属纪元'), value: eraLabel });
      const entryStatusLabel = (typeof b.entryStatus === 'string' && b.entryStatus.trim())
        ? b.entryStatus.trim()
        : (b.entryPoint ? ui('★ Start Here', '★ 推荐入门') : '');
      if (entryStatusLabel) gridCells.push({ label: ui('Entry Status', '入门状态'), value: entryStatusLabel });
      if (typeof b.scope === 'string' && b.scope.trim()) {
        gridCells.push({ label: ui('Scope', '篇幅'), value: b.scope.trim() });
      }
      if (typeof b.availability === 'string' && b.availability.trim()) {
        gridCells.push({ label: ui('Availability', '版本与渠道'), value: b.availability.trim() });
      }

      const povList = (Array.isArray(b.povFactions) && b.povFactions.length)
        ? b.povFactions.filter(Boolean)
        : (Array.isArray(b.factions) ? b.factions.filter(Boolean) : []);
      const antagonistList = Array.isArray(b.antagonists) ? b.antagonists.filter(Boolean) : [];
      const validPrereqs = Array.isArray(b.prerequisites)
        ? [...new Set(b.prerequisites)].filter(pid => typeof pid === 'string' && Boolean(BOOK_MAP[pid]))
        : [];
      const fallbackLocId = getBookGalaxyLocId(b);
      const validMapAnchors = (Array.isArray(b.mapAnchors) && b.mapAnchors.length)
        ? [...new Set(b.mapAnchors)].filter(wid => typeof wid === 'string' && Boolean(GALAXY_LOC_MAP[wid]))
        : ((fallbackLocId && GALAXY_LOC_MAP[fallbackLocId]) ? [fallbackLocId] : []);
      const vibeList = Array.isArray(b.vibeTags)
        ? b.vibeTags.map(v => String(v || '').trim()).filter(Boolean).slice(0, 3)
        : [];

      const renderFactionChips = (names, isAntag) => names.map(name => {
        const fgId = matchFactionGuideIdByName(name);
        const disp = escapeHtml(tFaction(name));
        if (fgId && !isAntag) {
          return `<button type="button" data-jump-faction="${escapeHtml(fgId)}" class="drawer-conn-chip drawer-conn-chip--clickable">${disp}</button>`;
        }
        return `<span class="drawer-conn-chip${isAntag ? ' drawer-conn-chip--antagonist' : ''}">${disp}</span>`;
      }).join('');

      const connRowsHtml = [
        povList.length ? `
          <div class="drawer-conn-row">
            <div class="ui-section-label">${ui('POV Factions', '视角阵营')}</div>
            <div class="flex flex-wrap gap-1.5">${renderFactionChips(povList, false)}</div>
          </div>
        ` : '',
        antagonistList.length ? `
          <div class="drawer-conn-row">
            <div class="ui-section-label">${ui('Antagonists', '主要对手')}</div>
            <div class="flex flex-wrap gap-1.5">${renderFactionChips(antagonistList, true)}</div>
          </div>
        ` : '',
        validPrereqs.length ? `
          <div class="drawer-conn-row">
            <div class="ui-section-label">${ui('Prerequisites', '前置阅读')}</div>
            <div class="flex flex-wrap gap-1.5">
              ${validPrereqs.map(pid => {
                const pb = BOOK_MAP[pid];
                return `<button type="button" data-prereq-graph="${escapeHtml(pb.id)}" class="drawer-conn-chip drawer-conn-chip--clickable drawer-conn-chip--prereq"><span aria-hidden="true" style="color: var(--warning);">←</span><span>${escapeHtml(tBookTitle(pb))}</span></button>`;
              }).join('')}
            </div>
          </div>
        ` : '',
        validMapAnchors.length ? `
          <div class="drawer-conn-row">
            <div class="ui-section-label">${ui('Map Anchors', '星图坐标')}</div>
            <div class="flex flex-wrap gap-1.5">
              ${validMapAnchors.map(wid => {
                const loc = GALAXY_LOC_MAP[wid];
                return `<button type="button" data-show-on-map="${escapeHtml(loc.id)}" data-map-focus-book="${escapeHtml(b.id)}" class="inspector-map-btn drawer-conn-chip drawer-conn-chip--clickable"><span class="w-2 h-2 rounded-full shrink-0" style="background: ${loc.color};"></span><span>${escapeHtml(tLoc(loc, 'name'))}</span><span aria-hidden="true">→</span></button>`;
              }).join('')}
            </div>
          </div>
        ` : '',
        vibeList.length ? `
          <div class="drawer-conn-row">
            <div class="ui-section-label">${ui('Vibe Tags', '风格标签')}</div>
            <div class="flex flex-wrap gap-1.5">
              ${vibeList.map(tag => `<span class="drawer-vibe-pill">${escapeHtml(tag)}</span>`).join('')}
            </div>
          </div>
        ` : ''
      ].filter(Boolean).join('');

      const loreImpactText = (typeof b.loreImpact === 'string' && b.loreImpact.trim()) ? b.loreImpact.trim() : '';
      const prevCrossPill = renderCrossEraLinkPillsHtml(hiddenPrevEdges, 'in');
      const nextCrossPill = renderCrossEraLinkPillsHtml(hiddenNextEdges, 'out');
      const prevHtml = [renderConnList(prevEdges, 'from', '←'), prevCrossPill ? `<div class="pt-1">${prevCrossPill}</div>` : ''].filter(Boolean).join('');
      const nextHtml = [renderConnList(nextEdges, 'to', '→'), nextCrossPill ? `<div class="pt-1">${nextCrossPill}</div>` : ''].filter(Boolean).join('');
      const omniList = (BOOK_TO_OMNIS[b.id] && BOOK_TO_OMNIS[b.id].length) ? BOOK_TO_OMNIS[b.id] : [];
      const cxLinks = getBookCrossConnections(b, prevEdges, nextEdges, omniList, validMapAnchors);
      const storyWebHtml = buildBookStoryWebHtml(b, cxLinks);
      const navBackSnap = (Array.isArray(state.navOriginStack) && state.navOriginStack.length) ? state.navOriginStack[state.navOriginStack.length - 1] : null;
      const hasLegacyWhy = Boolean(b.loreSignificance && String(b.loreSignificance).trim());
      const hasKeyEvent = Boolean(b.keyEvent && String(b.keyEvent).trim());

      return `
        <div class="space-y-4">
          ${navBackSnap ? `
            <button type="button" data-return-nav-origin="1" class="cross-view-trail-btn">
              ← ${ui('Return to ', '返回 ')}${escapeHtml(isZh() ? navBackSnap.zhLabel : navBackSnap.label)}
            </button>
          ` : (backPlanet ? `
            <button type="button" data-back-to-planet="${escapeHtml(backPlanet.id)}" class="inspector-back-planet inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
              ← ${ui('Back to ', '返回 ')}${escapeHtml(tLoc(backPlanet, 'name'))}
            </button>
          ` : (backFaction ? `
            <button type="button" data-back-to-faction="${escapeHtml(backFaction.id)}" class="inspector-back-faction inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
              ← ${ui('Back to ', '返回 ')}${escapeHtml(tFactionGuide(backFaction).name)}
            </button>
          ` : ''))}

          ${art.src ? `
            <div class="space-y-2">
              <img src="${art.src}" alt="${escapeHtml(dispCaption)}" width="360" height="144" loading="lazy" decoding="async" class="w-full h-36 object-cover rounded-xl" />
              <div class="text-xs text-[var(--muted-foreground)] italic">${escapeHtml(dispCaption)} · ${ui('Abstract faction palette motif · Non-official, no GW artwork (official pages linked below)', '抽象阵营配色几何图 · 非官方、无 GW 原画（下方可跳转官方页面与维基）')}</div>
              ${buildOfficialLinksHtml(b.title, b.author)}
            </div>
          ` : ''}

          <!-- 1. HEADER: Title, Author, Release Year, Format badge -->
          <header class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
              ${track ? `
                <span class="inline-flex items-center gap-1.5 font-medium text-[var(--foreground)]">
                  <span class="w-2 h-2 rounded-full" style="background: ${track.colorVar};"></span>
                  ${escapeHtml(lTrack.name)}
                </span>
              ` : ''}
              ${b.series ? `<span>·</span><span>${escapeHtml(tBookSeries(b))}</span>` : ''}
            </div>
            <h2 class="text-lg font-bold leading-snug text-[var(--foreground)]">${escapeHtml(dispTitle)}</h2>
            ${isZh() && dispTitle !== b.title ? `<div class="text-xs text-[var(--muted-foreground)]">${escapeHtml(b.title)}</div>` : ''}
            <div class="flex flex-wrap items-center gap-2 pt-0.5">
              ${b.author ? `<span class="text-xs font-medium text-[var(--muted-foreground)]">${escapeHtml(b.author)}</span>` : ''}
              ${dispYear ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-mono tabular-nums font-bold" style="background: color-mix(in srgb, var(--primary) 16%, transparent); color: var(--link);">${escapeHtml(dispYear)}</span>` : ''}
              ${dispFormat ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--content)] text-[var(--foreground)] border border-[var(--card-border)]">${escapeHtml(tFormat(dispFormat))}</span>` : ''}
              ${b.illustratedAnnotated ? `<span class="ia-edition-badge" title="${escapeHtml(tBookField(b, 'editionNote'))}">✦ ${ui('I&A', '插图注释')} · ${escapeHtml(b.illustratedAnnotated)}</span>` : ''}
            </div>
            ${b.editionNote ? `<div class="text-[11.5px] font-medium" style="color: var(--warning);">${escapeHtml(tBookField(b, 'editionNote'))}</div>` : ''}
          </header>

          <!-- 2. THE HOOK: 1-2 sentence spoiler-free premise -->
          ${dispHook ? `<p class="drawer-hook prose-measure">${escapeHtml(dispHook)}</p>` : ''}

          <!-- 3. QUICK-SCAN GRID (2x2 compact; omits empty cells, hides if all empty) -->
          ${gridCells.length ? `
            <dl class="drawer-quick-grid">
              ${gridCells.map(c => `
                <div class="drawer-quick-cell">
                  <dt class="drawer-quick-label">${escapeHtml(c.label)}</dt>
                  <dd class="drawer-quick-value">${escapeHtml(c.value)}</dd>
                </div>
              `).join('')}
            </dl>
          ` : ''}

          <!-- 3.5 INTERACTIVE STORY WEB (cross-view hub SVG) -->
          ${storyWebHtml}

          <!-- 4. LORE CONNECTIONS (strict omission per row & whole section) -->
          ${connRowsHtml ? `
            <div class="space-y-3 pt-1">
              ${connRowsHtml}
            </div>
          ` : ''}

          <!-- 5. LORE IMPACT CALLOUT (subtle single-line muted box; hidden if absent) -->
          ${loreImpactText ? `
            <div class="drawer-impact-callout">
              <strong class="text-[var(--foreground)]">${ui('Lore Impact:', '设定影响：')}</strong> ${escapeHtml(loreImpactText)}
            </div>
          ` : ''}

          <!-- Where to Find & Buyer Tip -->
          <div class="pt-3 border-t border-[var(--card-border)]">
            ${buildSharedBuyerStripHtml({
              tip: buildBuyerTipForBook(b),
              commitment: (typeof b.scope === 'string' && b.scope.trim()) ? b.scope.trim() : (b.format === 'Novel' ? ui('1 standard novel', '1 部标准长篇') : (b.format || '')),
              links: getStoreLinksForItem(b.title, b.author, { editionTag: getEditionSearchTag(b) }),
              compact: true
            })}
          </div>

          <!-- Role Badges & Secondary Context -->
          <div class="bg-[var(--content)] rounded-xl p-3.5 space-y-2.5 text-xs">
            <div class="flex items-center justify-between gap-2">
              <span class="ui-section-label">${ui('Lore Role &amp; Context', '宇宙定位与背景')}</span>
              ${b.inUniverseDate ? `<span class="font-mono tabular-nums text-[var(--muted-foreground)]">${escapeHtml(b.inUniverseDate)}</span>` : ''}
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              ${renderLoreRoleBadgesHtml(b, { max: 2 })}
              ${cues.isMajorShift ? `<span class="lore-cue-badge lore-cue-badge--shift">✦ ${ui('Major Shift', '重大剧变')}</span>` : ''}
              ${cues.hasDirectSequel ? `<span class="lore-cue-badge lore-cue-badge--sequel">→ ${ui('Direct Sequel', '正传续作')} (${cues.sequelCount})</span>` : ''}
              ${cues.isCrossFaction ? `<span class="lore-cue-badge lore-cue-badge--cross">⇄ ${ui('Cross-Faction', '跨阵营联动')}</span>` : ''}
            </div>
            ${getBookLoreRoles(b).includes('pre-retcon') ? `<p class="text-[11px] leading-relaxed" style="color: var(--warning);">${ui('Classic edition lore — key details were overwritten or revised in later Warhammer 40K editions.', '早期经典版本设定 —— 部分关键情节或背景在后续战锤40K版本中被重写或修订。')}</p>` : ''}
            ${hasKeyEvent ? `<div class="pt-1.5 border-t border-[var(--card-border)]"><span class="text-[var(--muted-foreground)]">${ui('Key event:', '关键事件：')}</span> <span class="font-semibold text-[var(--foreground)]">${escapeHtml(tBookField(b, 'keyEvent'))}</span></div>` : ''}
            ${hasLegacyWhy && !loreImpactText ? `<p class="text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(tBookField(b, 'loreSignificance'))}</p>` : ''}
            ${(() => {
              const pt = PARALLEL_ENTRY_MAP[b.id];
              if (pt && BOOK_MAP[pt.entry.anchorBookId]) {
                const ab = BOOK_MAP[pt.entry.anchorBookId];
                return `
                  <div class="pt-2 border-t border-[var(--card-border)] space-y-1.5">
                    <div class="flex flex-wrap items-center justify-between gap-1.5">
                      <span class="parallel-track-pill" style="--track-accent: ${pt.track.accent};">⇢ ${escapeHtml(isZh() ? pt.track.zhTitle : pt.track.title)}</span>
                      <span class="font-mono text-[11px] text-[var(--muted-foreground)]">${escapeHtml(isZh() ? pt.entry.zhTiming : pt.entry.timing)}</span>
                    </div>
                    <button type="button" data-jump-book="${escapeHtml(ab.id)}" class="inspector-jump-btn ui-btn-secondary w-full justify-between text-xs">
                      <span class="truncate">${ui(`Anchor: #${pt.anchorStep} `, `主线锚点：#${pt.anchorStep} `)}${escapeHtml(tBookTitle(ab))}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                `;
              }
              const sp = M42_SPINE_STEP_MAP[b.id];
              if (sp) {
                return `
                  <div class="pt-2 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2">
                    <span class="m42-spine-chip">${ui(`M42 Core Spine · Step #${sp.step} of 8`, `M42 核心主线 · 第 ${sp.step} / 8 步`)}</span>
                    <button type="button" onclick="switchTab('primer')" class="text-[11px] font-semibold text-[var(--link)] hover:underline cursor-pointer">${ui('View Highway →', '查看主线图 →')}</button>
                  </div>
                `;
              }
              return '';
            })()}
            ${cues.shiftId ? `
              <button type="button" data-open-shift="${escapeHtml(cues.shiftId)}" class="inspector-shift-btn ui-btn-secondary w-full justify-between text-xs">
                <span>✦ ${ui('Inspect linked Major Shift', '查看关联的重大宇宙剧变')}</span>
                <span aria-hidden="true">→</span>
              </button>
            ` : ''}
            ${(cxLinks.paths.length || cxLinks.authorLane || cxLinks.primaryAuthor || cxLinks.tierEntry || cxLinks.pacingHit) ? `
              <div class="pt-2 border-t border-[var(--card-border)] space-y-1.5">
                <div class="ui-section-label">${ui('Across the Site', '全站关联入口')}</div>
                <div class="flex flex-wrap gap-1.5">
                  ${cxLinks.paths.slice(0, 3).map(rp => `<button type="button" data-open-guide-type="path" data-open-guide-id="${escapeHtml(rp.id)}" class="inspector-guide-btn drawer-conn-chip drawer-conn-chip--clickable"><span>⇢ ${escapeHtml(rp.name)}</span></button>`).join('')}
                  ${cxLinks.primaryAuthor ? `<button type="button" data-open-author-works="${escapeHtml(cxLinks.primaryAuthor)}" class="drawer-conn-chip drawer-conn-chip--clickable"><span>${escapeHtml(cxLinks.authorLane ? (isZh() ? cxLinks.authorLane.zhLaneTitle : cxLinks.authorLane.laneTitle) : `${cxLinks.primaryAuthor} (${cxLinks.authorBookCount})`)}</span></button>` : ''}
                  ${cxLinks.tierEntry ? `<button type="button" data-open-tier-book="${escapeHtml(b.id)}" class="drawer-conn-chip drawer-conn-chip--clickable"><span style="color: var(--warning);">★</span><span>${escapeHtml(cxLinks.tierEntry.tier)}-${ui('Tier Consensus', '级口碑榜')}</span></button>` : ''}
                  ${cxLinks.pacingHit ? `<button type="button" data-open-pacing-row="${escapeHtml(cxLinks.pacingHit.id)}" class="drawer-conn-chip drawer-conn-chip--clickable"><span>${escapeHtml(cxLinks.pacingHit.edition)} ${ui('Pacing', '进度')}</span></button>` : ''}
                </div>
              </div>
            ` : ''}
          </div>

          ${omniList.length ? `
            <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
              <div class="ui-section-label">${ui('Collected in Omnibus', '合集收录情况')}</div>
              <div class="space-y-2">${omniList.map(o => `
                <button type="button" data-pin-omni="${escapeHtml(o.id)}" class="inspector-omni-btn w-full text-left px-4 py-2 rounded-lg text-xs bg-[var(--content)] border border-transparent hover:border-[var(--chart-6)] cursor-pointer space-y-1 transition-colors">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-bold text-[var(--foreground)]">${escapeHtml(tOmniTitle(o))}</span>
                    <span class="font-semibold" style="color: ${o.status === 'New / Announced' ? 'var(--warning)' : 'var(--chart-6)'};">${escapeHtml(tOmniStatus(o))}</span>
                  </div>
                  <div class="text-[var(--muted-foreground)]">${escapeHtml(tPubYear(o.pubYear))}${(() => { const op = getOmnibusPageTotals(o); return op ? ` · <span class="font-mono font-semibold text-[var(--foreground)]" title="${escapeHtml(ui(op.noteEn, op.noteZh))}">${escapeHtml(op.label)}</span>` : ''; })()} · ${escapeHtml(tOmniField(o, 'extraContents'))}</div>
                </button>
              `).join('')}</div>
            </div>
          ` : ''}

          ${(prevHtml || nextHtml) ? `
            <div class="space-y-3 pt-3 border-t border-[var(--card-border)]">
              ${prevHtml ? `
                <div class="space-y-2">
                  <div class="ui-section-label">${ui('Leads Into This', '前置阅读 / 铺垫')}</div>
                  ${prevHtml}
                </div>
              ` : ''}
              ${nextHtml ? `
                <div class="space-y-2">
                  <div class="ui-section-label">${ui('Next & Consequences', '后续阅读 / 影响')}</div>
                  ${nextHtml}
                </div>
              ` : ''}
            </div>
          ` : ''}

          <!-- Primary Actions -->
          <div class="pt-3 border-t border-[var(--card-border)] space-y-2">
            <button type="button" id="open-path-slicer-btn" data-book="${escapeHtml(b.id)}" class="ui-btn-primary w-full">
              ${ui('Path to this book', '查看本书前置阅读路线')}
            </button>
            <button type="button" id="locate-in-graph-btn" data-book="${escapeHtml(b.id)}" class="ui-btn-secondary w-full">
              ${ui('Locate & Trace in Visual Graph', '在编年史图谱中定位并追踪')}
            </button>
            ${(() => {
              const gt = getGuideTargetForBook(b);
              if (!gt) return '';
              return `<button type="button" data-open-guide-type="${escapeHtml(gt.type)}" data-open-guide-id="${escapeHtml(gt.id)}" class="inspector-guide-btn ui-btn-secondary w-full">${ui('View in Reading Guide →', '在阅读导览中查看 →')}</button>`;
            })()}
          </div>
        </div>
      `;
    }

    function buildOmniInspectorHtml(o) {
      const era = tEra(ERA_MAP[o.era]);
      const isNew = o.status === 'New / Announced';
      const oArt = getOmniArt(o);
      const oArtKey = OMNI_ART_KEY[o.id] || 'heresy-siege';
      const dispCap = tCaption(oArtKey, oArt.caption);
      const firstBookInOmni = o.bookIds.length ? BOOK_MAP[o.bookIds[0]] : null;
      const omniWorld = firstBookInOmni ? GALAXY_LOC_MAP[getBookGalaxyLocId(firstBookInOmni)] : null;
      const backPlanetOmni = state.planetBackId && GALAXY_LOC_MAP[state.planetBackId] ? GALAXY_LOC_MAP[state.planetBackId] : null;
      const backFactionOmni = !backPlanetOmni && state.factionBackId && FACTION_GUIDE_MAP[state.factionBackId] ? FACTION_GUIDE_MAP[state.factionBackId] : null;
      const dispOmniTitle = tOmniTitle(o);
      const omniPages = getOmnibusPageTotals(o);
      return `
        <div class="space-y-4">
          ${backPlanetOmni ? `
            <button type="button" data-back-to-planet="${escapeHtml(backPlanetOmni.id)}" class="inspector-back-planet inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
              ← ${ui('Back to ', '返回 ')}${escapeHtml(tLoc(backPlanetOmni, 'name'))}
            </button>
          ` : (backFactionOmni ? `
            <button type="button" data-back-to-faction="${escapeHtml(backFactionOmni.id)}" class="inspector-back-faction inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
              ← ${ui('Back to ', '返回 ')}${escapeHtml(tFactionGuide(backFactionOmni).name)}
            </button>
          ` : '')}
          ${oArt.src ? `
            <div class="space-y-2">
              <img src="${oArt.src}" alt="${escapeHtml(dispCap)}" width="360" height="144" loading="lazy" decoding="async" class="w-full h-36 object-cover rounded-xl" />
              <div class="text-xs text-[var(--muted-foreground)] italic">${escapeHtml(dispCap)} · ${ui('Abstract faction palette motif · Non-official, no GW artwork (official pages linked below)', '抽象阵营配色几何图 · 非官方、无 GW 原画（下方可跳转官方页面与维基）')}</div>
              ${buildOfficialLinksHtml(o.title, o.author)}
            </div>
          ` : ''}
          <div class="space-y-2">
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <span class="inline-flex items-center gap-1.5 font-medium text-[var(--foreground)]">
                <span class="w-2 h-2 rounded-full" style="background: ${isNew ? 'var(--warning)' : 'var(--chart-6)'};"></span>
                ${ui('Omnibus Edition', '合集版本')}
              </span>
              <span class="text-[var(--muted-foreground)]">·</span>
              <span class="font-semibold" style="color: ${isNew ? 'var(--warning)' : 'var(--chart-6)'};">
                ${escapeHtml(tOmniStatus(o))}
              </span>
            </div>
            <h2 class="text-lg leading-snug">
              <span class="font-bold text-[var(--foreground)]">${escapeHtml(dispOmniTitle)}</span>
              <span class="text-sm font-normal text-[var(--muted-foreground)]"> · ${escapeHtml(o.author)}</span>
            </h2>
            ${isZh() && dispOmniTitle !== o.title ? `<div class="text-xs text-[var(--muted-foreground)]">${escapeHtml(o.title)}</div>` : ''}
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-mono tabular-nums font-bold" style="background: color-mix(in srgb, ${isNew ? 'var(--warning)' : 'var(--primary)'} 18%, transparent); color: ${isNew ? 'var(--warning)' : 'var(--primary)'};">${ui('Released ', '出版于 ')}${escapeHtml(tPubYear(o.pubYear))}</span>
              <span class="text-xs text-[var(--muted-foreground)]">${escapeHtml(era.short)}</span>
            </div>
          </div>

          <div class="bg-[var(--content)] rounded-lg p-3.5 space-y-2.5 text-xs">
            <div class="flex items-center justify-between gap-2">
              <span class="font-semibold text-[var(--foreground)]">${ui(`Collected Volume (${o.bookIds.length} ${o.bookIds.length === 1 ? 'work' : 'works'})`, `收录合集（共 ${o.bookIds.length} 部）`)}</span>
              <span class="font-mono tabular-nums text-[var(--muted-foreground)]">${escapeHtml(era.short)}</span>
            </div>
            <p class="text-[var(--muted-foreground)] leading-relaxed">
              ${ui('Bundles multiple connected stories into one edition — click any work below to trace its prequel/sequel chain.', '将多部相互关联的作品合刊装订 —— 点击下方任意篇章即可追踪其前后故事链。')}
            </p>
            ${omniWorld ? `
              <button type="button" data-show-on-map="${escapeHtml(omniWorld.id)}" class="inspector-map-btn ui-btn-secondary w-full justify-between">
                <span>${ui('View on Map: ', '星图查看：')}${escapeHtml(tLoc(omniWorld, 'short'))}</span>
                <span aria-hidden="true">→</span>
              </button>
            ` : ''}
          </div>

          <dl class="grid grid-cols-2 gap-4 bg-[var(--content)] rounded-lg p-4 text-xs">
            <div class="space-y-1">
              <dt class="text-[var(--muted-foreground)]">${ui('Author(s)', '作者')}</dt>
              <dd class="font-semibold text-[var(--foreground)]">${escapeHtml(o.author)}</dd>
            </div>
            <div class="space-y-1">
              <dt class="text-[var(--muted-foreground)]">${ui('Release / Status', '发行与状态')}</dt>
              <dd class="font-semibold font-mono tabular-nums text-[var(--foreground)]">${escapeHtml(tPubYear(o.pubYear))}</dd>
            </div>
            ${omniPages ? `
              <div class="col-span-2 pt-3 border-t border-[var(--card-border)] flex flex-wrap items-baseline justify-between gap-2">
                <dt class="text-[var(--muted-foreground)]">${omniPages.verified ? ui('Paperback Pages', '平装页数') : ui('Combined Pages', '合计页数')}</dt>
                <dd class="text-right">
                  <span class="font-semibold font-mono tabular-nums text-[var(--foreground)]">${escapeHtml(omniPages.label)}</span>
                  <span class="block text-[11px] text-[var(--muted-foreground)]" title="${escapeHtml(ui(omniPages.noteEn, omniPages.noteZh))}">${escapeHtml(ui(omniPages.shortNoteEn, omniPages.shortNoteZh))}</span>
                </dd>
              </div>
            ` : ''}
          </dl>

          <div class="space-y-2">
            <div class="ui-section-label">${ui('Full Omnibus Contents', '合集完整目录')}</div>
            <p class="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed prose-measure">${escapeHtml(tOmniField(o, 'extraContents'))}</p>
          </div>

          <div class="space-y-2">
            <div class="ui-section-label">${ui('Why Pick Up This Omnibus', '入手理由')}</div>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed prose-measure">${escapeHtml(tOmniField(o, 'notes'))}</p>
          </div>

          <div class="space-y-2 pt-4 border-t border-[var(--card-border)]">
            <div class="ui-section-label">${ui(`Highlighted Books (${o.bookIds.length})`, `收录作品清单（${o.bookIds.length}）`)}</div>
            <div class="space-y-2">
              ${o.bookIds.map(bid => {
                const bk = BOOK_MAP[bid];
                const bp = bk && bk.scope ? parseBookPageRange(bk.scope) : null;
                const bpTxt = bp ? (bp.min === bp.max ? `~${bp.min.toLocaleString('en-US')}p` : `~${bp.min.toLocaleString('en-US')}–${bp.max.toLocaleString('en-US')}p`) + (bp.plus ? '+' : '') : '';
                return `
                  <button type="button" data-jump-book="${bk.id}" class="inspector-jump-btn w-full text-left px-4 py-2 rounded-lg text-xs bg-[var(--content)] border border-transparent hover:border-[var(--primary)] cursor-pointer flex items-center justify-between gap-2 transition-colors">
                    <div>
                      <div class="font-semibold text-[var(--foreground)] flex flex-wrap items-center gap-1.5">
                        <span>${escapeHtml(tBookTitle(bk))}</span>
                      </div>
                      <div class="flex flex-wrap items-center gap-1 py-0.5">${renderLoreRoleBadgesHtml(bk, { compact: true, max: 2 })}</div>
                      <div class="text-[var(--muted-foreground)]">${escapeHtml(tBookSeries(bk))} · ${escapeHtml(bk.inUniverseDate)}${bpTxt ? ` · <span class="font-mono text-[var(--foreground)]">${escapeHtml(bpTxt)}</span>` : ''}</div>
                    </div>
                    <span class="text-[var(--link)] font-semibold shrink-0">${ui('Inspect →', '详情 →')}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div class="pt-4 border-t border-[var(--card-border)]">
            ${buildSharedBuyerStripHtml({
              tip: buildBuyerTipForOmni(o),
              commitment: getStartCommitmentMeta({ mode: 'omnibus' }, o, []),
              links: getStoreLinksForItem(o.title, o.author, { editionTag: getEditionSearchTag(o) }),
              compact: true
            })}
          </div>

          <div class="pt-4 border-t border-[var(--card-border)] space-y-2">
            ${(() => {
              const gt = getGuideTargetForOmni(o);
              if (!gt) return '';
              return `<button type="button" data-open-guide-type="${escapeHtml(gt.type)}" data-open-guide-id="${escapeHtml(gt.id)}" class="inspector-guide-btn ui-btn-secondary w-full">${ui('View in Reading Guide →', '在阅读导览中查看 →')}</button>`;
            })()}
            <button type="button" id="unpin-omni-btn" class="ui-btn-secondary w-full">
              ${ui('Clear Omnibus Selection', '取消选中合集')}
            </button>
          </div>
        </div>
      `;
    }

    function buildFactionGuideInspectorHtml(factionId) {
      const fg = FACTION_GUIDE_MAP[factionId];
      if (!fg) return buildInspectorEmptyHtml();
      const tf = tFactionGuide(fg);
      const allWorks = getFactionGuideBooks(fg);
      const isFiltered = state.activeFactionGuideId === fg.id;
      const startBook = BOOK_MAP[fg.startId];
      const coreBooks = fg.coreArc.map(id => BOOK_MAP[id]).filter(Boolean);
      const coreSet = new Set([fg.startId, ...fg.coreArc]);
      const extraWorks = allWorks.filter(b => !coreSet.has(b.id));
      const shownExtra = state.factionShowAllBooks ? extraWorks : extraWorks.slice(0, 6);
      const omnis = fg.omniIds.map(id => OMNI_MAP[id]).filter(Boolean);
      const worlds = fg.worldIds.map(id => GALAXY_LOC_MAP[id]).filter(Boolean);
      const rivals = fg.rivals.map(id => FACTION_GUIDE_MAP[id]).filter(Boolean);

      return `
        <div class="space-y-4">
          <!-- Identity -->
          <div class="space-y-2">
            <div class="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)]">
              <span class="inline-flex items-center gap-1.5 font-medium text-[var(--foreground)]">
                <span class="w-2 h-2 rounded-full" style="background: ${fg.color};"></span>
                ${ui('Faction Deep-Dive', '阵营深度导览')}
              </span>
              <span>·</span>
              <span class="font-mono tabular-nums">${ui(`${allWorks.length} works`, `共 ${allWorks.length} 部作品`)}</span>
            </div>
            <h2 class="text-lg font-bold text-[var(--foreground)] leading-snug">${escapeHtml(tf.name)}</h2>
            ${isZh() && tf.name !== fg.name ? `<div class="text-xs text-[var(--muted-foreground)]">${escapeHtml(fg.name)}</div>` : ''}
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold" style="background: color-mix(in srgb, ${fg.color} 18%, transparent); color: var(--foreground);">
                ${escapeHtml(tf.vibe)}
              </span>
              ${(fg.parentLineage || fg.lineageLabel) ? `<span class="start-lineage-chip">↳ ${escapeHtml(isZh() ? (fg.zhLineageLabel || fg.lineageLabel) : fg.lineageLabel)}</span>` : ''}
              ${isFiltered ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-semibold" style="background: color-mix(in srgb, var(--primary) 16%, transparent); color: var(--link);">${ui('Filter Active', '已启用筛选')}</span>` : ''}
            </div>
            <p class="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed prose-measure">${escapeHtml(tf.tagline)}</p>
            <p class="text-xs text-[var(--muted-foreground)] leading-relaxed prose-measure">${escapeHtml(tf.overview)}</p>
            ${fg.lowVolume ? `<div class="rounded-lg px-3 py-2 text-xs font-medium" style="background: color-mix(in srgb, var(--warning) 14%, transparent); color: var(--warning);">${escapeHtml(isZh() ? (fg.zhLowVolumeNote || '作品稀少阵营') : (fg.lowVolumeNote || 'Low-volume faction in Black Library fiction.'))}</div>` : ''}
          </div>

          <!-- Faction Lore Snapshot + Primary CTA -->
          <div class="bg-[var(--content)] rounded-lg p-3.5 space-y-2.5 text-xs">
            <dl class="grid grid-cols-4 gap-2 text-center pb-1">
              <div><dt class="text-[11px] text-[var(--muted-foreground)]">${ui('Works', '作品')}</dt><dd class="font-mono font-bold tabular-nums text-[var(--foreground)]">${allWorks.length}</dd></div>
              <div><dt class="text-[11px] text-[var(--muted-foreground)]">${ui('Core', '核心')}</dt><dd class="font-mono font-bold tabular-nums text-[var(--foreground)]">${coreBooks.length}</dd></div>
              <div><dt class="text-[11px] text-[var(--muted-foreground)]">${ui('Omnis', '合集')}</dt><dd class="font-mono font-bold tabular-nums text-[var(--foreground)]">${omnis.length}</dd></div>
              <div><dt class="text-[11px] text-[var(--muted-foreground)]">${ui('Worlds', '星区')}</dt><dd class="font-mono font-bold tabular-nums text-[var(--foreground)]">${worlds.length}</dd></div>
            </dl>
            <button type="button" id="faction-apply-filter-btn" data-faction-filter="${escapeHtml(fg.id)}" class="${isFiltered ? 'ui-btn-secondary' : 'ui-btn-primary'} w-full">
              ${isFiltered
                ? ui(`✓ Filtering ${tf.name} · Clear Filter`, `✓ 正在筛选${tf.name} · 清除筛选`)
                : ui(`Filter Chronology to ${tf.name} (${allWorks.length})`, `仅看${tf.name}相关作品（${allWorks.length}）`)}
            </button>
            <button type="button" data-open-guide-type="faction" data-open-guide-id="${escapeHtml(fg.id)}" class="inspector-guide-btn ui-btn-secondary w-full">
              ${ui('View in Reading Guide →', '在阅读导览中查看 →')}
            </button>
          </div>

          <!-- Step 1: Start Here -->
          ${startBook ? `
            <div class="space-y-2">
              <div class="ui-section-label"><span style="color: var(--warning);">★</span> ${ui('Start Here — Best First Read', '新手首选 · 最佳第一本')}</div>
              <button type="button" data-faction-book="${escapeHtml(startBook.id)}" class="faction-step-card w-full text-left px-3.5 py-2.5 rounded-xl bg-[var(--content)] border border-[var(--border)] hover:border-[var(--primary)] cursor-pointer transition-colors space-y-1">
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0">
                    <div class="text-sm font-bold text-[var(--foreground)] flex flex-wrap items-center gap-1.5">
                      <span>${escapeHtml(tBookTitle(startBook))}</span>
                    </div>
                    <div class="flex flex-wrap items-center gap-1 py-0.5">${renderLoreRoleBadgesHtml(startBook, { compact: true, max: 2 })}</div>
                    <div class="text-xs text-[var(--muted-foreground)]">${escapeHtml(startBook.author)} · <span class="font-mono tabular-nums">${escapeHtml(tPubYear(startBook.pubYear))}</span> · ${escapeHtml(tFormat(getBookFormat(startBook)))}</div>
                  </div>
                  <span class="text-xs text-[var(--link)] font-semibold shrink-0">${ui('Inspect →', '详情 →')}</span>
                </div>
                <div class="text-xs text-[var(--muted-foreground)] leading-snug line-clamp-2">${escapeHtml(tBookField(startBook, 'keyEvent'))}</div>
              </button>
            </div>
          ` : ''}

          <!-- Step 2: Core In-Depth Reading Order -->
          <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
            <div class="ui-section-label">${ui(`Core Reading Order (${coreBooks.length})`, `核心深挖阅读顺序（${coreBooks.length}）`)}</div>
            <div class="space-y-1.5">
              ${coreBooks.map((bk, idx) => `
                <button type="button" data-faction-book="${escapeHtml(bk.id)}" class="faction-step-card w-full text-left px-3 py-2 rounded-lg bg-[var(--content)] border border-transparent hover:border-[var(--primary)] cursor-pointer flex items-center justify-between gap-2 transition-colors">
                  <div class="flex items-start gap-2.5 min-w-0">
                    <span class="w-5 h-5 rounded-full text-xs font-mono tabular-nums font-bold flex items-center justify-center shrink-0 bg-[var(--card)] text-[var(--foreground)] mt-0.5">${idx + 1}</span>
                    <div class="min-w-0">
                      <div class="text-xs font-semibold text-[var(--foreground)] flex flex-wrap items-center gap-1.5">
                        <span>${escapeHtml(tBookTitle(bk))}</span>
                        ${bk.id === fg.startId ? `<span style="color: var(--warning);">★</span>` : ''}
                      </div>
                      <div class="flex flex-wrap items-center gap-1 py-0.5">${renderLoreRoleBadgesHtml(bk, { compact: true, max: 2 })}</div>
                      <div class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(tBookSeries(bk))} · ${escapeHtml(bk.inUniverseDate)}</div>
                    </div>
                  </div>
                  <span class="text-xs text-[var(--link)] font-semibold shrink-0">→</span>
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Step 3: Related Omnibuses -->
          <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
            <div class="ui-section-label">${ui(`Related Omnibuses (${omnis.length})`, `相关合集版本（${omnis.length}）`)}</div>
            ${omnis.length
              ? `<div class="space-y-2">${omnis.map(o => `
                  <button type="button" data-faction-omni="${escapeHtml(o.id)}" class="faction-step-card w-full text-left px-3.5 py-2.5 rounded-lg text-xs bg-[var(--content)] border border-transparent hover:border-[var(--chart-6)] cursor-pointer space-y-1 transition-colors">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-bold text-[var(--foreground)]">${escapeHtml(tOmniTitle(o))}</span>
                      <span class="font-semibold shrink-0" style="color: ${o.status === 'New / Announced' ? 'var(--warning)' : 'var(--chart-6)'};">${escapeHtml(tOmniStatus(o))}</span>
                    </div>
                    <div class="text-[var(--muted-foreground)] font-mono tabular-nums">${escapeHtml(tPubYear(o.pubYear))} · ${ui(`${o.bookIds.length} works`, `共 ${o.bookIds.length} 部`)}</div>
                  </button>
                `).join('')}</div>`
              : `<div class="text-xs text-[var(--muted-foreground)]">${ui('No faction-wide English omnibus yet — start with the individual novels above.', '暂无该阵营英文通刊合集，建议从上方核心单行本入手。')}</div>`
            }
          </div>

          <!-- Step 4: Key Worlds on the Galaxy Map -->
          ${worlds.length ? `
            <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
              <div class="ui-section-label">${ui('Key Worlds on the Galaxy Map', '星图关键世界')}</div>
              <div class="flex flex-wrap gap-2">
                ${worlds.map(loc => `
                  <button type="button" data-faction-world="${escapeHtml(loc.id)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--foreground)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
                    <span class="w-2 h-2 rounded-full shrink-0" style="background: ${loc.color};"></span>
                    <span>${escapeHtml(tLoc(loc, 'short'))}</span>
                    <span class="text-[var(--link)]">→</span>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Step 5: All Related Works -->
          ${extraWorks.length ? `
            <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
              <div class="flex items-center justify-between gap-2">
                <div class="ui-section-label">${ui(`More Related Works (${extraWorks.length})`, `更多相关作品（${extraWorks.length}）`)}</div>
                ${extraWorks.length > 6 ? `
                  <button type="button" id="faction-toggle-all-books" class="text-xs font-semibold text-[var(--link)] hover:underline cursor-pointer">
                    ${state.factionShowAllBooks ? ui('Show fewer', '收起') : ui(`Show all ${extraWorks.length}`, `展开全部 ${extraWorks.length}`)}
                  </button>
                ` : ''}
              </div>
              <div class="space-y-1.5">
                ${shownExtra.map(bk => `
                  <button type="button" data-faction-book="${escapeHtml(bk.id)}" class="w-full text-left px-3 py-2 rounded-lg text-xs bg-[var(--content)] border border-transparent hover:border-[var(--primary)] cursor-pointer flex items-center justify-between gap-2 transition-colors">
                    <div class="min-w-0">
                      <div class="font-semibold text-[var(--foreground)] truncate flex items-center gap-1.5">
                        <span class="truncate">${escapeHtml(tBookTitle(bk))}</span>
                      </div>
                      <div class="flex flex-wrap items-center gap-1 py-0.5">${renderLoreRoleBadgesHtml(bk, { compact: true, max: 2 })}</div>
                      <div class="text-[var(--muted-foreground)] truncate">${escapeHtml(tFormat(getBookFormat(bk)))} · ${escapeHtml(bk.inUniverseDate)} · ${escapeHtml(tPubYear(bk.pubYear))}</div>
                    </div>
                    <span class="text-[var(--muted-foreground)] shrink-0">→</span>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Step 6: Rival & Allied Factions -->
          ${rivals.length ? `
            <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
              <div class="ui-section-label">${ui('Explore Rival &amp; Allied Factions', '探索相关与宿敌阵营')}</div>
              <div class="flex flex-wrap gap-2">
                ${rivals.map(rf => `
                  <button type="button" data-jump-faction="${escapeHtml(rf.id)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--foreground)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
                    <span class="w-2 h-2 rounded-full shrink-0" style="background: ${rf.color};"></span>
                    <span>${escapeHtml(tFactionGuide(rf).name)}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    function bindInspectorEvents(rootEl) {
      bindSharedBuyerStrip(rootEl, () => {
        lastDrawerKey = null;
        renderInspector();
        if (state.activeTab === 'start') renderStartHome();
      });
      rootEl.querySelectorAll('[data-cross-era-jump-book]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          jumpToCrossEraBook(btn.getAttribute('data-cross-era-jump-book'), btn.getAttribute('data-cross-era-jump-scope'));
        });
      });
      rootEl.querySelectorAll('.inspector-jump-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetId = btn.dataset.jumpBook;
          ensureBookVisibleForJump(targetId);
          state.selectedId = targetId;
          state.pinnedOmniId = null;
          state.focusedGraphId = state.activeTab === 'graph' ? targetId : null;
          openDetailDrawer();
          updateAllViews();
          if (state.activeTab === 'graph') requestAnimationFrame(() => scrollToBookInGraph(targetId));
        });
      });

      rootEl.querySelectorAll('.inspector-back-planet').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedMapLocId = btn.dataset.backToPlanet;
          state.selectedId = null;
          state.pinnedOmniId = null;
          state.planetBackId = null;
          lastDrawerKey = null;
          renderInspector();
          syncDrawerDom();
          renderGalaxyMap();
        });
      });

      rootEl.querySelectorAll('.inspector-back-faction').forEach(btn => {
        btn.addEventListener('click', () => {
          openFactionGuide(btn.dataset.backToFaction, { toggle: false });
        });
      });

      const applyFactionBtn = rootEl.querySelector('#faction-apply-filter-btn');
      if (applyFactionBtn) {
        applyFactionBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const fid = applyFactionBtn.dataset.factionFilter;
          const activating = state.activeFactionGuideId !== fid;
          state.activeFactionGuideId = activating ? fid : null;
          if (activating) {
            state.activePathId = null;
            state.pinnedOmniId = null;
            state.search = '';
            const searchEl = document.getElementById('search-input');
            if (searchEl) searchEl.value = '';
            state.track = 'all';
            state.era = 'all';
            const eraEl = document.getElementById('era-select');
            if (eraEl) eraEl.value = 'all';
            state.entryOnly = false;
            const entryEl = document.getElementById('entry-only-toggle');
            if (entryEl) entryEl.checked = false;
            state.cueFilter = 'all';
            state.formats = new Set(ALL_FORMATS);
            state.scopeMode = 'all';
            state.autoExpandedNotice = { kind: 'faction', id: fid, scope: 'all' };

            if (state.activeTab !== 'graph' && state.activeTab !== 'table') {
              switchTab('graph', { fromHash: true });
            }
            const isOverlayDrawer = window.innerWidth < 1024 || (state.activeTab === 'graph' && state.layoutMode === 'horizontal');
            if (isOverlayDrawer) {
              state.drawerOpen = false;
              syncDrawerDom();
            }
            pushAppUrl({ tab: state.activeTab, faction: fid, scope: 'all' });
          } else {
            pushAppUrl({ tab: state.activeTab });
          }
          lastDrawerKey = null;
          renderStartHereBanner(false);
          updateAllViews();
          if (activating) {
            requestAnimationFrame(() => requestAnimationFrame(() => scrollToFilteredFactionBooks(fid, { instant: false })));
          }
        });
      }

      const toggleFactionAllBtn = rootEl.querySelector('#faction-toggle-all-books');
      if (toggleFactionAllBtn) {
        toggleFactionAllBtn.addEventListener('click', () => {
          state.factionShowAllBooks = !state.factionShowAllBooks;
          lastDrawerKey = null;
          renderInspector();
        });
      }

      rootEl.querySelectorAll('[data-faction-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.factionBook;
          ensureBookVisibleForJump(bid);
          state.factionBackId = state.selectedFactionGuideId;
          state.planetBackId = null;
          state.selectedId = bid;
          state.pinnedOmniId = null;
          state.focusedGraphId = state.activeTab === 'graph' ? state.selectedId : null;
          lastDrawerKey = null;
          openDetailDrawer();
          updateAllViews();
          if (state.activeTab === 'graph') requestAnimationFrame(() => scrollToBookInGraph(bid));
        });
      });

      rootEl.querySelectorAll('[data-faction-omni]').forEach(btn => {
        btn.addEventListener('click', () => {
          const oid = btn.dataset.factionOmni;
          ensureOmniVisibleForJump(oid);
          state.factionBackId = state.selectedFactionGuideId;
          state.planetBackId = null;
          state.pinnedOmniId = oid;
          state.selectedId = null;
          lastDrawerKey = null;
          openDetailDrawer();
          updateAllViews();
        });
      });

      rootEl.querySelectorAll('[data-faction-world]').forEach(btn => {
        btn.addEventListener('click', () => {
          const wid = btn.dataset.factionWorld;
          openBookOnGalaxyMap(null, wid);
        });
      });

      rootEl.querySelectorAll('[data-jump-faction]').forEach(btn => {
        btn.addEventListener('click', () => {
          openFactionGuide(btn.dataset.jumpFaction, { toggle: false });
        });
      });

      rootEl.querySelectorAll('[data-drawer-vscope]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.mapVisitingScope = btn.getAttribute('data-drawer-vscope') === 'all' ? 'all' : 'timeline';
          lastDrawerKey = null;
          renderInspector();
          renderGalaxyMap();
        });
      });
      rootEl.querySelectorAll('.planet-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.planetDrawerTab = btn.dataset.planetTab;
          lastDrawerKey = null;
          renderInspector();
        });
      });

      const browseCta = rootEl.querySelector('#planet-browse-cta');
      if (browseCta && !browseCta.disabled) {
        browseCta.addEventListener('click', () => {
          const data = getPlanetContextData(state.selectedMapLocId);
          if (data && data.matchingBooks.length === 0 && data.allBooks.length > 0) {
            state.mapShowAllBooks = true;
          }
          state.planetDrawerTab = 'books';
          lastDrawerKey = null;
          renderInspector();
        });
      }

      const toggleShowAll = rootEl.querySelector('#planet-toggle-show-all');
      if (toggleShowAll) {
        toggleShowAll.addEventListener('click', () => {
          state.mapShowAllBooks = !state.mapShowAllBooks;
          lastDrawerKey = null;
          renderInspector();
        });
      }

      const resetMapEra = rootEl.querySelector('#planet-reset-map-era');
      if (resetMapEra) {
        resetMapEra.addEventListener('click', () => {
          setMapTimelineEra('all');
        });
      }

      const resetGlobal = rootEl.querySelector('#planet-reset-global-filters');
      if (resetGlobal) {
        resetGlobal.addEventListener('click', () => {
          const keepLoc = state.selectedMapLocId;
          document.getElementById('reset-filters-btn').click();
          state.selectedMapLocId = keepLoc;
          state.planetDrawerTab = 'overview';
          state.drawerOpen = true;
          lastDrawerKey = null;
          renderGalaxyMap();
          renderInspector();
          syncDrawerDom();
        });
      }

      rootEl.querySelectorAll('[data-planet-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.planetBackId = state.selectedMapLocId;
          state.selectedId = btn.dataset.planetBook;
          state.pinnedOmniId = null;
          lastDrawerKey = null;
          openDetailDrawer();
          renderGalaxyMap();
        });
      });

      rootEl.querySelectorAll('[data-planet-omni]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.planetBackId = state.selectedMapLocId;
          state.pinnedOmniId = btn.dataset.planetOmni;
          state.selectedId = null;
          lastDrawerKey = null;
          openDetailDrawer();
        });
      });

      rootEl.querySelectorAll('[data-planet-locate]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.planetLocate;
          const expanded = ensureBookVisibleForJump(bid);
          state.planetBackId = null;
          state.selectedId = bid;
          state.focusedGraphId = bid;
          state.pinnedOmniId = null;
          state.activePathId = null;
          switchTab('graph');
          if (expanded) pushAppUrl({ tab: 'graph', book: bid, scope: 'all' });
          if (window.innerWidth < 1024) {
            state.drawerOpen = false;
            syncDrawerDom();
          } else {
            openDetailDrawer();
          }
          updateAllViews();
          requestAnimationFrame(() => {
            scrollToBookInGraph(bid);
            pulseElement(document.querySelector(`[data-book-card="${bid}"]`));
          });
        });
      });

      rootEl.querySelectorAll('[data-jump-planet]').forEach(btn => {
        btn.addEventListener('click', () => {
          togglePlanetSelection(btn.dataset.jumpPlanet, 'overview');
        });
      });

      rootEl.querySelectorAll('[data-planet-faction]').forEach(btn => {
        btn.addEventListener('click', () => {
          const fname = btn.dataset.planetFaction;
          state.search = fname;
          const si = document.getElementById('search-input');
          if (si) si.value = fname;
          state.planetDrawerTab = 'books';
          state.mapShowAllBooks = false;
          lastDrawerKey = null;
          updateAllViews();
        });
      });

      rootEl.querySelectorAll('.inspector-map-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          openBookOnGalaxyMap(btn.getAttribute('data-map-focus-book') || null, btn.dataset.showOnMap);
        });
      });

      rootEl.querySelectorAll('.inspector-omni-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const oid = btn.dataset.pinOmni;
          recordNavOrigin();
          ensureOmniVisibleForJump(oid);
          state.pinnedOmniId = oid;
          state.selectedId = null;
          state.focusedGraphId = null;
          state.activePathId = null;
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', omni: oid, scope: state.scopeMode !== 'core' ? state.scopeMode : undefined });
          openDetailDrawer();
          updateAllViews();
          requestAnimationFrame(() => scrollToOmniInGraph(oid));
        });
      });

      rootEl.querySelectorAll('.inspector-shift-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const sid = btn.dataset.openShift;
          const targetTab = resolveShiftTabForId(sid);
          recordNavOrigin();
          state.shiftsMode = targetTab;
          state.shiftsCategory = 'all';
          state.drawerOpen = false;
          switchTab('shifts', { fromHash: true });
          pushAppUrl({ tab: 'shifts', shiftsTab: targetTab });
          renderMajorShifts();
          syncDrawerDom();
          requestAnimationFrame(() => {
            const el = sid && (document.getElementById('shift-card-' + sid) || document.querySelector(`[data-shift-id="${sid}"]`) || document.getElementById('edition-pacing-section'));
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              pulseElement(el.querySelector('.shift-card') || el);
            }
          });
        });
      });

      rootEl.querySelectorAll('[data-return-nav-origin]').forEach(btn => {
        btn.addEventListener('click', () => returnToNavOrigin());
      });

      rootEl.querySelectorAll('[data-open-author-works]').forEach(btn => {
        btn.addEventListener('click', () => {
          recordNavOrigin();
          state.drawerOpen = false;
          syncDrawerDom();
          openAuthorWorksPage(btn.getAttribute('data-open-author-works'));
        });
      });

      rootEl.querySelectorAll('[data-open-tier-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.getAttribute('data-open-tier-book');
          recordNavOrigin();
          state.tierMode = 'tiers';
          state.drawerOpen = false;
          switchTab('tiers', { fromHash: true });
          pushAppUrl({ tab: 'tiers' });
          renderTierList();
          syncDrawerDom();
          requestAnimationFrame(() => {
            const el = document.querySelector(`#view-tiers [data-tier-id="${bid}"]`) || document.querySelector(`#view-tiers [data-book-id="${bid}"]`);
            if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); pulseElement(el); }
          });
        });
      });

      rootEl.querySelectorAll('[data-open-pacing-row]').forEach(btn => {
        btn.addEventListener('click', () => {
          recordNavOrigin();
          state.shiftsMode = 'm42';
          state.drawerOpen = false;
          switchTab('shifts', { fromHash: true });
          pushAppUrl({ tab: 'shifts', shiftsTab: 'm42' });
          renderMajorShifts();
          syncDrawerDom();
          requestAnimationFrame(() => {
            const el = document.getElementById('edition-pacing-section') || document.querySelector('.edition-pacing-card');
            if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); pulseElement(el); }
          });
        });
      });

      const handleStoryWebAction = (nodeEl) => {
        const act = nodeEl.getAttribute('data-storyweb-action');
        const bid = nodeEl.getAttribute('data-book');
        const bk = bid ? BOOK_MAP[bid] : null;
        if (!act || !bk) return;
        const omnis = BOOK_TO_OMNIS[bk.id] || [];
        const fallbackLoc = getBookGalaxyLocId(bk);
        const anchors = (Array.isArray(bk.mapAnchors) && bk.mapAnchors.length) ? bk.mapAnchors : (fallbackLoc ? [fallbackLoc] : []);
        const cx = getBookCrossConnections(bk, [], [], omnis, anchors);
        if (act === 'graph') {
          recordNavOrigin();
          ensureBookVisibleForJump(bk.id);
          state.selectedId = bk.id;
          state.focusedGraphId = bk.id;
          state.pinnedOmniId = null;
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', book: bk.id, scope: state.scopeMode !== 'core' ? state.scopeMode : undefined });
          if (window.innerWidth < 1024) state.drawerOpen = false;
          updateAllViews();
          requestAnimationFrame(() => { scrollToBookInGraph(bk.id); pulseElement(document.querySelector(`[data-book-card="${bk.id}"]`)); });
        } else if (act === 'omni' && omnis[0]) {
          recordNavOrigin();
          ensureOmniVisibleForJump(omnis[0].id);
          state.pinnedOmniId = omnis[0].id;
          state.selectedId = null;
          state.focusedGraphId = null;
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', omni: omnis[0].id, scope: state.scopeMode !== 'core' ? state.scopeMode : undefined });
          openDetailDrawer();
          updateAllViews();
          requestAnimationFrame(() => scrollToOmniInGraph(omnis[0].id));
        } else if (act === 'paths') {
          recordNavOrigin();
          if (cx.paths[0]) {
            navigateToGuideTarget({ type: 'path', id: cx.paths[0].id });
          } else {
            state.drawerOpen = false;
            switchTab('primer', { fromHash: true });
            pushAppUrl({ tab: 'primer' });
            renderPrimerStarters();
            renderReadingPaths();
            syncDrawerDom();
          }
        } else if (act === 'map') {
          openBookOnGalaxyMap(bk.id, cx.mapIds[0] || fallbackLoc);
        } else if (act === 'author' && cx.primaryAuthor) {
          recordNavOrigin();
          state.drawerOpen = false;
          syncDrawerDom();
          openAuthorWorksPage(cx.primaryAuthor);
        } else if (act === 'rank') {
          recordNavOrigin();
          if (cx.shiftId) {
            state.shiftsMode = cx.shiftTab;
            state.drawerOpen = false;
            switchTab('shifts', { fromHash: true });
            pushAppUrl({ tab: 'shifts', shiftsTab: cx.shiftTab });
            renderMajorShifts();
            syncDrawerDom();
            requestAnimationFrame(() => {
              const el = document.getElementById('shift-card-' + cx.shiftId);
              if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); pulseElement(el.querySelector('.shift-card') || el); }
            });
          } else if (cx.pacingHit) {
            state.shiftsMode = 'm42';
            state.drawerOpen = false;
            switchTab('shifts', { fromHash: true });
            pushAppUrl({ tab: 'shifts', shiftsTab: 'm42' });
            renderMajorShifts();
            syncDrawerDom();
          } else if (cx.tierEntry) {
            state.tierMode = 'tiers';
            state.drawerOpen = false;
            switchTab('tiers', { fromHash: true });
            pushAppUrl({ tab: 'tiers' });
            renderTierList();
            syncDrawerDom();
          }
        }
      };
      rootEl.querySelectorAll('[data-storyweb-action]').forEach(el => {
        el.addEventListener('click', () => handleStoryWebAction(el));
        el.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); handleStoryWebAction(el); }
        });
      });

      rootEl.querySelectorAll('.inspector-empty-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.drawerOpen = false;
          switchTab(btn.dataset.openTab);
        });
      });

      const unpinBtn = rootEl.querySelector('#unpin-omni-btn');
      if (unpinBtn) {
        unpinBtn.addEventListener('click', () => {
          closeDetailDrawer();
        });
      }

      rootEl.querySelectorAll('.inspector-guide-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          recordNavOrigin();
          navigateToGuideTarget({
            type: btn.dataset.openGuideType,
            id: btn.dataset.openGuideId
          });
        });
      });

      const openPathBtn = rootEl.querySelector('#open-path-slicer-btn');
      if (openPathBtn) {
        openPathBtn.addEventListener('click', () => {
          openPathSlicer(openPathBtn.dataset.book, { tab: state.activeTab === 'table' ? 'table' : 'graph' });
        });
      }

      const pathBackBookBtn = rootEl.querySelector('#path-back-book-btn');
      if (pathBackBookBtn) {
        pathBackBookBtn.addEventListener('click', () => {
          closePathSlicer({ keepBook: true });
        });
      }

      const pathClearBtn = rootEl.querySelector('#path-clear-btn');
      if (pathClearBtn) {
        pathClearBtn.addEventListener('click', () => {
          closePathSlicer({ keepBook: false });
        });
      }

      rootEl.querySelectorAll('[data-path-depth]').forEach(btn => {
        btn.addEventListener('click', () => {
          const next = btn.dataset.pathDepth === 'direct' ? 'direct' : 'full';
          if (state.pathDepth === next) return;
          state.pathDepth = next;
          lastDrawerKey = null;
          syncPathUrl(true);
          renderInspector();
          applyHighlightClasses();
        });
      });

      const pathCtxBtn = rootEl.querySelector('#path-toggle-ctx');
      if (pathCtxBtn) {
        pathCtxBtn.addEventListener('click', () => {
          state.pathIncludeContext = !state.pathIncludeContext;
          lastDrawerKey = null;
          syncPathUrl(true);
          renderInspector();
          applyHighlightClasses();
        });
      }

      const pathCoreBtn = rootEl.querySelector('#path-toggle-core');
      if (pathCoreBtn) {
        pathCoreBtn.addEventListener('click', () => {
          state.pathCoreOnly = !state.pathCoreOnly;
          if (!state.pathCoreOnly && state.scopeMode !== 'all') state.scopeMode = 'all';
          lastDrawerKey = null;
          syncPathUrl(true);
          updateAllViews();
        });
      }

      const pathShowHiddenBtn = rootEl.querySelector('#path-show-hidden-btn');
      if (pathShowHiddenBtn) {
        pathShowHiddenBtn.addEventListener('click', () => {
          state.pathCoreOnly = false;
          if (state.scopeMode !== 'all') state.scopeMode = 'all';
          lastDrawerKey = null;
          syncPathUrl(true);
          updateAllViews();
        });
      }

      const pathSpoilerBtn = rootEl.querySelector('#path-toggle-spoiler');
      if (pathSpoilerBtn) {
        pathSpoilerBtn.addEventListener('click', () => {
          state.spoilerShield = !state.spoilerShield;
          if (state.spoilerShield) state.pathRevealedSpoilers = new Set();
          try { localStorage.setItem('w40k_spoiler_shield', state.spoilerShield ? '1' : '0'); } catch (e) {}
          lastDrawerKey = null;
          syncPathUrl(true);
          renderInspector();
        });
      }

      rootEl.querySelectorAll('[data-path-reveal]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const key = btn.dataset.pathReveal;
          if (!key) return;
          if (!state.pathRevealedSpoilers) state.pathRevealedSpoilers = new Set();
          state.pathRevealedSpoilers.add(key);
          lastDrawerKey = null;
          renderInspector();
        });
      });

      rootEl.querySelectorAll('[data-path-jump-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.pathJumpBook;
          if (!BOOK_MAP[bid]) return;
          ensureBookVisibleForJump(bid);
          if (state.activeTab === 'graph') {
            scrollToBookInGraph(bid);
            pulseElement(document.querySelector(`[data-book-card="${bid}"]`));
          } else {
            openPathSlicer(bid, { tab: state.activeTab });
          }
        });
      });

      const copyLinkBtn = rootEl.querySelector('#path-copy-link-btn');
      if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', () => {
          syncPathUrl(true);
          const url = window.location.href;
          const markCopied = () => {
            copyLinkBtn.textContent = ui('✓ Link Copied', '✓ 已复制链接');
            window.setTimeout(() => { copyLinkBtn.textContent = ui('Copy Path Link', '复制路线链接'); }, 1800);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(markCopied).catch(markCopied);
          } else {
            markCopied();
          }
        });
      }

      const copyMdBtn = rootEl.querySelector('#path-copy-md-btn');
      if (copyMdBtn) {
        copyMdBtn.addEventListener('click', () => {
          const sl = getActivePathSlice();
          if (!sl || !window.W40K_SLICER) return;
          syncPathUrl(true);
          const md = window.W40K_SLICER.formatPathAsMarkdown(sl, BOOKS, {
            spoilerSafe: Boolean(state.spoilerShield),
            url: window.location.href
          });
          const markCopied = () => {
            copyMdBtn.textContent = ui('✓ Markdown Copied', '✓ 已复制 Markdown');
            window.setTimeout(() => { copyMdBtn.textContent = ui('Copy Markdown List', '复制 Markdown 清单'); }, 1800);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(md).then(markCopied).catch(markCopied);
          } else {
            markCopied();
          }
        });
      }

      rootEl.querySelectorAll('[data-prereq-graph]').forEach(btn => {
        btn.addEventListener('click', () => {
          const bid = btn.dataset.prereqGraph;
          if (!bid || !BOOK_MAP[bid]) return;
          const expanded = ensureBookVisibleForJump(bid);
          state.selectedId = bid;
          state.focusedGraphId = bid;
          state.activePathId = null;
          state.pinnedOmniId = null;
          state.selectedFactionGuideId = null;
          state.pathTargetId = null;
          lastDrawerKey = null;
          switchTab('graph');
          if (expanded) pushAppUrl({ tab: 'graph', book: bid, scope: 'all' });
          else pushAppUrl({ tab: 'graph', book: bid });
          openDetailDrawer();
          updateAllViews();
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              scrollToBookInGraph(bid, true);
              pulseElement(document.querySelector(`[data-book-card="${bid}"]`));
            });
          });
        });
      });

      const locateBtn = rootEl.querySelector('#locate-in-graph-btn');
      if (locateBtn) {
        locateBtn.addEventListener('click', () => {
          const bid = locateBtn.dataset.book;
          recordNavOrigin();
          const expanded = ensureBookVisibleForJump(bid);
          state.selectedId = bid;
          state.focusedGraphId = bid;
          state.activePathId = null;
          state.pinnedOmniId = null;
          switchTab('graph', { fromHash: true });
          pushAppUrl({ tab: 'graph', book: bid, scope: expanded ? 'all' : (state.scopeMode !== 'core' ? state.scopeMode : undefined) });
          if (window.innerWidth < 1024) {
            state.drawerOpen = false;
            syncDrawerDom();
          } else {
            openDetailDrawer();
          }
          updateAllViews();
          requestAnimationFrame(() => {
            scrollToBookInGraph(bid);
            pulseElement(document.querySelector(`[data-book-card="${bid}"]`));
          });
        });
      }
    }

    function buildInspectorEmptyHtml() {
      const fmtCounts = { Novel: 0, Anthology: 0, Novella: 0, 'Short Story': 0 };
      BOOKS.forEach(b => { fmtCounts[getBookFormat(b)] = (fmtCounts[getBookFormat(b)] || 0) + 1; });
      const starterOmni = OMNI_MAP['omni-lords-of-blood'];
      const starters = [
        BOOK_MAP['xenos'] ? { type: 'book', id: 'xenos', title: tBookTitle(BOOK_MAP['xenos']), meta: ui('Noir Detective · Entry Point', '黑色侦探 · 新手入坑首选') } : null,
        BOOK_MAP['horus-rising'] ? { type: 'book', id: 'horus-rising', title: tBookTitle(BOOK_MAP['horus-rising']), meta: ui('Epic Tragedy · Horus Heresy #1', '史诗悲剧 · 荷鲁斯之乱 #1') } : null,
        BOOK_MAP['infinite-and-divine'] ? { type: 'book', id: 'infinite-and-divine', title: tBookTitle(BOOK_MAP['infinite-and-divine']), meta: ui('Alien Feud · Standalone comedy', '异形宿敌 · 独立爆笑神作') } : null,
        starterOmni ? { type: 'omni', id: starterOmni.id, title: tOmniTitle(starterOmni), meta: ui(`Blood Angels Omnibus · ${starterOmni.bookIds.length} works`, `圣血天使合集 · 共${starterOmni.bookIds.length}部`) } : null
      ].filter(Boolean);
      return `
        <div class="space-y-5">
          <div class="space-y-2">
            <div class="text-xs font-medium text-[var(--muted-foreground)]">${ui('Overview &amp; Quick Start', '总览与快速开始')}</div>
            <h2 class="text-lg font-bold text-[var(--foreground)] leading-snug">${ui('Select a work or omnibus', '请选择一部作品或合集')}</h2>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
              ${ui('Pick any card to inspect its synopsis, official store & wiki links, story connections, and galactic map location.', '点击任意卡片即可查看剧情简介、官方页面与维基百科链接、关联阅读顺序及银河星图坐标。')}
            </p>
          </div>

          <div class="bg-[var(--content)] rounded-xl p-3.5 space-y-2.5 text-xs">
            <div class="ui-section-label">${ui('Universe Lore Snapshot', '宇宙设定全貌')}</div>
            <dl class="grid grid-cols-2 gap-2.5 font-mono tabular-nums">
              <div><dt class="font-sans text-[var(--muted-foreground)]">${ui('Connections', '故事关联')}</dt><dd class="text-sm font-bold" style="color: var(--link);">${EDGES.length}</dd></div>
              <div><dt class="font-sans text-[var(--muted-foreground)]">${ui('Factions', '阵营导览')}</dt><dd class="text-sm font-bold text-[var(--foreground)]">${FACTION_GUIDES.length}</dd></div>
              <div><dt class="font-sans text-[var(--muted-foreground)]">${ui('Map Worlds', '星图星区')}</dt><dd class="text-sm font-bold text-[var(--foreground)]">${GALAXY_LOCATIONS.length}</dd></div>
              <div><dt class="font-sans text-[var(--muted-foreground)]">${ui('Major Shifts', '重大剧变')}</dt><dd class="text-sm font-bold" style="color: var(--warning);">${((MAJOR_SHIFTS_DATA && MAJOR_SHIFTS_DATA.shifts) || []).length}</dd></div>
            </dl>
            <div class="flex flex-wrap gap-2 pt-1">
              <button type="button" data-open-tab="map" class="inspector-empty-tab-btn ui-btn-secondary flex-1 text-xs">${ui('Galaxy Map →', '银河星图 →')}</button>
              <button type="button" data-open-tab="shifts" class="inspector-empty-tab-btn ui-btn-secondary flex-1 text-xs">${ui('Major Shifts →', '重大剧变 →')}</button>
            </div>
          </div>

          <dl class="grid grid-cols-2 gap-3 bg-[var(--content)] rounded-xl p-4 text-xs">
            <div class="space-y-0.5">
              <dt class="text-[var(--muted-foreground)]">${ui('Novels', '长篇小说')}</dt>
              <dd class="text-sm font-bold font-mono tabular-nums text-[var(--foreground)]">${fmtCounts.Novel}</dd>
            </div>
            <div class="space-y-0.5">
              <dt class="text-[var(--muted-foreground)]">${ui('Anthologies', '故事集')}</dt>
              <dd class="text-sm font-bold font-mono tabular-nums text-[var(--foreground)]">${fmtCounts.Anthology}</dd>
            </div>
            <div class="space-y-0.5">
              <dt class="text-[var(--muted-foreground)]">${ui('Novellas', '中篇小说')}</dt>
              <dd class="text-sm font-bold font-mono tabular-nums text-[var(--foreground)]">${fmtCounts.Novella}</dd>
            </div>
            <div class="space-y-0.5">
              <dt class="text-[var(--muted-foreground)]">${ui('Short Stories', '短篇小说')}</dt>
              <dd class="text-sm font-bold font-mono tabular-nums text-[var(--foreground)]">${fmtCounts['Short Story']}</dd>
            </div>
          </dl>

          <div class="space-y-2">
            <div class="ui-section-label">${ui('Quick Picks', '快速推荐入口')}</div>
            <div class="space-y-2">
              ${starters.map(s => s.type === 'omni'
                ? `<button type="button" data-pin-omni="${s.id}" class="inspector-omni-btn w-full text-left px-3 py-2.5 rounded-xl bg-[var(--content)] border border-transparent hover:border-[var(--chart-6)] cursor-pointer flex items-center justify-between gap-2 transition-colors">
                    <div class="min-w-0">
                      <div class="text-xs font-semibold text-[var(--foreground)] truncate">${escapeHtml(s.title)}</div>
                      <div class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(s.meta)}</div>
                    </div>
                    <span class="text-xs font-semibold shrink-0" style="color: var(--chart-6);">${ui('Open →', '打开 →')}</span>
                  </button>`
                : `<button type="button" data-jump-book="${s.id}" class="inspector-jump-btn w-full text-left px-3 py-2.5 rounded-xl bg-[var(--content)] border border-transparent hover:border-[var(--primary)] cursor-pointer flex items-center justify-between gap-2 transition-colors">
                    <div class="min-w-0">
                      <div class="text-xs font-semibold text-[var(--foreground)] truncate">${escapeHtml(s.title)}</div>
                      <div class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(s.meta)}</div>
                    </div>
                    <span class="text-xs font-semibold text-[var(--link)] shrink-0">${ui('Open →', '打开 →')}</span>
                  </button>`
              ).join('')}
            </div>
          </div>

          <div class="pt-4 border-t border-[var(--card-border)] space-y-1.5 text-xs text-[var(--muted-foreground)]">
            <div class="font-semibold text-[var(--foreground)]">${ui('Tips', '使用提示')}</div>
            <div>• ${ui('Hover an omnibus to preview included works', '悬停合集卡片即可高亮预览其收录作品')}</div>
            <div>• ${ui('Click an omnibus to isolate its Era timeline', '点击合集卡片可单独聚焦展示其年代分布')}</div>
            <div>• ${ui('Click again, press <span class="font-mono text-[var(--foreground)]">Esc</span>, or click blank space to reset', '再次点击卡片、按 <span class="font-mono text-[var(--foreground)]">Esc</span> 或点击空白处即可重置')}</div>
          </div>
        </div>
      `;
    }

    function buildPathSlicerInspectorHtml(targetId) {
      const slice = getActivePathSlice();
      const target = BOOK_MAP[targetId];
      if (!slice || !target) return buildInspectorEmptyHtml();
      const shieldOn = Boolean(state.spoilerShield);
      const confMap = {
        fixed: { label: ui('Fixed', '确定时间线'), cls: 'path-conf-badge--fixed' },
        overlapping: { label: ui('Overlapping', '时间线重叠'), cls: 'path-conf-badge--overlapping' },
        warp_dilated: { label: ui('Warp-Dilated', '亚空间时差'), cls: 'path-conf-badge--warp_dilated' }
      };

      const renderRow = (bid, idx, tierKind) => {
        const b = BOOK_MAP[bid];
        if (!b) return '';
        const meta = (slice.edgeMeta && slice.edgeMeta[bid]) || {};
        const confKey = meta.chronologyConfidence || 'fixed';
        const conf = confMap[confKey] || confMap.fixed;
        const safeText = meta.spoilerSafeRationale || ui('Prerequisite narrative link.', '前置剧情关联。');
        const spoilerText = meta.spoilerRationale || '';
        const revKey = `${targetId}:${bid}`;
        const isRev = !shieldOn || (state.pathRevealedSpoilers && state.pathRevealedSpoilers.has(revKey));
        return `
          <div class="path-slicer-row space-y-1.5" data-path-row="${escapeHtml(bid)}" data-path-tier="${tierKind}">
            <div class="flex items-start justify-between gap-2">
              <button type="button" data-path-jump-book="${escapeHtml(bid)}" class="text-left min-w-0 flex-1 cursor-pointer group">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="font-mono text-[11px] font-bold tabular-nums px-1.5 py-0.5 rounded bg-[var(--card)] text-[var(--foreground)]">${idx + 1}</span>
                  <span class="text-xs sm:text-sm font-bold text-[var(--foreground)] group-hover:text-[var(--link)] leading-snug">${escapeHtml(tBookTitle(b))}</span>
                </div>
                <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5">${escapeHtml(b.author)} · <span class="font-mono tabular-nums">${escapeHtml(tPubYear(b.pubYear))}</span></div>
              </button>
              <span class="path-conf-badge ${conf.cls} shrink-0">${escapeHtml(conf.label)}</span>
            </div>
            <div class="flex flex-wrap items-center gap-1">${renderLoreRoleBadgesHtml(b, { compact: true, max: 2, micro: true })}${is30kPrequelBook(b) ? `<span class="era-badge era-badge--30k">${ui('30K Prequel', '30K 前传')}</span>` : ''}</div>
            <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(safeText)}</p>
            ${spoilerText ? (isRev
              ? `<p class="text-xs text-[var(--foreground)] leading-relaxed px-2 py-1.5 rounded bg-[var(--card)] border border-[var(--card-border)]">${escapeHtml(spoilerText)}</p>`
              : `<button type="button" data-path-reveal="${escapeHtml(revKey)}" class="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-semibold bg-[var(--card)] text-[var(--warning)] border border-[var(--card-border)] hover:border-[var(--warning)] cursor-pointer">👁 ${ui('Reveal spoiler detail', '点击查看剧透说明')}</button>`
            ) : ''}
          </div>
        `;
      };

      return `
        <div class="space-y-4">
          <div class="flex items-center justify-between gap-2">
            <button type="button" id="path-back-book-btn" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--primary)] cursor-pointer">
              ← ${ui('Book Details', '返回书目详情')}
            </button>
            <button type="button" id="path-clear-btn" class="text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">
              ${ui('Clear Path', '清除路线')}
            </button>
          </div>

          <div class="space-y-1">
            <div class="ui-section-label">${ui('Path to this book', '前置阅读路线切片')}</div>
            <h2 class="text-base sm:text-lg font-bold text-[var(--foreground)] leading-snug">${escapeHtml(tBookTitle(target))}</h2>
            <div class="text-xs text-[var(--muted-foreground)]">${escapeHtml(target.author)} · <span class="font-mono tabular-nums">${escapeHtml(tPubYear(target.pubYear))}</span> · ${escapeHtml(target.inUniverseDate)}</div>
          </div>

          <!-- Filter & Spoiler Controls -->
          <div class="bg-[var(--content)] rounded-xl p-3 space-y-2.5 border border-[var(--card-border)]">
            <div class="flex flex-wrap items-center gap-1.5">
              <div class="ui-seg-group" role="group" aria-label="${ui('Path depth', '路线深度')}">
                <button type="button" data-path-depth="full" aria-pressed="${state.pathDepth !== 'direct'}" class="ui-seg-btn px-2.5 text-xs ${state.pathDepth !== 'direct' ? 'is-active' : ''}">${ui('Full', '完整链路')}</button>
                <button type="button" data-path-depth="direct" aria-pressed="${state.pathDepth === 'direct'}" class="ui-seg-btn px-2.5 text-xs ${state.pathDepth === 'direct' ? 'is-active' : ''}">${ui('Direct', '仅直连')}</button>
              </div>
              <button type="button" id="path-toggle-ctx" aria-pressed="${Boolean(state.pathIncludeContext)}" class="px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer border transition-colors ${state.pathIncludeContext ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--card-border)]'}">
                ${ui('Context', '含选读背景')}
              </button>
              <button type="button" id="path-toggle-core" aria-pressed="${Boolean(state.pathCoreOnly)}" class="px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer border transition-colors ${state.pathCoreOnly ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--card-border)]'}">
                ${ui('Core Only', '仅核心主线')}
              </button>
              <button type="button" id="path-toggle-spoiler" aria-pressed="${shieldOn}" class="px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer border transition-colors ${shieldOn ? 'bg-[var(--warning)] text-black border-[var(--warning)]' : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--card-border)]'}">
                🛡 ${shieldOn ? ui('Spoiler-Shield: ON', '剧透护盾：开') : ui('Spoiler-Shield: OFF', '剧透护盾：关')}
              </button>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <button type="button" id="path-copy-link-btn" class="ui-btn-secondary text-xs w-full">${ui('Copy Path Link', '复制路线链接')}</button>
              <button type="button" id="path-copy-md-btn" class="ui-btn-secondary text-xs w-full">${ui('Copy Markdown List', '复制 Markdown 清单')}</button>
            </div>
          </div>

          ${slice.hiddenByCoreFilter > 0 ? `
            <button type="button" id="path-show-hidden-btn" class="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer border transition-colors flex items-center justify-between gap-2" style="background: color-mix(in srgb, var(--warning) 12%, var(--content)); border-color: color-mix(in srgb, var(--warning) 40%, transparent); color: var(--foreground);">
              <span>${isZh() ? `已隐藏 ${slice.hiddenByCoreFilter} 本非核心作品（点击显示全部）` : `${slice.hiddenByCoreFilter} non-core ${slice.hiddenByCoreFilter === 1 ? 'book' : 'books'} hidden (Show all)`}</span>
              <span style="color: var(--warning);">→</span>
            </button>
          ` : ''}

          ${slice.cycleIds && slice.cycleIds.length ? `
            <div class="px-3 py-2 rounded-lg text-xs border" style="background: color-mix(in srgb, var(--warning) 14%, var(--content)); border-color: var(--warning); color: var(--foreground);">
              <strong>${ui('Cycle detected:', '检测到循环依赖：')}</strong> ${escapeHtml(slice.cycleIds.join(', '))}
            </div>
          ` : ''}

          <!-- REQUIRED -->
          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <div class="ui-section-label" style="color: var(--link);">${ui('REQUIRED', '必读前置')}</div>
              <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${slice.required.length}</span>
            </div>
            ${slice.required.length
              ? `<div class="space-y-2">${slice.required.map((id, i) => renderRow(id, i, 'required')).join('')}</div>`
              : `<div class="text-xs text-[var(--muted-foreground)] bg-[var(--content)] rounded-lg px-3 py-2.5">${ui('No hard prerequisites — you can start directly here.', '无强制前置读物，可直接从此书开始。')}</div>`
            }
          </div>

          <!-- OPTIONAL CONTEXT -->
          ${state.pathIncludeContext ? `
            <div class="space-y-2 pt-2 border-t border-[var(--card-border)]">
              <div class="flex items-center justify-between">
                <div class="ui-section-label" style="color: var(--warning);">${ui('OPTIONAL CONTEXT', '选读背景')}</div>
                <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">${slice.context.length}</span>
              </div>
              ${slice.context.length
                ? `<div class="space-y-2">${slice.context.map((id, i) => renderRow(id, i, 'context')).join('')}</div>`
                : `<div class="text-xs text-[var(--muted-foreground)] bg-[var(--content)] rounded-lg px-3 py-2.5">${ui('No optional context books in current slice.', '当前切片下无额外背景书目。')}</div>`
              }
            </div>
          ` : ''}

          <!-- TARGET BOOK -->
          <div class="space-y-1.5 pt-2 border-t border-[var(--card-border)]">
            <div class="ui-section-label">${ui('TARGET BOOK', '目标书目')}</div>
            <div class="path-slicer-row" style="border-color: var(--link);">
              <div class="text-xs sm:text-sm font-bold text-[var(--foreground)]">${escapeHtml(tBookTitle(target))}</div>
              <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5">${escapeHtml(target.author)} · <span class="font-mono tabular-nums">${escapeHtml(tPubYear(target.pubYear))}</span></div>
              <div class="flex flex-wrap items-center gap-1 mt-1.5">${renderLoreRoleBadgesHtml(target, { compact: true, max: 2, micro: true })}${is30kPrequelBook(target) ? `<span class="era-badge era-badge--30k">${ui('30K Prequel', '30K 前传')}</span>` : ''}</div>
            </div>
          </div>
        </div>
      `;
    }

    let lastDrawerKey = null;
    function renderInspector() {
      const contentEl = document.getElementById('detail-drawer-content');
      const titleEl = document.getElementById('drawer-header-title');
      const closeBtn = document.getElementById('close-drawer-btn');
      if (!contentEl) return;

      const isPathSlice = Boolean(state.pathTargetId && BOOK_MAP[state.pathTargetId]);
      const isOmni = Boolean(!isPathSlice && state.pinnedOmniId && OMNI_MAP[state.pinnedOmniId]);
      const isBook = Boolean(!isPathSlice && !isOmni && state.selectedId && BOOK_MAP[state.selectedId]);
      const isFaction = Boolean(!isPathSlice && !isOmni && !isBook && state.selectedFactionGuideId && FACTION_GUIDE_MAP[state.selectedFactionGuideId]);
      const isPlanet = Boolean(!isPathSlice && !isOmni && !isBook && !isFaction && state.activeTab === 'map' && state.selectedMapLocId && GALAXY_LOC_MAP[state.selectedMapLocId]);
      const backKey = (state.planetBackId || '') + ':' + (state.factionBackId || '');
      const curKey = isPathSlice
        ? `path:${state.pathTargetId}:${state.pathDepth}:${state.pathIncludeContext ? 1 : 0}:${state.pathCoreOnly ? 1 : 0}:${state.spoilerShield ? 1 : 0}:${state.pathRevealedSpoilers ? state.pathRevealedSpoilers.size : 0}:${state.lang}`
        : (isOmni
          ? 'omni:' + state.pinnedOmniId + ':back:' + backKey + ':' + state.storeRegion + ':' + state.lang
          : (isBook
            ? 'book:' + state.selectedId + ':back:' + backKey + ':' + state.storeRegion + ':' + state.lang
            : (isFaction
              ? `faction:${state.selectedFactionGuideId}:${state.activeFactionGuideId === state.selectedFactionGuideId ? 'filt' : 'idle'}:${state.factionShowAllBooks ? 'all' : 'cap'}:${state.lang}`
              : (isPlanet
                ? `planet:${state.selectedMapLocId}:${state.planetDrawerTab}:${state.mapShowAllBooks ? 'all' : 'filt'}:${state.mapTimelineEra}:${state.mapTimelineMode}:${state.mapVisitingScope}:${state.search}:${state.track}:${state.lang}`
                : 'empty:' + state.lang))));

      if (titleEl) {
        titleEl.textContent = curKey.startsWith('empty')
          ? ui('Overview & Quick Start', '总览与快速开始')
          : (isPathSlice
            ? ui('Path to This Book', '前置阅读路线')
            : (isOmni
              ? ui('Omnibus Edition', '合集版本详情')
              : (isFaction
                ? ui('Faction Deep-Dive', '阵营深度导览')
                : (isPlanet ? ui('World & Sector Details', '世界与星区详情') : ui('Book & Lore Details', '书目与设定详情')))));
      }
      if (closeBtn) {
        // Always show X button in overlay modes (Horizontal Graph & Galaxy Map) and mobile, hide only when docked empty overview is shown
        const isOverlayMode = (state.activeTab === 'graph' && state.layoutMode === 'horizontal') || state.activeTab === 'map';
        const hideXOnDesktop = !isOverlayMode && curKey.startsWith('empty');
        closeBtn.classList.toggle('lg:invisible', hideXOnDesktop);
      }

      const html = curKey.startsWith('empty')
        ? buildInspectorEmptyHtml()
        : (isPathSlice
          ? buildPathSlicerInspectorHtml(state.pathTargetId)
          : (isOmni
            ? buildOmniInspectorHtml(OMNI_MAP[state.pinnedOmniId])
            : (isFaction
              ? buildFactionGuideInspectorHtml(state.selectedFactionGuideId)
              : (isPlanet
                ? buildPlanetInspectorHtml(state.selectedMapLocId)
                : buildInspectorHtml(BOOK_MAP[state.selectedId])))));
      if (curKey !== lastDrawerKey) {
        contentEl.innerHTML = `<div class="inspector-fade">${html}</div>`;
        contentEl.scrollTop = 0;
        lastDrawerKey = curKey;
        bindInspectorEvents(contentEl);
      }
    }

    function syncOverlayDrawerOffset() {
      const shell = document.getElementById('workspace-shell');
      if (!shell || !shell.classList.contains('horiz-mode') || window.innerWidth < 1024) return;
      const hdr = document.getElementById('app-header');
      const topPx = hdr ? Math.max(16, Math.round(hdr.getBoundingClientRect().bottom + 12)) : 16;
      shell.style.setProperty('--overlay-drawer-top', topPx + 'px');
    }

    function syncDrawerDom() {
      const shell = document.getElementById('workspace-shell');
      const root = document.getElementById('detail-drawer-root');
      const backdrop = document.getElementById('drawer-backdrop');
      const drawer = document.getElementById('detail-drawer');
      if (!root || !backdrop || !drawer) return;
      const isOverlay = state.activeTab === 'start' || (state.activeTab === 'graph' && state.layoutMode === 'horizontal') || state.activeTab === 'map';
      if (shell) {
        shell.classList.toggle('horiz-mode', isOverlay);
        shell.classList.toggle('has-drawer', state.drawerOpen);
      }
      if (isOverlay) syncOverlayDrawerOffset();
      backdrop.classList.toggle('is-open', state.drawerOpen);
      drawer.classList.toggle('is-open', state.drawerOpen);
      const hiddenAttr = (isOverlay || window.innerWidth < 1024) ? !state.drawerOpen : false;
      root.setAttribute('aria-hidden', String(hiddenAttr));
    }

    let lastDrawerOpener = null;
    function openDetailDrawer() {
      if (!state.drawerOpen && document.activeElement && document.activeElement !== document.body && !document.activeElement.closest('#detail-drawer')) {
        lastDrawerOpener = document.activeElement;
      }
      hideMapTooltip();
      state.drawerOpen = true;
      renderInspector();
      syncDrawerDom();
    }

    function closeDetailDrawer() {
      const hadOmni = Boolean(state.pinnedOmniId);
      const hadFaction = Boolean(state.selectedFactionGuideId);
      const hadAnything = state.drawerOpen || state.selectedId || state.pinnedOmniId || state.selectedFactionGuideId || state.focusedGraphId || state.activePathId || state.selectedMapLocId || state.pathTargetId;
      state.drawerOpen = false;
      state.pathTargetId = null;
      state.selectedId = null;
      state.pinnedOmniId = null;
      state.selectedFactionGuideId = null;
      state.activeVibeGlowId = null;
      state.factionBackId = null;
      state.factionShowAllBooks = false;
      state.focusedGraphId = null;
      state.activePathId = null;
      state.hoveredBookId = null;
      state.hoveredOmniId = null;
      if (state.activeTab === 'map') {
        state.selectedMapLocId = null;
        state.selectedMapLocIds = [];
        state.planetBackId = null;
        state.planetDrawerTab = 'overview';
        state.mapShowAllBooks = false;
        syncMapUrl(true);
      }
      renderInspector();
      syncDrawerDom();
      if (hadFaction) renderStartHereBanner(false);
      if (lastDrawerOpener && typeof lastDrawerOpener.focus === 'function' && document.contains(lastDrawerOpener)) {
        try { lastDrawerOpener.focus({ preventScroll: true }); } catch (e) {}
      }
      lastDrawerOpener = null;
      if (hadOmni) {
        if (state.layoutMode === 'horizontal') renderHorizontalNodeGraph();
        else renderFactionTracks();
      }
      if (hadAnything) {
        applyHighlightClasses();
        renderTable();
        if (state.activeTab === 'tiers') renderTierList();
        if (state.activeTab === 'map') renderGalaxyMap();
      }
    }

    function toggleBookSelection(bookId) {
      if (state.drawerOpen && !state.pinnedOmniId && state.selectedId === bookId) {
        closeDetailDrawer();
        return;
      }
      const expanded = (state.activeTab === 'graph' || state.activeTab === 'table') ? ensureBookVisibleForJump(bookId) : false;
      const hadOmni = Boolean(state.pinnedOmniId);
      state.selectedId = bookId;
      state.pathTargetId = null;
      state.pinnedOmniId = null;
      state.selectedFactionGuideId = null;
      state.factionBackId = null;
      if (state.activeVibeGlowId !== bookId) state.activeVibeGlowId = null;
      state.focusedGraphId = state.activeTab === 'graph' ? bookId : null;
      openDetailDrawer();
      if (expanded || hadOmni) {
        updateAllViews();
        return;
      }
      applyHighlightClasses();
      renderTable();
      if (state.activeTab === 'tiers') renderTierList();
      if (state.activeTab === 'map') renderGalaxyMap();
    }

    function toggleOmniSelection(omniId) {
      if (state.drawerOpen && state.pinnedOmniId === omniId) {
        closeDetailDrawer();
        return;
      }
      state.pinnedOmniId = omniId;
      state.selectedId = null;
      state.selectedFactionGuideId = null;
      state.activeVibeGlowId = null;
      state.factionBackId = null;
      state.focusedGraphId = null;
      state.activePathId = null;
      state.hoveredBookId = null;
      state.hoveredOmniId = null;
      openDetailDrawer();
      if (state.layoutMode === 'horizontal') renderHorizontalNodeGraph();
      else renderFactionTracks();
      applyHighlightClasses();
      if (state.activeTab === 'tiers') renderTierList();
    }

    function openMobileInspectorIfNeeded() {
      openDetailDrawer();
    }
    function closeMobileInspector() {
      closeDetailDrawer();
    }

    function scrollToBookInGraph(bookId, instant) {
      const behavior = instant ? 'auto' : 'smooth';
      if (state.layoutMode === 'horizontal') {
        const scroller = document.getElementById('horiz-node-scroll');
        const canvas = document.getElementById('horiz-canvas');
        const pos = horizLayout.nodePos && horizLayout.nodePos[bookId];
        if (scroller && canvas && pos) {
          const sRect = scroller.getBoundingClientRect();
          window.scrollTo({ top: Math.max(0, window.scrollY + sRect.top - 16), behavior });
          const hz = parseFloat(getComputedStyle(canvas).zoom) || 1;
          const drawerInset = (window.innerWidth >= 1024 && state.drawerOpen) ? 408 : 0;
          const visibleW = Math.max(240, scroller.clientWidth - drawerInset);
          const maxLeft = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
          const maxTop = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
          const rawLeft = (pos.x + pos.w / 2) * hz - (visibleW / 2);
          const rawTop = (pos.y + pos.h / 2) * hz - (scroller.clientHeight / 2);
          scroller.scrollTo({
            left: Math.min(maxLeft, Math.max(0, rawLeft)),
            top: Math.min(maxTop, Math.max(0, rawTop)),
            behavior
          });
          const hCard = canvas.querySelector(`[data-book-card="${bookId}"]`);
          if (hCard) pulseElement(hCard);
          return;
        }
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[W40K] Target node missing from Horizontal Chronology Graph:', bookId);
        }
        return;
      }

      const card = document.querySelector(`#view-graph [data-book-card="${bookId}"]`)
        || document.querySelector(`[data-book-card="${bookId}"]`);
      if (!card) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[W40K] Target node missing from Vertical Chronology Graph:', bookId);
        }
        const bk = BOOK_MAP[bookId];
        const fallbackTrack = bk ? document.getElementById('track-section-' + bk.track) : null;
        if (fallbackTrack) {
          const tRect = fallbackTrack.getBoundingClientRect();
          window.scrollTo({ top: Math.max(0, window.scrollY + tRect.top - 18), behavior });
          pulseElement(fallbackTrack);
        }
        return;
      }

      // If any inner container overflows horizontally, center X inside it first
      let parent = card.parentElement;
      while (parent && parent !== document.body && parent !== document.documentElement) {
        if (parent.scrollWidth > parent.clientWidth + 4) {
          const ox = getComputedStyle(parent).overflowX;
          if (ox === 'auto' || ox === 'scroll') {
            const pRect = parent.getBoundingClientRect();
            const cRect = card.getBoundingClientRect();
            const nextLeft = parent.scrollLeft + (cRect.left - pRect.left) - (parent.clientWidth / 2) + (cRect.width / 2);
            parent.scrollTo({ left: Math.max(0, nextLeft), behavior });
          }
        }
        parent = parent.parentElement;
      }

      const rect = card.getBoundingClientRect();
      const maxWinTop = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const maxWinLeft = Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
      const targetTop = Math.min(maxWinTop, Math.max(0, window.scrollY + rect.top - (window.innerHeight / 2) + (rect.height / 2)));
      const targetLeft = Math.min(maxWinLeft, Math.max(0, window.scrollX + rect.left - (window.innerWidth / 2) + (rect.width / 2)));
      window.scrollTo({ top: targetTop, left: targetLeft, behavior });
      pulseElement(card);
    }

    function scrollToOmniInGraph(omniId, instant) {
      const behavior = instant ? 'auto' : 'smooth';
      if (state.layoutMode === 'horizontal') {
        const scroller = document.getElementById('horiz-node-scroll');
        const canvas = document.getElementById('horiz-canvas');
        const pos = horizLayout.omniPos && horizLayout.omniPos[omniId];
        if (scroller && canvas && pos) {
          const sRect = scroller.getBoundingClientRect();
          window.scrollTo({ top: Math.max(0, window.scrollY + sRect.top - 16), behavior });
          const hz = parseFloat(getComputedStyle(canvas).zoom) || 1;
          const drawerInset = (window.innerWidth >= 1024 && state.drawerOpen) ? 408 : 0;
          const visibleW = Math.max(240, scroller.clientWidth - drawerInset);
          const maxLeft = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
          const maxTop = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
          const rawLeft = (pos.x + pos.w / 2) * hz - (visibleW / 2);
          const rawTop = (pos.y + pos.h / 2) * hz - (scroller.clientHeight / 2);
          scroller.scrollTo({
            left: Math.min(maxLeft, Math.max(0, rawLeft)),
            top: Math.min(maxTop, Math.max(0, rawTop)),
            behavior
          });
          const hCard = canvas.querySelector(`[data-omni-card="${omniId}"]`);
          if (hCard) pulseElement(hCard);
          return;
        }
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[W40K] Omnibus node missing from Horizontal Chronology Graph:', omniId);
        }
        return;
      }
      const card = document.querySelector(`#view-graph [data-omni-card="${omniId}"]`)
        || document.querySelector(`[data-omni-card="${omniId}"]`);
      if (!card) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[W40K] Omnibus node missing from Vertical Chronology Graph:', omniId);
        }
        const shelf = document.getElementById('omnibus-shelf');
        if (shelf) {
          const sr = shelf.getBoundingClientRect();
          window.scrollTo({ top: Math.max(0, window.scrollY + sr.top - 18), behavior });
          pulseElement(shelf);
        }
        return;
      }
      const rect = card.getBoundingClientRect();
      const maxWinTop = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const maxWinLeft = Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
      const targetTop = Math.min(maxWinTop, Math.max(0, window.scrollY + rect.top - (window.innerHeight / 2) + (rect.height / 2)));
      const targetLeft = Math.min(maxWinLeft, Math.max(0, window.scrollX + rect.left - (window.innerWidth / 2) + (rect.width / 2)));
      window.scrollTo({ top: targetTop, left: targetLeft, behavior });
      pulseElement(card);
    }

    function scrollToTrack(trackId) {
      if (state.layoutMode === 'horizontal') {
        const scroller = document.getElementById('horiz-node-scroll');
        const canvas = document.getElementById('horiz-canvas');
        const ty = horizLayout.trackY && horizLayout.trackY[trackId];
        const hz = canvas ? (parseFloat(getComputedStyle(canvas).zoom) || 1) : 1;
        if (scroller && ty) scroller.scrollTo({ top: Math.max(0, (ty.y - 76) * hz), behavior: 'smooth' });
        return;
      }
      const el = document.getElementById('track-section-' + trackId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function scrollToEra(eraId) {
      if (state.layoutMode === 'horizontal') {
        const scroller = document.getElementById('horiz-node-scroll');
        const canvas = document.getElementById('horiz-canvas');
        const ex = horizLayout.eraX && horizLayout.eraX[eraId];
        const hz = canvas ? (parseFloat(getComputedStyle(canvas).zoom) || 1) : 1;
        if (scroller && ex) scroller.scrollTo({ left: Math.max(0, (ex.x - 170) * hz), behavior: 'smooth' });
        return;
      }
      const first = document.querySelector(`[data-track-era$="-${eraId}"]`);
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function scrollToFilteredFactionBooks(factionId, opts) {
      const instant = Boolean(opts && opts.instant);
      const behavior = instant ? 'auto' : 'smooth';
      const fg = factionId ? FACTION_GUIDE_MAP[factionId] : null;

      if (state.activeTab === 'table') {
        const tbl = document.getElementById('view-table');
        if (tbl) {
          const rect = tbl.getBoundingClientRect();
          window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - 16), behavior });
          const wrap = tbl.querySelector('.table-scroll-wrap');
          if (wrap) wrap.scrollTop = 0;
          pulseElement(tbl);
        }
        return;
      }

      if (state.activeTab !== 'graph') return;

      if (state.layoutMode === 'horizontal') {
        const scroller = document.getElementById('horiz-node-scroll');
        const canvas = document.getElementById('horiz-canvas');
        if (!scroller || !canvas) return;
        const sRect = scroller.getBoundingClientRect();
        window.scrollTo({ top: Math.max(0, window.scrollY + sRect.top - 16), behavior });

        const matching = getFilteredBooks().filter(b => horizLayout.nodePos && horizLayout.nodePos[b.id]);
        if (!matching.length) return;
        const hz = parseFloat(getComputedStyle(canvas).zoom) || 1;

        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        matching.forEach(b => {
          const p = horizLayout.nodePos[b.id];
          if (p.x < minX) minX = p.x;
          if (p.x + p.w > maxX) maxX = p.x + p.w;
          if (p.y < minY) minY = p.y;
          if (p.y + p.h > maxY) maxY = p.y + p.h;
        });
        const spanW = (maxX - minX) * hz;
        const spanH = (maxY - minY) * hz;
        let targetLeft = 0;
        let targetTop = 0;
        if (spanW <= scroller.clientWidth * 0.92 && spanH <= scroller.clientHeight * 0.9) {
          targetLeft = ((minX + maxX) / 2) * hz - scroller.clientWidth / 2;
          targetTop = ((minY + maxY) / 2) * hz - scroller.clientHeight / 2;
        } else {
          const byTrack = {};
          matching.forEach(b => {
            if (!byTrack[b.track]) byTrack[b.track] = [];
            byTrack[b.track].push(b);
          });
          const startTrack = fg && BOOK_MAP[fg.startId] ? BOOK_MAP[fg.startId].track : null;
          let bestTrack = null;
          let bestList = [];
          TRACKS.forEach(t => {
            const list = byTrack[t.id] || [];
            if (!list.length) return;
            if (list.length > bestList.length || (list.length === bestList.length && t.id === startTrack)) {
              bestTrack = t.id;
              bestList = list;
            }
          });
          const focusList = bestList.length ? bestList : matching;
          let tMinX = Infinity, tMaxX = -Infinity, tMinY = Infinity, tMaxY = -Infinity;
          focusList.forEach(b => {
            const p = horizLayout.nodePos[b.id];
            if (p.x < tMinX) tMinX = p.x;
            if (p.x + p.w > tMaxX) tMaxX = p.x + p.w;
            if (p.y < tMinY) tMinY = p.y;
            if (p.y + p.h > tMaxY) tMaxY = p.y + p.h;
          });
          const tSpanW = (tMaxX - tMinX) * hz;
          targetLeft = tSpanW <= scroller.clientWidth * 0.85
            ? ((tMinX + tMaxX) / 2) * hz - scroller.clientWidth / 2
            : tMinX * hz - 190;
          targetTop = ((tMinY + tMaxY) / 2) * hz - scroller.clientHeight / 2;
        }
        scroller.scrollTo({
          left: Math.max(0, targetLeft),
          top: Math.max(0, targetTop),
          behavior
        });
        const pulseNode = (fg && canvas.querySelector(`[data-book-card="${fg.startId}"]`))
          || canvas.querySelector(`[data-book-card="${matching[0].id}"]`);
        pulseElement(pulseNode || scroller);
        return;
      }

      if (state.catalogSort && state.catalogSort !== 'chronological') {
        const sortedSec = document.getElementById('sorted-catalog-section');
        if (sortedSec) {
          const rect = sortedSec.getBoundingClientRect();
          window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - 18), behavior });
          pulseElement(sortedSec);
        }
        return;
      }

      const sections = Array.from(document.querySelectorAll('#faction-tracks-container > section[id^="track-section-"]'));
      if (!sections.length) {
        const fallback = document.getElementById('faction-tracks-container');
        if (fallback) {
          const rect = fallback.getBoundingClientRect();
          window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - 18), behavior });
        }
        return;
      }

      const measured = sections.map(el => ({
        el,
        count: el.querySelectorAll('[data-book-card]').length,
        rect: el.getBoundingClientRect(),
        hasStart: Boolean(fg && el.querySelector(`[data-book-card="${fg.startId}"]`))
      }));
      const first = measured[0];
      const last = measured[measured.length - 1];
      const largest = measured.reduce((best, item) => {
        if (item.count > best.count) return item;
        if (item.count === best.count && item.hasStart && !best.hasStart) return item;
        return best;
      }, measured[0]);

      const totalSpan = last.rect.bottom - first.rect.top;
      const offsetToLargest = largest.rect.top - first.rect.top;
      let target = first;
      let targetTop = window.scrollY + first.rect.top - 18;

      if (totalSpan <= window.innerHeight * 0.92) {
        target = first;
        targetTop = totalSpan < window.innerHeight * 0.55
          ? window.scrollY + first.rect.top - Math.min(80, (window.innerHeight - totalSpan) * 0.25)
          : window.scrollY + first.rect.top - 18;
      } else if (largest.el === first.el || offsetToLargest <= window.innerHeight * 0.42) {
        target = first;
        targetTop = window.scrollY + first.rect.top - 18;
      } else {
        target = largest;
        targetTop = window.scrollY + largest.rect.top - 18;
      }

      window.scrollTo({ top: Math.max(0, targetTop), behavior });
      pulseElement(target.el);
    }

    // =========================================================================
    // 11. CONTROLS, STATS & VIEW COORDINATION
    // =========================================================================
    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    const VALID_TABS = ['start', 'graph', 'table', 'primer', 'tiers', 'map', 'shifts'];
    function switchTab(tabId, opts) {
      const nextTab = VALID_TABS.includes(tabId) ? tabId : 'start';
      if (nextTab !== 'map') stopMapTimelinePlayback();
      hideMapTooltip();
      state.activeTab = nextTab;
      const startView = document.getElementById('view-start');
      if (startView) startView.classList.toggle('hidden', nextTab !== 'start');
      document.getElementById('view-graph').classList.toggle('hidden', nextTab !== 'graph');
      document.getElementById('view-table').classList.toggle('hidden', nextTab !== 'table');
      document.getElementById('view-primer').classList.toggle('hidden', nextTab !== 'primer');
      const tiersView = document.getElementById('view-tiers');
      if (tiersView) tiersView.classList.toggle('hidden', nextTab !== 'tiers');
      const mapView = document.getElementById('view-map');
      if (mapView) mapView.classList.toggle('hidden', nextTab !== 'map');
      const shiftsView = document.getElementById('view-shifts');
      if (shiftsView) shiftsView.classList.toggle('hidden', nextTab !== 'shifts');

      document.querySelectorAll('.tab-btn').forEach(btn => {
        const isAct = btn.dataset.tab === nextTab;
        btn.classList.toggle('is-active', isAct);
        btn.setAttribute('aria-selected', String(isAct));
      });
      if (!opts || !opts.fromHash) {
        if (nextTab === 'start') {
          syncStartUrl(false);
        } else {
          pushAppUrl({ tab: nextTab, eraScope: (nextTab === 'graph' || nextTab === 'table' || nextTab === 'primer') ? state.eraScope : '40k', scope: (state.scopeMode !== 'core' && (nextTab === 'graph' || nextTab === 'table')) ? state.scopeMode : undefined });
        }
      }
      syncScopeBar();
      if (nextTab === 'start') { state.drawerOpen = false; renderStartHome(); }
      if (nextTab === 'graph') { renderGraph(); scheduleDrawConnections(); }
      if (nextTab === 'table') renderTable();
      if (nextTab === 'primer') { renderPrimerStarters(); renderReadingPaths(); }
      if (nextTab === 'tiers') renderTierList();
      if (nextTab === 'map') {
        if (!state.selectedId && !state.pinnedOmniId && !state.selectedMapLocId) {
          state.drawerOpen = false;
        }
        renderGalaxyMap();
      }
      if (nextTab === 'shifts') {
        state.drawerOpen = false;
        renderMajorShifts();
      }
      renderInspector();
      syncDrawerDom();
      renderCrossViewTrailBar();
    }

    function updateStats() {
      const filtered = getFilteredBooks();
      const eraPool = getEraScopePoolBooks();
      const sbEl = document.getElementById('stat-books');
      if (sbEl) sbEl.textContent = `${filtered.length} / ${eraPool.length}`;

      const authors = new Set();
      filtered.forEach(b => parseBookAuthorBuckets(b.author).forEach(n => { if (n !== VARIOUS_AUTHORS_BUCKET) authors.add(n); }));
      const saEl = document.getElementById('stat-authors');
      if (saEl) saEl.textContent = String(authors.size);
      const seEl = document.getElementById('stat-entries');
      if (seEl) seEl.textContent = String(filtered.filter(b => b.entryPoint).length);
      const eraEdgeCount = EDGES.filter(e => bookMatchesEraScope(BOOK_MAP[e.from], state.eraScope, true) && bookMatchesEraScope(BOOK_MAP[e.to], state.eraScope, true)).length;
      const statLinksEl = document.getElementById('stat-links');
      if (statLinksEl) statLinksEl.textContent = String(eraEdgeCount);
      const eraOmniCount = OMNIBUSES.filter(o => o.bookIds.some(bid => BOOK_MAP[bid] && bookMatchesEraScope(BOOK_MAP[bid], state.eraScope, true))).length;
      const omniBadge = document.getElementById('omni-count-badge');
      if (omniBadge) omniBadge.textContent = String(eraOmniCount);

      // Search clear button & Entry toggle visual state
      const rawQuery = state.search.trim();
      const searchClearBtn = document.getElementById('search-clear-btn');
      if (searchClearBtn) searchClearBtn.classList.toggle('hidden', !state.search.length);
      const entryLabel = document.getElementById('entry-only-label');
      if (entryLabel) entryLabel.classList.toggle('is-checked', state.entryOnly);

      // Highlight reset button only when filters or focus are active
      const allFormatsSelected = !state.formats || state.formats.size === ALL_FORMATS.length;
      const hasAnyFilter = Boolean(state.eraScope !== '40k' || state.subEra30k !== 'all' || state.scopeMode !== 'core' || rawQuery || state.era !== 'all' || state.track !== 'all' || !allFormatsSelected || state.entryOnly || (state.cueFilter && state.cueFilter !== 'all') || (state.catalogSort && state.catalogSort !== 'chronological') || state.activeFactionGuideId || state.selectedFactionGuideId || state.focusedGraphId || state.activePathId || state.pinnedOmniId || state.drawerOpen);
      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.classList.toggle('is-active', hasAnyFilter);
      }

      // Active path banner
      const banner = document.getElementById('active-path-banner');
      if (state.activePathId) {
        const p = READING_PATHS.find(x => x.id === state.activePathId);
        document.getElementById('active-path-name').textContent = p ? tPath(p).name : '';
        banner.classList.remove('hidden');
      } else {
        banner.classList.add('hidden');
      }

      // Active faction deep-dive filter banner
      const fBanner = document.getElementById('active-faction-banner');
      if (fBanner) {
        const fg = state.activeFactionGuideId ? FACTION_GUIDE_MAP[state.activeFactionGuideId] : null;
        if (fg) {
          const tf = tFactionGuide(fg);
          const dot = document.getElementById('active-faction-dot');
          if (dot) dot.style.background = fg.color;
          document.getElementById('active-faction-name').textContent = tf.name;
          const totalInFg = getFactionGuideBooks(fg).length;
          document.getElementById('active-faction-count').textContent = isZh()
            ? `· 显示 ${filtered.length} / 阵营共 ${totalInFg} 部`
            : `· ${filtered.length} shown of ${totalInFg} works`;
          fBanner.classList.remove('hidden');
        } else {
          fBanner.classList.add('hidden');
        }
      }

      // Live Search Jump Strip
      const jumpBar = document.getElementById('search-jump-bar');
      const jumpLabel = document.getElementById('search-jump-label');
      const jumpChips = document.getElementById('search-jump-chips');
      if (rawQuery) {
        jumpBar.classList.remove('hidden');
        if (filtered.length === 0) {
          jumpLabel.textContent = isZh()
            ? `未找到 “${rawQuery}” 的相关结果 —— 请尝试重置筛选条件。`
            : `No matches for "${rawQuery}" — try clearing filters.`;
          jumpChips.innerHTML = '';
        } else {
          const ordered = [...filtered].sort((a, b) => a.order - b.order);
          const preview = ordered.slice(0, 6);
          jumpLabel.textContent = isZh()
            ? `找到 ${filtered.length} 条匹配 —— 快速跳转：`
            : `${filtered.length} ${filtered.length === 1 ? 'match' : 'matches'} — jump to:`;
          jumpChips.innerHTML = preview.map(b => {
            const tr = TRACK_MAP[b.track];
            const dispSeries = tBookSeries(b);
            const seriesHint = b.series && /#\d+/.test(b.series) ? ` (${dispSeries})` : '';
            const label = `${tBookTitle(b)}${seriesHint} · ${tEra(ERA_MAP[b.era]).short}`;
            return `<button type="button" data-jump-id="${escapeHtml(b.id)}" class="search-jump-chip inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)] transition-colors cursor-pointer"><span class="w-2 h-2 rounded-full shrink-0" style="background: ${tr.colorVar};"></span>${escapeHtml(label)} →</button>`;
          }).join('') + (ordered.length > 6 ? `<span class="text-xs text-[var(--muted-foreground)]">${isZh() ? `还有 ${ordered.length - 6} 项` : `+${ordered.length - 6} more`}</span>` : '');
          jumpChips.querySelectorAll('.search-jump-chip').forEach(btn => {
            btn.addEventListener('click', () => {
              const bid = btn.dataset.jumpId;
              state.selectedId = bid;
              state.focusedGraphId = bid;
              state.activePathId = null;
              state.pinnedOmniId = null;
              if (state.activeTab !== 'graph') switchTab('graph');
              openDetailDrawer();
              updateAllViews();
              requestAnimationFrame(() => scrollToBookInGraph(bid));
            });
          });
        }
      } else {
        jumpBar.classList.add('hidden');
        jumpChips.innerHTML = '';
      }

      renderFormatPills();
      renderCuePills();
      renderTrackPills();
      syncScopeBar(filtered.length);
    }

    function renderFormatPills() {
      const container = document.getElementById('format-pills');
      if (!container) return;
      const q = normalizeSearchText(state.search);
      const baseFiltered = BOOKS.filter(b => {
        if (!bookMatchesEraScope(b)) return false;
        if (!bookMatchesScope(b)) return false;
        if (!bookMatchesActiveFaction(b)) return false;
        if (state.era !== 'all' && b.era !== state.era) return false;
        if (state.track !== 'all') {
          const matchesPrimary = b.track === state.track;
          const matchesSecondary = b.secondaryTracks && b.secondaryTracks.includes(state.track);
          if (!matchesPrimary && !matchesSecondary) return false;
        }
        if (state.entryOnly && !b.entryPoint) return false;
        if (!bookMatchesCueFilter(b)) return false;
        if (q) {
          if (!getBookSearchHaystack(b).includes(q)) return false;
        }
        return true;
      });
      const fmtCounts = {};
      ALL_FORMATS.forEach(f => { fmtCounts[f] = 0; });
      baseFiltered.forEach(b => {
        const f = getBookFormat(b);
        fmtCounts[f] = (fmtCounts[f] || 0) + 1;
      });

      const allSelected = state.formats.size === ALL_FORMATS.length;
      const html = `
        <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-1">${ui('Format:', '体裁：')}</span>
        <button type="button" data-format-toggle="ALL" aria-pressed="${allSelected}"
          class="format-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs cursor-pointer transition-colors ${allSelected ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--card)] text-[var(--foreground)] font-medium border border-[var(--border)] hover:border-[var(--primary)]'}">
          <span>${allSelected ? '☑' : '☐'}</span>
          <span>${ui('Select All', '全选')}</span>
          <span class="font-mono tabular-nums ${allSelected ? 'opacity-90' : 'text-[var(--muted-foreground)]'}">${baseFiltered.length}</span>
        </button>
        ${ALL_FORMATS.map(fmt => {
          const checked = state.formats.has(fmt);
          const colorDot = fmt === 'Anthology' ? 'var(--link)' : (fmt === 'Short Story' ? 'var(--muted-foreground)' : 'var(--primary)');
          return `
            <button type="button" data-format-toggle="${escapeHtml(fmt)}" aria-pressed="${checked}"
              class="format-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs cursor-pointer transition-colors ${checked ? 'bg-[var(--card)] text-[var(--foreground)] font-semibold border border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--muted-foreground)] font-medium border border-transparent opacity-65 hover:opacity-100 hover:border-[var(--border)]'}">
              <span style="color: ${checked ? colorDot : 'var(--muted-foreground)'};">${checked ? '☑' : '☐'}</span>
              <span>${escapeHtml(tFormat(fmt))}</span>
              <span class="font-mono tabular-nums text-[var(--muted-foreground)]">${fmtCounts[fmt] || 0}</span>
            </button>
          `;
        }).join('')}
      `;
      container.innerHTML = html;
      container.querySelectorAll('.format-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.formatToggle;
          if (key === 'ALL') {
            state.formats = state.formats.size === ALL_FORMATS.length ? new Set() : new Set(ALL_FORMATS);
          } else {
            if (state.formats.has(key)) state.formats.delete(key);
            else state.formats.add(key);
          }
          updateAllViews();
        });
      });
    }

    function renderTrackPills() {
      const container = document.getElementById('track-pills');
      const allActive = state.track === 'all';
      const q = normalizeSearchText(state.search);
      const baseFiltered = BOOKS.filter(b => {
        if (!bookMatchesEraScope(b)) return false;
        if (!bookMatchesScope(b)) return false;
        if (!bookMatchesActiveFaction(b)) return false;
        if (state.era !== 'all' && b.era !== state.era) return false;
        if (!state.formats.has(getBookFormat(b))) return false;
        if (state.entryOnly && !b.entryPoint) return false;
        if (!bookMatchesCueFilter(b)) return false;
        if (q) {
          if (!getBookSearchHaystack(b).includes(q)) return false;
        }
        return true;
      });
      const trackCount = {};
      TRACKS.forEach(t => { trackCount[t.id] = 0; });
      baseFiltered.forEach(b => {
        trackCount[b.track] = (trackCount[b.track] || 0) + 1;
        if (b.secondaryTracks) {
          b.secondaryTracks.forEach(st => { trackCount[st] = (trackCount[st] || 0) + 1; });
        }
      });

      let html = `
        <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-1">${ui('Track:', '阵营线：')}</span>
        <button type="button" data-track="all" aria-pressed="${allActive}" class="track-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs cursor-pointer transition-colors ${allActive ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--card)] text-[var(--muted-foreground)] font-medium hover:text-[var(--foreground)]'}">
          <span>${ui('All Tracks', '全部阵营')}</span>
          <span class="font-mono tabular-nums ${allActive ? '' : 'text-[var(--muted-foreground)]'}">${baseFiltered.length}</span>
        </button>
      `;
      TRACKS.forEach(t => {
        const active = state.track === t.id;
        html += `
          <button type="button" data-track="${t.id}" aria-pressed="${active}" class="track-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs cursor-pointer transition-colors ${active ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--card)] text-[var(--foreground)] font-medium hover:bg-[var(--background)]'}">
            <span class="w-2 h-2 rounded-full shrink-0" style="background: ${active ? 'var(--primary-foreground)' : t.colorVar};"></span>
            <span>${escapeHtml(tTrack(t).name)}</span>
            <span class="font-mono tabular-nums ${active ? '' : 'text-[var(--muted-foreground)]'}">${trackCount[t.id] || 0}</span>
          </button>
        `;
      });
      container.innerHTML = html;
      container.querySelectorAll('.track-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          state.track = btn.dataset.track;
          updateAllViews();
        });
      });
    }

    function updateAllViews() {
      renderStartHereBanner(false);
      updateStats();
      const tab = state.activeTab || 'graph';
      if (tab === 'start') renderStartHome();
      else if (tab === 'graph') renderGraph();
      else if (tab === 'table') renderTable();
      else if (tab === 'primer') { renderPrimerStarters(); renderReadingPaths(); }
      else if (tab === 'tiers') renderTierList();
      else if (tab === 'map') renderGalaxyMap();
      else if (tab === 'shifts') renderMajorShifts();
      renderInspector();
      syncDrawerDom();
    }

    // =========================================================================
    // 12. INITIALIZATION
    // =========================================================================
    function init() {
      // Populate Era dropdown & load saved onboarding/spoiler preferences
      try {
        const savedShield = localStorage.getItem('w40k_spoiler_shield');
        state.spoilerShield = savedShield === null ? true : (savedShield === '1');
        const savedReg = localStorage.getItem('w40k_store_region');
        if (savedReg === 'us' || savedReg === 'uk' || savedReg === 'au' || savedReg === 'eu' || savedReg === 'jp') state.storeRegion = savedReg;
        const savedStarterMode = localStorage.getItem('w40k_starter_mode');
        if (savedStarterMode === 'vibe' || savedStarterMode === 'faction') state.starterMode = savedStarterMode;
      } catch (e) {}
      renderStartHereBanner(true);

      const eraSelect = document.getElementById('era-select');
      syncEraSelectOptions();

      // Populate vertical Track quick-jump bar (wrapping pills, zero horizontal scroll)
      const jumpOmniBtn = document.getElementById('jump-omni-btn');
      if (jumpOmniBtn) {
        jumpOmniBtn.addEventListener('click', () => {
          if (state.layoutMode === 'horizontal') {
            const hs = document.getElementById('horiz-node-scroll');
            if (hs) hs.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          const shelf = document.getElementById('omnibus-shelf');
          if (shelf) shelf.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
      renderTrackJumpBar();

      // Bind Language switcher (EN / 简体中文, persisted locally)
      let savedLang = null;
      try { savedLang = localStorage.getItem('w40k_lang'); } catch (e) {}
      if (savedLang === 'zh') {
        state.lang = 'zh';
      } else {
        state.lang = 'en';
      }
      document.querySelectorAll('.lang-btn').forEach(btn => {
        const act = btn.dataset.langChoice === state.lang;
        btn.classList.toggle('is-active', act);
        btn.setAttribute('aria-pressed', String(act));
        btn.addEventListener('click', () => applyLanguage(btn.dataset.langChoice, true));
      });
      if (state.lang === 'zh') {
        if (hasZhData()) {
          applyStaticI18n();
          renderStartHereBanner(true);
          renderTrackJumpBar();
        } else {
          ensureZhLoaded().then(ok => {
            if (ok) applyLanguage('zh', false);
            else applyLanguage('en', false);
          });
        }
      }

      // Apply Light / Dark theme (restores saved choice, or highlights detected preference)
      function applyTheme(choice, persist) {
        state.theme = choice;
        if (choice === 'light' || choice === 'dark') {
          document.documentElement.setAttribute('data-theme', choice);
          if (persist) {
            try { localStorage.setItem('w40k_theme', choice); } catch (e) {}
          }
        }
        document.querySelectorAll('.theme-btn').forEach(btn => {
          const active = btn.dataset.themeChoice === choice;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
        scheduleDrawConnections();
      }
      let savedTheme = null;
      try { savedTheme = localStorage.getItem('w40k_theme'); } catch (e) {}
      if (savedTheme === 'light' || savedTheme === 'dark') {
        applyTheme(savedTheme, false);
      } else {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        state.theme = prefersDark ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', state.theme);
        document.querySelectorAll('.theme-btn').forEach(btn => {
          const active = btn.dataset.themeChoice === state.theme;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
      }
      document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', () => applyTheme(btn.dataset.themeChoice, true));
      });

      // Vertical / Horizontal main content layout toggle
      const stageEl = document.getElementById('graph-conn-stage');
      const omniGridEl = document.getElementById('omnibus-grid');
      if (omniGridEl) {
        omniGridEl.addEventListener('scroll', () => {
          if (state.layoutMode === 'horizontal') scheduleDrawConnections();
        }, { passive: true });
      }
      function applyLayoutMode(mode) {
        state.layoutMode = mode === 'horizontal' ? 'horizontal' : 'vertical';
        document.querySelectorAll('.layout-btn').forEach(btn => {
          const active = btn.dataset.layout === state.layoutMode;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
        // Entering Horizontal Mode starts cleanly with right card closed for 100% canvas width
        if (state.layoutMode === 'horizontal' && !state.selectedId && !state.pinnedOmniId) {
          state.drawerOpen = false;
        }
        renderGraph();
        renderInspector();
        syncDrawerDom();
      }
      document.querySelectorAll('.layout-btn').forEach(btn => {
        btn.addEventListener('click', () => applyLayoutMode(btn.dataset.layout));
      });

      // Populate live legend edge counts + clickable toggle buttons
      const seqCnt = EDGES.filter(e => e.type === 'solid').length;
      const loreCnt = EDGES.filter(e => e.type === 'dashed').length;
      const countSeqEl = document.getElementById('count-sequel');
      const countLoreEl = document.getElementById('count-lore');
      const countOmniEl = document.getElementById('count-omni');
      if (countSeqEl) countSeqEl.textContent = String(seqCnt);
      if (countLoreEl) countLoreEl.textContent = String(loreCnt);
      if (countOmniEl) countOmniEl.textContent = String(OMNIBUSES.length);

      const bindLegendToggle = (id, stateKey) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.addEventListener('click', () => {
          state[stateKey] = !state[stateKey];
          btn.classList.toggle('is-off', !state[stateKey]);
          btn.setAttribute('aria-pressed', String(state[stateKey]));
          scheduleDrawConnections();
        });
      };
      bindLegendToggle('toggle-sequel-btn', 'showSequel');
      bindLegendToggle('toggle-lore-btn', 'showLore');
      bindLegendToggle('toggle-omni-link-btn', 'showOmniLinks');
      const countParEl = document.getElementById('count-parallel');
      if (countParEl) countParEl.textContent = String(Object.keys(PARALLEL_ENTRY_MAP).length);
      const toggleParBtn = document.getElementById('toggle-parallel-link-btn');
      if (toggleParBtn) {
        toggleParBtn.addEventListener('click', () => setShowParallelTracks(!state.showParallelTracks));
      }

      // Connections overlay toggle (default ON)
      const toggleLinksBtn = document.getElementById('toggle-links-btn');
      if (toggleLinksBtn) {
        toggleLinksBtn.addEventListener('click', () => {
          state.showConnections = !state.showConnections;
          toggleLinksBtn.classList.toggle('is-active', state.showConnections);
          toggleLinksBtn.setAttribute('aria-pressed', String(state.showConnections));
          scheduleDrawConnections();
        });
      }

      // Redraw connections cleanly on viewport resize
      let resizeTimer = null;
      // Keep floating overlay drawer below header toggles on Galaxy Map & Horizontal mode
      let overlayScrollRaf = null;
      const scheduleOverlayOffset = () => {
        if (overlayScrollRaf) return;
        overlayScrollRaf = requestAnimationFrame(() => {
          overlayScrollRaf = null;
          syncOverlayDrawerOffset();
        });
      };
      window.addEventListener('scroll', scheduleOverlayOffset, { passive: true });
      let resizeClsTimer = null;
      window.addEventListener('resize', () => {
        document.documentElement.classList.add('is-resizing');
        scheduleOverlayOffset();
        syncDrawerDom();
        if (resizeClsTimer) clearTimeout(resizeClsTimer);
        resizeClsTimer = setTimeout(() => document.documentElement.classList.remove('is-resizing'), 180);
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => scheduleDrawConnections(), 100);
      });

      // Legend (Key) toggle
      const toggleLegendBtn = document.getElementById('toggle-legend-btn');
      const legendBar = document.getElementById('graph-legend-bar');
      if (toggleLegendBtn && legendBar) {
        toggleLegendBtn.addEventListener('click', () => {
          const isHidden = legendBar.classList.toggle('hidden');
          toggleLegendBtn.classList.toggle('is-active', !isHidden);
          toggleLegendBtn.setAttribute('aria-expanded', String(!isHidden));
        });
      }

      // Inline search clear button
      const searchClearBtn = document.getElementById('search-clear-btn');
      if (searchClearBtn) {
        searchClearBtn.addEventListener('click', () => {
          state.search = '';
          const si = document.getElementById('search-input');
          si.value = '';
          si.focus();
          updateAllViews();
        });
      }

      // Tab buttons
      document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
      });

      // Data Table Books | Authors | Author Lanes sub-tab buttons + keyboard navigation
      const tableSubBtns = Array.from(document.querySelectorAll('[data-table-sub]'));
      tableSubBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          const raw = btn.dataset.tableSub;
          const next = raw === 'authors' ? 'authors' : (raw === 'author-lanes' ? 'author-lanes' : 'books');
          if (state.tableSubTab === next && !state.tableAuthorName) return;
          state.tableSubTab = next;
          state.tableAuthorName = null;
          syncAuthorsUrl(false);
          renderTable();
        });
        btn.addEventListener('keydown', (ev) => {
          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) return;
          ev.preventDefault();
          let nextIdx = idx;
          if (ev.key === 'ArrowRight') nextIdx = (idx + 1) % tableSubBtns.length;
          else if (ev.key === 'ArrowLeft') nextIdx = (idx - 1 + tableSubBtns.length) % tableSubBtns.length;
          else if (ev.key === 'Home') nextIdx = 0;
          else if (ev.key === 'End') nextIdx = tableSubBtns.length - 1;
          tableSubBtns[nextIdx].focus();
          tableSubBtns[nextIdx].click();
        });
      });

      // Mobile filters toggle
      document.getElementById('toggle-filters-btn').addEventListener('click', () => {
        document.getElementById('filter-bar').classList.toggle('hidden');
      });

      // Global Era Scope Switcher: 40K (M41-M42) | 30K Prequel Era | All Eras
      // Uses getAttribute('data-era-scope') to avoid DOM dataset hyphen-digit edge cases.
      document.querySelectorAll('.era-scope-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextEraScope = btn.getAttribute('data-era-scope');
          if (!['40k', '30k', 'all'].includes(nextEraScope) || state.eraScope === nextEraScope) return;
          setEraScope(nextEraScope);
        });
      });
      const back30kBtn = document.getElementById('era-30k-back-btn');
      if (back30kBtn) {
        back30kBtn.addEventListener('click', () => setEraScope('40k'));
      }

      // 3-Tier Scope Toggle: Essential (29) | Main & Starters (140 in 40K / 177 total) | All Entries
      document.querySelectorAll('.scope-toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextMode = btn.dataset.scopeChoice;
          if (!['essential', 'core', 'all'].includes(nextMode) || state.scopeMode === nextMode) return;
          state.scopeMode = nextMode;
          state.showParallelTracks = (nextMode === 'all');
          state.autoExpandedNotice = null;
          pushAppUrl({
            tab: state.activeTab,
            era: state.era !== 'all' ? state.era : undefined,
            eraScope: state.eraScope,
            faction: state.activeFactionGuideId || undefined,
            scope: state.scopeMode !== 'core' ? state.scopeMode : undefined
          }, true);
          updateAllViews();
        });
      });
      const autoDismissBtn = document.getElementById('scope-auto-dismiss-btn');
      if (autoDismissBtn) {
        autoDismissBtn.addEventListener('click', () => {
          state.autoExpandedNotice = null;
          state.pathNotice = null;
          syncScopeBar();
        });
      }
      const mobileLegendBtn = document.getElementById('mobile-legend-toggle-btn');
      if (mobileLegendBtn) {
        mobileLegendBtn.addEventListener('click', () => {
          const leg = document.getElementById('role-legend');
          if (!leg) return;
          const open = leg.classList.toggle('is-mobile-open');
          mobileLegendBtn.setAttribute('aria-expanded', String(open));
        });
      }

      // Unified Ctrl+K / Cmd+K Quick Jump Command Palette
      initCommandPalette();

      // Search & Filters (debounced 120ms to avoid re-rendering 353+ nodes on every keystroke)
      let searchDebounceTimer = null;
      document.getElementById('search-input').addEventListener('input', (ev) => {
        state.search = ev.target.value;
        if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
        searchDebounceTimer = window.setTimeout(() => {
          updateAllViews();
        }, 120);
      });
      eraSelect.addEventListener('change', (ev) => {
        state.era = ev.target.value;
        updateAllViews();
      });
      const sortSelect = document.getElementById('catalog-sort-select');
      if (sortSelect) {
        sortSelect.addEventListener('change', (ev) => {
          state.catalogSort = ev.target.value;
          updateAllViews();
        });
      }
      document.getElementById('entry-only-toggle').addEventListener('change', (ev) => {
        state.entryOnly = ev.target.checked;
        updateAllViews();
      });
      document.getElementById('reset-filters-btn').addEventListener('click', () => {
        state.eraScope = '40k';
        state.subEra30k = 'all';
        state.search = '';
        state.era = 'all';
        syncEraSelectOptions();
        state.track = 'all';
        state.format = 'all';
        state.formats = new Set(ALL_FORMATS);
        state.scopeMode = 'core';
        state.autoExpandedNotice = null;
        state.cueFilter = 'all';
        state.catalogSort = 'chronological';
        state.entryOnly = false;
        state.drawerOpen = false;
        state.selectedId = null;
        state.focusedGraphId = null;
        state.activePathId = null;
        state.activeFactionGuideId = null;
        state.selectedFactionGuideId = null;
        state.activeVibeGlowId = null;
        state.tableAuthorFilter = null;
        state.tableAuthorFilterNotice = null;
        state.tableParallelFilter = 'all';
        state.showParallelTracks = false;
        state.factionBackId = null;
        state.factionShowAllBooks = false;
        state.pinnedOmniId = null;
        document.getElementById('search-input').value = '';
        renderStartHereBanner(false);
        eraSelect.value = 'all';
        if (sortSelect) sortSelect.value = 'chronological';
        document.getElementById('entry-only-toggle').checked = false;
        pushAppUrl({ tab: state.activeTab }, true);
        updateAllViews();
      });

      // Focus & Path clear buttons
      document.getElementById('clear-focus-btn').addEventListener('click', () => {
        closeDetailDrawer();
      });
      document.getElementById('clear-path-btn').addEventListener('click', () => {
        state.activePathId = null;
        applyHighlightClasses();
        updateStats();
      });
      const clearFactionBtn = document.getElementById('clear-faction-btn');
      if (clearFactionBtn) {
        clearFactionBtn.addEventListener('click', () => {
          state.activeFactionGuideId = null;
          pushAppUrl({ tab: state.activeTab }, true);
          renderStartHereBanner(false);
          updateAllViews();
        });
      }
      const openFactionGuideBtn = document.getElementById('open-faction-guide-btn');
      if (openFactionGuideBtn) {
        openFactionGuideBtn.addEventListener('click', () => {
          if (state.activeFactionGuideId) openFactionGuide(state.activeFactionGuideId, { toggle: false });
        });
      }

      // Sortable table headers
      document.querySelectorAll('.sort-th').forEach(th => {
        th.addEventListener('click', () => {
          const key = th.dataset.sort;
          if (state.sortKey === key) {
            state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
          } else {
            state.sortKey = key;
            state.sortDir = 'asc';
          }
          renderTable();
        });
      });

      // Dismissal Trigger 1: Explicit Close (X) button
      document.getElementById('close-drawer-btn').addEventListener('click', () => closeDetailDrawer());

      // Dismissal Trigger 2: Clicking backdrop OR empty space outside cards/drawer/controls
      document.getElementById('drawer-backdrop').addEventListener('click', () => closeDetailDrawer());
      document.addEventListener('click', (ev) => {
        // Always close table overflow popovers on outside click
        document.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
        // If user clicked blank space (not inside drawer, cards, rows, or interactive controls), close drawer/highlight
        const clickedInteractive = ev.target.closest('#detail-drawer, #cmd-palette-backdrop, #lore-scope-bar, #map-timeline-bar, #active-faction-banner, #starter-mode-toggle, #graph-fg-toolbar, #primer-fg-toolbar, .faction-card, .mood-card, .book-card, .omni-card, .tier-card, .map-node-group, .map-book-card, .table-row-item, .path-book-chip, button, a, input, select, label, .row-menu-popover');
        if (!clickedInteractive && (state.drawerOpen || state.focusedGraphId || state.pinnedOmniId || state.selectedFactionGuideId || state.activePathId || (state.activeTab === 'map' && state.selectedMapLocId))) {
          closeDetailDrawer();
        }
      });

      // Accessible roving arrow-key navigation for all role="tablist" controls (primary tabs & faction category tabs)
      document.addEventListener('keydown', (ev) => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) return;
        const active = document.activeElement;
        if (!active || active.getAttribute('role') !== 'tab') return;
        const list = active.closest('[role="tablist"]');
        if (!list) return;
        const tabs = [...list.querySelectorAll('[role="tab"]')].filter(t => !t.disabled);
        if (tabs.length < 2) return;
        const idx = tabs.indexOf(active);
        if (idx === -1) return;
        ev.preventDefault();
        let nextIdx = idx;
        if (ev.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
        else if (ev.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (ev.key === 'Home') nextIdx = 0;
        else if (ev.key === 'End') nextIdx = tabs.length - 1;
        const nextTab = tabs[nextIdx];
        nextTab.focus();
        nextTab.click();
      });

      // Dismissal Trigger 4: Escape key
      document.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape') {
          hideEdgeTooltip();
          hideMapTooltip();
          if (cmdPaletteOpen) { closeCmdPalette(); return; }
          document.querySelectorAll('.row-menu-popover').forEach(p => p.classList.add('hidden'));
          if (state.drawerOpen || state.focusedGraphId || state.pinnedOmniId || state.selectedFactionGuideId || state.activePathId || (state.activeTab === 'map' && state.selectedMapLocId)) {
            closeDetailDrawer();
          }
        }
      });

      // Tier List mode & filter controls
      document.querySelectorAll('.tier-mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.tierMode = btn.dataset.tierMode === 'ranked' ? 'ranked' : 'tiers';
          syncTiersUrl(true);
          renderTierList();
        });
      });
      document.querySelectorAll('.tier-type-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.tierType = btn.dataset.tierType;
          renderTierList();
        });
      });
      const tierBegToggle = document.getElementById('tier-beginner-toggle');
      if (tierBegToggle) {
        tierBegToggle.addEventListener('change', (ev) => {
          state.tierBeginnerOnly = ev.target.checked;
          renderTierList();
        });
      }

      // Galaxy Map controls
      document.querySelectorAll('[data-map-preset]').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetEra = btn.getAttribute('data-map-preset');
          if (targetEra && ERA_MAP[targetEra]) setMapTimelineEra(targetEra);
        });
      });
      const mapTlAllBtn = document.getElementById('map-tl-all');
      if (mapTlAllBtn) {
        mapTlAllBtn.addEventListener('click', () => setMapTimelineEra('all'));
      }
      const mapTlPrevBtn = document.getElementById('map-tl-prev');
      if (mapTlPrevBtn) {
        mapTlPrevBtn.addEventListener('click', () => {
          const curIdx = getMapEraIndex(state.mapTimelineEra);
          if (curIdx > 0) setMapTimelineEra(ERAS[curIdx - 1].id);
        });
      }
      const mapTlNextBtn = document.getElementById('map-tl-next');
      if (mapTlNextBtn) {
        mapTlNextBtn.addEventListener('click', () => {
          const curIdx = getMapEraIndex(state.mapTimelineEra);
          if (curIdx < 0) setMapTimelineEra(ERAS[0].id);
          else if (curIdx < ERAS.length - 1) setMapTimelineEra(ERAS[curIdx + 1].id);
        });
      }
      const mapTlPlayBtn = document.getElementById('map-tl-play');
      if (mapTlPlayBtn) {
        mapTlPlayBtn.addEventListener('click', () => toggleMapTimelinePlayback());
      }
      document.querySelectorAll('.map-tmode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.mapTimelineMode = btn.dataset.mapTmode === 'upto' ? 'upto' : 'only';
          renderGalaxyMap();
          if (state.activeTab === 'map' && state.selectedMapLocId) {
            lastDrawerKey = null;
            renderInspector();
            syncDrawerDom();
          }
          syncMapUrl(true);
        });
      });
      const mapClearBtn = document.getElementById('map-clear-loc-btn');
      if (mapClearBtn) {
        mapClearBtn.addEventListener('click', () => {
          state.selectedMapLocId = null;
          state.selectedMapLocIds = [];
          state.planetBackId = null;
          state.planetDrawerTab = 'overview';
          state.mapShowAllBooks = false;
          if (state.activeTab === 'map' && !state.selectedId && !state.pinnedOmniId) {
            state.drawerOpen = false;
          }
          renderGalaxyMap();
          renderInspector();
          syncDrawerDom();
          animateMapViewportTo(1, 0, 0);
          syncMapUrl(true);
        });
      }
      const hudZoomIn = document.getElementById('map-hud-zoom-in');
      if (hudZoomIn) hudZoomIn.addEventListener('click', () => setMapZoomAt((state.mapZoom || 1) + 0.25));
      const hudZoomOut = document.getElementById('map-hud-zoom-out');
      if (hudZoomOut) hudZoomOut.addEventListener('click', () => setMapZoomAt((state.mapZoom || 1) - 0.25));
      const hudZoomReset = document.getElementById('map-hud-zoom-reset');
      if (hudZoomReset) hudZoomReset.addEventListener('click', () => animateMapViewportTo(1, 0, 0));
      const hudMultiBtn = document.getElementById('map-hud-multiselect');
      if (hudMultiBtn) {
        hudMultiBtn.addEventListener('click', () => {
          state.mapMultiSelectMode = !state.mapMultiSelectMode;
          hudMultiBtn.classList.toggle('is-active', state.mapMultiSelectMode);
          hudMultiBtn.setAttribute('aria-pressed', String(state.mapMultiSelectMode));
        });
      }
      // World / Faction Jump Search on Galaxy Map
      const mapJumpInput = document.getElementById('map-jump-input');
      const mapJumpClear = document.getElementById('map-jump-clear');
      const mapJumpResults = document.getElementById('map-jump-results');
      if (mapJumpInput && mapJumpResults) {
        const buildMapJumpIndex = () => {
          const worldItems = GALAXY_LOCATIONS.map(l => ({
            kind: 'world',
            id: l.id,
            locIds: [l.id],
            label: tLoc(l, 'short'),
            sub: `${tLoc(l, 'homeShort')} · ${tLoc(l, 'seg')}`,
            color: l.color,
            hay: normalizeSearchText([l.id, l.name, l.short, l.homeOf, l.homeShort, l.seg, l.desc, tLoc(l, 'name'), tLoc(l, 'short'), tLoc(l, 'homeOf')].join(' '))
          }));
          const facMap = new Map();
          BOOKS.forEach(b => {
            const bidLoc = getBookGalaxyLocId(b);
            (b.factions || []).forEach(raw => {
              const fname = String(raw || '').trim();
              if (!fname) return;
              if (!facMap.has(fname)) facMap.set(fname, new Map());
              const lm = facMap.get(fname);
              if (bidLoc && bidLoc !== 'galaxy-wide') lm.set(bidLoc, (lm.get(bidLoc) || 0) + 1);
            });
          });
          const facItems = [];
          facMap.forEach((lm, fname) => {
            let homeWid = null;
            for (let i = 0; i < FACTION_TO_HOME_WORLD_RULES.length; i++) {
              const [rx, wid] = FACTION_TO_HOME_WORLD_RULES[i];
              if (rx.test(fname) && GALAXY_LOC_MAP[wid]) { homeWid = wid; break; }
            }
            const ranked = Array.from(lm.entries()).sort((a, b) => b[1] - a[1]).map(e => e[0]);
            const locIds = [];
            if (homeWid) locIds.push(homeWid);
            ranked.forEach(id => { if (!locIds.includes(id) && locIds.length < 3) locIds.push(id); });
            if (!locIds.length) return;
            const totalCnt = Array.from(lm.values()).reduce((s, n) => s + n, 0);
            const names = locIds.map(id => tLoc(GALAXY_LOC_MAP[id], 'short')).join(', ');
            facItems.push({
              kind: 'faction',
              id: fname,
              locIds,
              label: tFaction(fname),
              sub: `${ui('Faction', '阵营')} · ${names} (${totalCnt})`,
              color: GALAXY_LOC_MAP[locIds[0]].color,
              hay: normalizeSearchText([fname, tFaction(fname), names].join(' '))
            });
          });
          facItems.sort((a, b) => a.label.localeCompare(b.label));
          return worldItems.concat(facItems);
        };
        let jumpMatches = [];
        let jumpActiveIdx = -1;
        const closeJump = () => {
          mapJumpResults.classList.add('hidden');
          mapJumpInput.setAttribute('aria-expanded', 'false');
          jumpActiveIdx = -1;
        };
        const applyJump = (item) => {
          if (!item || !item.locIds || !item.locIds.length) return;
          const validIds = item.locIds.filter(id => Boolean(GALAXY_LOC_MAP[id]));
          if (!validIds.length) return;
          if (state.mapSegmentum !== 'all' && !validIds.some(id => getLocSegmentumId(GALAXY_LOC_MAP[id]) === state.mapSegmentum)) {
            state.mapSegmentum = 'all';
          }
          const curFiltered = getMapFilteredBooks(false);
          const hasInEra = curFiltered.some(b => validIds.includes(getBookGalaxyLocId(b)));
          if (!hasInEra && state.mapTimelineEra !== 'all') state.mapTimelineEra = 'all';
          state.selectedMapLocIds = validIds;
          state.selectedMapLocId = validIds[0];
          state.selectedId = null;
          state.pinnedOmniId = null;
          state.focusedGraphId = null;
          state.planetBackId = null;
          state.planetDrawerTab = item.kind === 'faction' ? 'events' : 'overview';
          state.mapShowAllBooks = false;
          state.drawerOpen = validIds.length === 1;
          lastDrawerKey = null;
          closeJump();
          renderGalaxyMap();
          renderInspector();
          syncDrawerDom();
          frameMapLocations(validIds, { maxZoom: 1.9, singleZoom: 1.75 });
          syncMapUrl(true);
        };
        const renderJump = () => {
          const q = normalizeSearchText(mapJumpInput.value || '');
          if (mapJumpClear) mapJumpClear.classList.toggle('hidden', !q);
          if (!q) { closeJump(); return; }
          const idx = buildMapJumpIndex();
          jumpMatches = idx.filter(it => it.hay.includes(q)).slice(0, 10);
          jumpActiveIdx = jumpMatches.length ? 0 : -1;
          if (!jumpMatches.length) {
            mapJumpResults.innerHTML = `<div class="px-3 py-2 text-xs text-[var(--muted-foreground)]">${ui('No matching worlds or factions', '无匹配的星球或阵营')}</div>`;
          } else {
            mapJumpResults.innerHTML = jumpMatches.map((it, i) => `
              <button type="button" role="option" data-jump-idx="${i}" aria-selected="${i === jumpActiveIdx}" class="map-search-item ${i === jumpActiveIdx ? 'is-active' : ''}">
                <span class="flex items-center gap-2 min-w-0">
                  <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${it.color};"></span>
                  <span class="min-w-0">
                    <span class="block font-semibold truncate">${escapeHtml(it.label)}</span>
                    <span class="block text-[10.5px] text-[var(--muted-foreground)] truncate">${escapeHtml(it.sub)}</span>
                  </span>
                </span>
                <span class="text-[10px] font-mono uppercase tracking-wider text-[var(--muted-foreground)] shrink-0">${it.kind === 'world' ? ui('World', '星球') : ui('Faction', '阵营')}</span>
              </button>
            `).join('');
            mapJumpResults.querySelectorAll('[data-jump-idx]').forEach(btn => {
              btn.addEventListener('click', () => applyJump(jumpMatches[Number(btn.getAttribute('data-jump-idx'))]));
            });
          }
          mapJumpResults.classList.remove('hidden');
          mapJumpInput.setAttribute('aria-expanded', 'true');
        };
        mapJumpInput.addEventListener('input', renderJump);
        mapJumpInput.addEventListener('focus', () => { if ((mapJumpInput.value || '').trim()) renderJump(); });
        mapJumpInput.addEventListener('keydown', (ev) => {
          if (ev.key === 'Escape') { closeJump(); mapJumpInput.blur(); return; }
          if (!jumpMatches.length) return;
          if (ev.key === 'ArrowDown') { ev.preventDefault(); jumpActiveIdx = (jumpActiveIdx + 1) % jumpMatches.length; }
          else if (ev.key === 'ArrowUp') { ev.preventDefault(); jumpActiveIdx = (jumpActiveIdx - 1 + jumpMatches.length) % jumpMatches.length; }
          else if (ev.key === 'Enter') { ev.preventDefault(); applyJump(jumpMatches[Math.max(0, jumpActiveIdx)]); return; }
          else return;
          mapJumpResults.querySelectorAll('[data-jump-idx]').forEach((el, i) => {
            el.classList.toggle('is-active', i === jumpActiveIdx);
            el.setAttribute('aria-selected', String(i === jumpActiveIdx));
          });
        });
        if (mapJumpClear) {
          mapJumpClear.addEventListener('click', () => { mapJumpInput.value = ''; closeJump(); mapJumpClear.classList.add('hidden'); mapJumpInput.focus(); });
        }
        document.addEventListener('click', (ev) => {
          if (!ev.target.closest('.map-search-wrap')) closeJump();
        });
      }

      const syncFromUrl = () => applyUrlState();
      window.addEventListener('hashchange', syncFromUrl);
      window.addEventListener('popstate', syncFromUrl);

      // Keep layout metadata verified & render initial view (bare / -> Start Here; deep links bypass Start!)
      renderFooterCredit();
      computeGraphLayout();
      renderPrimerStarters();
      renderReadingPaths();
      applyUrlState();
      requestAnimationFrame(() => document.documentElement.classList.add('ui-ready'));
    }

    // =========================================================================
    // 11. SITE COLOPHON & ARCHITECTURAL CREDIT COMPONENT
    // =========================================================================
    const COLOPHON_CREDIT = {
      label: 'Crafted by',
      zhLabel: '设计与开发',
      name: 'JIN',
      href: null,                      // Optional: internal path or external https:// URL
      version: 'v0.06',
      builtWith: 'Built with Antigravity',
      zhBuiltWith: '由 Antigravity 辅助构建',
      year: '© 2026',
      refId: '',                       // Optional internal edition ID
      repoUrl: 'https://github.com/jinkoo86/warhammer-40k-chronology',
      repoLabel: 'Source ↗',
      zhRepoLabel: '源码 ↗'
    };

    function isExternalHref(href) {
      return typeof href === 'string' && /^https?:\/\//i.test(href.trim());
    }

    function FooterCredit(props = {}) {
      const zh = typeof isZh === 'function' && isZh();
      const label = String((zh && props.zhLabel) ? props.zhLabel : (props.label || 'Crafted by')).trim();
      const name = String(props.name || '').trim() || 'JIN';
      const href = typeof props.href === 'string' && props.href.trim() ? props.href.trim() : null;
      const version = props.version ? String(props.version).trim() : '';
      const builtWith = String((zh && props.zhBuiltWith) ? props.zhBuiltWith : (props.builtWith || '')).trim();
      const year = props.year ? String(props.year).trim() : '';
      const refId = props.refId ? String(props.refId).trim() : '';
      const repoUrl = typeof props.repoUrl === 'string' && props.repoUrl.trim() ? props.repoUrl.trim() : null;
      const repoLabel = String((zh && props.zhRepoLabel) ? props.zhRepoLabel : (props.repoLabel || 'Source ↗')).trim();
      const ext = isExternalHref(href);

      const nameNode = href
        ? `<a href="${escapeHtml(href)}" class="site-colophon-name site-colophon-repo"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${escapeHtml(name)}</a>`
        : `<span class="site-colophon-name">${escapeHtml(name)}</span>`;

      const verNode = version
        ? `<span class="site-colophon-ver"><span class="site-colophon-dot" aria-hidden="true"></span>${escapeHtml(version)}</span>`
        : '';

      const metaParts = [builtWith, year, refId].filter(Boolean).map(p => `<span>${escapeHtml(p)}</span>`);
      if (repoUrl) {
        metaParts.push(`<a href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer" class="site-colophon-repo">${escapeHtml(repoLabel)}</a>`);
      }
      const sep = `<span class="site-colophon-sep" aria-hidden="true">·</span>`;
      const metaHtml = metaParts.length
        ? `<div class="site-colophon-meta">${metaParts.join(sep)}</div>`
        : '';

      const ariaParts = [label + ' ' + name, version, builtWith, year, refId].filter(Boolean);
      return `<div class="site-colophon-credit" data-component="FooterCredit" aria-label="${escapeHtml(ariaParts.join(', '))}"><div class="site-colophon-credit-row"><span class="site-colophon-prefix">${escapeHtml(label)}</span>${nameNode}${verNode}</div>${metaHtml}</div>`;
    }

    function renderFooterCredit(overrides) {
      const mount = document.getElementById('footer-credit-mount');
      if (!mount) return;
      mount.innerHTML = FooterCredit({ ...COLOPHON_CREDIT, ...(overrides || {}) });
    }

    // =========================================================================
    // 12B. UNIFIED CTRL+K / CMD+K QUICK JUMP COMMAND PALETTE
    // =========================================================================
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
        switchTab('shifts');
        pushAppUrl({ tab: 'shifts', shiftsTab: 'chain' });
        requestAnimationFrame(() => {
          const el = document.getElementById('shift-card-' + item.id);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            pulseElement(el.querySelector('.shift-card') || el);
          }
        });
      } else if (item.kind === 'mover') {
        state.shiftsMode = 'm42';
        state.powerGroupFilter = 'all';
        state.powerStatusFilter = 'all';
        state.drawerOpen = false;
        switchTab('shifts');
        pushAppUrl({ tab: 'shifts', shiftsTab: 'm42' });
        requestAnimationFrame(() => {
          const el = document.querySelector(`[data-power-card="${item.id}"]`) || document.getElementById('view-shifts');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            pulseElement(el);
          }
        });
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

    init();
  