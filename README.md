# Warhammer 40,000 Interactive Lore & Chronology Explorer (`v0.02`)

An interactive web atlas and relationship explorer for Warhammer 40,000 newcomers and lore fans across **353 works**, **24 omnibuses**, **250 story/lore connections**, **7 major eras**, **5 macro tracks**, **34 categorized factions**, **24 galactic sectors**, and **7 structural Major Shifts**.

## Features & Views

1. **Chronology Graph (Vertical & Horizontal):** Browse all 353 works (Novels, Anthologies, Novellas, and Short Stories) across eras and faction tracks with `30k` / `M31–35` / `40k` / `M42` era badges, visual lore cues (`Entry Point`, `Major Shift`, `Direct Sequel`, `Cross-Faction`), interactive Sequel / Lore / Omnibus transit curves, and faction/vibe glow highlights.
2. **Data Table:** Fixed-proportion sortable database (`Title & Series`, `Author`, `Pub`, `Era`, `Track`, `Connected To`) with clickable sequel, omnibus, and Galaxy Map pills plus quick `Jump to Graph` and `View on Map` row actions.
3. **Guide & Paths:** Newcomer primer, 5 curated reading paths, and the synced **34-faction / 6-vibe** selector with bidirectional URL deep-linking (`?view=...&faction=...&vibe=...&path=...&book=...`) and arrival highlights.
4. **Tier List:** **52** curated community-favorite books and omnibuses organized into S, A, B, and Watchlist tiers with track, starter, and era/link cues.
5. **Galaxy Map:** Interactive SVG Star Chart mapping all **353** works across 24 canonical worlds and sectors relative to the *Cicatrix Maledictum*, complete with zoom/pan, independent `M30 → M42+` timeline playback, faction homeworld notes, and a Planet & Sector Details drawer.
6. **Major Shifts:** Two-mode lore command center (`Timeline & Bridges` + `State of the Galaxy (M42)`) featuring a clickable Domino Effect causal bar, collapsible 3-tier Minimum Reading Bridges, a header `Spoiler-Shield` toggle, the M42 Power Matrix (18 Primarchs + 7 Non-Primarch Movers), 6 Unresolved Mysteries, Notable Non-Shifts, and a collapsible Canon vs. Overwritten retcon table.

- **Light & Dark Themes:** Toggle seamlessly between Dark and Light modes from the header.
- **Bilingual (`EN / 简体中文`):** Switch the entire UI, all 353 book entries, 24 omnibuses, 5 reading paths, Tier List, Galaxy Map, and Major Shifts between English and Simplified Chinese.
- **Static Performance:** Purged minified Tailwind CSS (`assets/styles.css`), lazy-loaded external cover artwork (`assets/art/*.jpg`), and a dedicated `assets/data/majorShifts.js` module.

## References & Disclaimer

- Lore, chronology, publication history, and community consensus cross-referenced with [Lexicanum](https://wh40k.lexicanum.com/wiki/Main_Page), [Warhammer 40k Wiki](https://warhammer40k.fandom.com/wiki/Warhammer_40k_Wiki), [Black Library](https://www.blacklibrary.com/), [Warhammer.com](https://www.warhammer.com/), [Track of Words](https://www.trackofwords.com/), [Goodreads](https://www.goodreads.com/), [r/40kLore](https://www.reddit.com/r/40kLore/), and [r/Blacklibrary](https://www.reddit.com/r/Blacklibrary/).
- **Unofficial Fan Project:** This site is an unofficial, non-commercial fan-made lore guide. Warhammer 40,000, Black Library, and all associated names, factions, and trademarks are the property of Games Workshop Ltd.

---

*Designed & built by JIN · v0.02 · © 2026 · W40K-ATL-01*
