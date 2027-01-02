export type ArcNodeTone = 'active' | 'turned' | 'daemon' | 'dead' | 'missing' | 'stasis' | 'na';

export interface ArcEraStep {
  eraLabel: string;
  tag: string;
  detail: string;
  tone: ArcNodeTone;
}

export interface PowerArcProfile {
  factionSlug: string;
  thenLabel: string;
  usedToBe: string;
  nowSummary: string;
  steps: [ArcEraStep, ArcEraStep, ArcEraStep, ArcEraStep];
}

export const POWER_ARC_PROFILES: Record<string, PowerArcProfile> = {
  /* ===================== LOYALIST PRIMARCHS (9) ===================== */
  'pm-guilliman': {
    factionSlug: 'ultramarines',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Cool-headed statesman, logistician, and idealistic builder who believed reason could rule the stars.',
    nowSummary: 'Awakened as Lord Commander; weary, grieving the ruined Imperium while steering the Indomitus Crusade.',
    steps: [
      { eraLabel: '30K', tag: 'Statesman', detail: 'Built Ultramar’s efficient Five Hundred Worlds.', tone: 'active' },
      { eraLabel: 'Heresy', tag: 'Calth', detail: 'Betrayed by Word Bearers; founded Imperium Secundus.', tone: 'active' },
      { eraLabel: 'Scouring', tag: 'Stasis', detail: 'Wrote Codex Astartes; mortally poisoned by Fulgrim.', tone: 'stasis' },
      { eraLabel: 'M42', tag: 'Regent', detail: 'Resurrected post-Rift to command Imperium Sanctus.', tone: 'active' },
    ],
  },
  'pm-lion': {
    factionSlug: 'dark-angels',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Secretive, ruthless, solitary apex hunter who trusted almost no one—even his own brothers.',
    nowSummary: 'Awakened older and gentler; forgiving redeemed Fallen ("The Risen") and shielding Imperium Nihilus.',
    steps: [
      { eraLabel: '30K', tag: 'Hunter', detail: 'Led the secretive First Legion across lethal campaigns.', tone: 'active' },
      { eraLabel: 'Heresy', tag: 'Thramas', detail: 'Broke the Night Lords; hunted Curze across Ultramar.', tone: 'active' },
      { eraLabel: 'Scouring', tag: 'Slumber', detail: 'Caliban shattered; betrayed by Luther, slept in the Rock.', tone: 'stasis' },
      { eraLabel: 'M42', tag: 'Protector', detail: 'Returned in Nihilus, redeeming Risen & dueling Angron.', tone: 'active' },
    ],
  },
  'pm-russ': {
    factionSlug: 'space-wolves',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Boisterous, cunning savage masking fierce loyalty behind the myth of the Emperor’s Executioner.',
    nowSummary: 'Vanished into the Eye of Terror swearing to return for the “Wolftime”—his Legion still waits.',
    steps: [
      { eraLabel: '30K', tag: 'Wolf King', detail: 'Forged the fierce Fenrisian brotherhood.', tone: 'active' },
      { eraLabel: 'Heresy', tag: 'Prospero', detail: 'Deceived into burning Prospero; later wounded Horus.', tone: 'turned' },
      { eraLabel: 'Scouring', tag: 'Vanished', detail: 'Left for the Eye of Terror promising to return.', tone: 'missing' },
      { eraLabel: 'M42', tag: 'Myth', detail: 'Unconfirmed fate; Wolves still listen for the Wolftime.', tone: 'missing' },
    ],
  },
  'pm-khan': {
    factionSlug: 'white-scars',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Independent philosopher-warrior who prized speed, freedom, and truth over Imperial politics.',
    nowSummary: 'Lost chasing Drukhari raiders into the Webway; presumed alive somewhere in Commorragh’s depths.',
    steps: [
      { eraLabel: '30K', tag: 'Outrider', detail: 'Kept the White Scars free from courtly intrigues.', tone: 'active' },
      { eraLabel: 'Heresy', tag: 'Lion’s Gate', detail: 'Chose Terra; retook Lion’s Gate and broke Mortarion.', tone: 'active' },
      { eraLabel: 'Scouring', tag: 'Webway', detail: 'Pursued Drukhari raiders straight into the Webway.', tone: 'missing' },
      { eraLabel: 'M42', tag: 'Missing', detail: 'Chogoris legends claim the Warhawk still hunts.', tone: 'missing' },
    ],
  },
  'pm-dorn': {
    factionSlug: 'imperial-fists',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Stoic, uncompromising bulwark whose rigid sense of duty shouldered Terra’s entire defense.',
    nowSummary: 'Grief-broken by the Siege and Iron Cage; presumed dead aboard a Chaos cruiser, though only a hand was found.',
    steps: [
      { eraLabel: '30K', tag: 'Praetorian', detail: 'Chosen architect of the Imperial Palace defenses.', tone: 'active' },
      { eraLabel: 'Heresy', tag: 'Siege', detail: 'Held the Palace walls against overwhelming odds.', tone: 'active' },
      { eraLabel: 'Scouring', tag: 'Disappeared', detail: 'Broke at the Iron Cage; vanished in a 1st Black Crusade.', tone: 'missing' },
      { eraLabel: 'M42', tag: 'Unresolved', detail: 'Only his severed hand remains in the Phalanx.', tone: 'missing' },
    ],
  },
  'pm-corax': {
    factionSlug: 'raven-guard',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Brooding liberator and stealth master torn apart by guilt after Isstvan V and flawed clones.',
    nowSummary: 'Stalks the Eye of Terror reshaped by shadow and rage, actively hunting Lorgar and Word Bearers.',
    steps: [
      { eraLabel: '30K', tag: 'Liberator', detail: 'Freed Deliverance; prized stealth over glory.', tone: 'active' },
      { eraLabel: 'Heresy', tag: 'Isstvan V', detail: 'Legion shattered; failed Raptor experiments haunted him.', tone: 'turned' },
      { eraLabel: 'Scouring', tag: 'Exile', detail: 'Sailed into the Eye of Terror whispering “Nevermore.”', tone: 'missing' },
      { eraLabel: 'M42', tag: 'Shadow', detail: 'Warp-changed hunter stalking traitor Legion worlds.', tone: 'missing' },
    ],
  },
  'pm-vulkan': {
    factionSlug: 'salamanders',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Compassionate, self-sacrificing artisan-smith—the most humane Primarch, yet an immortal Perpetual.',
    nowSummary: 'Last seen fighting the Beast in M32; Salamanders still search for his artefacts to summon him.',
    steps: [
      { eraLabel: '30K', tag: 'Forgemaster', detail: 'Cherished ordinary human lives above glory.', tone: 'active' },
      { eraLabel: 'Heresy', tag: 'Tortured', detail: 'Endured Curze’s wrath; returned to defend Terra’s heart.', tone: 'turned' },
      { eraLabel: 'Scouring', tag: 'War of Beast', detail: 'Resurfaced in M32; hurled into a reactor with the Beast.', tone: 'missing' },
      { eraLabel: 'M42', tag: 'Awaited', detail: 'Chapter collects relics awaiting his promised return.', tone: 'missing' },
    ],
  },
  'pm-sanguinius': {
    factionSlug: 'blood-angels',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Beloved, noble angel carrying foresight of his own death and the hidden curse of the Red Thirst.',
    nowSummary: 'Dead since the Siege; his sacrifice still echoes through the Black Rage and Blood Angels’ faith.',
    steps: [
      { eraLabel: '30K', tag: 'Great Angel', detail: 'Symbol of hope across the entire Crusade.', tone: 'active' },
      { eraLabel: 'Heresy', tag: 'Eternity Gate', detail: 'Held the Gate and slew Ka’Bandha & Angron.', tone: 'active' },
      { eraLabel: 'Siege', tag: 'Slain', detail: 'Struck down by Horus aboard the Vengeful Spirit.', tone: 'dead' },
      { eraLabel: 'M42', tag: 'Echo', detail: 'Dead, yet remembered through visions & the Black Rage.', tone: 'dead' },
    ],
  },
  'pm-ferrus': {
    factionSlug: 'iron-hands',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Blunt, fiercely disciplined perfectionist demanding absolute strength and despising weakness.',
    nowSummary: 'First Primarch slain in the Heresy; his death fractured the Iron Hands into cold machine logic.',
    steps: [
      { eraLabel: '30K', tag: 'Iron Lord', detail: 'Led Medusa’s unforgiving technological ethos.', tone: 'active' },
      { eraLabel: 'Heresy', tag: 'Beheaded', detail: 'Betrayed and slain by his best friend Fulgrim on Isstvan V.', tone: 'dead' },
      { eraLabel: 'Scouring', tag: 'Trauma', detail: 'Iron Hands repressed grief through cybernetic purge.', tone: 'dead' },
      { eraLabel: 'M42', tag: 'Dead', detail: 'Legacy drives the Chapter’s cold obsession with iron.', tone: 'dead' },
    ],
  },

  /* ===================== TRAITOR PRIMARCHS (9) ===================== */
  'pm-angron': {
    factionSlug: 'world-eaters',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'An empath-warrior mutilated by Butcher’s Nails; broken by slavery and furious at the Emperor.',
    nowSummary: 'Immortal engine of slaughter for Khorne—destroyed the Choral Engine and duels Lion El’Jonson.',
    steps: [
      { eraLabel: '30K', tag: 'Gladiator', detail: 'Empathy crushed by Nails; forced to leave his kin to die.', tone: 'turned' },
      { eraLabel: 'Heresy', tag: 'Ascended', detail: 'Forced into Daemon Princehood by Lorgar on Nuceria.', tone: 'daemon' },
      { eraLabel: 'Scouring', tag: 'Warped', detail: 'Rampaged across the galaxy whenever summoned.', tone: 'daemon' },
      { eraLabel: 'M42', tag: 'Unleashed', detail: 'Shattered Malakbael; reforms rapidly in blood.', tone: 'daemon' },
    ],
  },
  'pm-mortarion': {
    factionSlug: 'death-guard',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Bitter, resilient tyrant-slayer who hated psykers and endured poison through sheer stubbornness.',
    nowSummary: 'Ironic Daemon Prince of Nurgle; forced back into the Garden after clashing with Guilliman at Iax.',
    steps: [
      { eraLabel: '30K', tag: 'Reaper', detail: 'Liberated Barbarus; resentful of the Emperor’s steal.', tone: 'active' },
      { eraLabel: 'Heresy', tag: 'Damned', detail: 'Betrayed by Typhon; submitted to Nurgle to spare his sons.', tone: 'daemon' },
      { eraLabel: 'Scouring', tag: 'Plague Lord', detail: 'Ruled the Plague Planet across millennia.', tone: 'daemon' },
      { eraLabel: 'M42', tag: 'Humbled', detail: 'Invaded Ultramar; chastised after Godblight.', tone: 'daemon' },
    ],
  },
  'pm-magnus': {
    factionSlug: 'thousand-sons',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Curious, arrogant scholar who genuinely wished to enlighten humanity—blind to Warp manipulation.',
    nowSummary: 'Shattered Daemon Prince of Tzeentch; rules Sortiarius in realspace and wages war on Terra & Fenris.',
    steps: [
      { eraLabel: '30K', tag: 'Scholar', detail: 'Pursued forbidden knowledge despite Nikaea’s ban.', tone: 'active' },
      { eraLabel: 'Heresy', tag: 'Folly', detail: 'Broke the Webway; soul shattered; fell to Tzeentch.', tone: 'daemon' },
      { eraLabel: 'Scouring', tag: 'Rubric', detail: 'Curated revenge from the Planet of the Sorcerers.', tone: 'daemon' },
      { eraLabel: 'M42', tag: 'In Realspace', detail: 'Dragged Sortiarius out of the Eye; strikes Fenris & Luna.', tone: 'daemon' },
    ],
  },
  'pm-fulgrim': {
    factionSlug: 'emperors-children',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Obsessive aesthete chasing perfection in art and war—corrupted by the Laer blade’s whispers.',
    nowSummary: 'Serpentine Daemon Prince of Slaanesh; bored, cruel, and now stepping back out into realspace wars.',
    steps: [
      { eraLabel: '30K', tag: 'Perfection', detail: 'Strived relentlessly to prove his Legion’s excellence.', tone: 'active' },
      { eraLabel: 'Heresy', tag: 'Corrupted', detail: 'Slew Ferrus; ascended at Iydris through excess.', tone: 'daemon' },
      { eraLabel: 'Scouring', tag: 'Poisoner', detail: 'Entombed Guilliman in stasis; vanished in pleasure.', tone: 'daemon' },
      { eraLabel: 'M42', tag: 'Re-emerging', detail: 'Heir to Slaanesh’s whims; returning to M42 battlefields.', tone: 'daemon' },
    ],
  },
  'pm-perturabo': {
    factionSlug: 'iron-warriors',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Brilliant, paranoid siege engineer who craved appreciation as a builder yet got only thankless grinding.',
    nowSummary: 'Cold Daemon Prince holding Medrengard; still pulling industrial war strings behind Abaddon & Vashtorr.',
    steps: [
      { eraLabel: '30K', tag: 'Architect', detail: 'Master logician burdened with the bloodiest sieges.', tone: 'turned' },
      { eraLabel: 'Heresy', tag: 'Carried War', detail: 'Carried Horus’s siege while allies fell to madness.', tone: 'turned' },
      { eraLabel: 'Scouring', tag: 'Ascended', detail: 'Trapped Dorn in the Iron Cage; ascended to Daemonhood.', tone: 'daemon' },
      { eraLabel: 'M42', tag: 'Mastermind', detail: 'Forges Daemon engines from Medrengard in the Rift.', tone: 'daemon' },
    ],
  },
  'pm-lorgar': {
    factionSlug: 'word-bearers',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Devout, gentle zealot desperate for meaning—turned from Emperor-worship to Chaos after Monarchia.',
    nowSummary: 'Emerged from 10,000 years of meditation to preach the Primordial Truth in the open post-Rift.',
    steps: [
      { eraLabel: '30K', tag: 'Preacher', detail: 'Humiliated at Monarchia; sought new gods in the Eye.', tone: 'turned' },
      { eraLabel: 'Heresy', tag: 'Architect', detail: 'Engineered the Ruinstorm & Calth betrayal.', tone: 'turned' },
      { eraLabel: 'Scouring', tag: 'Ascended', detail: 'Retreated into 10,000-year isolation on Sicarus.', tone: 'daemon' },
      { eraLabel: 'M42', tag: 'Awakened', detail: 'Reported leading Word Bearers out into M42.', tone: 'daemon' },
    ],
  },
  'pm-alpharius': {
    factionSlug: 'alpha-legion',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Enigmatic twin spy-masters valuing misdirection, pride in cleverness, and layered schemes.',
    nowSummary: 'At least one twin fell to Dorn at Pluto; whether Omegon lives—or which side they serve—stays murky.',
    steps: [
      { eraLabel: '30K', tag: 'Twins', detail: 'Secretly two Primarchs operating as one shadow.', tone: 'active' },
      { eraLabel: 'Heresy', tag: 'Split/Dead', detail: 'One twin slain by Dorn on Pluto; tangled loyalties.', tone: 'turned' },
      { eraLabel: 'Scouring', tag: 'Fractured', detail: 'Supposed duel with Guilliman at Eskrador disputed.', tone: 'missing' },
      { eraLabel: 'M42', tag: 'Mystery', detail: 'Warbands fight blindly with “I am Alpharius.”', tone: 'missing' },
    ],
  },
  'pm-curze': {
    factionSlug: 'night-lords',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Haunted vigilante convinced his grim visions were unchangeable fate—ruled through pure terror.',
    nowSummary: 'Died willingly by assassin blade to prove his fatalism right, leaving his Legion broken & bitter.',
    steps: [
      { eraLabel: '30K', tag: 'Night Haunter', detail: 'Pacified Nostramo solely by fear; wracked by visions.', tone: 'turned' },
      { eraLabel: 'Heresy', tag: 'Madness', detail: 'Tormented Vulkan; hunted across Imperium Secundus.', tone: 'turned' },
      { eraLabel: 'Scouring', tag: 'Executed', detail: 'Let assassin M’Shen kill him: “Death is nothing.”', tone: 'dead' },
      { eraLabel: 'M42', tag: 'Dead', detail: 'His broken sons still raid for bitter survival.', tone: 'dead' },
    ],
  },
  'pm-horus': {
    factionSlug: 'sons-of-horus',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Charismatic, beloved golden son—Warmaster of Mankind hollowed out by ambition and Chaos whispers.',
    nowSummary: 'Utterly slain and erased aboard the Vengeful Spirit; his shadow haunts both Abaddon and the Imperium.',
    steps: [
      { eraLabel: '30K', tag: 'Warmaster', detail: 'Most trusted son, beloved across all Legions.', tone: 'active' },
      { eraLabel: 'Heresy', tag: 'Corrupted', detail: 'Fell at Davin; became vessel of all four Chaos Gods.', tone: 'daemon' },
      { eraLabel: 'Siege', tag: 'Erased', detail: 'Slew Sanguinius, then destroyed by the Emperor.', tone: 'dead' },
      { eraLabel: 'M42', tag: 'Dead', detail: 'Legacy rejected by Abaddon, yet cursed forever.', tone: 'dead' },
    ],
  },

  /* ===================== KEY NON-PRIMARCH MOVERS (7) ===================== */
  'mv-abaddon': {
    factionSlug: 'black-legion',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Proud First Captain of the Sons of Horus—blunt, fiercely loyal, later disgusted by Horus’s weakness.',
    nowSummary: 'Warmaster of Chaos who shattered Cadia, tore open the Great Rift, and now partners with Vashtorr.',
    steps: [
      { eraLabel: '30K', tag: '1st Captain', detail: 'Elite Spear-tip commander of the Sons of Horus.', tone: 'active' },
      { eraLabel: 'Heresy', tag: 'Disillusioned', detail: 'Watched Horus turn into a hollow puppet of Chaos.', tone: 'turned' },
      { eraLabel: 'Scouring', tag: 'Black Legion', detail: 'Forged the Black Legion; refused daemon servitude.', tone: 'active' },
      { eraLabel: 'M42', tag: 'Warmaster', detail: 'Broke Cadia; leads 13th Black Crusade & Arks alliance.', tone: 'active' },
    ],
  },
  'mv-vashtorr': {
    factionSlug: 'iron-warriors',
    thenLabel: 'Origin (Warp)',
    usedToBe: 'Ancient Warp demigod of invention and dark industry—calculating, transactional, never truly a slave.',
    nowSummary: 'Controls Wyrmwood & builds “The Key” aiming to ascend as a Fifth Chaos God of industry & innovation.',
    steps: [
      { eraLabel: '30K', tag: 'Shadow', detail: 'Existed in the Forge of Souls outside Legion politics.', tone: 'na' },
      { eraLabel: 'M41', tag: 'Forges', detail: 'Brokered contracts crafting Daemon Engines in the Warp.', tone: 'daemon' },
      { eraLabel: 'Arks', tag: 'Wyrmwood', detail: 'Turned Caliban’s ruin into Wyrmwood; claimed the Key.', tone: 'daemon' },
      { eraLabel: 'M42', tag: 'Contender', detail: 'Chases the final Lock to ascend as a 5th Chaos God.', tone: 'daemon' },
    ],
  },
  'mv-szarekh': {
    factionSlug: 'necrons',
    thenLabel: 'Origin (Ancient)',
    usedToBe: 'Regretful ruler who damned his race to biotransference and exiled himself to escape his own guilt.',
    nowSummary: 'Returned from intergalactic void upon spotting Tyranids; builds the Pariah Nexus to silence the Warp.',
    steps: [
      { eraLabel: 'Pre-30K', tag: 'Biotransfer', detail: 'Sold Necrontyr souls to C’tan; shattered them after.', tone: 'turned' },
      { eraLabel: '30K', tag: 'Self-Exile', detail: 'Slept dynasties; wandered void beyond the galaxy.', tone: 'stasis' },
      { eraLabel: 'M41', tag: 'Warning', detail: 'Spotted the Tyranid swarms and turned back home.', tone: 'active' },
      { eraLabel: 'M42', tag: 'Nexus War', detail: 'Deploys anti-Warp pylons in Pariah Nexus vs. Cawl.', tone: 'active' },
    ],
  },
  'mv-farsight': {
    factionSlug: 'tau-empire',
    thenLabel: 'Origin (M41)',
    usedToBe: 'Brilliant, headstrong student of Puretide—believed wholly in the Greater Good and Ethereal wisdom.',
    nowSummary: 'Independent rebel leading the Enclaves with the life-stealing Dawn Blade, defying Ethereal control.',
    steps: [
      { eraLabel: '30K', tag: 'Unborn', detail: 'T’au Empire did not exist during the Heresy.', tone: 'na' },
      { eraLabel: 'M41', tag: 'Hero', detail: 'Won Damocles glory; led the famed Farsight Expedition.', tone: 'active' },
      { eraLabel: 'Arthas', tag: 'Breakaway', detail: 'Claimed Dawn Blade; learned Ethereals hid Chaos truth.', tone: 'turned' },
      { eraLabel: 'M42', tag: 'Independent', detail: 'Commands Enclaves; actively tempted by Khorne.', tone: 'active' },
    ],
  },
  'mv-ghazghkull': {
    factionSlug: 'orks',
    thenLabel: 'Origin (M41)',
    usedToBe: 'Average Ork Goff boy whose skull was replaced with adamantium—sparking brutal cunning and vision.',
    nowSummary: 'Self-styled Prophet of Gork & Mork assembling a galaxy-spanning Great Waaagh! as 11th Ed heats up.',
    steps: [
      { eraLabel: '30K', tag: 'Unborn', detail: 'Ork dominance in M32 belonged to the Beast.', tone: 'na' },
      { eraLabel: 'Armaged.', tag: 'Warboss', detail: 'Twice shattered Armageddon; forged rivalry with Yarrick.', tone: 'active' },
      { eraLabel: 'Rift', tag: 'Resurrected', detail: 'Beheaded by Ragnar; stitched back bigger by Mad Dok.', tone: 'turned' },
      { eraLabel: 'M42', tag: 'Prophet', detail: 'Uniting millions of Orks for a galactic Great Waaagh!', tone: 'active' },
    ],
  },
  'mv-cawl': {
    factionSlug: 'adeptus-mechanicus',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Curious, rule-bending Mechanicum acolyte driven by ego and survival—absorbed minds to endure.',
    nowSummary: 'Unleashed Primaris Marines for Guilliman; now racing Necron pylons & poking Blackstone secrets.',
    steps: [
      { eraLabel: '30K', tag: 'Acolyte', detail: 'Copied memories and defied rigid dogma during Heresy.', tone: 'active' },
      { eraLabel: 'Scouring', tag: 'Secret Work', detail: 'Entrusted by Guilliman with a 10,000-yr Primaris mandate.', tone: 'active' },
      { eraLabel: 'M42', tag: 'Primaris', detail: 'Revealed Primaris Marines and resurrected Guilliman.', tone: 'active' },
      { eraLabel: 'Nexus', tag: 'Frontier', detail: 'Battles Necron pylons & Fabius Bile (Genefather/Archmagos).', tone: 'active' },
    ],
  },
  'mv-valdor': {
    factionSlug: 'custodes-terra',
    thenLabel: 'Used to be (30K)',
    usedToBe: 'Incorruptible, fiercely disciplined Captain-General of the Custodes—utterly devoted to the Emperor.',
    nowSummary: 'Left Terra after the Siege; deeply suspected behind the enigmatic King in Yellow and City of Dust.',
    steps: [
      { eraLabel: '30K', tag: 'First Shield', detail: 'Led Custodes beside the Emperor since Unification.', tone: 'active' },
      { eraLabel: 'Siege', tag: 'Palace', detail: 'Wielded the Apollonian Spear through Terra’s darkest hour.', tone: 'active' },
      { eraLabel: 'Scouring', tag: 'Departed', detail: 'Laid down his post and vanished into the shadows.', tone: 'missing' },
      { eraLabel: 'M42', tag: 'King in Yellow?', detail: 'Named as ruler of City of Dust—truth still unfolding.', tone: 'turned' },
    ],
  },
};
