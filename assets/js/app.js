// =========================================================================
    // 0. EMBEDDED CHARACTER, FACTION & SCENE SAMPLE ARTWORK (SELF-CONTAINED)
    // =========================================================================
    const SCENE_ART_DATA = {
      "aeldari-craftworld": "./assets/art/aeldari-craftworld.jpg",
      "blood-angels-baal": "./assets/art/blood-angels-baal.jpg",
      "chaos-traitors": "./assets/art/chaos-traitors.jpg",
      "death-guard-plague": "./assets/art/death-guard-plague.jpg",
      "emperor-custodes": "./assets/art/emperor-custodes.jpg",
      "heresy-siege": "./assets/art/heresy-siege.jpg",
      "inquisition-noir": "./assets/art/inquisition-noir.jpg",
      "lion-dark-angels": "./assets/art/lion-dark-angels.jpg",
      "mechanicus-forge": "./assets/art/mechanicus-forge.jpg",
      "necrons-tomb": "./assets/art/necrons-tomb.jpg",
      "orks-waaagh": "./assets/art/orks-waaagh.jpg",
      "space-marine-siege": "./assets/art/space-marine-siege.jpg",
      "ultramarines-primarch": "./assets/art/ultramarines-primarch.jpg",
      "imperial-guard-war": "./assets/art/imperial-guard-war.jpg",
      "world-eaters-berserkers": "./assets/art/world-eaters-berserkers.jpg",
      "imperial-knights": "./assets/art/imperial-knights.jpg",
      "alpha-legion": "./assets/art/alpha-legion.jpg",
      "grey-knights": "./assets/art/grey-knights.jpg",
      "fabius-bile": "./assets/art/fabius-bile.jpg",
      "imperial-fists": "./assets/art/imperial-fists.jpg",
      "iron-hands": "./assets/art/iron-hands.jpg",
      "crimson-fists": "./assets/art/crimson-fists.jpg",
      "soul-drinkers": "./assets/art/soul-drinkers.jpg",
      "raven-guard": "./assets/art/raven-guard.jpg",
      "sons-of-horus": "./assets/art/sons-of-horus.jpg",
      "white-scars": "./assets/art/white-scars.jpg",
      "emperors-children": "./assets/art/emperors-children.jpg",
      "rogue-trader-void": "./assets/art/rogue-trader-void.jpg",
      "black-templars-crusade": "./assets/art/black-templars-crusade.jpg",
      "night-lords-terror": "./assets/art/night-lords-terror.jpg",
      "thousand-sons-sorcery": "./assets/art/thousand-sons-sorcery.jpg",
      "space-wolves-fenris": "./assets/art/space-wolves-fenris.jpg",
      "salamanders-nocturne": "./assets/art/salamanders-nocturne.jpg",
      "genestealer-cults-uprising": "./assets/art/genestealer-cults-uprising.jpg",
      "sororitas-martyrs": "./assets/art/sororitas-martyrs.jpg",
      "tau-empire-mecha": "./assets/art/tau-empire-mecha.jpg",
      "drukhari-commorragh": "./assets/art/drukhari-commorragh.jpg",
      "votann-kin": "./assets/art/votann-kin.jpg",
      "tyranids-swarm": "./assets/art/tyranids-swarm.jpg"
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

    const FACTION_GUIDES = window.W40K_CATALOG.FACTION_GUIDES;
    const FACTION_GUIDE_MAP = Object.fromEntries(FACTION_GUIDES.map(fg => [fg.id, fg]));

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
        ? '战锤40,000 — 编年史书单图谱与银河全图'
        : 'Warhammer 40,000 — Chronological Book Graph & Universe Atlas';

      const setText = (sel, val) => { const el = document.querySelector(sel); if (el) el.textContent = val; };
      const setHtml = (sel, val) => { const el = document.querySelector(sel); if (el) el.innerHTML = val; };
      const setAttr = (sel, attr, val) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };

      setText('.skip-link', zh ? '跳转到主要内容' : 'Skip to main content');
      setText('header h1', zh ? '战锤40,000 编年史' : 'Warhammer 40,000 Chronology');
      setAttr('header h1 + span', 'title', zh ? '第30至第42千年 — 横跨一万两千余年的宇宙历史' : '30th to 42nd Millennium — 12,000+ years of in-universe history');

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
        graph: [zh ? '图谱' : 'Graph', zh ? '编年史图谱' : 'Chronology Graph'],
        table: [zh ? '表格' : 'Table', zh ? '完整数据表' : 'Data Table'],
        primer: [zh ? '指南' : 'Guide', zh ? '入坑指南与路线' : 'Guide & Paths'],
        tiers: [zh ? '榜单' : 'Tiers', zh ? '社区口碑榜' : 'Tier List'],
        map: [zh ? '星图' : 'Map', zh ? '银河星图' : 'Galaxy Map'],
        shifts: [zh ? '剧变' : 'Shifts', zh ? '重大剧变' : 'Major Shifts']
      };
      document.querySelectorAll('.tab-btn').forEach(btn => {
        const pair = tabText[btn.dataset.tab];
        if (!pair) return;
        const spans = btn.querySelectorAll('span');
        if (spans[0]) spans[0].textContent = pair[0];
        if (spans[1]) spans[1].textContent = pair[1];
      });
      setAttr('#tab-btn-shifts', 'aria-label', zh ? '重大剧变 — 重大结构剧变与特殊事件' : 'Major Shifts — Structural Shifts & Special Lore Events');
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

      const eraSel = document.getElementById('era-select');
      if (eraSel) {
        const curVal = eraSel.value;
        eraSel.options[0].textContent = zh ? '全部 7 个纪元' : 'All 7 Eras';
        for (let i = 1; i < eraSel.options.length; i++) {
          const opt = eraSel.options[i];
          const e = ERA_MAP[opt.value];
          if (e) {
            const te = tEra(e);
            opt.textContent = `${te.short} — ${te.name}`;
          }
        }
        eraSel.value = curVal;
      }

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
      const tableHdr = document.querySelector('#view-table > div:first-child > div:first-child');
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
      const primerTwoCols = document.querySelectorAll('#view-primer > .grid > .ui-panel');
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
      setText('#tier-mode-tiers-btn', zh ? '精选口碑榜（S–B 级）' : 'Top Picks (S–B Tiers)');
      setText('#tier-mode-ranked-btn', zh ? `全目录口碑总榜（${BOOKS.length} 部）` : `Complete Catalog Ranked (${BOOKS.length})`);
      setText('#tier-mode-hint', zh
        ? `切换到“全目录口碑总榜”，按读者共识浏览全部 ${BOOKS.length} 部作品。` 
        : `Switch to Complete Catalog Ranked to browse all ${BOOKS.length} books ordered by reader consensus.`);

      // Galaxy Map static header & timeline bar
      setText('#view-map h2', zh ? '战锤40,000 银河星图' : 'The Galaxy of Warhammer 40,000');
      setText('#view-map .prose-measure > p', zh
        ? '将目录中的全部作品标注于其核心世界、战区或星域之上。拖动下方独立的 M30 → M42+ 时间轴即可观察战火变迁（不影响图谱/表格筛选），或点击任意星球浏览该星区的书目、阵营与大事记。'
        : 'Every book in the catalog placed on its canonical world, warzone, or Segmentum. Scrub the dedicated M30 → M42+ timeline below to watch wars shift across the galaxy independently from your Graph/Table filters, or click any world to browse its books, factions, and events.');
      setText('#map-toggle-labels-btn', zh ? '地名标注' : 'Labels');
      setText('#map-clear-loc-btn', zh ? '全部星区' : 'All Worlds');
      const mapLegend = document.querySelectorAll('#view-map .border-t > span');
      if (mapLegend.length >= 6) {
        const mlZh = ['神圣帝国 / 太阳星域', '大裂隙 / 混沌战区', '恐惧之眼 / 网道', '异形 / 太空死灵 / 钛帝国', '远征 / 边疆世界', '星点大小随匹配书目数量缩放'];
        const mlEn = ['Imperium Sanctus / Solar', 'Great Rift / Chaos Warzones', 'Eye of Terror / Webway', "Xenos / Necrons / T'au", 'Crusade / Frontier Worlds', 'Marker size scales with matching books'];
        mapLegend.forEach((sp, i) => {
          if (i < 5) sp.lastChild.textContent = zh ? mlZh[i] : mlEn[i];
          else sp.textContent = zh ? mlZh[5] : mlEn[5];
        });
      }
      setText('#map-timeline-bar .ui-section-label', zh ? '星图时间线 · M30 → M42+' : 'Map Timeline · M30 → M42+');
      setText('.map-tmode-btn[data-map-tmode="only"]', zh ? '单纪元' : 'Era');
      setText('.map-tmode-btn[data-map-tmode="upto"]', zh ? '累计至此' : 'To Date');
      setText('#map-tl-all', zh ? '全部纪元' : 'All Eras');
      const sliderSpans = document.querySelectorAll('#map-timeline-bar input[type="range"] ~ span, #map-timeline-bar > div:nth-child(3) > span');
      if (sliderSpans[0]) sliderSpans[0].textContent = zh ? '全部 · M30' : 'All · M30';
      setAttr('#close-drawer-btn', 'aria-label', zh ? '关闭详情面板' : 'Close detail panel');

      // Footer legal & source links text (preserve professional JIN v0.04 colophon)
      const colophonPs = document.querySelectorAll('#colophon .max-w-4xl p');
      if (colophonPs[0]) {
        colophonPs[0].textContent = zh
          ? '非官方同人阅读指南与编年史可视化项目。Warhammer 40,000、Black Library 及所有相关作品名称与标识归 Games Workshop Ltd. 所有。'
          : 'Unofficial fan-made reading guide & chronology visualizer. Warhammer 40,000, Black Library, and all associated titles and marks belong to Games Workshop Ltd.';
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
      setAttr('#cmd-palette-input', 'placeholder', zh ? '搜索书目、合集、阵营、星区、重大剧变或基因原体…' : 'Jump to any book, omnibus, faction, planet, shift, or primarch…');
      setText('#cmd-palette-hint', zh ? '↑↓ 选择 · Enter 跳转 · Esc 关闭' : '↑↓ Navigate · Enter Jump · Esc Close');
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
      startMode: 'faction', // 'faction' | 'vibe'
      startPick: 'black-templars',
      startCat: 'loyalist',
      startSearch: '',
      startIncludeLineage: false,
      tableSubTab: 'books',
      tableGwFilter: 'all',
      omniGwFilter: 'all', // 'books' | 'authors'
      authorStatusFilter: 'all', // 'all' | 'active' | 'quiet' | 'legacy' | 'legacy_quiet'
      authorCoreOnly: false,
      authorSortKey: 'core', // 'name' | 'status' | 'maxYear' | 'core' | 'total'
      authorSortDir: 'desc',
      authorGuideOpen: false, // session UI only, never persisted in URL params
      lang: 'en',
      search: '',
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
      tierGwFilter: 'all',
      tierType: 'all',
      tierTrack: 'all',
      tierBeginnerOnly: false,
      selectedMapLocId: null,
      planetDrawerTab: 'overview',
      planetBackId: null,
      mapShowAllBooks: false,
      mapTimelineEra: 'all',
      mapTimelineMode: 'only',
      mapZoom: 1,
      mapPanX: 0,
      mapPanY: 0,
      showMapLabels: true,
      shiftsCategory: 'all',
      shiftsCanonFilter: 'all',
      shiftsMode: 'chain',
      spoilerShield: false,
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
      return state.scopeMode === 'all' ? BOOKS : BOOKS.filter(b => bookMatchesScope(b, state.scopeMode));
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

    function ensureBookVisibleForJump(bookId) {
      const b = BOOK_MAP[bookId];
      if (!b) return false;
      const need = getMinimumScopeForBook(b);
      if (SCOPE_RANK[state.scopeMode] < SCOPE_RANK[need]) {
        state.scopeMode = need;
        state.autoExpandedNotice = { kind: 'book', id: b.id, scope: need };
        return true;
      }
      return false;
    }

    function ensureOmniVisibleForJump(omniId) {
      const o = OMNI_MAP[omniId];
      if (!o) return false;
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
        return true;
      }
      return false;
    }

    function ensurePathVisibleForJump(pathObj) {
      if (!pathObj) return false;
      let need = 'essential';
      for (const bid of (pathObj.books || [])) {
        const bk = BOOK_MAP[bid];
        if (!bk) continue;
        const r = getMinimumScopeForBook(bk);
        if (SCOPE_RANK[r] > SCOPE_RANK[need]) need = r;
      }
      if (SCOPE_RANK[state.scopeMode] < SCOPE_RANK[need]) {
        state.scopeMode = need;
        state.autoExpandedNotice = { kind: 'path', id: pathObj.id, scope: need };
        return true;
      }
      return false;
    }

    function syncScopeBar(filteredCount) {
      const bar = document.getElementById('lore-scope-bar');
      const filterBar = document.getElementById('filter-bar');
      const showBar = state.activeTab === 'graph' || state.activeTab === 'table';
      if (bar) bar.classList.toggle('hidden', !showBar);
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

      const essTotal = BOOKS.filter(b => ESSENTIAL_BOOK_IDS.has(b.id)).length;
      const coreTotal = BOOKS.filter(bookMatchesCoreSpine).length;
      const mode = state.scopeMode || 'core';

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
      if (allCntEl) allCntEl.textContent = String(BOOKS.length);

      const sumEl = document.getElementById('scope-summary');
      const visCount = typeof filteredCount === 'number' ? filteredCount : getFilteredBooks().length;
      if (sumEl) {
        sumEl.textContent = isZh()
          ? `显示 ${visCount} / ${BOOKS.length} 部`
          : `Showing ${visCount} of ${BOOKS.length}`;
      }

      const noteEl = document.getElementById('scope-auto-note');
      const noteTxt = document.getElementById('scope-auto-note-text');
      const notice = state.autoExpandedNotice;
      if (noteEl && noteTxt) {
        let msg = state.pathNotice || '';
        if (!msg && notice && notice.scope === mode) {
          const scopeName = mode === 'all'
            ? ui('All Entries', '全部条目')
            : ui('Main & Starters', '主线与入门');
          if (notice.kind === 'book' && BOOK_MAP[notice.id]) {
            const bt = tBookTitle(BOOK_MAP[notice.id], true);
            msg = isZh() ? `已自动切换至「${scopeName}」以显示《${bt}》` : `Expanded to ${scopeName} to show "${bt}"`;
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
      const nextUrl = window.W40K_SLICER.serializePathUrlParams({
        view: TAB_TO_VIEW_PARAM[tab] || 'chronology',
        target: targetBook ? (targetBook.slug || targetBook.id) : null,
        depth: state.pathDepth,
        includeContext: state.pathIncludeContext,
        coreOnly: state.pathCoreOnly,
        spoiler: state.spoilerShield ? 'safe' : 'full',
        hash: window.location.hash || ('#' + tab)
      }, '', window.location.hash || ('#' + tab));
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
      if (!resolved) return;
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
      state.activePathId = null;

      // Ensure target and any visible sliced path books are not hidden by scopeMode
      ensureBookVisibleForJump(resolved.id);
      if (!state.pathCoreOnly && state.scopeMode !== 'all') {
        state.scopeMode = 'all';
      } else if (state.scopeMode === 'essential') {
        const sl = getActivePathSlice();
        if (sl && [sl.targetId, ...sl.required, ...sl.context].some(id => BOOK_MAP[id] && !bookMatchesScope(BOOK_MAP[id], 'essential'))) {
          state.scopeMode = 'core';
        }
      }

      const targetTab = (o.tab === 'table' || o.tab === 'graph')
        ? o.tab
        : ((state.activeTab === 'table' || state.activeTab === 'graph') ? state.activeTab : 'graph');
      if (targetTab === 'table') state.tableSubTab = 'books';
      if (state.activeTab !== targetTab) {
        switchTab(targetTab, { fromHash: true });
      }
      lastDrawerKey = null;
      openDetailDrawer();
      updateAllViews();
      if (!o.skipUrl) {
        const isFilterOnly = prevTarget === resolved.id && Boolean(o.replace);
        syncPathUrl(isFilterOnly);
      }
      if (state.activeTab === 'graph') {
        requestAnimationFrame(() => scrollToBookInGraph(resolved.id, Boolean(o.instant)));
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
      if (params.era && ERA_MAP[params.era]) sp.set('era', params.era);
      if (params.faction && FACTION_GUIDE_MAP[params.faction]) sp.set('faction', params.faction);
      if (params.vibe && BOOK_MAP[params.vibe]) sp.set('vibe', params.vibe);
      if (params.path && READING_PATHS.some(p => p.id === params.path)) sp.set('path', params.path);
      if (params.book && BOOK_MAP[params.book]) sp.set('book', params.book);
      if (params.omni && OMNI_MAP[params.omni]) sp.set('omni', params.omni);
      if (params.world && GALAXY_LOC_MAP[params.world]) sp.set('world', params.world);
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
      let elId = 'primer-starter-section';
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
      state.era = (o.era && ERA_MAP[o.era]) ? o.era : 'all';
      const es = document.getElementById('era-select');
      if (es) es.value = state.era;
      state.track = 'all';
      state.formats = new Set(ALL_FORMATS);
      state.cueFilter = 'all';
      state.entryOnly = false;
      const et = document.getElementById('entry-only-toggle');
      if (et) et.checked = false;
      state.catalogSort = 'chronological';
      const cs = document.getElementById('catalog-sort-select');
      if (cs) cs.value = 'chronological';
      state.selectedMapLocId = null;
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
      if (state.activeFactionGuideId && state.scopeMode !== 'all') {
        state.scopeMode = 'all';
        state.autoExpandedNotice = { kind: 'faction', id: state.activeFactionGuideId, scope: 'all' };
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
        if (state.pinnedOmniId) {
          scrollToOmniInGraph(state.pinnedOmniId, true);
          pulseElement(document.querySelector(`[data-omni-card="${state.pinnedOmniId}"]`));
        } else if (targetBookId) {
          scrollToBookInGraph(targetBookId, true);
          pulseElement(document.querySelector(`[data-book-card="${targetBookId}"]`));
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
    }

    function navigateFromShiftJump(jump) {
      if (!jump) return;
      if (jump.view === 'table') {
        state.search = '';
        const si = document.getElementById('search-input');
        if (si) si.value = '';
        state.era = (jump.era && ERA_MAP[jump.era]) ? jump.era : 'all';
        const es = document.getElementById('era-select');
        if (es) es.value = state.era;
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
              ${ui('Causal Chain', '因果连锁链')}
            </button>
            <button type="button" role="tab" id="shifts-mode-canon" data-shifts-mode="canon" aria-selected="${mode === 'canon'}" class="ui-seg-btn px-3 ${mode === 'canon' ? 'is-active' : ''}">
              ${ui('Canon vs. Retcon', '正史 vs. 吃书')}
            </button>
            <button type="button" role="tab" id="shifts-mode-m42" data-shifts-mode="m42" aria-selected="${mode === 'm42'}" class="ui-seg-btn px-3 ${mode === 'm42' ? 'is-active' : ''}">
              ${ui('M42 Frontlines', 'M42 银河前线')}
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

        bodyHtml = `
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
      const parsedPath = window.W40K_SLICER
        ? window.W40K_SLICER.parsePathUrlParams(window.location.search || '', window.location.hash || '', BOOKS)
        : null;

      if (tab === 'start' && !hasExplicitRoute) {
        state.selectedId = null;
        state.pinnedOmniId = null;
        state.selectedFactionGuideId = null;
        state.pathTargetId = null;
        state.drawerOpen = false;
        switchTab('start', { fromHash: true });
        return;
      }
      if (tab === 'start') {
        const gParam = (sp.get('goal') || '').toLowerCase();
        const mParam = (sp.get('mode') || '').toLowerCase();
        const pParam = (sp.get('pick') || '').trim();
        state.startGoal = ['first', 'm42', '30k', 'overview'].includes(gParam) ? gParam : 'first';
        state.startMode = mParam === 'vibe' ? 'vibe' : 'faction';
        if (state.startMode === 'faction' && pParam && FACTION_GUIDE_MAP[pParam]) {
          state.startPick = pParam;
          state.startCat = FACTION_GUIDE_MAP[pParam].category || state.startCat;
        } else if (state.startMode === 'vibe' && pParam && STARTER_VIBES.some(v => v.id === pParam)) {
          state.startPick = pParam;
        }
        state.startIncludeLineage = sp.get('lineage') === '1';
        state.selectedId = null;
        state.pinnedOmniId = null;
        state.selectedFactionGuideId = null;
        state.pathTargetId = null;
        state.drawerOpen = false;
        switchTab('start', { fromHash: true });
        return;
      }

      if (parsedPath && parsedPath.spoiler === 'safe') state.spoilerShield = true;
      else if (parsedPath && parsedPath.spoiler === 'full') state.spoilerShield = false;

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
          history.replaceState(null, '', (cq ? '?' + cq : '') + (window.location.hash || ''));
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
      }

      if (tab === 'shifts') {
        if (shiftsTabParam === 'chain' || shiftsTabParam === 'canon' || shiftsTabParam === 'm42') {
          state.shiftsMode = shiftsTabParam;
        } else {
          state.shiftsMode = modeParam === 'state' ? 'm42' : 'chain';
        }
      }

      if (tab === 'primer') {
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

      if (tab === 'graph' && (faction || vibe || pathId || book || omni || era)) {
        navigateToGraphSelection({ faction, vibe, path: pathId, book, omni, era, scope: scopeParam || undefined, skipUrl: true });
        return;
      }

      if (tab === 'table') {
        const subParam = (sp.get('sub') || '').toLowerCase();
        const authorStatusParam = (sp.get('authorStatus') || '').toLowerCase();
        const coreParam = sp.get('core');
        if (subParam === 'authors') {
          state.tableSubTab = 'authors';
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
      }

      if (tab === 'table' && (era || faction || book)) {
        state.era = (era && ERA_MAP[era]) ? era : 'all';
        const es = document.getElementById('era-select');
        if (es) es.value = state.era;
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

      if (tab === 'map' && (world || era)) {
        state.activeFactionGuideId = null;
        state.selectedFactionGuideId = null;
        state.activeVibeGlowId = null;
        state.activePathId = null;
        state.selectedId = null;
        state.pinnedOmniId = null;
        state.focusedGraphId = null;
        state.selectedMapLocId = (world && GALAXY_LOC_MAP[world]) ? world : null;
        state.mapTimelineEra = (era && ERA_MAP[era]) ? era : 'all';
        state.mapTimelineMode = 'only';
        state.planetDrawerTab = 'overview';
        state.planetBackId = null;
        state.drawerOpen = Boolean(state.selectedMapLocId);
        lastDrawerKey = null;
        switchTab('map', { fromHash: true });
        renderStartHereBanner(false);
        updateAllViews();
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
                ${isFilt ? `<span class="shrink-0 font-sans font-semibold" style="color: var(--primary);">${ui('Filtered', '已筛选')}</span>` : '<span class="shrink-0 opacity-70">→</span>'}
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

    const START_GOALS = [
      {
        id: 'first',
        accent: 'var(--warning)',
        tag: 'Day 1 Pick',
        zhTag: '首日首选',
        label: 'First Book',
        zhLabel: '入门首本',
        sub: 'Zero Homework',
        zhSub: '零前置门槛',
        desc: 'One killer standalone or #1 novel — zero wiki diving required.',
        zhDesc: '直接读一本封神独立作或系列首卷，无需提前查百科。',
        icon: '<path d="M12 2l2.4 5.5L20 10l-4.2 3.8L17 19.5 12 16.6 7 19.5l1.2-5.7L4 10l5.6-2.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'
      },
      {
        id: 'm42',
        accent: 'var(--primary)',
        tag: 'Active Plot',
        zhTag: '推进主线',
        label: 'Main M42 Story',
        zhLabel: 'M42 当代主线',
        sub: 'Current Galaxy',
        zhSub: '最新星海局势',
        desc: 'Follow the Great Rift, returning Primarchs, and today’s big wars.',
        zhDesc: '直击大裂隙撕裂银河、基因原体归来与最新大战。',
        icon: '<path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'
      },
      {
        id: '30k',
        accent: 'var(--chart-4)',
        tag: 'Prequel Saga',
        zhTag: '起源史诗',
        label: '30K Origins',
        zhLabel: '30K 荷鲁斯之乱',
        sub: 'Horus Heresy',
        zhSub: '军团内战源头',
        desc: 'Rewind 10,000 years to witness how brothers shattered the Imperium.',
        zhDesc: '倒回一万年前，亲历原体手足相残如何焚毁帝国。',
        icon: '<path d="M12 2c3 4 6 7 6 11a6 6 0 11-12 0c0-2.5 1.5-5 3-6.5.2 2 1.2 3 2.5 3C11.5 7 11.2 4.5 12 2z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'
      },
      {
        id: 'overview',
        accent: 'var(--chart-2)',
        tag: '5-Min Intro',
        zhTag: '5分钟速通',
        label: 'Galaxy Overview',
        zhLabel: '先看银河全貌',
        sub: 'Big Picture First',
        zhSub: '重大剧变总览',
        desc: 'See the biggest status-quo resets & 3 unstoppable bridge reads.',
        zhDesc: '一图看懂改写设定格局的大事件与 3 本破局神作。',
        icon: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M3 12h18M12 3c2.5 2.7 4 5.8 4 9s-1.5 6.3-4 9c-2.5-2.7-4-5.8-4-9s1.5-6.3 4-9z" stroke="currentColor" stroke-width="1.6"/>'
      }
    ];

    const START_CATEGORIES = [
      { id: 'imperium', label: 'Imperium (Non-Astartes)', zhLabel: '帝国势力（非阿斯塔特）' },
      { id: 'loyalist', label: 'Loyalist Space Marines & Successors', zhLabel: '忠诚星际战士与子团' },
      { id: 'chaos', label: 'Chaos & Renegades', zhLabel: '混沌与叛军' },
      { id: 'xenos', label: 'Xenos', zhLabel: '异形' }
    ];

    const START_VIBE_COPY = {
      'xenos': { label: 'Grimdark Detective & Conspiracy', zhLabel: '冷硬侦探与审判庭阴谋' },
      'first-and-only': { label: 'Fanatical Crusaders & Siege Warfare', zhLabel: '狂热圣战与围城史诗', overrideStart: 'helsreach' },
      'for-the-emperor': { label: 'Dark Comedy & Grunt Survival', zhLabel: '黑色幽默与小兵求生' },
      'infinite-and-divine': { label: 'Cosmic Horror & Ancient Empires', zhLabel: '宇宙奇观与古老王朝' },
      'soul-hunter': { label: 'Villain POV & Brotherhood', zhLabel: '反派视角与兄弟情谊' },
      'horus-rising': { label: 'High-Speed Warfare & Outcasts', zhLabel: '极速奇袭与流亡史诗', overrideStart: 'scars' }
    };

    const START_FACTION_ART = {
      'ultramarines': { key: 'ultramarines-primarch', tint: '#2563eb' },
      'blood-angels': { key: 'blood-angels-baal', tint: '#dc2626' },
      'dark-angels': { key: 'lion-dark-angels', tint: '#15803d' },
      'space-wolves': { key: 'space-wolves-fenris', tint: '#38bdf8' },
      'imperial-fists': { key: 'imperial-fists', tint: '#eab308' },
      'black-templars': { key: 'black-templars-crusade', tint: '#e2e8f0' },
      'crimson-fists': { key: 'crimson-fists', tint: '#dc2626' },
      'soul-drinkers': { key: 'soul-drinkers', tint: '#9333ea' },
      'white-scars': { key: 'white-scars', tint: '#f8fafc' },
      'raven-guard': { key: 'raven-guard', tint: '#475569' },
      'salamanders': { key: 'salamanders-nocturne', tint: '#16a34a' },
      'iron-hands': { key: 'iron-hands', tint: '#94a3b8' },
      'black-legion': { key: 'chaos-traitors', tint: '#d97706' },
      'sons-of-horus': { key: 'sons-of-horus', tint: '#0d9488' },
      'night-lords': { key: 'night-lords-terror', tint: '#1d4ed8' },
      'iron-warriors': { key: 'heresy-siege', tint: '#78716c' },
      'world-eaters': { key: 'world-eaters-berserkers', tint: '#b91c1c' },
      'death-guard': { key: 'death-guard-plague', tint: '#65a30d' },
      'thousand-sons': { key: 'thousand-sons-sorcery', tint: '#0284c7' },
      'emperors-children': { key: 'emperors-children', tint: '#c026d3' },
      'fabius-bile': { key: 'fabius-bile', tint: '#a855f7' },
      'alpha-legion': { key: 'alpha-legion', tint: '#0891b2' },
      'word-bearers': { key: 'chaos-traitors', tint: '#991b1b' },
      'red-corsairs': { key: 'chaos-traitors', tint: '#ef4444' },
      'astra-militarum': { key: 'imperial-guard-war', tint: '#65a30d' },
      'inquisition': { key: 'inquisition-noir', tint: '#eab308' },
      'adeptus-mechanicus': { key: 'mechanicus-forge', tint: '#dc2626' },
      'adepta-sororitas': { key: 'sororitas-martyrs', tint: '#be123c' },
      'custodes-terra': { key: 'emperor-custodes', tint: '#f59e0b' },
      'grey-knights': { key: 'grey-knights', tint: '#94a3b8' },
      'deathwatch': { key: 'space-marine-siege', tint: '#334155' },
      'imperial-knights': { key: 'imperial-knights', tint: '#ca8a04' },
      'necrons': { key: 'necrons-tomb', tint: '#10b981' },
      'orks': { key: 'orks-waaagh', tint: '#65a30d' },
      'tyranids': { key: 'tyranids-swarm', tint: '#9333ea' },
      'aeldari': { key: 'aeldari-craftworld', tint: '#0ea5e9' },
      'ynnari': { key: 'aeldari-craftworld', tint: '#be123c' },
      'drukhari': { key: 'drukhari-commorragh', tint: '#7c3aed' },
      'tau-empire': { key: 'tau-empire-mecha', tint: '#f59e0b' },
      'genestealer-cults': { key: 'genestealer-cults-uprising', tint: '#7e22ce' },
      'leagues-of-votann': { key: 'votann-kin', tint: '#ea580c' }
    };

    const START_VIBE_ART = {
      'xenos': { key: 'inquisition-noir', tint: '#eab308' },
      'first-and-only': { key: 'black-templars-crusade', tint: '#dc2626' },
      'for-the-emperor': { key: 'imperial-guard-war', tint: '#65a30d' },
      'infinite-and-divine': { key: 'necrons-tomb', tint: '#10b981' },
      'soul-hunter': { key: 'night-lords-terror', tint: '#1d4ed8' },
      'horus-rising': { key: 'heresy-siege', tint: '#f59e0b' }
    };

    const START_HOOKS = {"factions":{"ultramarines":{"pitch":"Disciplined warrior-statesmen fighting to save a rational empire inside a galaxy going completely insane.","zhPitch":"在彻底疯狂的银河中，以纪律与理想苦撑理性帝国的蓝袍战士。","feelsLike":"Roman legions meet blockbuster sci-fi disaster","zhFeelsLike":"罗马军团 × 好莱坞灾难大片","tone":"Tactical grit · Noble tragedy","zhTone":"战术硬核 · 悲壮史诗","hookMoment":"An ambush turns a peaceful muster into a desperate race to hold a burning sky","zhHookMoment":"一场和平集结瞬间化作焚天绝境下的生死坚守"},"blood-angels":{"pitch":"Gilded angelic sculptors hiding a terrifying secret thirst for blood — heroes cursed to fight their own nature every heartbeat.","zhPitch":"披着金色羽翼的艺术与美德之子，却在每一次心跳中对抗骨血里的狂暴诅咒。","feelsLike":"Renaissance vampires in cathedral power armor","zhFeelsLike":"文艺复兴吸血鬼 × 哥特动力甲","tone":"Operatic sorrow · High stakes","zhTone":"歌剧悲情 · 生死一线","hookMoment":"An exhausted, ancient commander refusing to break before an endless desert siege","zhHookMoment":"疲惫不堪的千年老将在赤红荒漠绝境中寸步不退"},"dark-angels":{"pitch":"Monastic space-knights guarding a ten-thousand-year shame inside a flying shard of their shattered homeworld.","zhPitch":"栖身于故土残骸上的苦修骑士团，死守着延续万年的秘密耻辱。","feelsLike":"Arthurian myth wrapped in cold-war paranoia","zhFeelsLike":"亚瑟王传奇 × 冷战疑云","tone":"Secretive · Mythic redemption","zhTone":"隐秘莫测 · 神话救赎","hookMoment":"A wandering king waking into a broken future with only a rusty sense of mercy","zhHookMoment":"苏醒的旧日王者踏入支离破碎的未来，重拾久违的怜悯"},"space-wolves":{"pitch":"Mead-drinking Norse sagas in power armor — feral wolf-hunters who mock rigid rules and smash monsters head-on.","zhPitch":"饮蜜酒、诵战歌的北欧狼骑——嗤笑刻板教条，正面撕碎一切怪兽。","feelsLike":"Viking berserkers charging across an ice planet","zhFeelsLike":"维京狂战 × 冰原史诗","tone":"Roaring camaraderie · Wild grit","zhTone":"豪迈羁绊 · 野性热血","hookMoment":"A stubborn tribesman thrown off an ice world and forged into a sky-wolf","zhHookMoment":"桀骜的冰原猎手被送上星海，淬炼为傲视苍穹的霜狼"},"imperial-fists":{"pitch":"The immovable wall of humanity — stoic siege architects who build fortresses no army on earth can break.","zhPitch":"人类帝国永不后退的黄金城墙——沉默坚毅的攻防大师。","feelsLike":"Iron-willed engineers under apocalyptic bombardment","zhFeelsLike":"钢铁意志 × 末日炮火","tone":"Stoic duty · Crushing scale","zhTone":"克己坚忍 · 震撼尺度","hookMoment":"The galaxy’s calmest defenders facing an alien threat big enough to dwarf moons","zhHookMoment":"最沉稳的防卫者直面足以吞没卫星的异形狂潮"},"black-templars":{"pitch":"Medieval crusader zealots who threw out the rulebook limiting Space Marine numbers and swore an oath to never stop charging.","zhPitch":"撕毁人数限制教条的中世纪狂热圣殿骑士——立誓永不停下冲锋的脚步。","feelsLike":"300 meets Kingdom of Heaven in orbital fire","zhFeelsLike":"斯巴达300 × 天国王朝星际版","tone":"All-gas zealotry · Chainsword grit","zhTone":"极致狂热 · 链锯热血","hookMoment":"One fatalistic chaplain holding a dying hive city beside ordinary mortal defenders","zhHookMoment":"一名悲观的牧师与凡人士兵并肩死守濒临陷落的巢都"},"crimson-fists":{"pitch":"Proud blue-and-crimson survivors nearly wiped out overnight — pure underdog grit refusing to let their chapter die.","zhPitch":"一夜之间几近覆灭的骄傲战团——绝境中绝不屈服的孤军传奇。","feelsLike":"Die Hard meets Alamo against a green tide","zhFeelsLike":"虎胆龙威 × 阿拉莫孤城死守","tone":"Underdog courage · Merciless odds","zhTone":"逆境勇毅 · 绝望孤战","hookMoment":"A handful of battered veterans trekking through burning ruins to rally the last wall","zhHookMoment":"残存的数名老兵穿越焦土废墟，誓死守护最后的城垣"},"soul-drinkers":{"pitch":"Branded traitors by the empire they bled for, yet refusing Chaos — an outlaw chapter caught between two ruthless worlds.","zhPitch":"被自己效忠的帝国斥为叛徒，却又断然拒绝混沌——夹在双面绝境中的亡命战团。","feelsLike":"Outlaw paladins fighting on their own terms","zhFeelsLike":"流亡圣骑士的孤高抗争","tone":"Rebellious · Tragic honor","zhTone":"叛逆悲怆 · 孤高荣耀","hookMoment":"When loyalty to the Emperor and loyalty to the Imperium violently split apart","zhHookMoment":"当对帝皇的忠诚与对帝国的服从彻底决裂"},"white-scars":{"pitch":"Laughing sky-riders who paint poetry between jetbike ambushes — warriors who fight like lightning and refuse to be tamed.","zhPitch":"在疾驰摩托突袭间隙赋诗大笑的草原骑士——快如闪电，永不受羁绊。","feelsLike":"Mongol horse-lords riding starship thunder","zhFeelsLike":"蒙古铁骑驰骋星海苍穹","tone":"Kinetic speed · Sharp wisdom","zhTone":"风驰电掣 · 通透哲思","hookMoment":"The galaxy’s most underrated outsiders outsmarting every power player in the room","zhHookMoment":"最被低估的边疆浪子，冷静看穿所有棋手的权谋陷阱"},"raven-guard":{"pitch":"Ghostly guerrilla freedom fighters built for shadows, sabotage, and impossible precision strikes from the dark.","zhPitch":"潜行于暗影中的游击自由战士——以手术刀般的精准刺杀撕裂强敌。","feelsLike":"Stealth special-ops in gothic power armor","zhFeelsLike":"潜行特种作战 × 哥特动力甲","tone":"Quiet resolve · Shadow vengeance","zhTone":"沉静坚韧 · 暗影复仇","hookMoment":"A shattered legion rebuilding from ashes behind enemy lines","zhHookMoment":"在敌后废墟中以隐忍与智慧重铸军魂"},"salamanders":{"pitch":"Volcanic master-smiths who carry thunder hammers — and shock everyone by actually caring about saving innocent civilians.","zhPitch":"挥舞雷霆战锤的火山锻造大师——在冷酷银河里罕见地拼命守护每一个凡人。","feelsLike":"Gentle giants forged in living lava","zhFeelsLike":"熔岩淬炼的温柔巨人","tone":"Warm humanity · Heavy metal","zhTone":"人性温度 · 重装锻火","hookMoment":"Holding a collapsing street solely so fleeing families reach the last lift","zhHookMoment":"以血肉之躯堵住崩塌街区，只为掩护平民登上最后一班撤离梯"},"iron-hands":{"pitch":"Cold cybernetic titans obsessed with cutting out weak flesh — ruthless logic pushed to chilling extremes.","zhPitch":"坚信血肉苦弱、不断以机械取代自身的冷酷战士——理性推向极致后的寒意。","feelsLike":"Industrial body-horror sci-fi war","zhFeelsLike":"工业机械改造 × 冰冷战争","tone":"Clinical · Unforgiving grit","zhTone":"冷峻克制 · 无情铁血","hookMoment":"Victory calculated down to the exact acceptable cost in human lives","zhHookMoment":"将整场胜利精确折算到每一滴允许牺牲的血肉代价"},"black-legion":{"pitch":"Exiled survivors clawing their way out of hell to forge a brutal new brotherhood — villains who earn every single scar.","zhPitch":"从地狱放逐中爬出的败军残部，以鲜血重铸全新兄弟会——令人信服的反派群像。","feelsLike":"Crime-syndicate rise inside a cosmic nightmare","zhFeelsLike":"黑帮枭雄崛起 × 宇宙噩梦","tone":"Brotherhood · Dark ambition","zhTone":"残酷羁绊 · 黑暗野望","hookMoment":"Broken veterans swearing a fresh oath over the ashes of their failed god-king","zhHookMoment":"支离破碎的老兵在昔日王座灰烬上缔结全新血誓"},"sons-of-horus":{"pitch":"The brightest, proudest apex legion at the height of humanity’s golden dream — right before everything cracks wide open.","zhPitch":"人类黄金梦最耀眼的巅峰军团——站在一场史无前例裂变爆发的前夜。","feelsLike":"Breaking Bad on an interstellar empire scale","zhFeelsLike":"星际帝国尺度的《绝命毒师》","tone":"Golden optimism · Looming doom","zhTone":"辉煌理想 · 宿命暗涌","hookMoment":"Watching legendary heroes joke like brothers on the eve of a civil war","zhHookMoment":"在内战降临前夜，见证传奇英雄如手足般并肩欢笑"},"night-lords":{"pitch":"Bitter, hilarious, horrifying space-pirate assassins living in a broken cruiser — the most human monsters in 40K.","zhPitch":"蜷缩在破旧巡洋舰上的毒舌恐怖海盗刺客——全战锤最有人味的怪物。","feelsLike":"The Sopranos meets Batman gone horribly wrong","zhFeelsLike":"《黑道家族》× 堕落蝙蝠侠","tone":"Gallows humor · Tragic outlaws","zhTone":"黑色幽默 · 悲情亡徒","hookMoment":"Razor-sharp squad banter moments before stepping out of the dark","zhHookMoment":"从漆黑廊道现身杀戮前一秒，仍不忘互相刻薄斗嘴"},"iron-warriors":{"pitch":"Bitter industrial siege-breakers powered by sheer spite, artillery math, and zero patience for anyone’s glory speeches.","zhPitch":"由纯粹怨愤、重炮算学与极致实用主义驱动的冷血攻城专家。","feelsLike":"WWI trench nightmare with demonic siege engines","zhFeelsLike":"一战堑壕炼狱 × 恶魔攻城炮","tone":"Cynical · Relentless attrition","zhTone":"冷嘲犬儒 · 钢铁绞肉机","hookMoment":"A fortress world facing invaders willing to grind down mountains inch by inch","zhHookMoment":"整座要塞直面不惜一寸一寸磨平山岳的冷血入侵者"},"world-eaters":{"pitch":"Tragic gladiators nailed into endless fury — not mindless screamers, but a brotherhood broken by impossible grief.","zhPitch":"被钉入永恒狂怒的悲剧角斗士——并非无脑疯子，而是被绝望碾碎的手足。","feelsLike":"Spartacus colliding with unstoppable mythic tragedy","zhFeelsLike":"斯巴达克斯 × 震撼悲剧史诗","tone":"Raw fury · Heartbreaking loyalty","zhTone":"原始狂怒 · 撕心忠诚","hookMoment":"A ferocious arena champion trying to keep a doomed brother sane","zhHookMoment":"最暴烈的角斗士冠军试图在疯癫边缘拉住注定沉沦的兄弟"},"death-guard":{"pitch":"Patient, weirdly serene plague-marines aboard a living, groaning ship — slow inevitability distilled into eerie art.","zhPitch":"乘着会呼吸哀鸣的活体战舰缓缓前行的瘟疫战士——诡谲又奇异安详的宿命感。","feelsLike":"Maritime ghost ship meets gothic decay","zhFeelsLike":"海上幽灵船 × 哥特衰败美学","tone":"Hypnotic dread · Strange grace","zhTone":"催眠寒意 · 异样优雅","hookMoment":"An unhurried veteran counting every drop of rain before a quiet ambush","zhHookMoment":"不疾不徐的老兵细数雨滴，在静谧腐雾中拉开突袭序幕"},"thousand-sons":{"pitch":"Scholarly sorcerer-kings who tried to outthink fate itself — Egyptian-inspired tragics chasing forbidden knowledge.","zhPitch":"企图以智慧逆转命运的学者巫王——追逐禁忌真理的埃及风悲剧军团。","feelsLike":"Arcane tragedy inside shattered glass pyramids","zhFeelsLike":"碎裂水晶金字塔中的奥术悲剧","tone":"Mystic awe · Hubris","zhTone":"神秘宏大 · 傲慢宿命","hookMoment":"When the wisest minds in the room make the one gamble they can’t undo","zhHookMoment":"银河中最聪慧的大脑押下了一生无法回头的致命赌注"},"emperors-children":{"pitch":"Duellists, painters, and obsessive perfectionists drifting from gleaming artistry into dizzying, sensory madness.","zhPitch":"极致的剑术家与完美主义者——从耀眼艺术品一步步滑入眩目癫狂。","feelsLike":"Amadeus spiraling into dark operatic horror","zhFeelsLike":"《莫扎特传》坠入暗黑歌剧恐怖","tone":"Velvet decadence · Sharp hubris","zhTone":"丝绒颓靡 · 锋利狂妄","hookMoment":"A symphony hall where applause literally changes everyone inside","zhHookMoment":"一座掌声足以彻底扭曲所有听众灵魂的宏伟音乐厅"},"fabius-bile":{"pitch":"A razor-witted atheist mad scientist strolling through hell itself — refusing to believe in gods even while daemons stare at him.","zhPitch":"漫步于地狱之中却嗤笑神明的毒舌疯狂科学家——哪怕恶魔就在眼前也绝不低头。","feelsLike":"Frankenstein meets Hannibal Lecter in space","zhFeelsLike":"太空版《弗兰肯斯坦》× 汉尼拔","tone":"Wry genius · Cosmic arrogance","zhTone":"冷嘲鬼才 · 狂傲科学","hookMoment":"A surgical warlord calmly debating theology with literal horrors from beyond reality","zhHookMoment":"手握手术刀的狂人冷静地与来自现实之外的恐怖生物辩论神学"},"alpha-legion":{"pitch":"Spies inside spies running lies inside lies — even they might not remember which side they’re really playing for.","zhPitch":"谍中谍、局中局的千面特工军团——甚至他们自己都未必记得究竟效忠哪一方。","feelsLike":"Tinker Tailor Soldier Spy with power armor","zhFeelsLike":"《锅匠，裁缝，士兵，间谍》战锤版","tone":"Mind games · Paranoia","zhTone":"烧脑博弈 · 疑云重重","hookMoment":"Every ally holds a secret dagger — and every secret has two contradictory answers","zhHookMoment":"每个盟友袖中都藏着利刃，每个秘密都有两个截然相反的答案"},"word-bearers":{"pitch":"Golden-tongued fanatics who asked one forbidden question about the universe — and lit the match that changed everything.","zhPitch":"向宇宙提出禁忌追问的狂热布道者——亲手划燃了改写银河命运的那根火柴。","feelsLike":"Dark theology turning gentle seekers into zealots","zhFeelsLike":"黑暗神学如何将追寻者锻造成狂信徒","tone":"Haunting faith · Forbidden myth","zhTone":"幽深信仰 · 禁忌神话","hookMoment":"A humiliated legion climbing back from ruin with a terrible new certainty","zhHookMoment":"遭逢奇耻大辱的军团带着令银河战栗的新信仰从废墟站起"},"red-corsairs":{"pitch":"Cutthroat space-pirate renegades running a roaring empire of smugglers, mutineers, and stolen warships inside a cosmic storm.","zhPitch":"盘踞于宇宙风暴中的星际海盗霸主——走私犯、叛军与掠夺舰队的嚣张王国。","feelsLike":"Pirates of the Caribbean meets sci-fi cartel drama","zhFeelsLike":"加勒比海盗 × 科幻枭雄争霸","tone":"Swaggering intrigue · Pirate grit","zhTone":"嚣张权谋 · 海盗狠辣","hookMoment":"A charismatic tyrant juggling five backstabbing warlords at the same dinner table","zhHookMoment":"魅力十足的暴君在同一张宴桌上制衡五名各怀鬼胎的军阀"},"astra-militarum":{"pitch":"Zero superpowers. Just muddy boots, flashlights, dark jokes, and stubborn courage staring down literal monsters.","zhPitch":"没有超能力，只有泥泞军靴、激光手电与黑色幽默——以凡人之躯直面真正怪物。","feelsLike":"Band of Brothers meets Blackadder in trenches","zhFeelsLike":"《兄弟连》× 《黑爵士》战壕版","tone":"Human heart · Muddy heroism","zhTone":"凡人温度 · 泥泞英雄","hookMoment":"Ordinary soldiers sharing a joke seconds before the impossible charge begins","zhHookMoment":"凡人士兵在不可能的冲锋开始前一秒仍在彼此打趣"},"inquisition":{"pitch":"Rain-soaked noir detectives licensed to crack open alien conspiracies, corrupt nobles, and forbidden relics in neon-lit hives.","zhPitch":"雨夜冷硬派调查官，持帝国最高特权撬开异形阴谋、腐败贵族与禁忌圣物黑幕。","feelsLike":"Blade Runner meets Sherlock Holmes in gothic cities","zhFeelsLike":"《银翼杀手》× 福尔摩斯哥特版","tone":"Noir tension · Slow corruption","zhTone":"黑色悬疑 · 黑暗侵蚀","hookMoment":"One sharp investigator pulling a tiny thread that unravels an entire planet","zhHookMoment":"一名敏锐的调查官拽出细微线索，竟扯动整颗星球的惊天阴谋"},"adeptus-mechanicus":{"pitch":"Crimson-robed cyber-monks who pray to starships, worship ancient code, and march building-sized war-gods to battle.","zhPitch":"向星舰祈祷、将古老代码奉为圣典的红袍机械修士——驾驭摩天巨神兵出征。","feelsLike":"Dune ritualism meets colossal steampunk mecha","zhFeelsLike":"《沙丘》式宗教仪式 × 巨神兵机甲","tone":"Eerie wonder · Titan scale","zhTone":"诡秘奇观 · 巨神尺度","hookMoment":"A massive walking cathedral sounding a war-horn that shakes an entire city","zhHookMoment":"会行走的钢铁大教堂拉响号角，整座巢都为之震颤"},"adepta-sororitas":{"pitch":"Pipe-organ war hymns, stained glass, flamethrowers, and iron faith — warrior-nuns who refuse to blink when hell opens.","zhPitch":"管风琴战歌、彩绘玻璃、喷火器与钢铁信仰——地狱裂开也绝不眨眼的战斗修女。","feelsLike":"Joan of Arc wielding heavy armor and holy fire","zhFeelsLike":"圣女贞德身披重甲挥舞圣焰","tone":"Blazing conviction · Gothic awe","zhTone":"炽热信念 · 哥特震撼","hookMoment":"Outnumbered sisters singing a war hymn straight into the teeth of an ambush","zhHookMoment":"寡不敌众的修女们唱响战歌，迎着伏击炮火一步不退"},"custodes-terra":{"pitch":"Golden philosopher-demigods guarding the crumbling palace of Earth — trapped amidst rotting bureaucracy and whispered coups.","zhPitch":"守卫泰拉腐朽皇宫的黄金半神哲学家——身陷官僚泥沼与宫廷政变暗流。","feelsLike":"Game of Thrones inside a planet-sized golden fortress","zhFeelsLike":"星球级黄金堡垒里的《权力的游戏》","tone":"Political thriller · Golden dread","zhTone":"政治惊悚 · 黄金压迫","hookMoment":"When the skies above Earth tear open and ancient laws shatter overnight","zhHookMoment":"当地球上空撕裂、延续万年的铁律在一夜之间土崩瓦解"},"grey-knights":{"pitch":"Silver-armored psychic daemon-hunters whose very existence is a lethal secret — sent only when reality itself starts screaming.","zhPitch":"存在本身便是绝密的白银灵能恶魔猎人——唯有现实本身开始尖叫时才会降临。","feelsLike":"Supernatural black-ops exorcists in terminator plate","zhFeelsLike":"终结者重甲版超自然驱魔特种队","tone":"Secret horror · Grim sacrifice","zhTone":"机密惊悚 · 悲壮牺牲","hookMoment":"One rare veteran questioning the brutal secrecy required to win","zhHookMoment":"一名罕见的老兵开始质疑胜利背后那令人窒息的冷酷保密"},"deathwatch":{"pitch":"A black-armored special-forces squad formed from rival Space Marine chapters — forced to trust each other to hunt impossible aliens.","zhPitch":"由彼此敌视的战团精锐拼凑而成的黑甲特种小队——被迫背靠背猎杀最诡异的异形。","feelsLike":"Alien meets Inglourious Basterds in deep space","zhFeelsLike":"《异形》× 《无耻混蛋》深空小队","tone":"Squad friction · Alien dread","zhTone":"小队摩擦 · 异形压迫","hookMoment":"Loud rivals arguing mid-mission right before discovering what hides in the dark","zhHookMoment":"傲慢宿敌在任务途中争执不断，转眼却撞见黑暗里的真正恐怖"},"imperial-knights":{"pitch":"Feudal aristocratic houses duelling for thrones while piloting 40-foot armored mecha titans through misty gothic courts.","zhPitch":"一边在哥特宫廷内明争暗斗，一边驾驶十余米高骑士机甲决斗的封建贵族家族。","feelsLike":"Succession meets Pacific Rim with assassins on the roof","zhFeelsLike":"《继承之战》× 《环太平洋》加屋顶刺客","tone":"Spycraft · Towering duels","zhTone":"谍战权谋 · 巨甲决斗","hookMoment":"A royal tournament where half the nobles are secretly hunting an assassin","zhHookMoment":"一场盛大皇家比武中，半数贵族都在暗中搜捕潜伏的刺客"},"necrons":{"pitch":"Immortal metallic space-pharaohs who already conquered death — and now spend millennia ruining each other’s museums out of pure pettiness.","zhPitch":"早已战胜死亡的金属星际法老——如今却花上几千年互相拆台收藏馆，荒诞又沧桑。","feelsLike":"Grumpy Old Men meets ancient Egyptian sci-fi","zhFeelsLike":"《欢喜冤家》× 远古埃及科幻","tone":"Dry comedy · Hollow tragedy","zhTone":"冷面幽默 · 失魂悲剧","hookMoment":"Two ancient rivals turning a planet into a centuries-long prank war","zhHookMoment":"两位远古宿敌把一整颗星球变成了跨越数百年的恶作剧战场"},"orks":{"pitch":"Cockney football-hooligan fungal giants who think guns work better if you paint them red — pure joyful mayhem in a bleak universe.","zhPitch":"坚信刷成红漆就跑得更快的狂暴绿皮乐子人——绝望银河中最纯粹的爆笑混乱。","feelsLike":"Mad Max Fury Road narrated by hilarious hooligans","zhFeelsLike":"一群爆笑狂徒主演的《疯狂的麦克斯》","tone":"Loud laughs · Pure adrenaline","zhTone":"爆笑嗨爽 · 极致肾上腺素","hookMoment":"A rookie warboss looting a rival fortress simply because it looks dead shiny","zhHookMoment":"新晋兽人老大突袭敌方要塞，理由仅仅是“那东西看起来贼亮堂”"},"tyranids":{"pitch":"An unknowable galactic locust swarm that blots out the stars, eats oceans, and turns courage into pure survival horror.","zhPitch":"遮蔽星辰、吞干海洋的未知蝗虫星海巨潮——将一切勇气压榨为纯粹求生恐惧。","feelsLike":"Starship Troopers turning into cosmic dread","zhFeelsLike":"《星河战队》直转宇宙级窒息恐怖","tone":"Relentless horror · Last stand","zhTone":"无休压迫 · 末日死守","hookMoment":"A sky suddenly going silent — and realizing the shadows are moving toward you","zhHookMoment":"整片天空骤然寂静——而阴影正朝你席卷而来"},"aeldari":{"pitch":"Dying star-elf monks riding planet-sized ships, weaving fragile futures through haunted poetry and lightning elegance.","zhPitch":"乘着星球级方舟舰的没落星灵苦修者——在幽邃诗意与雷电优雅间编织脆弱未来。","feelsLike":"Tolkien elves exiled aboard fragile glass starships","zhFeelsLike":"托尔金精灵流亡于脆弱玻璃方舟","tone":"Bittersweet grace · Psychic mystery","zhTone":"哀婉优雅 · 灵能迷雾","hookMoment":"One ordinary sculptor pulled onto a path where every emotion becomes a weapon","zhHookMoment":"一名普通雕塑家踏上战士之路，连每一次情绪都要化作利刃"},"ynnari":{"pitch":"A daring splinter faction trying to cheat an ancient cosmic curse by waking a whispering god of death.","zhPitch":"企图唤醒死神低语、与古老宇宙诅咒对赌的大胆分裂派系。","feelsLike":"Heist-scale mythology inside a collapsing galaxy","zhFeelsLike":"崩塌银河里的神话级豪赌","tone":"Desperate hope · Ancient stakes","zhTone":"孤注一掷 · 古老豪赌","hookMoment":"Former enemies forming an uneasy truce around a single fragile relic","zhHookMoment":"昔日死敌围绕一件脆弱圣物勉强结成如履薄冰的同盟"},"drukhari":{"pitch":"Backstabbing dark-elf aristocrats living inside a knife-spired twilight city where every smile hides three poison vials.","zhPitch":"盘踞在利刃高塔暮色魔都中的暗灵族贵族——每一个微笑背后都藏着三瓶毒药。","feelsLike":"Wicked palace heist in a neon nightmare city","zhFeelsLike":"霓虹噩梦魔都中的极致黑吃黑","tone":"Wicked wit · Razor intrigue","zhTone":"邪魅毒舌 · 刀尖权谋","hookMoment":"A lethal street duel turning into an empire-shaking double-cross","zhHookMoment":"一场致命街头决斗转瞬间演变为震动魔都的连环背刺"},"tau-empire":{"pitch":"Optimistic young sci-fi idealists in sleek railgun mecha — suddenly realizing the rest of the galaxy runs on nightmares.","zhPitch":"驾驭流线型磁轨机甲的年轻理想主义者——骤然惊觉整片银河都运转在噩梦之上。","feelsLike":"Gundam diplomacy colliding with grimdark reality","zhFeelsLike":"《高达》式理想外交撞上残酷黑暗现实","tone":"Smart tension · Culture clash","zhTone":"烧脑张力 · 文明碰撞","hookMoment":"A sharp council racing to understand an enemy whose logic breaks every manual","zhHookMoment":"锐利的议会团队争分夺秒解读一个违背全部兵法的诡异强敌"},"genestealer-cults":{"pitch":"Hard-scrabble factory workers secretly building a revolutionary uprising — unaware of the haunting truth guiding their prayers.","zhPitch":"在黑暗厂矿中秘密酝酿起义的底层工人——全然不知指引祈祷的究竟是什么真相。","feelsLike":"Class-war thriller crashing into body-horror dread","zhFeelsLike":"阶级起义惊悚 × 异形体骇","tone":"Empathetic suspense · Eerie reveal","zhTone":"共情悬疑 · 寒意揭秘","hookMoment":"A desperate sister dreaming of stars while rebellion ignites beneath the forge","zhHookMoment":"绝望的少女仰望星空，而熔炉地底的革命火种悄然点燃"},"leagues-of-votann":{"pitch":"Stubborn, contract-minded space dwarves mining volatile core worlds beside sarcastic sentient robot kin.","zhPitch":"讲究契约、性格倔强的深空矮人——与毒舌智能铁人同伴一起开采狂暴星核。","feelsLike":"Deep Rock Galactic meets rugged frontier sci-fi","zhFeelsLike":"《深岩银河》× 硬核边疆科幻","tone":"Stubborn grit · Frontier craft","zhTone":"硬朗实在 · 边疆传奇","hookMoment":"An expedition crew risking everything over a lucrative salvage inside a dying void","zhHookMoment":"一支远征矿队为了一单高危打捞驶入垂死星渊"}},"vibes":{"xenos":{"pitch":"Rain-slicked hive cities, hidden cults, and morally gray detectives peeling back conspiracies layer by layer.","zhPitch":"雨夜巢都、秘密邪教与亦正亦邪的调查官，层层剥开惊天阴谋。","feelsLike":"Blade Runner × True Detective","zhFeelsLike":"《银翼杀手》×《真探》","tone":"Noir mystery · Slow burn","zhTone":"黑色悬疑 · 慢热入魂","hookMoment":"A routine hunt for one relic spiraling across worlds","zhHookMoment":"一次例行圣物追猎竟牵扯出横跨数个星球的风暴"},"first-and-only":{"pitch":"Pure siege electricity — chainswords roaring on crumbling walls while defenders refuse to take a single step backward.","zhPitch":"燃到极点的围城史诗——崩塌城墙上链锯剑轰鸣，守军寸步不退。","feelsLike":"300 × Saving Private Ryan","zhFeelsLike":"《斯巴达300》×《拯救大兵瑞恩》","tone":"High-impact · Heroic grit","zhTone":"高燃震撼 · 铁血群像","hookMoment":"Seconds before an ocean of enemies hits the final gate","zhHookMoment":"如海敌潮撞上最后城门前的那一秒寂静"},"for-the-emperor":{"pitch":"A charming coward desperate to survive keeps accidentally stumbling into the biggest heroic victories in the galaxy.","zhPitch":"一心只想保命摸鱼的迷人胆小鬼，偏偏阴差阳错屡立银河级不世奇功。","feelsLike":"Blackadder × Catch-22 in space","zhFeelsLike":"《黑爵士》×《第22条军规》","tone":"Sharp satire · Breezy fun","zhTone":"辛辣讽刺 · 轻松上头","hookMoment":"Volunteering for the safest posting — and discovering what lives underneath","zhHookMoment":"主动挑了个最安全的后方岗位，结果挖开了地底大雷"},"infinite-and-divine":{"pitch":"Two petty, immortal alien aristocrats turning ten thousand years of history into the funniest rivalry in sci-fi.","zhPitch":"两位小气又永恒的异形贵族，硬是把一万年历史打成了科幻史上最爆笑的宿敌冤家。","feelsLike":"Museum heist × Ancient cosmic comedy","zhFeelsLike":"博物馆窃宝 × 远古宇宙喜剧","tone":"Witty · Oddly poignant","zhTone":"机智幽默 · 余韵悠长","hookMoment":"Arguing over a stolen artifact while civilizations rise and crumble outside","zhHookMoment":"为了一件失窃藏品拌嘴百年，窗外文明起落如尘"},"soul-hunter":{"pitch":"Ride shotgun with razor-tongued outlaws on the losing side of a dark universe — villains you accidentally root for.","zhPitch":"跟着黑暗宇宙中注定败北的毒舌亡徒同行——不知不觉竟替反派揪起心来。","feelsLike":"The Sopranos × Rogue pirate thriller","zhFeelsLike":"《黑道家族》× 亡命海盗惊悚","tone":"Dark wit · Reluctant brotherhood","zhTone":"毒舌冷幽默 · 残缺情谊","hookMoment":"Broken squadmates trading insults before pulling off an impossible raid","zhHookMoment":"残兵小队在出发干一票不可能的突袭前互损斗嘴"},"horus-rising":{"pitch":"Fast-moving outcasts and soaring empires at the height of myth — where wit, poetry, and rebellion ride shoulder to shoulder.","zhPitch":"极速驰骋的流亡者与如日中天的黄金帝国——机锋、诗意与反叛并肩同行。","feelsLike":"Epic myth × Lightning-fast warfare","zhFeelsLike":"宏大神话 × 闪电奇袭","tone":"Sweeping · Electric pacing","zhTone":"大气磅礴 · 节奏凌厉","hookMoment":"Refusing to pick a side until the truth hits like a thunderclap","zhHookMoment":"冷眼拒不站队，直到真相如惊雷劈开苍穹"}},"overview":{"pitch":"Start with 3 unstoppable crowd-pleasers that unlock the whole galaxy — one universe-shattering war, one mythic prequel, and one hilarious alien feud.","zhPitch":"只需 3 本零门槛神作即可瞬间打通战锤全宇宙——一场撕裂银河的大战、一段神话起源、外加一场爆笑万年冤家。"}};

    function getFactionArtInfo(fid) {
      const m = START_FACTION_ART[fid] || { key: 'space-marine-siege', tint: '#3b82f6' };
      const key = SCENE_ART_DATA[m.key] ? m.key : 'space-marine-siege';
      return { key, src: SCENE_ART_DATA[key] || '', tint: m.tint };
    }

    function getVibeArtInfo(vid) {
      const m = START_VIBE_ART[vid] || { key: 'heresy-siege', tint: '#3b82f6' };
      const key = SCENE_ART_DATA[m.key] ? m.key : 'heresy-siege';
      return { key, src: SCENE_ART_DATA[key] || '', tint: m.tint };
    }

    function syncStartUrl(replace) {
      const sp = new URLSearchParams();
      const isDefault = state.startGoal === 'first' && state.startMode === 'faction' && state.startPick === 'black-templars' && !state.startIncludeLineage;
      if (!isDefault) {
        sp.set('view', 'start');
        if (state.startGoal !== 'first') sp.set('goal', state.startGoal);
        if (state.startMode !== 'faction') sp.set('mode', state.startMode);
        if (state.startPick && !(state.startMode === 'faction' && state.startPick === 'black-templars')) sp.set('pick', state.startPick);
        if (state.startIncludeLineage) sp.set('lineage', '1');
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

    function getStartRecommendations() {
      const goal = state.startGoal || 'first';
      const mode = state.startMode === 'vibe' ? 'vibe' : 'faction';
      const includeLin = Boolean(state.startIncludeLineage) || goal === '30k';

      if (goal === 'overview') {
        const picks = ['fall-of-cadia', 'horus-rising', 'infinite-and-divine'].map(id => BOOK_MAP[id]).filter(Boolean);
        return { primary: picks[0] || null, next: picks.slice(1), fg: null, parentFg: null, isOverview: true };
      }

      if (mode === 'vibe') {
        const vibeObj = STARTER_VIBES.find(v => v.id === state.startPick) || STARTER_VIBES[0];
        const vc = START_VIBE_COPY[vibeObj.id] || {};
        const primaryId = (goal === '30k' && vibeObj.id === 'horus-rising') ? 'horus-rising' : (vc.overrideStart || vibeObj.id);
        const primary = BOOK_MAP[primaryId] || BOOK_MAP[vibeObj.id];
        const nextEdges = primary ? (ADJ_OUT[primary.id] || []).filter(e => BOOK_MAP[e.to]).map(e => BOOK_MAP[e.to]) : [];
        return { primary, next: nextEdges.slice(0, 2), fg: null, parentFg: null, vibeObj, isOverview: false };
      }

      const fg = FACTION_GUIDE_MAP[state.startPick] || FACTION_GUIDE_MAP['black-templars'] || FACTION_GUIDES[0];
      const parentFg = fg.parentLineage ? FACTION_GUIDE_MAP[fg.parentLineage] : null;
      const pool = getFactionGuideBooks(fg, { includeLineage: includeLin });

      let ranked = pool.slice();
      if (goal === 'first') {
        ranked.sort((a, b) => {
          const sa = (a.id === fg.startId ? -100 : 0) + (a.entryPoint ? -20 : 0) + ((a.loreRole || []).includes('standalone') ? -5 : 0);
          const sb = (b.id === fg.startId ? -100 : 0) + (b.entryPoint ? -20 : 0) + ((b.loreRole || []).includes('standalone') ? -5 : 0);
          return sa - sb || a.order - b.order;
        });
      } else if (goal === 'm42') {
        ranked = pool.filter(b => b.era === 'era6' || b.era === 'era7' || (b.loreRole || []).includes('core'));
        if (!ranked.length) ranked = pool.slice();
        ranked.sort((a, b) => {
          const sa = ((a.era === 'era6' || a.era === 'era7') ? -30 : 0) + ((a.loreRole || []).includes('core') ? -20 : 0) + (a.id === fg.startId ? -10 : 0);
          const sb = ((b.era === 'era6' || b.era === 'era7') ? -30 : 0) + ((b.loreRole || []).includes('core') ? -20 : 0) + (b.id === fg.startId ? -10 : 0);
          return sa - sb || a.order - b.order;
        });
      } else if (goal === '30k') {
        const early = pool.filter(b => b.era === 'era1' || b.era === 'era2' || b.era === 'era3');
        ranked = early.length ? early : pool.slice();
        ranked.sort((a, b) => ((b.loreRole || []).includes('core') ? 1 : 0) - ((a.loreRole || []).includes('core') ? 1 : 0) || a.order - b.order);
      }

      const primary = ranked[0] || BOOK_MAP[fg.startId];
      const next = ranked.filter(b => !primary || b.id !== primary.id).slice(0, 2);
      return { primary, next, fg, parentFg, isOverview: false };
    }

    const START_SAFE_BLURBS = {
      'betrayer': ['Two volatile legions ride shoulder-to-shoulder into Ultramar — testing loyalty, rage, and brotherhood at the breaking point.', '两支暴烈的军团并肩杀入极限星域，忠诚、怒火与手足情谊在临界点上激烈碰撞。'],
      'lords-of-silence': ['Aboard a slow, living plague cruiser after a galaxy-changing war, a weary warband chooses its next target.', '在改写银河的大战余波中，一支疲惫的瘟疫战团乘着活体战舰缓缓锁定下一个猎物。'],
      'thousand-sons': ['Brilliant scholar-warriors chase forbidden psychic knowledge — unaware of how high the cost will be.', '博学的灵能学者战士追寻禁忌真理，浑然不知代价远超想象。'],
      'fulgrim': ['Obsessive artists and swordmasters push perfection further than any human mind can safely hold.', '痴迷完美的艺术与剑术大师们不断超越界限，逐渐滑向失控的漩涡。'],
      'lion-son-of-forest': ['An ancient knight wakes alone in a darkened galaxy and begins gathering scattered brothers.', '一位古老骑士在黑暗裂隙中独自苏醒，开始召集失散的昔日兄弟。'],
      'helsreach': ['A grim chaplain is ordered to hold a sprawling hive city beside ordinary mortal defenders against overwhelming odds.', '冷峻的牧师奉命与凡人士兵并肩死守巨型巢都，直面如海般的绿皮狂潮。'],
      'wrath-of-iron': ['Cold, cybernetic warriors arrive to break a corrupted hive world — calculating victory without mercy.', '冰冷的机械改造战士降临腐化巢都，以毫无怜悯的算学换取胜利。'],
      'talon-of-horus': ['Broken veterans drifting inside the Eye of Terror search for a purpose worth swearing a new oath to.', '流亡恐惧之眼的败军残部在废墟间寻找值得再次立誓的全新旗帜。'],
      'storm-of-iron': ['An industrial siege company arrives at an unbreakable fortress world ready to grind its walls to dust.', '冷血攻城连队逼近坚不可摧的要塞世界，誓要将其城墙一寸寸碾成灰烬。'],
      'huron-blackheart-maelstrom': ['A scarred pirate tyrant balances treacherous lieutenants and rival raids inside a raging warp storm.', '盘踞于亚空间风暴中的海盗暴君周旋于各怀鬼胎的副官与敌对劫掠者之间。'],
      'first-and-only': ['A tough commissar leads a tight-knit regiment of ordinary soldiers into ruthless trench warfare.', '硬派政委率领一群命运相连的凡人士兵踏入残酷星际堑壕战场。'],
      'emperors-gift': ['A secretive daemon-hunter stands on the razor line between terrifying victory and harsh Imperial secrecy.', '神秘的恶魔猎人站在惊险胜利与冷酷保密铁律之间的刀刃上。'],
      'path-of-the-renegade': ['Inside a lethal twilight metropolis, an ambitious outcast sets a dangerous palace intrigue in motion.', '在危机四伏的暮色魔都中，一名野心勃勃的流亡者掀开了致命的宫廷暗局。']
    };

    function getFactionMonogram(fg) {
      const words = fg.name.replace(/['’/]/g, ' ').trim().split(/\s+/).filter(Boolean);
      if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
      return fg.name.slice(0, 2).toUpperCase();
    }

    function renderStartFactionGrid(container) {
      if (!container) return;
      const zh = isZh();
      const q = (state.startSearch || '').trim().toLowerCase();
      const shownFactions = FACTION_GUIDES.filter(f => {
        if (q) return [f.name, f.zhName, f.vibe, f.zhVibe, f.id, f.lineageLabel || ''].join(' ').toLowerCase().includes(q);
        return f.category === state.startCat;
      });
      container.innerHTML = shownFactions.map(f => {
        const cnt = getFactionGuideBooks(f, { includeLineage: false }).length;
        const act = state.startPick === f.id;
        const artInfo = getFactionArtInfo(f.id);
        const badgeLabel = zh
          ? (f.zhVibe || f.vibe).split(/[与·/]/)[0].trim().slice(0, 8)
          : f.vibe.split(/\s*[&·/,]\s*/)[0].trim().split(/\s+/).slice(0, 2).join(' ');
        return `
          <button type="button" data-start-pick-faction="${escapeHtml(f.id)}" aria-pressed="${act}" style="--fc: ${f.color || 'var(--primary)'};" class="start-visual-card${act ? ' is-active' : ''}">
            <div class="start-visual-media">
              ${artInfo.src ? `<img src="${artInfo.src}" alt="" loading="lazy" />` : ''}
              <div class="start-visual-tint" style="background: ${artInfo.tint};"></div>
              <div class="start-visual-scrim"></div>
              <span class="start-monogram" aria-hidden="true">${escapeHtml(getFactionMonogram(f))}</span>
              <span class="start-visual-count">${cnt} ${ui('books', '部')}</span>
              <span class="start-visual-emblem">
                <span class="w-2 h-2 rounded-full shrink-0" style="background: ${f.color || 'var(--primary)'}; box-shadow: 0 0 6px ${f.color || 'var(--primary)'};"></span>
                <span>${escapeHtml(badgeLabel)}</span>
              </span>
            </div>
            <div class="p-2.5 flex flex-col gap-0.5 flex-1">
              <span class="text-xs sm:text-[13px] font-bold text-[var(--foreground)] leading-tight truncate">${escapeHtml(zh ? (f.zhName || f.name) : f.name)}</span>
              <span class="text-[11px] text-[var(--muted-foreground)] leading-snug line-clamp-1">${escapeHtml(zh ? (f.zhVibe || f.vibe) : f.vibe)}</span>
              ${f.parentLineage ? `<span class="text-[10px] font-medium truncate mt-auto pt-0.5" style="color: var(--warning);">↳ ${escapeHtml(zh ? (f.zhLineageLabel || f.lineageLabel) : f.lineageLabel)}</span>` : ''}
            </div>
          </button>
        `;
      }).join('') || `<div class="col-span-full py-6 text-center text-xs text-[var(--muted-foreground)]">${ui('No matching factions found.', '未找到匹配阵营。')}</div>`;

      container.querySelectorAll('[data-start-pick-faction]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.startPick = btn.dataset.startPickFaction;
          state.startIncludeLineage = false;
          syncStartUrl(true);
          renderStartHome();
        });
      });
    }

    function renderStartHome() {
      const root = document.getElementById('view-start');
      if (!root) return;
      const zh = isZh();
      const mode = state.startMode === 'vibe' ? 'vibe' : 'faction';
      const goal = state.startGoal || 'first';
      const rec = getStartRecommendations();
      const fg = rec.fg;
      const parentFg = rec.parentFg;

      const goalsHtml = START_GOALS.map(g => `
        <button type="button" data-start-goal="${g.id}" aria-pressed="${goal === g.id}" style="--goal-accent: ${g.accent};" class="start-goal-card${goal === g.id ? ' is-active' : ''}">
          <div class="flex items-center justify-between gap-2 w-full">
            <span class="start-goal-icon" style="background: color-mix(in srgb, ${g.accent} 18%, transparent); color: ${g.accent}; border: 1px solid color-mix(in srgb, ${g.accent} 34%, transparent);">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none">${g.icon}</svg>
            </span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide" style="background: color-mix(in srgb, ${g.accent} 14%, transparent); color: ${g.accent};">${escapeHtml(zh ? g.zhTag : g.tag)}</span>
          </div>
          <div class="space-y-0.5">
            <div class="text-sm font-bold text-[var(--foreground)] leading-tight">${escapeHtml(zh ? g.zhLabel : g.label)}</div>
            <div class="text-[11px] font-semibold" style="color: ${g.accent};">${escapeHtml(zh ? g.zhSub : g.sub)}</div>
          </div>
          <p class="text-xs text-[var(--muted-foreground)] leading-snug">${escapeHtml(zh ? g.zhDesc : g.desc)}</p>
        </button>
      `).join('');

      let pickerBodyHtml = '';
      if (mode === 'faction') {
        const q = (state.startSearch || '').trim().toLowerCase();
        const catTabsHtml = START_CATEGORIES.map(c => {
          const cnt = FACTION_GUIDES.filter(f => f.category === c.id).length;
          const act = !q && state.startCat === c.id;
          return `
            <button type="button" role="tab" aria-selected="${act}" data-start-cat="${c.id}" class="ui-seg-btn shrink-0 px-3 text-xs ${act ? 'is-active' : ''}">
              <span>${escapeHtml(zh ? c.zhLabel : c.label)}</span>
              <span class="ml-1.5 font-mono text-[11px] tabular-nums opacity-75">${cnt}</span>
            </button>
          `;
        }).join('');

        pickerBodyHtml = `
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
            <div class="shifts-filter-strip" role="tablist" aria-label="${ui('Faction groups', '阵营分类')}">
              <div id="start-cat-tabs" class="ui-seg-group shrink-0">${catTabsHtml}</div>
            </div>
            <input id="start-faction-search" type="search" value="${escapeHtml(state.startSearch || '')}" placeholder="${escapeHtml(ui('Search 41 factions…', '搜索 41 个阵营…'))}"
              class="w-full md:w-52 px-3 py-1.5 rounded-lg text-xs bg-[var(--content)] text-[var(--foreground)] placeholder:text-[var(--placeholder)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]" />
          </div>
          <div id="start-faction-grid" class="grid grid-cols-2 sm:grid-cols-3 gap-2.5"></div>
        `;
      } else {
        pickerBodyHtml = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${STARTER_VIBES.map(v => {
              const vc = START_VIBE_COPY[v.id] || {};
              const act = state.startPick === v.id;
              const artInfo = getVibeArtInfo(v.id);
              const vh = (START_HOOKS.vibes && START_HOOKS.vibes[v.id]) || {};
              return `
                <button type="button" data-start-pick-vibe="${escapeHtml(v.id)}" aria-pressed="${act}" style="--fc: ${v.color};" class="start-visual-card${act ? ' is-active' : ''}">
                  <div class="start-visual-media">
                    ${artInfo.src ? `<img src="${artInfo.src}" alt="" loading="lazy" />` : ''}
                    <div class="start-visual-tint" style="background: ${artInfo.tint};"></div>
                    <div class="start-visual-scrim"></div>
                    <span class="start-visual-emblem">
                      <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${v.color}; box-shadow: 0 0 8px ${v.color};"></span>
                      <span>${escapeHtml(zh ? (vh.zhFeelsLike || v.vibe) : (vh.feelsLike || v.vibe))}</span>
                    </span>
                  </div>
                  <div class="p-3 space-y-1">
                    <span class="block text-sm font-bold text-[var(--foreground)] leading-snug">${escapeHtml(zh ? (vc.zhLabel || v.vibe) : (vc.label || v.vibe))}</span>
                    <span class="block text-xs text-[var(--muted-foreground)] leading-snug">${escapeHtml(zh ? (vh.zhPitch || v.hook) : (vh.pitch || v.hook))}</span>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        `;
      }

      const primary = rec.primary;
      const hook = rec.isOverview
        ? {
            pitch: START_HOOKS.overview.pitch,
            zhPitch: START_HOOKS.overview.zhPitch,
            feelsLike: '3-book crash course into the entire universe',
            zhFeelsLike: '3 本破局神作速通战锤全宇宙',
            tone: 'Apocalypse · Myth · Comedy',
            zhTone: '末日大战 · 神话起源 · 爆笑冤家',
            hookMoment: 'From Cadia to ancient Necron rivalries — zero prior lore required',
            zhHookMoment: '从卡迪亚到远古死灵宿怨——全程零前置门槛'
          }
        : (fg
          ? (START_HOOKS.factions[fg.id] || {
              pitch: fg.tagline || fg.overview,
              zhPitch: fg.zhTagline || fg.zhOverview,
              feelsLike: fg.vibe,
              zhFeelsLike: fg.zhVibe || fg.vibe,
              tone: fg.vibe,
              zhTone: fg.zhVibe || fg.vibe,
              hookMoment: primary ? primary.loreSignificance : '',
              zhHookMoment: primary ? tBookField(primary, 'loreSignificance') : ''
            })
          : ((rec.vibeObj && START_HOOKS.vibes[rec.vibeObj.id]) || {}));

      const safeBlurb = primary && START_SAFE_BLURBS[primary.id]
        ? (zh ? START_SAFE_BLURBS[primary.id][1] : START_SAFE_BLURBS[primary.id][0])
        : (primary ? tBookField(primary, 'synopsis') : '');

      const posterArt = rec.isOverview
        ? { src: SCENE_ART_DATA['heresy-siege'] || '', tint: '#f59e0b' }
        : (fg ? getFactionArtInfo(fg.id) : (rec.vibeObj ? getVibeArtInfo(rec.vibeObj.id) : getSceneArt(primary)));
      const accentColor = fg ? (fg.color || 'var(--primary)') : (rec.vibeObj ? rec.vibeObj.color : 'var(--warning)');

      const lineageChipHtml = fg && (fg.parentLineage || fg.lineageLabel) ? `
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="start-lineage-chip">↳ ${escapeHtml(zh ? (fg.zhLineageLabel || fg.lineageLabel) : fg.lineageLabel)}</span>
          ${parentFg ? `
            <button type="button" id="start-toggle-lineage-btn" aria-pressed="${Boolean(state.startIncludeLineage || goal === '30k')}" class="px-2 py-0.5 rounded-full text-[10.5px] font-semibold cursor-pointer border transition-colors ${(state.startIncludeLineage || goal === '30k') ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--content)] text-[var(--muted-foreground)] border-[var(--card-border)] hover:text-[var(--foreground)]'}">
              ${(state.startIncludeLineage || goal === '30k')
                ? ui(`✓ +30K ${parentFg.name}`, `✓ 含 30K ${parentFg.zhName || parentFg.name}`)
                : ui(`+ 30K ${parentFg.name}`, `+ 30K ${parentFg.zhName || parentFg.name}`)}
            </button>
          ` : ''}
        </div>
      ` : '';

      const recCardHtml = primary ? `
        <div id="start-step3-card" class="start-rec-card space-y-3.5" style="--fc: ${accentColor};">
          <div class="start-poster-frame aspect-[3/2]">
            ${posterArt.src ? `<img src="${posterArt.src}" alt="" class="w-full h-full object-cover object-top" />` : ''}
            <div class="start-visual-scrim"></div>
            <div class="absolute top-2.5 left-2.5">
              <span class="start-safe-pill">
                <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                ${ui('Zero Spoilers', '全程无剧透')}
              </span>
            </div>
            <div class="absolute bottom-2 left-3 right-3 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-100">
              <span class="truncate">${escapeHtml(primary.inUniverseDate)}</span>
              <span class="shrink-0 opacity-85">${escapeHtml(tFormat(getBookFormat(primary)))}</span>
            </div>
          </div>

          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-1.5">
              <div class="text-[11px] font-mono font-bold uppercase tracking-wider" style="color: ${accentColor};">
                ${rec.isOverview
                  ? ui('Top 3 Bridge Books', '3 本速通桥梁')
                  : (fg ? ui(`Start Here · ${fg.name}`, `入坑起点 · ${fg.zhName || fg.name}`) : ui('Your Vibe Match', '风格匹配推荐'))}
              </div>
              <div class="flex flex-wrap items-center gap-1">${renderLoreRoleBadgesHtml(primary, { compact: true, max: 2 })}</div>
            </div>
            <h3 class="text-xl font-extrabold text-[var(--foreground)] leading-snug tracking-tight">
              ${escapeHtml(tBookTitle(primary))}
            </h3>
            <div class="text-xs text-[var(--muted-foreground)]">
              ${escapeHtml(primary.author)} · <span class="font-mono tabular-nums">${escapeHtml(tPubYear(primary.pubYear))}</span>
            </div>
            ${lineageChipHtml}
          </div>

          ${(zh ? hook.zhPitch : hook.pitch) ? `
            <p class="text-xs sm:text-sm font-semibold text-[var(--foreground)] leading-relaxed">
              “${escapeHtml(zh ? hook.zhPitch : hook.pitch)}”
            </p>
          ` : ''}

          <div class="grid grid-cols-1 gap-1.5">
            <div class="start-hook-tile">
              <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--muted-foreground)]">${ui('Feels Like', '像什么作品')}</div>
              <div class="text-xs font-semibold text-[var(--foreground)] mt-0.5 leading-snug">${escapeHtml(zh ? (hook.zhFeelsLike || '') : (hook.feelsLike || ''))}</div>
            </div>
            <div class="start-hook-tile">
              <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--muted-foreground)]">${ui('Vibe / Energy', '气质与爽点')}</div>
              <div class="text-xs font-semibold text-[var(--foreground)] mt-0.5 leading-snug">${escapeHtml(zh ? (hook.zhTone || '') : (hook.tone || ''))}</div>
            </div>
            <div class="start-hook-tile">
              <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--muted-foreground)]">${ui('What Hooks You', '高能开局钩子')}</div>
              <div class="text-xs font-semibold text-[var(--foreground)] mt-0.5 leading-snug">${escapeHtml(zh ? (hook.zhHookMoment || '') : (hook.hookMoment || ''))}</div>
            </div>
          </div>

          <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(safeBlurb)}</p>

          ${rec.next.length ? `
            <div class="space-y-1.5 pt-2 border-t border-[var(--card-border)]">
              <div class="ui-section-label">${ui('Then Ride Straight Into', '读完紧接')}</div>
              <div class="space-y-1.5">
                ${rec.next.map((nb, idx) => {
                  const nbArt = getSceneArt(nb);
                  return `
                    <button type="button" data-start-next-book="${escapeHtml(nb.id)}" class="w-full flex items-center gap-2.5 text-left px-2 py-1.5 rounded-lg bg-[var(--content)] border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer transition-colors min-w-0">
                      ${nbArt.src ? `<img src="${nbArt.src}" alt="" width="38" height="38" loading="lazy" class="w-9 h-9 rounded-md object-cover shrink-0" />` : ''}
                      <div class="min-w-0 flex-1">
                        <div class="text-xs font-bold text-[var(--foreground)] truncate">${idx + 2}. ${escapeHtml(tBookTitle(nb))}</div>
                        <div class="text-[11px] text-[var(--muted-foreground)] truncate">${escapeHtml(nb.author)} · <span class="font-mono tabular-nums">${escapeHtml(tPubYear(nb.pubYear))}</span></div>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          <div class="pt-2.5 border-t border-[var(--card-border)] flex flex-col gap-2">
            ${rec.isOverview ? `
              <button type="button" id="start-open-shifts-btn" class="ui-btn-primary text-xs sm:text-sm w-full justify-center">
                ${ui('Open Major Shifts Overview →', '查看重大剧变总览 →')}
              </button>
            ` : ''}
            <button type="button" id="start-open-graph-btn" class="${rec.isOverview ? 'ui-btn-secondary' : 'ui-btn-primary'} text-xs sm:text-sm w-full justify-center">
              ${ui('Open in Chronology Graph', '在编年史图谱中打开')}
            </button>
            <button type="button" id="start-open-table-btn" class="ui-btn-secondary text-xs w-full justify-center">
              ${ui('Inspect Full Book List', '查看完整书目表')}
            </button>
          </div>
        </div>
      ` : '';

      root.innerHTML = `
        <div class="start-hero space-y-5">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div class="space-y-2 max-w-[66ch]">
              <div class="inline-flex flex-wrap items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider" style="color: var(--warning);">
                <span>★ ${ui('Start Here · First Book in 30 Seconds', '新手入口 · 30秒选定首本书')}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-medium normal-case tracking-normal bg-[var(--content)] text-[var(--muted-foreground)] border border-[var(--card-border)]">${BOOKS.length} ${ui('works', '部作品')} · ${FACTION_GUIDES.length} ${ui('factions', '个阵营')}</span>
              </div>
              <h2 class="tracking-tight text-[var(--foreground)]">
                <span class="block text-2xl sm:text-4xl font-extrabold leading-tight">${ui('New to Warhammer 40,000?', '初入战锤 40,000？')}</span>
                <span class="block mt-2.5 text-lg sm:text-2xl font-bold text-[var(--secondary-foreground)] leading-snug">${ui('Pick a faction to dive into — or start by vibe', '选一个阵营深挖——或按风格直接开始')}</span>
              </h2>
            </div>
            ${primary ? `
              <button type="button" id="start-mobile-jump-btn" class="lg:hidden ui-btn-primary text-xs px-3.5 justify-between w-full sm:w-auto">
                <span class="truncate">${ui('Your Pick: ', '当前推荐：')}${escapeHtml(tBookTitle(primary, true))}</span>
                <span class="ml-2 shrink-0">↓</span>
              </button>
            ` : ''}
          </div>

          <!-- Desktop Side-by-Side: Steps 1 & 2 (left) + Sticky Step 3 Poster (right) -->
          <div class="start-two-col space-y-5 lg:space-y-0">
            <div class="space-y-5 min-w-0">
              <!-- Step 1 -->
              <div class="space-y-2">
                <div class="ui-section-label">${ui('Step 1 · How Do You Want to Start?', '第 1 步 · 你想怎么开局？')}</div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${goalsHtml}</div>
              </div>

              <!-- Step 2 -->
              <div class="ui-panel p-4 space-y-3.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="space-y-0.5">
                    <div class="ui-section-label">${ui('Step 2 · Choose Your Entry', '第 2 步 · 选择视觉入口')}</div>
                    <p class="text-[11px] text-[var(--muted-foreground)]">${ui('Click whichever artwork catches your eye first.', '哪一张画面最戳中你，就从哪里开始。')}</p>
                  </div>
                  <div class="ui-seg-group shrink-0" role="tablist" aria-label="${ui('Discovery mode', '探索方式')}">
                    <button type="button" role="tab" aria-selected="${mode === 'faction'}" data-start-mode="faction" class="ui-seg-btn px-3 text-xs ${mode === 'faction' ? 'is-active' : ''}">${ui('By Faction', '按阵营')}</button>
                    <button type="button" role="tab" aria-selected="${mode === 'vibe'}" data-start-mode="vibe" class="ui-seg-btn px-3 text-xs ${mode === 'vibe' ? 'is-active' : ''}">${ui('By Vibe', '按风格')}</button>
                  </div>
                </div>
                ${pickerBodyHtml}
              </div>

              <div class="flex flex-wrap items-center justify-between gap-2.5 text-xs pt-1">
                <div class="flex flex-wrap items-center gap-3">
                  <button type="button" id="start-open-ranked-btn" class="font-semibold text-[var(--warning)] hover:underline underline-offset-4 cursor-pointer">
                    ${ui(`★ Complete Catalog Ranked by Reviews (${BOOKS.length}) →`, `★ 查看全目录读者口碑总榜（${BOOKS.length} 部） →`)}
                  </button>
                  <button type="button" id="start-open-paths-btn" class="font-semibold text-[var(--foreground)] hover:text-[var(--primary)] underline underline-offset-4 cursor-pointer">
                    ${ui('Browse Curated Multi-Book Reading Paths →', '浏览精选多书阅读路线 →')}
                  </button>
                </div>
                <button type="button" id="start-veteran-bypass-btn" class="font-semibold text-[var(--primary)] hover:underline cursor-pointer">
                  ${ui('Already know 40K? Jump to Chronology Graph →', '老粉直达编年史图谱 →')}
                </button>
              </div>
            </div>

            <!-- Step 3: Always visible side-by-side on desktop -->
            <div class="start-rec-sticky space-y-2">
              <div class="ui-section-label">${ui('Step 3 · Your Spoiler-Free First Read', '第 3 步 · 你的零剧透首本推荐')}</div>
              ${recCardHtml}
            </div>
          </div>
        </div>
      `;

      if (mode === 'faction') {
        renderStartFactionGrid(root.querySelector('#start-faction-grid'));
      }

      const mobJump = root.querySelector('#start-mobile-jump-btn');
      if (mobJump) {
        mobJump.addEventListener('click', () => {
          const el = document.getElementById('start-step3-card');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
      const openPathsBtn = root.querySelector('#start-open-paths-btn');
      if (openPathsBtn) {
        openPathsBtn.addEventListener('click', () => switchTab('primer'));
      }
      const openRankedBtn = root.querySelector('#start-open-ranked-btn');
      if (openRankedBtn) {
        openRankedBtn.addEventListener('click', () => {
          state.tierMode = 'ranked';
          switchTab('tiers');
          try { history.replaceState(null, '', '?view=tiers&mode=ranked#tiers'); } catch (e) {}
        });
      }

      // Bind Goal pills
      root.querySelectorAll('[data-start-goal]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.startGoal = btn.dataset.startGoal || 'first';
          syncStartUrl(true);
          renderStartHome();
        });
      });

      // Bind By Faction / By Vibe toggle
      root.querySelectorAll('[data-start-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          const next = btn.dataset.startMode === 'vibe' ? 'vibe' : 'faction';
          if (state.startMode === next) return;
          state.startMode = next;
          state.startPick = next === 'vibe' ? STARTER_VIBES[0].id : 'black-templars';
          syncStartUrl(true);
          renderStartHome();
        });
      });

      // Bind category tabs & IME-safe search (updates ONLY #start-faction-grid!)
      root.querySelectorAll('[data-start-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.startCat = btn.dataset.startCat || 'loyalist';
          state.startSearch = '';
          const si = root.querySelector('#start-faction-search');
          if (si) si.value = '';
          root.querySelectorAll('[data-start-cat]').forEach(tb => {
            const act = tb.dataset.startCat === state.startCat;
            tb.classList.toggle('is-active', act);
            tb.setAttribute('aria-selected', String(act));
          });
          renderStartFactionGrid(root.querySelector('#start-faction-grid'));
        });
      });
      const searchEl = root.querySelector('#start-faction-search');
      if (searchEl) {
        searchEl.addEventListener('input', (ev) => {
          state.startSearch = ev.target.value;
          const qActive = Boolean(state.startSearch.trim());
          root.querySelectorAll('[data-start-cat]').forEach(tb => {
            const act = !qActive && tb.dataset.startCat === state.startCat;
            tb.classList.toggle('is-active', act);
            tb.setAttribute('aria-selected', String(act));
          });
          renderStartFactionGrid(root.querySelector('#start-faction-grid'));
        });
      }

      root.querySelectorAll('[data-start-pick-vibe]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.startPick = btn.dataset.startPickVibe;
          syncStartUrl(true);
          renderStartHome();
        });
      });

      const linBtn = root.querySelector('#start-toggle-lineage-btn');
      if (linBtn) {
        linBtn.addEventListener('click', () => {
          state.startIncludeLineage = !state.startIncludeLineage;
          syncStartUrl(true);
          renderStartHome();
        });
      }

      const openShiftsBtn = root.querySelector('#start-open-shifts-btn');
      if (openShiftsBtn) openShiftsBtn.addEventListener('click', () => switchTab('shifts'));
      const openGraphBtn = root.querySelector('#start-open-graph-btn');
      if (openGraphBtn) {
        openGraphBtn.addEventListener('click', () => {
          if (mode === 'faction' && fg) navigateToGraphSelection({ faction: fg.id, book: primary ? primary.id : undefined });
          else if (primary) navigateToGraphSelection({ vibe: primary.id, book: primary.id });
          else switchTab('graph');
        });
      }
      const openTableBtn = root.querySelector('#start-open-table-btn');
      if (openTableBtn) {
        openTableBtn.addEventListener('click', () => {
          if (mode === 'faction' && fg) {
            state.activeFactionGuideId = fg.id;
            state.scopeMode = 'all';
            state.autoExpandedNotice = { kind: 'faction', id: fg.id, scope: 'all' };
          }
          if (primary) { state.selectedId = primary.id; state.drawerOpen = true; }
          switchTab('table');
        });
      }
      root.querySelectorAll('[data-start-next-book]').forEach(btn => {
        btn.addEventListener('click', () => navigateToGraphSelection({ book: btn.dataset.startNextBook }));
      });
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

      const baseOmnis = OMNIBUSES.filter(o => {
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
      const eraOmnis = OMNIBUSES.filter(o => state.era === 'all' || o.era === state.era || o.bookIds.some(bid => BOOK_MAP[bid] && BOOK_MAP[bid].era === state.era));
      const hiddenByScopeCount = Math.max(0, eraOmnis.length - baseOmnis.length);
      if (ogBar && hiddenByScopeCount > 0) {
        const showBtn = document.createElement('button');
        showBtn.type = 'button';
        showBtn.className = 'filter-pill text-xs font-semibold border border-[var(--primary)] text-[var(--primary)] bg-[var(--card)] hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] transition-colors';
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
        countBadge.textContent = visibleOmnis.length === OMNIBUSES.length
          ? ui(`${OMNIBUSES.length} editions`, `${OMNIBUSES.length} 部合集`)
          : ui(`${visibleOmnis.length} of ${OMNIBUSES.length}`, `${visibleOmnis.length} / ${OMNIBUSES.length}`);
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
              <div class="flex items-center justify-between gap-2 text-[14px] font-semibold text-[var(--secondary-foreground)] pt-2 border-t border-[var(--card-border)]">
                <span class="truncate">${escapeHtml(era ? era.short : '')}</span>
                <span class="font-mono font-bold tabular-nums shrink-0 text-[var(--foreground)]">${cntLabel}</span>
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

        // Group chronologically by Era inside the vertical track spine
        // When an omnibus is selected, keep all Era section headers visible (muted 0 works when empty)
        const eraGroups = erasToShow.map(era => {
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
                  <span class="text-[16px] font-mono font-bold text-[var(--primary)]">${escapeHtml(lEra.range)}</span>
                  <h3 class="text-[20px] font-extrabold text-[var(--foreground)]">${escapeHtml(lEra.name)}</h3>
                  <span class="text-[15px] font-medium text-[var(--secondary-foreground)] hidden sm:inline">${escapeHtml(lEra.subtitle)}</span>
                </div>
                <div class="flex items-center gap-2.5 shrink-0">
                  <span class="text-[15px] font-mono font-bold tabular-nums text-[var(--secondary-foreground)]">${isZh() ? `${booksInEra.length} 部` : `${booksInEra.length} ${booksInEra.length === 1 ? 'work' : 'works'}`}</span>
                  <button type="button" class="back-to-top-btn inline-flex items-center gap-1 px-3 py-1 rounded-full text-[14px] font-bold bg-[var(--content)] text-[var(--foreground)] hover:text-[var(--primary)] border border-transparent hover:border-[var(--border)] cursor-pointer transition-colors">
                    ${ui('↑ Back to top', '↑ 返回顶部')}
                  </button>
                </div>
              </div>
              <div class="track-books-grid">
                ${booksInEra.map(b => buildBookCardHtml(b, track, activePathObj)).join('')}
              </div>
            </div>
          `;
        }).filter(Boolean).join('');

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
        ? `<span class="font-bold text-[var(--primary)] truncate">${escapeHtml(dispSeries)}</span>`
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
        el.classList.remove('is-selected', 'is-related-omni', 'is-related-trace', 'is-related-upstream', 'is-edge-hover', 'is-dimmed', 'is-starter-glow', 'is-starter-glow-primary', 'is-path-required', 'is-path-context');
        el.style.removeProperty('--glow-color');
        el.setAttribute('aria-pressed', 'false');
      });
      hideEdgeTooltip();

      const jumpStrip = document.getElementById('conn-jump-strip');
      if (jumpStrip) {
        jumpStrip.classList.add('hidden');
        jumpStrip.innerHTML = '';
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
        const directIn = ADJ_IN[activeBookId] || [];
        const directOut = ADJ_OUT[activeBookId] || [];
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
          } else if (downstreamIds.has(bid)) {
            el.classList.add('is-related-trace');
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
        if (jumpStrip && state.focusedGraphId && !state.hoveredBookId && (directIn.length || directOut.length || parentOmniIds.size)) {
          jumpStrip.classList.remove('hidden');
          const beforeChips = directIn.map(e => {
            const bk = BOOK_MAP[e.from];
            return bk ? `<button type="button" data-conn-jump="${escapeHtml(bk.id)}" class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--card)] text-[var(--foreground)] border cursor-pointer transition-colors" style="border-color: var(--warning);" title="${e.type === 'solid' ? ui('Direct prequel', '直接前作') : ui('Lore context', '背景铺垫')}"><span style="color: var(--warning);">←</span>${escapeHtml(tBookTitle(bk))}</button>` : '';
          }).join('');
          const nextChips = directOut.map(e => {
            const bk = BOOK_MAP[e.to];
            return bk ? `<button type="button" data-conn-jump="${escapeHtml(bk.id)}" class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--card)] text-[var(--foreground)] border border-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] cursor-pointer transition-colors" title="${e.type === 'solid' ? ui('Direct sequel', '直接续作') : ui('Lore consequence', '后续影响')}">${escapeHtml(tBookTitle(bk))} →</button>` : '';
          }).join('');
          const omniChips = (BOOK_TO_OMNIS[activeBookId] || []).map(o =>
            `<button type="button" data-conn-omni="${escapeHtml(o.id)}" class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--card)] text-[var(--foreground)] border cursor-pointer transition-colors" style="border-color: var(--chart-6);">${escapeHtml(tOmniTitle(o))}</button>`
          ).join('');
          jumpStrip.innerHTML = `
            ${directIn.length ? `<span class="text-xs font-semibold" style="color: var(--warning);">${ui('Before:', '前置：')}</span>${beforeChips}` : ''}
            ${directIn.length && (directOut.length || omniChips) ? `<span class="ui-divider-v mx-1"></span>` : ''}
            ${directOut.length ? `<span class="text-xs font-semibold text-[var(--primary)]">${ui('Up next:', '后续：')}</span>${nextChips}` : ''}
            ${directOut.length && omniChips ? `<span class="ui-divider-v mx-1"></span>` : ''}
            ${omniChips ? `<span class="text-xs font-semibold" style="color: var(--chart-6);">${ui('Omnibus:', '合集：')}</span>${omniChips}` : ''}
          `;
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

        inEdges.forEach((e, idx) => {
          const r1 = bookRects[e.from];
          const r2 = bookRects[e.to];
          const b1 = BOOK_MAP[e.from];
          const b2 = BOOK_MAP[e.to];
          const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, inEdges.length);
          const sw = e.type === 'solid' ? 2.8 : 2.3;
          const lbl = e.type === 'solid' ? ui('Before · Direct prequel', '前置 · 直接前作') : ui('Before · Lore context', '前置 · 背景铺垫');
          const p = appendAnimatedEdge(activeGroup, d, 'var(--warning)', sw, 'url(#conn-upstream)', staggerIdx++ * 50);
          attachEdgeInteractions(activeGroup, d, p, sw, 0.94, e.from, e.to, lbl, 'var(--warning)', false);
        });

        outEdges.forEach((e, idx) => {
          const r1 = bookRects[e.from];
          const r2 = bookRects[e.to];
          const b1 = BOOK_MAP[e.from];
          const b2 = BOOK_MAP[e.to];
          const d = buildCurvePath(r1, r2, Boolean(b1 && b2 && b1.track === b2.track), idx, outEdges.length);
          const sw = e.type === 'solid' ? 2.8 : 2.3;
          const lbl = e.type === 'solid' ? ui('Next · Direct sequel', '后续 · 直接续作') : ui('Next · Lore consequence', '后续 · 背景延展');
          const p = appendAnimatedEdge(activeGroup, d, 'var(--primary)', sw, 'url(#conn-active)', staggerIdx++ * 50);
          attachEdgeInteractions(activeGroup, d, p, sw, 0.94, e.from, e.to, lbl, 'var(--primary)', false);
        });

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
            attachEdgeInteractions(activeGroup, d, p, 2.4, 0.94, o.id, activeBookId, ui(`Included in ${o.title}`, `收录于合集《${tOmniTitle(o)}》`), 'var(--chart-6)', true);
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

      const grid = {};
      const omniGrid = {};
      ERAS.forEach(e => {
        grid[e.id] = {};
        omniGrid[e.id] = [];
        TRACKS.forEach(t => { grid[e.id][t.id] = []; });
      });
      booksForLayout.forEach(b => {
        if (grid[b.era] && grid[b.era][b.track]) grid[b.era][b.track].push(b);
      });
      omnisForLayout.forEach(o => {
        if (omniGrid[o.era]) omniGrid[o.era].push(o);
      });

      // Collapse empty Eras & Tracks cleanly
      const visibleEras = ERAS.filter(e =>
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
        const le = tEra(e);
        const ex = eraX[e.id];
        html += `
          <div class="horiz-era-hdr" style="position:absolute;left:${ex.x}px;top:0;width:${ex.w}px;height:${HEADER_H}px;border-top:3px solid var(--primary);pointer-events:auto;">
            <span class="text-xs font-mono font-semibold text-[var(--primary)] leading-tight">${escapeHtml(le.range)}</span>
            <span class="text-xs font-bold text-[var(--foreground)] truncate">${escapeHtml(le.name)}</span>
            <span class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(le.subtitle)}</span>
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
              <div class="flex items-center justify-between gap-1.5 text-[14px] font-bold text-[var(--secondary-foreground)]">
                <span class="truncate">${escapeHtml(omniAuthor)}</span>
                <span class="font-mono font-extrabold shrink-0" style="color:${accent};">${o.bookIds.length}${ui('w', '部')}</span>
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
              <span class="px-2 py-0.5 rounded-full text-[13px] font-mono tabular-nums font-extrabold leading-tight" style="background:color-mix(in srgb, var(--primary) 22%, transparent);color:var(--primary);">${escapeHtml(tPubYear(b.pubYear))}</span>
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

        inEdges.forEach((e, idx) => {
          const d = buildHorizNodePath(nodePos[e.from], nodePos[e.to], idx, inEdges.length);
          const sw = e.type === 'solid' ? 2.8 : 2.3;
          const lbl = e.type === 'solid' ? ui('Before · Direct prequel', '前置 · 直接前作') : ui('Before · Lore context', '前置 · 背景铺垫');
          const p = appendAnimatedEdge(actG, d, 'var(--warning)', sw, 'url(#h-upstream)', staggerIdx++ * 50);
          attachEdgeInteractions(actG, d, p, sw, 0.94, e.from, e.to, lbl, 'var(--warning)', false);
        });

        outEdges.forEach((e, idx) => {
          const d = buildHorizNodePath(nodePos[e.from], nodePos[e.to], idx, outEdges.length);
          const sw = e.type === 'solid' ? 2.8 : 2.3;
          const lbl = e.type === 'solid' ? ui('Next · Direct sequel', '后续 · 直接续作') : ui('Next · Lore consequence', '后续 · 背景延展');
          const p = appendAnimatedEdge(actG, d, 'var(--primary)', sw, 'url(#h-active)', staggerIdx++ * 50);
          attachEdgeInteractions(actG, d, p, sw, 0.94, e.from, e.to, lbl, 'var(--primary)', false);
        });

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
            attachEdgeInteractions(actG, d, p, 2.4, 0.94, o.id, activeBookId, ui(`Included in ${o.title}`, `收录于合集《${tOmniTitle(o)}》`), 'var(--chart-6)', true);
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
      if (state.tableSubTab === 'authors') {
        sp.set('sub', 'authors');
        if (state.authorStatusFilter && state.authorStatusFilter !== 'all') {
          sp.set('authorStatus', state.authorStatusFilter);
        }
        if (state.authorCoreOnly) {
          sp.set('core', '1');
        }
      } else if (state.scopeMode !== 'core') {
        sp.set('scope', state.scopeMode);
      }
      const nextHash = window.location.hash || '#table';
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
      return Array.from(map.values()).map(rec => {
        const status = rec.maxYear >= DATA_AS_OF_YEAR - 3
          ? 'active'
          : (rec.maxYear >= DATA_AS_OF_YEAR - 7 ? 'quiet' : 'legacy');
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
      const allAuthors = getAuthorCatalogRows();
      const cntActive = allAuthors.filter(a => a.status === 'active').length;
      const cntQuiet = allAuthors.filter(a => a.status === 'quiet').length;
      const cntLegacy = allAuthors.filter(a => a.status === 'legacy').length;
      const cntLegacyQuiet = cntQuiet + cntLegacy;

      let filtered = allAuthors.filter(a => {
        if (state.authorStatusFilter === 'active' && a.status !== 'active') return false;
        if (state.authorStatusFilter === 'quiet' && a.status !== 'quiet') return false;
        if (state.authorStatusFilter === 'legacy' && a.status !== 'legacy') return false;
        if (state.authorStatusFilter === 'legacy_quiet' && a.status === 'active') return false;
        if (state.authorCoreOnly && a.core === 0) return false;
        return true;
      });

      filtered.sort((a, b) => {
        let va = a[state.authorSortKey];
        let vb = b[state.authorSortKey];
        if (state.authorSortKey === 'status') { va = a.statusRank; vb = b.statusRank; }
        if (typeof va === 'string') { va = va.toLowerCase(); vb = vb.toLowerCase(); }
        if (va < vb) return state.authorSortDir === 'asc' ? -1 : 1;
        if (va > vb) return state.authorSortDir === 'asc' ? 1 : -1;
        return b.total - a.total || a.name.localeCompare(b.name);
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
        return `
          <tr class="hover:bg-[var(--content)] transition-colors">
            <td class="px-3 py-2.5 font-semibold text-[var(--foreground)] whitespace-nowrap">${escapeHtml(a.name === VARIOUS_AUTHORS_BUCKET ? ui(VARIOUS_AUTHORS_BUCKET, '群星 / 选集') : a.name)}</td>
            <td class="px-3 py-2.5 whitespace-nowrap">
              <span class="author-status-badge ${sm.cls}">
                <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background: ${sm.dot};"></span>
                ${escapeHtml(sm.label)}
              </span>
            </td>
            <td class="px-3 py-2.5 text-right font-mono tabular-nums text-xs text-[var(--muted-foreground)] whitespace-nowrap">${escapeHtml(span)}</td>
            <td class="px-3 py-2.5 text-right font-mono tabular-nums text-xs whitespace-nowrap">
              <span class="font-bold text-[var(--foreground)]">${a.core}</span>
              <span class="text-[var(--muted-foreground)]"> / ${a.total}</span>
            </td>
            <td class="px-3 py-2.5 text-xs text-[var(--muted-foreground)]">
              <div class="truncate max-w-[280px] text-[var(--foreground)]">${flagHtml || '—'}</div>
              <div class="text-[11px] truncate max-w-[280px]">${escapeHtml(a.eraLabels.join(' · '))}</div>
            </td>
            <td class="px-3 py-2.5 text-right whitespace-nowrap">
              <button type="button" data-author-books="${escapeHtml(a.name)}" class="ui-btn-secondary text-xs px-2.5 py-1">
                ${ui('View Books →', '查看作品 →')}
              </button>
            </td>
          </tr>
        `;
      }).join('') : `
        <tr><td colspan="6" class="px-4 py-8 text-center text-xs text-[var(--muted-foreground)]">${ui('No authors match the current filter.', '当前筛选下暂无匹配作者。')}</td></tr>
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
                  <div class="text-xs font-bold" style="color: var(--primary);">${ui('Foundational Classics', '历久弥新的基石经典')}</div>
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

        <!-- Authors Filter Bar -->
        <div class="flex flex-wrap items-center justify-between gap-2.5">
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
          <button type="button" id="authors-core-toggle-btn" aria-pressed="${Boolean(state.authorCoreOnly)}" class="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer border transition-colors ${state.authorCoreOnly ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--content)] text-[var(--muted-foreground)] border-[var(--card-border)] hover:text-[var(--foreground)]'}">
            ${ui('Core Spine Only', '仅核心主线作者')}
          </button>
        </div>

        <!-- Sortable Authors Table -->
        <div class="w-full table-scroll-wrap custom-scroll rounded-xl border border-[var(--card-border)] overflow-hidden">
          <table class="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr class="text-xs uppercase tracking-wider text-[var(--muted-foreground)] bg-[var(--content)] border-b border-[var(--card-border)]">
                <th data-author-sort="name" class="px-3 py-2.5 cursor-pointer hover:text-[var(--foreground)] select-none whitespace-nowrap">${ui('Author', '作者')}${sortArrow('name')}</th>
                <th data-author-sort="status" class="px-3 py-2.5 cursor-pointer hover:text-[var(--foreground)] select-none whitespace-nowrap">${ui('Catalog Activity', '编目活跃度')}${sortArrow('status')}</th>
                <th data-author-sort="maxYear" class="px-3 py-2.5 text-right cursor-pointer hover:text-[var(--foreground)] select-none whitespace-nowrap">${ui('Pub Span', '出版跨度')}${sortArrow('maxYear')}</th>
                <th data-author-sort="core" class="px-3 py-2.5 text-right cursor-pointer hover:text-[var(--foreground)] select-none whitespace-nowrap">${ui('Core / Total', '核心 / 总计')}${sortArrow('core')}</th>
                <th class="px-3 py-2.5 whitespace-nowrap">${ui('Flagships & Eras', '代表作与纪元')}</th>
                <th class="px-3 py-2.5 text-right whitespace-nowrap">${ui('Books', '作品')}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--card-border)]">
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      `;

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

      // Wire View Books -> jump to Books sub-tab filtered to that author
      root.querySelectorAll('[data-author-books]').forEach(btn => {
        btn.addEventListener('click', () => {
          const authorName = btn.dataset.authorBooks || '';
          const query = authorName === VARIOUS_AUTHORS_BUCKET ? 'Anthology' : authorName;
          state.tableSubTab = 'books';
          state.scopeMode = 'all';
          state.search = query;
          const si = document.getElementById('search-input');
          if (si) si.value = query;
          syncAuthorsUrl(false);
          updateAllViews();
        });
      });
    }

    function renderTable() {
      const booksWrap = document.getElementById('table-subview-books');
      const authorsWrap = document.getElementById('table-subview-authors');
      const bTab = document.getElementById('table-subtab-books');
      const aTab = document.getElementById('table-subtab-authors');
      const subHint = document.getElementById('table-sub-hint');
      const isAuthors = state.tableSubTab === 'authors';

      if (bTab) {
        bTab.classList.toggle('is-active', !isAuthors);
        bTab.setAttribute('aria-selected', String(!isAuthors));
        bTab.textContent = ui('Books', '书目列表');
      }
      if (aTab) {
        aTab.classList.toggle('is-active', isAuthors);
        aTab.setAttribute('aria-selected', String(isAuthors));
        aTab.textContent = ui('Authors', '作者总览');
      }
      if (booksWrap) booksWrap.classList.toggle('hidden', isAuthors);
      if (authorsWrap) authorsWrap.classList.toggle('hidden', !isAuthors);
      const gwBarPre = document.getElementById('table-gw-bar');
      if (gwBarPre) gwBarPre.classList.toggle('hidden', isAuthors);
      if (subHint) subHint.classList.toggle('sm:hidden', isAuthors);

      if (isAuthors) {
        renderAuthorsSubTab();
        return;
      }

      const tbody = document.getElementById('books-table-body');
      const baseFiltered = getFilteredBooks().slice();
      const gwCounts = { all: baseFiltered.length, current: 0, classic: 0, 'pre-retcon': 0, oop: 0 };
      baseFiltered.forEach(b => { gwCounts[getBookGwStatus(b)]++; });
      const gwBar = document.getElementById('table-gw-bar');
      if (gwBar) {
        gwBar.classList.toggle('hidden', isAuthors);
        gwBar.innerHTML = renderGwFilterBarHtml(gwCounts, state.tableGwFilter || 'all', 'gw-filter', 'Era & Print Status:', '纪元与再版：');
        gwBar.querySelectorAll('[data-gw-filter]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.tableGwFilter = btn.dataset.gwFilter;
            renderTable();
          });
        });
      }
      const filtered = state.tableGwFilter && state.tableGwFilter !== 'all'
        ? baseFiltered.filter(b => getBookGwStatus(b) === state.tableGwFilter)
        : baseFiltered;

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

      document.getElementById('table-count-label').textContent = isZh()
        ? `共显示 ${filtered.length} / ${BOOKS.length} 条记录`
        : `Showing ${filtered.length} of ${BOOKS.length} entries`;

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

      tbody.innerHTML = filtered.map(b => {
        const era = tEra(ERA_MAP[b.era]);
        const track = tTrack(TRACK_MAP[b.track]);
        const omnis = BOOK_TO_OMNIS[b.id] || [];
        const cues = getBookLoreCues(b);
        const selectedCls = (state.drawerOpen && !state.pinnedOmniId && state.selectedId === b.id) ? 'table-row-selected' : 'hover:bg-[var(--content)]';
        const firstOmni = omnis[0];
        const dispTitle = tBookTitle(b);
        const enSub = isZh() && dispTitle !== b.title ? `<span class="text-[11px] font-normal text-[var(--muted-foreground)]">(${escapeHtml(b.title)})</span>` : '';
        const seriesLine = `${tBookSeries(b)} · ${tFormat(getBookFormat(b))}${b.editionNote ? ' · ' + tBookField(b, 'editionNote') : ''}`;

        // Build compact Connected To relationship chips (Direct Sequel/Prequel, Omnibus, Map World)
        const connChips = [];
        const outEdge = (ADJ_OUT[b.id] || []).find(e => e.type === 'solid') || (ADJ_OUT[b.id] || [])[0];
        const inEdge = !outEdge ? ((ADJ_IN[b.id] || []).find(e => e.type === 'solid') || (ADJ_IN[b.id] || [])[0]) : null;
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
        const connectedCellHtml = connChips.length
          ? `<div class="flex flex-col items-start gap-1 min-w-0">${connChips.slice(0, 2).join('')}</div>`
          : `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] bg-[var(--content)] text-[var(--muted-foreground)]">${ui('Standalone', '独立单本')}</span>`;
        const mapLocId = getBookGalaxyLocId(b);
        return `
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
              <div class="flex flex-col items-start gap-1 min-w-0">${renderLoreRoleBadgesHtml(b, { compact: true, max: 2 })}${renderGwBadgeHtml(getBookGwStatus(b))}</div>
            </td>
            <td class="col-author text-left text-xs sm:text-sm text-[var(--foreground)] break-words" title="${escapeHtml(b.author)}">${escapeHtml(b.author)}</td>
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
                  class="row-action-path -mt-1 inline-flex items-center justify-center px-2 h-7 rounded-md text-[11px] font-semibold bg-[var(--content)] text-[var(--primary)] border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer transition-colors">
                  ${ui('Path', '路线')}
                </button>
                <button type="button" data-row-menu="${b.id}" aria-label="${ui(`More actions for ${b.title}`, `更多操作：${dispTitle}`)}"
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
    function renderReadingPaths() {
      const heading = document.getElementById('primer-paths-heading');
      if (heading) {
        heading.textContent = isZh()
          ? `${READING_PATHS.length} 条精选阅读路线`
          : `${READING_PATHS.length} Curated Reading Paths`;
      }
      const container = document.getElementById('reading-paths-grid');
      container.innerHTML = READING_PATHS.map(rawPath => {
        const path = tPath(rawPath);
        const lastBookId = rawPath.books[rawPath.books.length - 1];
        return `
        <div id="guide-path-${escapeHtml(path.id)}" data-guide-path="${escapeHtml(path.id)}" class="bg-[var(--content)] rounded-xl p-4 border border-[var(--card-border)] flex flex-col justify-between gap-4 transition-colors">
          <div class="space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm sm:text-base font-bold text-[var(--foreground)]">${escapeHtml(path.name)}</h3>
              <span class="px-2 py-1 rounded-full text-xs font-medium bg-[var(--card)] text-[var(--muted-foreground)] border border-[var(--card-border)]">
                ${escapeHtml(path.badge)} · <span class="font-mono tabular-nums">${path.books.length}</span>
              </span>
            </div>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed prose-measure">${escapeHtml(path.desc)}</p>
            <div class="flex flex-wrap items-center gap-2 pt-2">
              ${path.books.map((bid, i) => {
                const bk = BOOK_MAP[bid];
                return `
                  <button type="button" data-book="${bid}" data-path-id="${escapeHtml(path.id)}" class="path-book-chip inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs bg-[var(--card)] hover:bg-[var(--background)] text-[var(--foreground)] cursor-pointer transition-colors">
                    <span class="font-mono tabular-nums font-semibold text-[var(--muted-foreground)]">${i + 1}.</span>
                    <span>${escapeHtml(tBookTitle(bk))}</span>
                  </button>
                `;
              }).join('<span class="text-xs text-[var(--muted-foreground)]">→</span>')}
            </div>
          </div>
          <div class="pt-2 border-t border-[var(--card-border)] flex flex-wrap items-center justify-end gap-2">
            ${lastBookId ? `
              <button type="button" data-slice-book="${escapeHtml(lastBookId)}" class="slice-path-btn ui-btn-secondary text-xs">
                ${ui('Path Slicer to Finale', '切片直达终章')}
              </button>
            ` : ''}
            <button type="button" data-highlight-path="${path.id}" class="highlight-path-btn ui-btn-primary text-xs">
              ${ui('Highlight Path in Graph →', '在图谱中高亮该路线 →')}
            </button>
          </div>
        </div>
      `;
      }).join('');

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

    function syncTiersUrl(replace) {
      try {
        const sp = new URLSearchParams();
        sp.set('view', 'tiers');
        if (state.tierMode === 'ranked') sp.set('mode', 'ranked');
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
      const cnt40k = afterGw.filter(r => r.realm === '40k').length;
      const cntHh = afterGw.filter(r => r.realm === 'hh').length;

      if (realmPillsEl) {
        realmPillsEl.innerHTML = `
          <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('Setting:', '时代背景：')}</span>
          <button type="button" data-tier-realm="all" aria-pressed="${state.tierRealm === 'all'}" class="tier-realm-btn filter-pill ${state.tierRealm === 'all' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--muted-foreground)] font-medium hover:text-[var(--foreground)]'}">
            <span>${ui('Both Settings', '全部时代')}</span>
            <span class="font-mono tabular-nums opacity-80">${afterGw.length}</span>
          </button>
          <button type="button" data-tier-realm="40k" aria-pressed="${state.tierRealm === '40k'}" class="tier-realm-btn filter-pill ${state.tierRealm === '40k' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
            <span class="w-2 h-2 rounded-full shrink-0" style="background: ${state.tierRealm === '40k' ? 'var(--primary-foreground)' : 'var(--primary)'};"></span>
            <span>${ui('Warhammer 40,000', '战锤 40,000')}</span>
            <span class="font-mono tabular-nums opacity-80">${cnt40k}</span>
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

      const pool = state.tierRealm === 'all' ? afterGw : afterGw.filter(r => r.realm === state.tierRealm);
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
      const count40k = baseEntries.filter(e => getTierEntryRealm(e) === '40k').length;
      const countHh = baseEntries.filter(e => getTierEntryRealm(e) === 'hh').length;

      if (realmPillsEl) {
        realmPillsEl.innerHTML = `
          <span class="text-xs font-semibold text-[var(--muted-foreground)] mr-0.5">${ui('Setting:', '时代背景：')}</span>
          <button type="button" data-tier-realm="all" aria-pressed="${state.tierRealm === 'all'}" class="tier-realm-btn filter-pill ${state.tierRealm === 'all' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--muted-foreground)] font-medium hover:text-[var(--foreground)]'}">
            <span>${ui('Both Settings', '全部时代')}</span>
            <span class="font-mono tabular-nums opacity-80">${baseEntries.length}</span>
          </button>
          <button type="button" data-tier-realm="40k" aria-pressed="${state.tierRealm === '40k'}" class="tier-realm-btn filter-pill ${state.tierRealm === '40k' ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold' : 'bg-[var(--content)] text-[var(--foreground)] font-medium hover:border-[var(--border)]'}">
            <span class="w-2 h-2 rounded-full shrink-0" style="background: ${state.tierRealm === '40k' ? 'var(--primary-foreground)' : 'var(--primary)'};"></span>
            <span>${ui('Warhammer 40,000', '战锤 40,000')}</span>
            <span class="font-mono tabular-nums opacity-80">${count40k}</span>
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
        ? baseEntries
        : baseEntries.filter(e => getTierEntryRealm(e) === state.tierRealm);

      if (badgeEl) badgeEl.textContent = isZh() ? `${validEntries.length} 部精选` : `${validEntries.length} ${validEntries.length === 1 ? 'pick' : 'picks'}`;

      if (!validEntries.length) {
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
                const kindPill = isOmni
                  ? `<span class="px-2 py-0.5 rounded-full text-xs font-semibold leading-tight" style="background: color-mix(in srgb, var(--chart-6) 18%, transparent); color: var(--chart-6);">${ui(`Omnibus · ${obj.bookIds.length}w`, `合集 · ${obj.bookIds.length}部`)}</span>`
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
        return validEntries.some(e => getTierEntryRealm(e) === rd.id);
      });
      const showJumpButtons = activeRealms.length === 2;

      rowsEl.innerHTML = activeRealms.map(rd => {
        const realmItems = validEntries.filter(e => getTierEntryRealm(e) === rd.id);
        const rowsHtml = TIER_DEFS.map(rawTd => renderTierCardsRow(rawTd, realmItems.filter(e => e.tier === rawTd.id))).filter(Boolean).join('');
        const jumpHtml = showJumpButtons
          ? (rd.id === '40k'
            ? `<button type="button" data-tier-jump="tier-section-hh" class="tier-realm-jump">${ui('Jump to Horus Heresy ↓', '前往荷鲁斯之乱 ↓')}</button>`
            : `<button type="button" data-tier-jump="tier-section-40k" class="tier-realm-jump">${ui('Back to 40,000 ↑', '返回 40,000 ↑')}</button>`)
          : '';
        return `
          <section id="tier-section-${rd.id}" class="tier-realm-section" aria-label="${escapeHtml(isZh() ? rd.zhTitle : rd.title)}">
            <div class="tier-realm-header" style="--realm-accent: ${rd.accent};">
              <div class="space-y-1 min-w-0 max-w-2xl">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${rd.accent};"></span>
                  <h3 class="text-base sm:text-lg font-bold text-[var(--foreground)] tracking-tight">${escapeHtml(isZh() ? rd.zhTitle : rd.title)}</h3>
                  <span class="px-2 py-0.5 rounded-full text-xs font-mono font-semibold" style="background: color-mix(in srgb, ${rd.accent} 18%, transparent); color: ${rd.accent};">${escapeHtml(isZh() ? rd.zhTag : rd.tag)}</span>
                  <span class="px-2 py-0.5 rounded-full text-xs font-mono tabular-nums bg-[var(--content)] text-[var(--muted-foreground)]">${isZh() ? `${realmItems.length} 部` : `${realmItems.length} picks`}</span>
                </div>
                <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(isZh() ? rd.zhDesc : rd.desc)}</p>
              </div>
              ${jumpHtml}
            </div>
            <div class="space-y-4">
              ${rowsHtml}
            </div>
          </section>
        `;
      }).join('');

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
      const sliderEl = document.getElementById('map-timeline-slider');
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
      if (prevBtn) prevBtn.disabled = curIdx <= 0;
      if (nextBtn) nextBtn.disabled = curIdx >= ERAS.length - 1;
      document.querySelectorAll('.map-tmode-btn').forEach(btn => {
        const active = btn.dataset.mapTmode === state.mapTimelineMode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      if (sliderEl) {
        sliderEl.value = String(curIdx < 0 ? 0 : curIdx + 1);
        sliderEl.setAttribute('aria-valuetext', curEra === 'all' ? ui('All Eras (M30 to M42+)', '全部纪元（M30 至 M42+）') : `${meta.short}: ${meta.label} (${meta.range})`);
      }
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

    function getPlanetContextData(locId) {
      const loc = GALAXY_LOC_MAP[locId];
      if (!loc) return null;
      const allBooks = BOOKS.filter(b => getBookGalaxyLocId(b) === locId).sort((a, b) => a.order - b.order);
      const filteredSet = new Set(getMapFilteredBooks().map(b => b.id));
      const matchingBooks = allBooks.filter(b => filteredSet.has(b.id));
      const bookIdSet = new Set(allBooks.map(b => b.id));
      const relatedOmnis = OMNIBUSES.filter(o => o.bookIds.some(bid => bookIdSet.has(bid)));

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

      return { loc, allBooks, matchingBooks, relatedOmnis, factions, events, topTrack, connectedLocs };
    }

    function applyMapViewportTransform() {
      const vp = document.getElementById('galaxy-map-viewport');
      const resetBtn = document.getElementById('map-zoom-reset-btn');
      if (vp) {
        const z = state.mapZoom || 1;
        const px = state.mapPanX || 0;
        const py = state.mapPanY || 0;
        vp.setAttribute('transform', `translate(${px} ${py}) scale(${z})`);
      }
      if (resetBtn) {
        resetBtn.textContent = `${Math.round((state.mapZoom || 1) * 100)}%`;
      }
    }

    function togglePlanetSelection(locId, initialTab) {
      if (!locId || !GALAXY_LOC_MAP[locId]) return;
      if (state.drawerOpen && !state.selectedId && !state.pinnedOmniId && state.selectedMapLocId === locId && !initialTab) {
        closeDetailDrawer();
        return;
      }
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
    }

    let mapPanBound = false;
    let mapSuppressClick = false;
    function bindGalaxyMapPanZoom(svg) {
      if (mapPanBound || !svg) return;
      mapPanBound = true;
      let dragging = false;
      let startX = 0, startY = 0, startPanX = 0, startPanY = 0, moved = 0;

      svg.addEventListener('pointerdown', (ev) => {
        if (ev.button !== 0) return;
        dragging = true;
        moved = 0;
        startX = ev.clientX;
        startY = ev.clientY;
        startPanX = state.mapPanX || 0;
        startPanY = state.mapPanY || 0;
      });
      window.addEventListener('pointermove', (ev) => {
        if (!dragging) return;
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        moved = Math.max(moved, Math.hypot(dx, dy));
        if (moved > 6) {
          const rect = svg.getBoundingClientRect();
          const unitPerPx = rect.width ? (1200 / rect.width) : 1;
          state.mapPanX = Math.max(-650, Math.min(650, startPanX + dx * unitPerPx));
          state.mapPanY = Math.max(-420, Math.min(420, startPanY + dy * unitPerPx));
          applyMapViewportTransform();
        }
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        if (moved > 6) {
          mapSuppressClick = true;
          setTimeout(() => { mapSuppressClick = false; }, 60);
        }
      });
      svg.addEventListener('wheel', (ev) => {
        if (!ev.ctrlKey && !ev.metaKey) return;
        ev.preventDefault();
        const next = Math.max(1, Math.min(2.4, (state.mapZoom || 1) + (ev.deltaY < 0 ? 0.2 : -0.2)));
        state.mapZoom = Math.round(next * 10) / 10;
        if (state.mapZoom <= 1) { state.mapPanX = 0; state.mapPanY = 0; }
        applyMapViewportTransform();
      }, { passive: false });
    }

    function showMapTooltip(loc, count, totalLocCount, ev) {
      const tt = document.getElementById('map-tooltip');
      if (!tt) return;
      document.getElementById('map-tt-seg').textContent = `${tLoc(loc, 'seg')} · ${tLoc(loc, 'side')}`;
      document.getElementById('map-tt-seg').style.color = loc.color;
      document.getElementById('map-tt-name').textContent = tLoc(loc, 'name');
      const homeEl = document.getElementById('map-tt-home');
      if (homeEl) homeEl.textContent = `${ui('Home of:', '主阵营 / 势力：')} ${tLoc(loc, 'homeOf')}`;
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
      const labelsBtn = document.getElementById('map-toggle-labels-btn');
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

      if (badge) {
        badge.textContent = isZh()
          ? (curEra === 'all'
            ? `已标注 ${filtered.length} / ${BOOKS.length} 部`
            : `${isUpto ? '至 ' + eraMeta.short : eraMeta.short} · ${filtered.length} / ${baseFiltered.length} 部`)
          : (curEra === 'all'
            ? `${filtered.length} / ${BOOKS.length} mapped`
            : `${filtered.length} / ${baseFiltered.length} ${isUpto ? 'through' : 'in'} ${eraMeta.short}`);
      }
      if (labelsBtn) {
        labelsBtn.classList.toggle('is-active', state.showMapLabels);
        labelsBtn.setAttribute('aria-pressed', String(state.showMapLabels));
      }
      if (clearBtn) {
        const hasSel = Boolean(state.selectedMapLocId);
        clearBtn.classList.toggle('invisible', !hasSel);
        clearBtn.classList.toggle('pointer-events-none', !hasSel);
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

      const riftD = 'M 155 162 C 205 182, 238 214, 270 224 C 340 246, 395 242, 475 268 C 555 294, 620 338, 695 334 C 780 330, 842 292, 922 278 C 995 266, 1068 274, 1138 242';
      const nodesSvg = GALAXY_LOCATIONS.map(loc => {
        const cnt = (byLoc[loc.id] || []).length;
        const isSel = state.selectedMapLocId === loc.id;
        const isEmpty = cnt === 0;

        if (loc.labelPos === 'pill') {
          return `
            <g class="map-node-group ${isEmpty ? 'is-empty' : ''}" data-map-loc="${loc.id}">
              ${isSel ? `<rect x="438" y="670" width="324" height="44" rx="22" fill="none" stroke="var(--primary)" stroke-width="2.5" opacity="0.85" />` : ''}
              <rect x="444" y="675" width="312" height="34" rx="17" fill="var(--map-pill-bg)" stroke="${isSel ? 'var(--primary)' : 'var(--map-grid)'}" stroke-width="${isSel ? 2 : 1.2}" />
              <circle cx="466" cy="692" r="6" fill="var(--muted-foreground)" />
              <text x="480" y="696" fill="var(--map-label)" font-size="12" font-weight="700">${escapeHtml(tLoc(loc, 'short'))} · ${escapeHtml(tLoc(loc, 'homeShort'))}</text>
              <text x="740" y="696" text-anchor="end" fill="var(--primary)" font-size="12" font-weight="800">${cnt}</text>
            </g>
          `;
        }

        const r = cnt === 0 ? 11 : Math.round(11 + Math.sqrt(cnt) * 2.5);
        let lx = loc.x, ly = loc.y + r + 15, hy = loc.y + r + 29, anchor = 'middle';
        if (loc.labelPos === 'above') { ly = loc.y - r - 22; hy = loc.y - r - 8; }
        else if (loc.labelPos === 'left') { lx = loc.x - r - 10; ly = loc.y - 1; hy = loc.y + 13; anchor = 'end'; }
        else if (loc.labelPos === 'right') { lx = loc.x + r + 10; ly = loc.y - 1; hy = loc.y + 13; anchor = 'start'; }

        return `
          <g class="map-node-group ${isEmpty ? 'is-empty' : ''}" data-map-loc="${loc.id}">
            ${isSel ? `<circle class="map-node-pulse" cx="${loc.x}" cy="${loc.y}" r="${r + 7}" fill="none" stroke="${loc.color}" stroke-width="2.5" />` : ''}
            <circle cx="${loc.x}" cy="${loc.y}" r="${r + 5}" fill="${loc.color}" opacity="${isSel ? '0.28' : '0.14'}" />
            <circle class="map-node-core" cx="${loc.x}" cy="${loc.y}" r="${r}" fill="var(--map-ring-bg)" stroke="${loc.color}" stroke-width="${isSel ? 3 : 2}" />
            <text x="${loc.x}" y="${loc.y + 4}" text-anchor="middle" fill="var(--map-label)" font-size="12" font-weight="800">${cnt}</text>
            ${state.showMapLabels ? `
              <text x="${lx}" y="${ly}" text-anchor="${anchor}" fill="var(--map-label)" font-size="12" font-weight="700" paint-order="stroke" stroke="var(--map-ring-bg)" stroke-width="3" stroke-linejoin="round">${escapeHtml(tLoc(loc, 'short'))}</text>
              <text x="${lx}" y="${hy}" text-anchor="${anchor}" fill="var(--map-sub)" font-size="12" font-weight="500" paint-order="stroke" stroke="var(--map-ring-bg)" stroke-width="2.5" stroke-linejoin="round">${escapeHtml(tLoc(loc, 'homeShort'))}</text>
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
          <filter id="rift-blur" x="-10%" y="-40%" width="120%" height="180%">
            <feGaussianBlur stdDeviation="8" />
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

        <!-- Segmentum Boundary Arcs & Inner Segmentum Solar Ring -->
        <g fill="none" stroke="var(--map-grid)" stroke-width="1.2" stroke-dasharray="7 6">
          <ellipse cx="585" cy="390" rx="520" ry="282" />
          <circle cx="490" cy="418" r="132" stroke-dasharray="5 5" opacity="0.9" />
          <line x1="361" y1="391" x2="100" y2="344" />
          <line x1="414" y1="526" x2="340" y2="652" />
          <line x1="566" y1="526" x2="690" y2="668" />
          <line x1="552" y1="301" x2="578" y2="108" />
        </g>

        <!-- Segmentum & Imperium Region Watermarks -->
        <g fill="var(--map-sub)" font-size="12" font-weight="700" letter-spacing="1.6">
          <text x="255" y="68" text-anchor="middle">${ui('SEGMENTUM OBSCURUS', ZH_SEG_MAP['SEGMENTUM OBSCURUS'])}</text>
          <text x="266" y="466" text-anchor="middle">${ui('PACIFICUS', ZH_SEG_MAP['PACIFICUS'])}</text>
          <text x="624" y="650" text-anchor="middle">${ui('SEGMENTUM TEMPESTUS', ZH_SEG_MAP['SEGMENTUM TEMPESTUS'])}</text>
          <text x="905" y="608" text-anchor="middle">${ui('ULTIMA SEGMENTUM', ZH_SEG_MAP['ULTIMA SEGMENTUM'])}</text>
          <text x="506" y="356" text-anchor="middle">${ui('SOLAR', ZH_SEG_MAP['SOLAR'])}</text>
        </g>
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

        <!-- Clickable Galactic Sector Nodes -->
        ${nodesSvg}
        </g>
      `;

      bindGalaxyMapPanZoom(svg);
      applyMapViewportTransform();

      svg.querySelectorAll('[data-map-loc]').forEach(g => {
        const lid = g.dataset.mapLoc;
        const loc = GALAXY_LOC_MAP[lid];
        const cnt = (byLoc[lid] || []).length;
        const totCnt = (totalByLoc[lid] || []).length;
        g.addEventListener('mouseenter', (ev) => showMapTooltip(loc, cnt, totCnt, ev));
        g.addEventListener('mousemove', (ev) => moveMapTooltip(ev));
        g.addEventListener('mouseleave', () => hideMapTooltip());
        g.addEventListener('click', (ev) => {
          if (mapSuppressClick) return;
          ev.stopPropagation();
          hideMapTooltip();
          togglePlanetSelection(lid);
        });
      });

      // Render below-map Panel: Selected World Books OR All 24 Worlds Sector Directory
      const selLoc = state.selectedMapLocId && GALAXY_LOC_MAP[state.selectedMapLocId];
      if (selLoc) {
        const books = (byLoc[selLoc.id] || []).slice().sort((a, b) => a.order - b.order);
        panel.innerHTML = `
          <div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--card-border)]">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${selLoc.color};"></span>
                <span class="font-semibold" style="color: ${selLoc.color};">${escapeHtml(tLoc(selLoc, 'seg'))}</span>
                <span class="text-[var(--muted-foreground)]">·</span>
                <span class="text-[var(--muted-foreground)]">${escapeHtml(tLoc(selLoc, 'side'))}</span>
              </div>
              <h3 class="text-base sm:text-lg font-bold text-[var(--foreground)]">${escapeHtml(tLoc(selLoc, 'name'))} <span class="font-mono text-sm font-semibold text-[var(--muted-foreground)]">(${books.length})</span></h3>
              <div class="text-xs font-semibold text-[var(--foreground)]"><span class="text-[var(--muted-foreground)] font-medium">${ui('Home of:', '主阵营 / 势力：')}</span> ${escapeHtml(tLoc(selLoc, 'homeOf'))}</div>
              <p class="text-xs sm:text-sm text-[var(--muted-foreground)] prose-measure">${escapeHtml(tLoc(selLoc, 'desc'))}</p>
            </div>
            <button type="button" id="map-panel-back-btn" class="ui-btn-secondary">${ui('← All 24 Sectors', '← 全部24个星区')}</button>
          </div>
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
                      <span class="px-2 py-0.5 rounded-full text-xs font-mono font-bold tabular-nums shrink-0" style="background: color-mix(in srgb, var(--primary) 18%, transparent); color: var(--primary);">${escapeHtml(tPubYear(b.pubYear))}</span>
                    </div>
                    <div class="text-sm font-bold text-[var(--foreground)] leading-snug line-clamp-2">${escapeHtml(cleanTitle)}</div>
                    <div class="text-xs font-medium text-[var(--secondary-foreground)] truncate">${escapeHtml(writerLabel)}</div>
                    <div class="flex flex-wrap items-center gap-1.5 w-full">
                      ${renderLoreRoleBadgesHtml(b, { compact: true, max: 2 })}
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
        `;
        const showAllErasBtn = document.getElementById('map-panel-show-all-eras');
        if (showAllErasBtn) showAllErasBtn.addEventListener('click', () => setMapTimelineEra('all'));
        const backBtn = document.getElementById('map-panel-back-btn');
        if (backBtn) backBtn.addEventListener('click', () => { state.selectedMapLocId = null; state.planetBackId = null; renderGalaxyMap(); renderInspector(); syncDrawerDom(); });
        panel.querySelectorAll('[data-map-book]').forEach(btn => {
          btn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            state.planetBackId = state.selectedMapLocId;
            toggleBookSelection(btn.dataset.mapBook);
          });
        });
      } else {
        const sortedLocs = GALAXY_LOCATIONS.slice().sort((a, b) => (byLoc[b.id] || []).length - (byLoc[a.id] || []).length);
        const activeLocCount = sortedLocs.filter(l => (byLoc[l.id] || []).length > 0).length;
        const dirTitle = curEra === 'all'
          ? ui('All 24 Worlds, Sectors & Warzones', '全部 24 个世界、星区与战区')
          : ui(`Worlds Active ${isUpto ? 'Through' : 'in'} ${eraMeta.short} (${activeLocCount} of 24)`, `${isUpto ? '截至 ' + eraMeta.short : eraMeta.short} 活跃星区（${activeLocCount} / 24）`);
        panel.innerHTML = `
          <div class="space-y-1">
            <h3 class="text-base font-bold text-[var(--foreground)]">${escapeHtml(dirTitle)}</h3>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">${curEra === 'all' ? ui('Click any star marker on the map above — or pick a sector below — to open its interactive Planet Card and browse every book placed there.', '点击上方星图中的任意世界，或从下方选择星区，即可打开交互式星球卡片并浏览所有相关书目。') : ui(`Showing works from ${isUpto ? 'M30 through ' + eraMeta.range : eraMeta.range}. Dimmed sectors have 0 matching works in this era.`, `当前显示 ${isUpto ? '自 M30 至 ' + eraMeta.range : eraMeta.range} 的作品。暗淡显示的星区在本纪元暂无匹配记录。`)}</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            ${sortedLocs.map(l => {
              const cnt = (byLoc[l.id] || []).length;
              return `
                <button type="button" data-pick-loc="${l.id}" class="map-book-card ${cnt === 0 ? 'opacity-45' : ''}">
                  <div class="flex items-center justify-between gap-2 w-full">
                    <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--foreground)] truncate">
                      <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${l.color};"></span>
                      <span class="truncate">${escapeHtml(tLoc(l, 'name'))}</span>
                    </span>
                    <span class="px-2 py-0.5 rounded-full text-xs font-mono font-bold tabular-nums bg-[var(--card)] text-[var(--primary)] shrink-0">${cnt}</span>
                  </div>
                  <div class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(tLoc(l, 'seg'))} · ${escapeHtml(tLoc(l, 'side'))}</div>
                  <div class="text-xs font-medium text-[var(--secondary-foreground)] truncate">${ui('Home:', '驻守：')} ${escapeHtml(tLoc(l, 'homeOf'))}</div>
                </button>
              `;
            }).join('')}
          </div>
        `;
        panel.querySelectorAll('[data-pick-loc]').forEach(btn => {
          btn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            togglePlanetSelection(btn.dataset.pickLoc, 'overview');
          });
        });
      }
    }

    function buildPlanetInspectorHtml(locId) {
      const data = getPlanetContextData(locId);
      if (!data) return buildInspectorEmptyHtml();
      const { loc, allBooks, matchingBooks, relatedOmnis, factions, events, topTrack, connectedLocs } = data;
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
                          <span class="font-mono font-bold tabular-nums shrink-0 text-[var(--primary)]">${escapeHtml(tPubYear(b.pubYear))}</span>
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
        bodyHtml = `
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-2 text-xs">
              <button type="button" data-planet-tab="overview" class="planet-tab-btn text-[var(--link)] font-semibold hover:underline cursor-pointer">
                ${ui('← Back to Overview', '← 返回概览')}
              </button>
              <span class="text-[var(--muted-foreground)] font-mono tabular-nums">${isZh() ? `${factions.length} 个阵营 · ${events.length} 个事件` : `${factions.length} factions · ${events.length} events`}</span>
            </div>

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

            <div class="space-y-2 pt-3 border-t border-[var(--card-border)]">
              <div class="ui-section-label">${ui('Notable Events Timeline', '重要历史事件时间轴')}</div>
              ${events.length ? `
                <div class="space-y-2">
                  ${events.map(ev => {
                    const evBook = BOOK_MAP[ev.id];
                    return `
                    <button type="button" data-planet-book="${escapeHtml(ev.id)}" class="w-full text-left bg-[var(--content)] rounded-lg px-3 py-2 border border-transparent hover:border-[var(--primary)] cursor-pointer space-y-0.5 transition-colors">
                      <div class="flex items-center justify-between gap-2 text-xs">
                        <span class="font-mono font-semibold text-[var(--primary)] truncate">${escapeHtml(ev.date)}</span>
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
            <h2 class="text-lg font-bold text-[var(--foreground)] leading-snug">${escapeHtml(tLoc(loc, 'name'))}</h2>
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
    function buildInspectorHtml(b) {
      if (!b) {
        return `<div class="text-xs sm:text-sm text-[var(--muted-foreground)] py-8 text-center">${ui('Select any book to inspect its full metadata, synopsis, and universe connections.', '请选择任意作品以查看完整元数据、剧情梗概与宇宙关联。')}</div>`;
      }
      const era = ERA_MAP[b.era];
      const track = TRACK_MAP[b.track];
      const prevEdges = ADJ_IN[b.id];
      const nextEdges = ADJ_OUT[b.id];

      const lEra = tEra(era);
      const lTrack = tTrack(track);
      const renderConnList = (edges, key, arrow) => {
        if (!edges.length) return `<span class="text-xs text-[var(--muted-foreground)]">${ui('None (standalone or arc boundary)', '无（独立作品或故事弧起点/终点）')}</span>`;
        return `<div class="flex flex-wrap gap-2">${edges.map(e => {
          const target = BOOK_MAP[e[key]];
          const badge = e.type === 'solid' ? ui('Series', '正传') : ui('Lore', '背景');
          return `
            <button type="button" data-jump-book="${target.id}" class="inspector-jump-btn inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs bg-[var(--content)] hover:bg-[var(--background)] text-[var(--foreground)] border border-transparent hover:border-[var(--primary)] cursor-pointer text-left transition-colors">
              <span class="text-[var(--muted-foreground)]">${arrow}</span>
              <span class="font-medium">${escapeHtml(tBookTitle(target))}</span>
              <span class="text-xs text-[var(--muted-foreground)]">· ${badge}</span>
            </button>
          `;
        }).join('')}</div>`;
      };

      const art = getSceneArt(b);
      const artKey = BOOK_ART_KEY[b.id] || 'heresy-siege';
      const dispCaption = tCaption(artKey, art.caption);
      const commitmentLabel = getFormatCommitmentLabel(b);
      const cues = getBookLoreCues(b);
      const backPlanet = state.planetBackId && GALAXY_LOC_MAP[state.planetBackId] ? GALAXY_LOC_MAP[state.planetBackId] : null;
      const backFaction = !backPlanet && state.factionBackId && FACTION_GUIDE_MAP[state.factionBackId] ? FACTION_GUIDE_MAP[state.factionBackId] : null;
      const dispTitle = tBookTitle(b);
      return `
        <div class="space-y-4">
          ${backPlanet ? `
            <button type="button" data-back-to-planet="${escapeHtml(backPlanet.id)}" class="inspector-back-planet inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
              ← ${ui('Back to ', '返回 ')}${escapeHtml(tLoc(backPlanet, 'name'))}
            </button>
          ` : (backFaction ? `
            <button type="button" data-back-to-faction="${escapeHtml(backFaction.id)}" class="inspector-back-faction inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--content)] text-[var(--link)] border border-transparent hover:border-[var(--primary)] cursor-pointer transition-colors">
              ← ${ui('Back to ', '返回 ')}${escapeHtml(tFactionGuide(backFaction).name)}
            </button>
          ` : '')}
          ${art.src ? `
            <div class="space-y-2">
              <img src="${art.src}" alt="${escapeHtml(dispCaption)}" width="360" height="144" loading="lazy" decoding="async" class="w-full h-36 object-cover rounded-xl" />
              <div class="text-xs text-[var(--muted-foreground)] italic">${escapeHtml(dispCaption)} · ${ui('Representative scene art (official covers linked below)', '代表性场景概念图（下方可跳转官方页面与维基）')}</div>
              ${buildOfficialLinksHtml(b.title, b.author)}
            </div>
          ` : ''}

          <!-- Identity -->
          <div class="space-y-2">
            <div class="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)]">
              <span class="inline-flex items-center gap-1.5 font-medium text-[var(--foreground)]">
                <span class="w-2 h-2 rounded-full" style="background: ${track.colorVar};"></span>
                ${escapeHtml(lTrack.name)}
              </span>
              <span>·</span>
              <span class="font-mono tabular-nums">#${b.order}</span>
              ${b.entryPoint ? `<span>·</span><span class="font-semibold" style="color: var(--warning);">${ui('★ Start Here', '★ 推荐入门')}</span>` : ''}
            </div>
            <h2 class="text-lg leading-snug">
              <span class="font-bold text-[var(--foreground)]">${escapeHtml(dispTitle)}</span>
              <span class="text-sm font-normal text-[var(--muted-foreground)]"> · ${escapeHtml(b.author)}</span>
            </h2>
            ${isZh() && dispTitle !== b.title ? `<div class="text-xs text-[var(--muted-foreground)]">${escapeHtml(b.title)}</div>` : ''}
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-mono tabular-nums font-bold" style="background: color-mix(in srgb, var(--primary) 16%, transparent); color: var(--link);">${ui('Released ', '出版于 ')}${escapeHtml(tPubYear(b.pubYear))}</span>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--content)] text-[var(--foreground)]">${escapeHtml(commitmentLabel)}</span>
              ${b.illustratedAnnotated ? `<span class="ia-edition-badge" title="${escapeHtml(tBookField(b, 'editionNote'))}">✦ ${ui('Illustrated & Annotated', '插图注释精装版')} · ${escapeHtml(b.illustratedAnnotated)}</span>` : ''}
            </div>
            <div class="text-xs font-medium text-[var(--muted-foreground)]">${escapeHtml(tBookSeries(b))}</div>
            ${b.editionNote ? `<div class="text-xs font-medium" style="color: var(--warning);">${escapeHtml(tBookField(b, 'editionNote'))}</div>` : ''}
            ${(b.secondaryTracks && b.secondaryTracks.length) ? `<div class="flex flex-wrap items-center gap-2 pt-1"><span class="text-xs text-[var(--muted-foreground)]">${ui('Cross-linked:', '交叉阵营线：')}</span>${b.secondaryTracks.map(st => `<span class="px-2 py-0.5 rounded-full text-xs bg-[var(--content)] text-[var(--foreground)]">${escapeHtml(tTrack(TRACK_MAP[st]).name)}</span>`).join('')}</div>` : ''}
          </div>

          <!-- Visual Lore Role & Quick Relationship Cues -->
          <div class="bg-[var(--content)] rounded-xl p-3.5 space-y-2.5 text-xs">
            <div class="flex items-center justify-between gap-2">
              <span class="ui-section-label">${ui('Lore Role &amp; Connections', '宇宙定位与关联线索')}</span>
              <span class="font-mono tabular-nums text-[var(--muted-foreground)]">${cues.totalLinks} ${ui(cues.totalLinks === 1 ? 'link' : 'links', '条关联')}</span>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              ${renderLoreRoleBadgesHtml(b, { max: 2 })}
            </div>
            ${getBookLoreRoles(b).includes('pre-retcon') ? `<p class="text-[11px] leading-relaxed" style="color: var(--warning);">${ui('Classic edition lore — key details were overwritten or revised in later Warhammer 40K editions.', '早期经典版本设定 —— 部分关键情节或背景在后续战锤40K版本中被重写或修订。')}</p>` : ''}
            ${(cues.isMajorShift || cues.hasDirectSequel || cues.isCrossFaction) ? `
              <div class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[var(--card-border)]">
                ${cues.isMajorShift ? `<span class="lore-cue-badge lore-cue-badge--shift">✦ ${ui('Major Shift', '重大剧变')}</span>` : ''}
                ${cues.hasDirectSequel ? `<span class="lore-cue-badge lore-cue-badge--sequel">→ ${ui('Direct Sequel', '正传续作')} (${cues.sequelCount})</span>` : ''}
                ${cues.isCrossFaction ? `<span class="lore-cue-badge lore-cue-badge--cross">⇄ ${ui('Cross-Faction', '跨阵营联动')}</span>` : ''}
              </div>
            ` : ''}
            ${cues.shiftId ? `
              <button type="button" data-open-shift="${escapeHtml(cues.shiftId)}" class="inspector-shift-btn ui-btn-secondary w-full justify-between text-xs">
                <span>✦ ${ui('Inspect linked Major Shift', '查看关联的重大宇宙剧变')}</span>
                <span aria-hidden="true">→</span>
              </button>
            ` : ''}
          </div>

          <!-- Core Facts (single tonal block, zero nested boxes) -->
          <dl class="grid grid-cols-2 gap-4 bg-[var(--content)] rounded-lg p-4 text-xs">
            <div class="space-y-1">
              <dt class="text-[var(--muted-foreground)]">${ui('Author', '作者')}</dt>
              <dd class="font-semibold text-[var(--foreground)]">${escapeHtml(b.author)}</dd>
            </div>
            <div class="space-y-1">
              <dt class="text-[var(--muted-foreground)]">${ui('Published', '出版年份')}</dt>
              <dd class="font-semibold font-mono tabular-nums text-[var(--foreground)]">${escapeHtml(tPubYear(b.pubYear))}</dd>
            </div>
            <div class="space-y-1">
              <dt class="text-[var(--muted-foreground)]">${ui('In-Universe Date', '故事内年代')}</dt>
              <dd class="font-semibold font-mono tabular-nums text-[var(--foreground)]">${escapeHtml(b.inUniverseDate)}</dd>
            </div>
            <div class="space-y-1">
              <dt class="text-[var(--muted-foreground)]">${ui('Era', '所属纪元')}</dt>
              <dd class="font-semibold text-[var(--foreground)]">${escapeHtml(lEra.short)}</dd>
            </div>
          </dl>

          <!-- Key Event Callout -->
          <div class="bg-[var(--content)] border-l-4 rounded-r-lg px-4 py-2 text-xs space-y-1" style="border-left-color: ${track.colorVar};">
            <div class="ui-section-label">${ui('Key Universe Event', '关键宇宙事件')}</div>
            <div class="font-semibold text-[var(--foreground)]">${escapeHtml(tBookField(b, 'keyEvent'))}</div>
          </div>

          <!-- Galaxy Location Cross-Link -->
          ${(() => {
            const loc = GALAXY_LOC_MAP[getBookGalaxyLocId(b)];
            if (!loc) return '';
            return `
              <button type="button" data-show-on-map="${escapeHtml(loc.id)}" data-map-focus-book="${escapeHtml(b.id)}"
                class="inspector-map-btn w-full text-left px-3.5 py-2.5 rounded-lg text-xs bg-[var(--content)] border border-transparent hover:border-[var(--primary)] cursor-pointer flex items-center justify-between gap-2 transition-colors">
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5 font-semibold text-[var(--foreground)] truncate">
                    <span class="w-2 h-2 rounded-full shrink-0" style="background: ${loc.color};"></span>
                    <span class="truncate">${escapeHtml(tLoc(loc, 'name'))}</span>
                  </div>
                  <div class="text-[var(--muted-foreground)] truncate">${escapeHtml(tLoc(loc, 'seg'))} · ${escapeHtml(tLoc(loc, 'side'))}</div>
                </div>
                <span class="text-[var(--primary)] font-semibold shrink-0">${ui('Map →', '星图 →')}</span>
              </button>
            `;
          })()}

          <!-- Factions -->
          <div class="space-y-2">
            <div class="ui-section-label">${ui('Primary Factions', '主要阵营')}</div>
            <div class="flex flex-wrap gap-2">
              ${b.factions.map(f => `<span class="px-2 py-1 rounded-md text-xs bg-[var(--content)] text-[var(--foreground)]">${escapeHtml(tFaction(f))}</span>`).join('')}
            </div>
          </div>

          <!-- Synopsis -->
          <div class="space-y-2">
            <div class="ui-section-label">${ui('What Happens', '剧情梗概')}</div>
            <p class="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed prose-measure">${escapeHtml(tBookField(b, 'synopsis'))}</p>
          </div>

          <!-- Lore Significance -->
          <div class="space-y-2">
            <div class="ui-section-label">${ui('Why It Matters', '设定意义')}</div>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed prose-measure">${escapeHtml(tBookField(b, 'loreSignificance'))}</p>
          </div>

          <!-- Omnibus Edition -->
          <div class="space-y-2 pt-4 border-t border-[var(--card-border)]">
            <div class="ui-section-label">${ui('Collected in Omnibus', '合集收录情况')}</div>
            ${(BOOK_TO_OMNIS[b.id] && BOOK_TO_OMNIS[b.id].length)
              ? `<div class="space-y-2">${BOOK_TO_OMNIS[b.id].map(o => `
                  <button type="button" data-pin-omni="${o.id}" class="inspector-omni-btn w-full text-left px-4 py-2 rounded-lg text-xs bg-[var(--content)] border border-transparent hover:border-[var(--chart-6)] cursor-pointer space-y-1 transition-colors">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-bold text-[var(--foreground)]">${escapeHtml(tOmniTitle(o))}</span>
                      <span class="font-semibold" style="color: ${o.status === 'New / Announced' ? 'var(--warning)' : 'var(--chart-6)'};">${escapeHtml(tOmniStatus(o))}</span>
                    </div>
                    <div class="text-[var(--muted-foreground)]">${escapeHtml(tPubYear(o.pubYear))} · ${escapeHtml(tOmniField(o, 'extraContents'))}</div>
                  </button>
                `).join('')}</div>`
              : `<div class="text-xs text-[var(--muted-foreground)]">${ui('Sold individually (no English omnibus yet)', '单行本出版（暂无英文合集收录）')}</div>`
            }
          </div>

          <!-- Connections -->
          <div class="space-y-4 pt-4 border-t border-[var(--card-border)]">
            <div class="space-y-2">
              <div class="ui-section-label">${ui('Leads Into This', '前置阅读 / 铺垫')}</div>
              ${renderConnList(prevEdges, 'from', '←')}
            </div>
            <div class="space-y-2">
              <div class="ui-section-label">${ui('Next & Consequences', '后续阅读 / 影响')}</div>
              ${renderConnList(nextEdges, 'to', '→')}
            </div>
          </div>

          <!-- Single Primary CTA + Prerequisite Slicer + Reading Guide Cross-Link -->
          <div class="pt-4 border-t border-[var(--card-border)] space-y-2">
            <button type="button" id="open-path-slicer-btn" data-book="${b.id}" class="ui-btn-primary w-full">
              ${ui('Path to this book', '查看本书前置阅读路线')}
            </button>
            <button type="button" id="locate-in-graph-btn" data-book="${b.id}" class="ui-btn-secondary w-full">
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
              <div class="text-xs text-[var(--muted-foreground)] italic">${escapeHtml(dispCap)} · ${ui('Representative scene art (official covers linked below)', '代表性场景概念图（下方可跳转官方页面与维基）')}</div>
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
                return `
                  <button type="button" data-jump-book="${bk.id}" class="inspector-jump-btn w-full text-left px-4 py-2 rounded-lg text-xs bg-[var(--content)] border border-transparent hover:border-[var(--primary)] cursor-pointer flex items-center justify-between gap-2 transition-colors">
                    <div>
                      <div class="font-semibold text-[var(--foreground)] flex flex-wrap items-center gap-1.5">
                        <span>${escapeHtml(tBookTitle(bk))}</span>
                      </div>
                      <div class="flex flex-wrap items-center gap-1 py-0.5">${renderLoreRoleBadgesHtml(bk, { compact: true, max: 2 })}</div>
                      <div class="text-[var(--muted-foreground)]">${escapeHtml(tBookSeries(bk))} · ${escapeHtml(bk.inUniverseDate)}</div>
                    </div>
                    <span class="text-[var(--primary)] font-semibold shrink-0">${ui('Inspect →', '详情 →')}</span>
                  </button>
                `;
              }).join('')}
            </div>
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
              ${isFiltered ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-semibold" style="background: color-mix(in srgb, var(--primary) 16%, transparent); color: var(--primary);">${ui('Filter Active', '已启用筛选')}</span>` : ''}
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
                  <span class="text-xs text-[var(--primary)] font-semibold shrink-0">→</span>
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
                    <span class="text-[var(--primary)]">→</span>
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
                  <button type="button" id="faction-toggle-all-books" class="text-xs font-semibold text-[var(--primary)] hover:underline cursor-pointer">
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
          state.selectedFactionGuideId = null;
          state.factionBackId = null;
          state.selectedId = null;
          state.pinnedOmniId = null;
          state.selectedMapLocId = wid;
          state.planetDrawerTab = 'overview';
          state.planetBackId = null;
          state.drawerOpen = true;
          lastDrawerKey = null;
          switchTab('map');
          renderStartHereBanner(false);
          renderGalaxyMap();
          renderInspector();
          syncDrawerDom();
        });
      });

      rootEl.querySelectorAll('[data-jump-faction]').forEach(btn => {
        btn.addEventListener('click', () => {
          openFactionGuide(btn.dataset.jumpFaction, { toggle: false });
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
          openDetailDrawer();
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
          state.selectedMapLocId = btn.dataset.showOnMap;
          state.planetDrawerTab = 'overview';
          state.planetBackId = null;
          state.selectedId = null;
          state.pinnedOmniId = null;
          state.drawerOpen = true;
          lastDrawerKey = null;
          switchTab('map');
          renderGalaxyMap();
          renderInspector();
          syncDrawerDom();
        });
      });

      rootEl.querySelectorAll('.inspector-omni-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const oid = btn.dataset.pinOmni;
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

      rootEl.querySelectorAll('.inspector-shift-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const sid = btn.dataset.openShift;
          state.shiftsMode = 'chain';
          state.shiftsCategory = 'all';
          state.drawerOpen = false;
          switchTab('shifts');
          pushAppUrl({ tab: 'shifts', shiftsTab: 'chain' });
          requestAnimationFrame(() => {
            const el = sid && document.getElementById('shift-card-' + sid);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              pulseElement(el.querySelector('.shift-card') || el);
            }
          });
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

      const locateBtn = rootEl.querySelector('#locate-in-graph-btn');
      if (locateBtn) {
        locateBtn.addEventListener('click', () => {
          const bid = locateBtn.dataset.book;
          const expanded = ensureBookVisibleForJump(bid);
          state.selectedId = bid;
          state.focusedGraphId = bid;
          state.activePathId = null;
          state.pinnedOmniId = null;
          switchTab('graph');
          if (expanded) pushAppUrl({ tab: 'graph', book: bid, scope: 'all' });
          openDetailDrawer();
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
                    <span class="text-xs font-semibold text-[var(--primary)] shrink-0">${ui('Open →', '打开 →')}</span>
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
                  <span class="text-xs sm:text-sm font-bold text-[var(--foreground)] group-hover:text-[var(--primary)] leading-snug">${escapeHtml(tBookTitle(b))}</span>
                </div>
                <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5">${escapeHtml(b.author)} · <span class="font-mono tabular-nums">${escapeHtml(tPubYear(b.pubYear))}</span></div>
              </button>
              <span class="path-conf-badge ${conf.cls} shrink-0">${escapeHtml(conf.label)}</span>
            </div>
            <div class="flex flex-wrap items-center gap-1">${renderLoreRoleBadgesHtml(b, { compact: true, max: 2, micro: true })}</div>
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
              <div class="ui-section-label" style="color: var(--primary);">${ui('REQUIRED', '必读前置')}</div>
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
            <div class="path-slicer-row" style="border-color: var(--primary);">
              <div class="text-xs sm:text-sm font-bold text-[var(--foreground)]">${escapeHtml(tBookTitle(target))}</div>
              <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5">${escapeHtml(target.author)} · <span class="font-mono tabular-nums">${escapeHtml(tPubYear(target.pubYear))}</span></div>
              <div class="flex flex-wrap items-center gap-1 mt-1.5">${renderLoreRoleBadgesHtml(target, { compact: true, max: 2, micro: true })}</div>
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
          ? 'omni:' + state.pinnedOmniId + ':back:' + backKey + ':' + state.lang
          : (isBook
            ? 'book:' + state.selectedId + ':back:' + backKey + ':' + state.lang
            : (isFaction
              ? `faction:${state.selectedFactionGuideId}:${state.activeFactionGuideId === state.selectedFactionGuideId ? 'filt' : 'idle'}:${state.factionShowAllBooks ? 'all' : 'cap'}:${state.lang}`
              : (isPlanet
                ? `planet:${state.selectedMapLocId}:${state.planetDrawerTab}:${state.mapShowAllBooks ? 'all' : 'filt'}:${state.mapTimelineEra}:${state.mapTimelineMode}:${state.search}:${state.track}:${state.lang}`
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
        state.planetBackId = null;
        state.planetDrawerTab = 'overview';
        state.mapShowAllBooks = false;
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
      if (state.layoutMode === 'horizontal') {
        const scroller = document.getElementById('horiz-node-scroll');
        const canvas = document.getElementById('horiz-canvas');
        const pos = horizLayout.nodePos && horizLayout.nodePos[bookId];
        if (scroller && canvas && pos) {
          const sRect = scroller.getBoundingClientRect();
          window.scrollTo({ top: Math.max(0, window.scrollY + sRect.top - 16), behavior: instant ? 'auto' : 'smooth' });
          const hz = parseFloat(getComputedStyle(canvas).zoom) || 1;
          scroller.scrollTo({
            left: Math.max(0, (pos.x + pos.w / 2) * hz - scroller.clientWidth / 2),
            top: Math.max(0, (pos.y + pos.h / 2) * hz - scroller.clientHeight / 2),
            behavior: instant ? 'auto' : 'smooth'
          });
        }
        return;
      }
      const card = document.querySelector(`[data-book-card="${bookId}"]`);
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const targetTop = Math.max(0, window.scrollY + rect.top - (window.innerHeight / 2) + (rect.height / 2));
      window.scrollTo({ top: targetTop, behavior: instant ? 'auto' : 'smooth' });
    }

    function scrollToOmniInGraph(omniId, instant) {
      const card = document.querySelector(`[data-omni-card="${omniId}"]`);
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const targetTop = Math.max(0, window.scrollY + rect.top - (window.innerHeight / 2) + (rect.height / 2));
      window.scrollTo({ top: targetTop, behavior: instant ? 'auto' : 'smooth' });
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
          pushAppUrl({ tab: nextTab, scope: (state.scopeMode !== 'core' && (nextTab === 'graph' || nextTab === 'table')) ? state.scopeMode : undefined });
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
    }

    function updateStats() {
      const filtered = getFilteredBooks();
      const sbEl = document.getElementById('stat-books');
      if (sbEl) sbEl.textContent = `${filtered.length} / ${BOOKS.length}`;

      const authors = new Set();
      filtered.forEach(b => parseBookAuthorBuckets(b.author).forEach(n => { if (n !== VARIOUS_AUTHORS_BUCKET) authors.add(n); }));
      const saEl = document.getElementById('stat-authors');
      if (saEl) saEl.textContent = String(authors.size);
      const seEl = document.getElementById('stat-entries');
      if (seEl) seEl.textContent = String(filtered.filter(b => b.entryPoint).length);
      const statLinksEl = document.getElementById('stat-links');
      if (statLinksEl) statLinksEl.textContent = String(EDGES.length);
      const omniBadge = document.getElementById('omni-count-badge');
      if (omniBadge) omniBadge.textContent = String(OMNIBUSES.length);

      // Search clear button & Entry toggle visual state
      const rawQuery = state.search.trim();
      const searchClearBtn = document.getElementById('search-clear-btn');
      if (searchClearBtn) searchClearBtn.classList.toggle('hidden', !state.search.length);
      const entryLabel = document.getElementById('entry-only-label');
      if (entryLabel) entryLabel.classList.toggle('is-checked', state.entryOnly);

      // Highlight reset button only when filters or focus are active
      const allFormatsSelected = !state.formats || state.formats.size === ALL_FORMATS.length;
      const hasAnyFilter = Boolean(state.scopeMode !== 'core' || rawQuery || state.era !== 'all' || state.track !== 'all' || !allFormatsSelected || state.entryOnly || (state.cueFilter && state.cueFilter !== 'all') || (state.catalogSort && state.catalogSort !== 'chronological') || state.activeFactionGuideId || state.selectedFactionGuideId || state.focusedGraphId || state.activePathId || state.pinnedOmniId || state.drawerOpen);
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
      else if (tab === 'primer') renderPrimerStarters();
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
        state.spoilerShield = localStorage.getItem('w40k_spoiler_shield') === '1';
        const savedStarterMode = localStorage.getItem('w40k_starter_mode');
        if (savedStarterMode === 'vibe' || savedStarterMode === 'faction') state.starterMode = savedStarterMode;
      } catch (e) {}
      renderStartHereBanner(true);

      const eraSelect = document.getElementById('era-select');
      ERAS.forEach(e => {
        const opt = document.createElement('option');
        opt.value = e.id;
        opt.textContent = `${e.short} — ${e.name}`;
        eraSelect.appendChild(opt);
      });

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

      // Data Table Books | Authors sub-tab buttons
      document.querySelectorAll('[data-table-sub]').forEach(btn => {
        btn.addEventListener('click', () => {
          const next = btn.dataset.tableSub === 'authors' ? 'authors' : 'books';
          if (state.tableSubTab === next) return;
          state.tableSubTab = next;
          syncAuthorsUrl(false);
          renderTable();
        });
      });

      // Mobile filters toggle
      document.getElementById('toggle-filters-btn').addEventListener('click', () => {
        document.getElementById('filter-bar').classList.toggle('hidden');
      });

      // 3-Tier Scope Toggle: Essential (29) | Main & Starters (127) | All Entries (353)
      document.querySelectorAll('.scope-toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextMode = btn.dataset.scopeChoice;
          if (!['essential', 'core', 'all'].includes(nextMode) || state.scopeMode === nextMode) return;
          state.scopeMode = nextMode;
          state.autoExpandedNotice = null;
          pushAppUrl({
            tab: state.activeTab,
            era: state.era !== 'all' ? state.era : undefined,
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
        state.search = '';
        state.era = 'all';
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
      const mapTlSlider = document.getElementById('map-timeline-slider');
      if (mapTlSlider) {
        mapTlSlider.addEventListener('input', (ev) => {
          const v = Number(ev.target.value);
          if (v <= 0) setMapTimelineEra('all');
          else setMapTimelineEra(ERAS[Math.min(ERAS.length - 1, v - 1)].id);
        });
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
        });
      });
      const mapLabelsBtn = document.getElementById('map-toggle-labels-btn');
      if (mapLabelsBtn) {
        mapLabelsBtn.addEventListener('click', () => {
          state.showMapLabels = !state.showMapLabels;
          renderGalaxyMap();
        });
      }
      const mapClearBtn = document.getElementById('map-clear-loc-btn');
      if (mapClearBtn) {
        mapClearBtn.addEventListener('click', () => {
          state.selectedMapLocId = null;
          state.planetBackId = null;
          state.planetDrawerTab = 'overview';
          state.mapShowAllBooks = false;
          state.mapZoom = 1;
          state.mapPanX = 0;
          state.mapPanY = 0;
          if (state.activeTab === 'map' && !state.selectedId && !state.pinnedOmniId) {
            state.drawerOpen = false;
          }
          renderGalaxyMap();
          renderInspector();
          syncDrawerDom();
        });
      }
      const mapZoomIn = document.getElementById('map-zoom-in-btn');
      const mapZoomOut = document.getElementById('map-zoom-out-btn');
      const mapZoomReset = document.getElementById('map-zoom-reset-btn');
      if (mapZoomIn) {
        mapZoomIn.addEventListener('click', () => {
          state.mapZoom = Math.min(2.4, Math.round(((state.mapZoom || 1) + 0.25) * 100) / 100);
          applyMapViewportTransform();
        });
      }
      if (mapZoomOut) {
        mapZoomOut.addEventListener('click', () => {
          state.mapZoom = Math.max(1, Math.round(((state.mapZoom || 1) - 0.25) * 100) / 100);
          if (state.mapZoom <= 1) { state.mapPanX = 0; state.mapPanY = 0; }
          applyMapViewportTransform();
        });
      }
      if (mapZoomReset) {
        mapZoomReset.addEventListener('click', () => {
          state.mapZoom = 1;
          state.mapPanX = 0;
          state.mapPanY = 0;
          applyMapViewportTransform();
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
    }

    // =========================================================================
    // 11. SITE COLOPHON & ARCHITECTURAL CREDIT COMPONENT
    // =========================================================================
    const COLOPHON_CREDIT = {
      label: 'Crafted by',
      zhLabel: '设计与开发',
      name: 'JIN',
      href: null,                      // Optional: internal path or external https:// URL
      version: 'v0.04',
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

    function openCmdPalette() {
      const bd = document.getElementById('cmd-palette-backdrop');
      const inp = document.getElementById('cmd-palette-input');
      if (!bd || !inp) return;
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
        }
      });
    }

    init();
  