# Unofficial Reading Guide & Chronology for Warhammer 40,000 (`v0.05`)

**Live Site:** [https://jinkoo86.github.io/warhammer-40k-chronology/](https://jinkoo86.github.io/warhammer-40k-chronology/)

An unofficial, non-commercial web atlas, beginner onboarding guide, and story-relationship explorer for Warhammer 40,000 and Horus Heresy readers across **475 works**, **45 omnibuses**, **308 verified story/lore connections**, **7 major eras**, **5 macro tracks**, **41 categorized factions & sub-factions**, **63 catalog authors** (**34 rostered Author Lanes**), **8-book M42 Core Spine + 16 Parallel Track reads**, **10 curated reading paths**, **24 galactic sectors**, **7 structural Major Shifts**, **4-edition Temporal Lag matrix**, and **39 original abstract geometric SVG palette motifs**.

---

## What's New (`v0.04` → `v0.05`)

- **2026 Active Black Library Author Roster & `Author Lanes` (`?view=table&sub=author-lanes#table`):** Added the `Author Lanes` sub-tab inside `Data Table` featuring **34** rostered 40K authors organized into three active tiers—**Core Pillars (7)**, **Modern Regulars (12)** (including Nate Crowley, Robert Rath, Mike Brooks, Robbie MacNiven, Jude Reid, James Swallow, Nick Kyme, Darius Hinks, Andy Clark), and **Specialized Contributors (6)** (including Peter Fehervari, Denny Flowers, Marc Collins, Rich McCormick, Justin D. Hill, and 2026 Astra Militarum / 40K slate contributor Sam Ryan rendered gracefully as `0 in 40K catalog`)—alongside **3** additional active catalog authors (`All Active (28)`) and **6 Legacy / Reprint-Only** authors (such as Josh Reynolds and Anthony Reynolds). Includes URL-synced `&tier=` filter pills, a compact staff/freelancer roster disclaimer, live search across both `Author Lanes` and the full **63-author** `Authors` directory (now sorted by works count by default), `"View Books"` cross-filtering back to the main table, and enriched **Author Works Pages** (`?view=table&author=...`) displaying each featured author's tier, specialties, and focus note.
- **Edition vs. Novel Pacing (The Temporal Lag) (`?view=shifts&tab=m42#shifts`):** Added a 4-edition comparison module (**8th Edition** `~90% Wrapping Up`, **9th Edition** `~55% Actively In Progress`, **10th Edition** `~25% Tie-In Only`, **11th Edition** `~10% Awaiting Deep Fiction`) at the top of **Major Shifts → M42 Frontlines**. Visualizes why tabletop editions advance every ~3 years while Black Library novels trail 1–2 editions behind, with lightweight CSS progress strips, clickable catalog anchor book pills that open Book & Lore Details in-place, responsive stacked mobile cards, and full `Spoiler-Shield` integration (masking 9th-Edition *Vashtorr* / *Archmagos* / *Lion El'Jonson* details behind a single-click reveal control).
- **M42 Core Spine (8 Books) & Parallel Tracks (16 Books across Tracks A–D):** Added the curated 8-book Guy Haley / Chris Wraight **M42 Core Spine** highway with toggleable **Parallel Tracks** (*Track A: Terra Underbelly*, *Track B: Imperium Nihilus & The Lion*, *Track C: Plague War & Cawl Bridges*, *Track D: Xenos & Outer Fronts*) in `Guide & Paths` (`?view=primer`), dashed parallel overlays in `Chronology Graph`, `Anchor: #N →` jump links in Book Details, and `M42 #1..#8` / `⇢ Track` cues in `Data Table`.
- **Refreshed Community Tier List (`97 → 116` Curated Picks):** Upgraded *Belisarius Cawl: Archmagos* to `A`-Tier and added **19** reader-acclaimed 2021–2026 novels & omnibuses (*Realm of Silence*, *Death Rider*, *Outgunned*, *Above and Beyond*, *Renegades: Harrowmaster*, *Ghazghkull Thraka: Prophet of the Waaagh!*, *The Twice-Dead King: Reign*, *Fabius Bile: The Omnibus*, *Grotsnik: Da Mad Dok*, *Oaths of Damnation*, *Vagabond Squadron*, *Final Deployment*, *Master of Rites*, *Krakenblood*, *The Silent King*, *Angron: The Red Angel*, *Throne of Light*, *King of the Spoil*, *The Bookkeeper's Skull*) verified against Goodreads, `r/Blacklibrary`, and `r/40kLore` consensus (keeping mixed/polarizing releases out of Top Picks).
- **IP Hygiene & Unofficial Fan Guide Reframing:** Replaced all **39** prior raster `.jpg` banners with original, programmatically generated abstract geometric `.svg` palette motifs (`assets/art/*.svg`), added an original abstract `1200×630` `assets/og-card.png` social preview (zero GW artwork, logos, or AI-generated character depictions), and strengthened unofficial, non-commercial fan-project disclaimers and descriptive titles across HTML, `404.html`, and `README.md`.

### Earlier Highlights (`v0.02` → `v0.04`)

- **Newcomer "Fast-Track to Current M42 Lore" & "Pick by Vibe" Start Page (`/`):** Unified `[ Pick by Faction | Pick by Vibe ]` selector defaulting to **`Pick by Vibe`** (`Eisenhorn: The Omnibus` · *Grimdark Detective Noir*) on bare `/` while keeping `?view=start&pick=<faction>` links backward-compatible. Includes 3 *State of the Galaxy* orientation cards, plain-English 2-word hints on all `41` factions, `Pre-2017 Classics` toggle (`OFF` by default), verified edition/print-run **Buyer Tips**, safe `Warhammer Store` / `Amazon` / `Audible` (`US | UK | AU | EU | JP`) / `Goodreads` links + 1-click **Copy Title & Author**, and centered Chronology Graph handoff.
- **Complete Catalog Ranked by Reader Reviews (`475` books) & Divided Tier List (`97` picks):** Split *Warhammer 40,000* (`M41–M42`) vs. *The Horus Heresy* (`30K`), added `?view=tiers&mode=ranked#tiers` ranking all **475** works across 8 community consensus bands, plus a collapsible **Black Library Illustrated & Annotated Edition** spotlight tracing GW's February 2022 launch with *Eisenhorn: Xenos*.
- **Major Catalog Expansion (`353 → 475` works · `24 → 45` omnibuses · `34 → 41` factions):** Completed *Horus Heresy* `#1–#54`, added `2024–2026` 40K flagships and split sub-factions (*Black Templars*, *Crimson Fists*, *Soul Drinkers*, *Sons of Horus*, *Fabius Bile*, *Deathwatch*, *Ynnari*) with `parentLineage` tracking, verified page counts (with combined omnibus sums), and reprint-aware **Era & Print Status** filters.
- **Target-Book Prerequisite Slicer (`"Path to this book"`) & Shareable URL Deep Links:** Deterministic two-pass Reverse BFS + Kahn's topological sort (`assets/js/prerequisiteSlicer.js`) separating `REQUIRED` vs. `OPTIONAL CONTEXT` prerequisites, full DAG cycle checks (`475/475` zero cycles), `Spoiler-Shield` awareness, and one-click `Copy Path Link` / `Copy Markdown List`.
- **Major Shifts 3-Sub-Tab Refactor & Static Bundle Architecture:** Sticky `Causal Chain` / `Canon vs. Retcon` / `M42 Frontlines` sub-tabs synced to `?view=shifts&tab=...#shifts`, `Ctrl+K` / `Cmd+K` Quick Jump palette, and externalized content-hashed static assets (`assets/js/app.js`, `assets/data/catalog.js`, `assets/js/prerequisiteSlicer.js`, `assets/data/majorShifts.js`, purged minified Tailwind `assets/styles.css`, and lazy-loaded `assets/data/i18n-zh.json`).

---

## Features & Views

1. **Start (`/`):** Defaults to **Pick by Vibe** (`8` era-agnostic top-reviewed mood picks) with a unified switch to **Pick by Faction** (`?view=start&pick=<slug>`, plain-English 2-word hints on all `41` factions, `Pre-2017 Classics` toggle `OFF` by default), 3 Galaxy Orientation cards, honest length/commitment tags, verified edition/print-run **Buyer Tips**, `Warhammer Store` / `Amazon` / `Audible` / `Goodreads` search links + **Copy Title & Author**, `Spoiler-Shield`, and instant centered Chronology Graph jumps.
2. **Chronology Graph (`?view=graph`):** Vertical & Horizontal layouts across all **475** works and **45** omnibuses with era badges (`30K` / `M31–35` / `40K` / `M42`), a **sticky Key / Legend bar** (`Sequel`, `Lore link`, `Omnibus link`, `Parallel 16`, `← Before`, `Next →`, `★ Start Here`), interactive transit curves, dashed M42 Parallel Track overlays, Prerequisite Slicer path highlighting, and faction/vibe glow.
3. **Data Table (`?view=table`):**
   - **Books (`?view=table`):** Sortable fixed-proportion catalog (`Title & Series`, `Role`, `Author`, `Pub`, `Era`, `Connected To`) with M42 Core Spine / Parallel Track badges and one-click author filtering.
   - **Authors (`?view=table&sub=authors`):** All **63** catalog authors with live search, Works & Core sortable columns, activity windows, and a collapsible spoiler-free editorial guide on GW canon direction.
   - **Author Lanes (`?view=table&sub=author-lanes`):** **2026 Active Black Library Author Roster** (**34** 40K authors across `All Active`, `Core Pillars`, `Modern Regulars`, `Specialized`, and `Legacy`), URL-synced `&tier=` pills, live search, `"View Books"` filtering, and dedicated **Author Works Pages** (`?view=table&author=...`).
4. **Tier List & Complete Ranked (`?view=tiers`):**
   - **Top Picks (`S–B` Tiers · `116` picks):** Split between *Warhammer 40,000* (`92`, with interactive select/deselectable 40K Era toggles across `M31–M32`, `Mid M41`, `Late M41`, `Early M42`, and `M42+` plus `All` / `M42 Only` / `Clear` synced to `?view=tiers&eras=...`) and *The Horus Heresy* (`24`), filterable by setting, edition type, era/print status, track, and `★ Start Here only`.
   - **Complete Catalog Ranked (`475` works · `?view=tiers&mode=ranked#tiers`):** Every book in the catalog ordered across 8 transparent community consensus bands with IME-safe search, band pills (including `✦ Illustrated & Annotated (5)`), and multi-sort.
   - **Illustrated & Annotated Spotlight:** Collapsible collector guide tracing GW's flagship hardback line from *Eisenhorn: Xenos* (February 2022) onward with clickable book chips and verified references.
5. **Galaxy Map (`?view=map`):** Interactive SVG Star Chart mapping all **475** works across 24 canonical worlds and sectors relative to the *Cicatrix Maledictum*, with zoom/pan, independent `M30 → M42+` timeline playback, faction homeworld notes, and a Planet & Sector Details drawer.
6. **Major Shifts (`?view=shifts#shifts`):** Three-sub-tab lore command center (`Causal Chain` · `Canon vs. Retcon` · `M42 Frontlines`) with a clickable Domino Effect bar, 3-tier Minimum Reading Bridges, persistent `Spoiler-Shield`, the **Edition vs. Novel Pacing (The Temporal Lag)** 4-edition matrix, M42 Power Matrix (18 Primarchs + 7 Non-Primarch Movers), 6 Unresolved Mysteries, Notable Non-Shifts, and Canon vs. Overwritten retcon diffs.
7. **Curated Reading Paths (`?view=primer`):** The **8-book M42 Core Spine + 16 Parallel Track reads** alongside **10** structured multi-book reading paths synced directly to the Chronology Graph and Prerequisite Slicer.

- **Unified Quick Jump (`Ctrl+K` / `Cmd+K`):** Instant search across all books, omnibuses, factions, worlds, major shifts, and primarchs.
- **Light & Dark Themes:** Seamless theme toggle in the header.
- **Bilingual (`EN / 简体中文`):** Full English and Simplified Chinese UI and catalog translations (`assets/data/i18n-zh.json`, lazy-loaded on demand).

---

## Development & Tooling

Architected, curated, and maintained by **JIN** using **Google Antigravity** — leveraging agentic engineering workflows for iterative UX audits, data-schema & DAG cycle verification (`475/475` zero cycles), bilingual localization, and automated cross-viewport browser QA.

- **Zero-backend static deployment:** Hosted cleanly on GitHub Pages with content-hashed static assets (`assets/styles.css`, `assets/js/app.js`, `assets/js/prerequisiteSlicer.js`, `assets/data/catalog.js`, `assets/data/majorShifts.js`, `assets/data/i18n-zh.json`, `assets/og-card.png`, and `39` lazy-loaded `assets/art/*.svg` abstract geometric motifs).

---

## References & Disclaimer

- Lore, chronology, publication history, and community consensus cross-referenced with [Lexicanum](https://wh40k.lexicanum.com/wiki/Main_Page), [Warhammer 40k Wiki](https://warhammer40k.fandom.com/wiki/Warhammer_40k_Wiki), [Black Library](https://www.warhammer.com/en-GB/explore/black-library/black-library-app), [Warhammer.com](https://www.warhammer.com/), [Fantastic Fiction](https://www.fantasticfiction.com/series/warhammer/), [Track of Words](https://www.trackofwords.com/), [Goodreads](https://www.goodreads.com/), [r/40kLore](https://www.reddit.com/r/40kLore/), [r/Blacklibrary](https://www.reddit.com/r/Blacklibrary/), [Black Library Celebration 2022 Pre-orders (OzDestro)](https://www.ozdestro.com/beardy-hammer-blog/black-library-celebration-2022-pre-orders), and [The Warhammer Wordforge](https://www.warhammerwordforge.com/p/black-library-weekly-black-library).
- **Unofficial Fan Project:** This site is an unofficial, non-commercial fan-made reading guide — not affiliated with, endorsed, or sponsored by Games Workshop Ltd. Warhammer 40,000, Black Library, and all associated titles and trademarks belong to their respective owners.

---

*Crafted by JIN · Built with Google Antigravity · v0.05 · © 2026*
