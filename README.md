# Warhammer 40,000 Interactive Lore & Chronology Explorer (`v0.04`)

**Live App:** [https://jinkoo86.github.io/warhammer-40k-chronology/](https://jinkoo86.github.io/warhammer-40k-chronology/)

An interactive web atlas, beginner onboarding guide, and story-relationship explorer for Warhammer 40,000 and Horus Heresy readers across **475 works**, **45 omnibuses**, **308 verified story/lore connections**, **7 major eras**, **5 macro tracks**, **41 categorized factions & sub-factions**, **10 curated reading paths**, **24 galactic sectors**, **7 structural Major Shifts**, and **39 bespoke scene paintings**.

---

## What's New (`v0.02` → `v0.04`)

- **Newcomer "Fast-Track to Current M42 Lore" & "Pick by Vibe" Start Page (`/`):** Unified `[ Pick by Faction | Pick by Vibe ]` selector defaulting to **`Pick by Vibe`** (`Eisenhorn: The Omnibus` · *Grimdark Detective Noir*) on bare `/` for zero-lore strangers while keeping `?view=start&pick=<faction>` links backward-compatible. Includes 3 illustrated *State of the Galaxy* orientation cards, plain-English 2-word hints on all `41` factions plus `Humanity` / `Traitors` / `Aliens` group labels, `Pre-2017 Classics` toggle (`OFF` by default), honest commitment/length labels, verified edition/print-run **Buyer Tips** (e.g., *Dark Imperium* 2021 Revised edition, omnibus bundle savings, 2026 release notes), safe `Warhammer Store` / `Amazon` / `Audible` (`US | UK | AU | EU | JP`) / `Goodreads` links + 1-click **Copy Title & Author**, calmer `See Story Connections` copy, sticky mobile header cleanup (unused `Filters` button hidden on non-filter tabs), and instant dead-center Chronology Graph handoff.
- **Complete Catalog Ranked by Reader Reviews (`475` books) & Divided Tier List (`97` picks):** Split *Warhammer 40,000* (`M41–M42`) vs. *The Horus Heresy* (`30K`), added a second mode (`?view=tiers&mode=ranked#tiers`) ranking all **475** works across 8 transparent community consensus bands (no fabricated star ratings), plus a collapsible **Black Library Illustrated & Annotated Edition** spotlight documenting Games Workshop's February 2022 launch with *Eisenhorn: Xenos* (20th anniversary), why GW expanded it into an evergreen collector's line, and verified source links.
- **Major Catalog Expansion (`353 → 475` works · `24 → 45` omnibuses · `34 → 41` factions):** Completed the *Horus Heresy* `#1–#54` mainline, added *Realm of Silence* (Chris Wraight, 2026), *Rogue Trader: The Omnibus*, *Warhammer Crime*, *Warhammer Horror*, *Space Marine Battles*, `2024–2026` 40K flagships (*The Wicked and the Warped*, *Fulgrim: The Perfect Son*, *Farsight: Blade of Truth*, *Siege of Vraks*, *Lelith Hesperax*, *Legends of the Wolf*, Minka Lesk Cadian series, *Execution Hour* / *The Gothic War*, *Baneblade* / *Shadowsword*, *Skitarius* / *Tech-Priest*, and Pre-Retcon classics cross-checked against Fantastic Fiction), split culturally distinct sub-factions (*Black Templars*, *Crimson Fists*, *Soul Drinkers*, *Sons of Horus*, *Fabius Bile*, *Deathwatch*, *Ynnari*) with `parentLineage` tracking, and introduced reprint-aware **Era & Print Status** filters (`Current Era (Post-2017)`, `Classic (Pre-Rift)`, `Pre-Retcon`, `Out of Print`).
- **Target-Book Prerequisite Slicer (`"Path to this book"`) & Shareable URL Deep Links:** Deterministic two-pass Reverse BFS + Kahn's topological sort (`assets/js/prerequisiteSlicer.js`) separating `REQUIRED` vs. `OPTIONAL CONTEXT` prerequisites, full DAG cycle checks (`475/475` zero cycles), `Spoiler-Shield` awareness, and one-click `Copy Path Link` / `Copy Markdown List`.
- **Data Table `Authors` Sub-Tab & Editorial Lore Guide:** Clean author bucketing (`57` individual authors + `Various / Anthologies`), catalog activity windows, and a collapsible spoiler-free guide explaining how Games Workshop's Studio steers lore.
- **Major Shifts 3-Sub-Tab Refactor:** Sticky `Causal Chain` / `Canon vs. Retcon` / `M42 Frontlines` sub-tabs synced to `?view=shifts&tab=...#shifts` with persistent `Spoiler-Shield`.
- **Standardized 4-Badge Taxonomy & Default Scope:** Consistent `Core Spine`, `Entry Point`, `Self-Contained`, and `Pre-Retcon` badges with `Main & Starters` (`159` works) / `Essential 29` / `All 430` scope controls and automatic deep-link reveal.
- **Artwork, Quick Jump & Static Bundle Architecture:** Expanded to **39** bespoke compressed paintings (`assets/art/*.jpg`), added `Ctrl+K` / `Cmd+K` unified Quick Jump palette, and externalized `assets/js/app.js`, `assets/data/catalog.js`, `assets/js/prerequisiteSlicer.js`, `assets/data/majorShifts.js`, purged minified Tailwind `assets/styles.css`, and lazy-loaded `assets/data/i18n-zh.json`.

---

## Features & Views

1. **Start (`/`):** Defaults to **Pick by Vibe** (`8` era-agnostic top-reviewed mood picks) with a unified switch to **Pick by Faction** (`?view=start&pick=<slug>`, plain-English 2-word hints on all `41` factions, `Pre-2017 Classics` toggle `OFF` by default), 3 illustrated Galaxy Orientation cards, honest length/commitment tags, verified edition/print-run **Buyer Tips**, `Warhammer Store` / `Amazon` / `Audible` / `Goodreads` search links + **Copy Title & Author**, `Spoiler-Shield`, and instant centered Chronology Graph jumps.
2. **Chronology Graph (`?view=graph`):** Vertical & Horizontal layouts across all **475** works and **45** omnibuses with era badges (`30K` / `M31–35` / `40K` / `M42`), a **sticky Key / Legend bar** (`Sequel`, `Lore link`, `Omnibus link`, `← Before`, `Next →`, `★ Start Here`), interactive transit curves, Prerequisite Slicer path highlighting, and faction/vibe glow.
3. **Data Table (`?view=table`):** Sortable fixed-proportion catalog (`Title & Series`, `Role`, `Author`, `Pub`, `Era`, `Connected To`) plus the **`Authors`** sub-tab (`?view=table&sub=authors`) with activity windows and an editorial guide on GW canon direction.
4. **Tier List & Complete Ranked (`?view=tiers`):**
   - **Top Picks (`S–B` Tiers · `97` picks):** Split between *Warhammer 40,000* (`73`) and *The Horus Heresy* (`24`), filterable by setting, edition type, era/print status, track, and `★ Start Here only`.
   - **Complete Catalog Ranked (`475` works · `?view=tiers&mode=ranked#tiers`):** Every book in the catalog ordered across 8 transparent community consensus bands with IME-safe search, band pills (including `✦ Illustrated & Annotated (5)`), and multi-sort.
   - **Illustrated & Annotated Spotlight:** Collapsible collector guide tracing GW's flagship hardback line from *Eisenhorn: Xenos* (February 2022) onward with clickable book chips and verified references.
5. **Galaxy Map (`?view=map`):** Interactive SVG Star Chart mapping all **475** works across 24 canonical worlds and sectors relative to the *Cicatrix Maledictum*, with zoom/pan, independent `M30 → M42+` timeline playback, faction homeworld notes, and a Planet & Sector Details drawer.
6. **Major Shifts (`?view=shifts#shifts`):** Three-sub-tab lore command center (`Causal Chain` · `Canon vs. Retcon` · `M42 Frontlines`) with a clickable Domino Effect bar, 3-tier Minimum Reading Bridges, persistent `Spoiler-Shield`, M42 Power Matrix (18 Primarchs + 7 Non-Primarch Movers), 6 Unresolved Mysteries, Notable Non-Shifts, and Canon vs. Overwritten retcon diffs.
7. **Curated Reading Paths (`?view=primer`):** **10** structured multi-book reading paths synced directly to the Chronology Graph and Prerequisite Slicer.

- **Unified Quick Jump (`Ctrl+K` / `Cmd+K`):** Instant search across all books, omnibuses, factions, worlds, major shifts, and primarchs.
- **Light & Dark Themes:** Seamless theme toggle in the header.
- **Bilingual (`EN / 简体中文`):** Full English and Simplified Chinese UI and catalog translations (`assets/data/i18n-zh.json`, lazy-loaded on demand).

---

## Development & Tooling

Architected, curated, and maintained by **JIN** using **Google Antigravity** — leveraging agentic engineering workflows for iterative UX audits, data-schema & DAG cycle verification (`475/475` zero cycles), bilingual localization, bespoke scene artwork generation, and automated cross-viewport browser QA.

- **Zero-backend static deployment:** Hosted cleanly on GitHub Pages with content-hashed static assets (`assets/styles.css`, `assets/js/app.js`, `assets/js/prerequisiteSlicer.js`, `assets/data/catalog.js`, `assets/data/majorShifts.js`, `assets/data/i18n-zh.json`, and `39` lazy-loaded `assets/art/*.jpg` paintings).

---

## References & Disclaimer

- Lore, chronology, publication history, and community consensus cross-referenced with [Lexicanum](https://wh40k.lexicanum.com/wiki/Main_Page), [Warhammer 40k Wiki](https://warhammer40k.fandom.com/wiki/Warhammer_40k_Wiki), [Black Library](https://www.warhammer.com/en-GB/explore/black-library/black-library-app), [Warhammer.com](https://www.warhammer.com/), [Fantastic Fiction](https://www.fantasticfiction.com/series/warhammer/), [Track of Words](https://www.trackofwords.com/), [Goodreads](https://www.goodreads.com/), [r/40kLore](https://www.reddit.com/r/40kLore/), [r/Blacklibrary](https://www.reddit.com/r/Blacklibrary/), [Black Library Celebration 2022 Pre-orders (OzDestro)](https://www.ozdestro.com/beardy-hammer-blog/black-library-celebration-2022-pre-orders), and [The Warhammer Wordforge](https://www.warhammerwordforge.com/p/black-library-weekly-black-library).
- **Unofficial Fan Project:** This site is an unofficial, non-commercial fan-made lore guide. Warhammer 40,000, Black Library, and all associated names, factions, and trademarks are the property of Games Workshop Ltd.

---

*Crafted by JIN · Built with Google Antigravity · v0.04 · © 2026*
