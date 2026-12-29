# Catalog Update Checklist

Use this checklist whenever adding new Black Library releases, omnibuses, lore connections, or world anchors.

## 1. Edit Data Files
- **Books, Omnibuses, Edges, Paths, Tiers, Worlds, Author Lanes:** `src/data/catalog.json`
  - Every `BOOK` needs unique `id`, `order`, `era` (`era1`–`era7`), `track`, `format`, `title`, `series`, `author`, `pubYear`, `inUniverseDate`, `factions`, `keyEvent`, `synopsis`, and `loreSignificance`.
  - Every `EDGE` needs valid `from`/`to` book IDs, `type`, and a spoiler-free `spoilerSafeRationale`.
  - Keep omnibuses mapped to valid `bookIds` with verified Black Library paperback page counts (do not guess unverified totals).
  - Add map links in `BOOK_GALAXY_MAP` pointing to valid IDs in `GALAXY_LOCATIONS`.
- **Faction Matching Rules:** `src/data/factionGuides.js` (contains `RegExp` matchers).
- **Lore Changes & Edition Pacing:** `src/data/majorShifts.json`.
- **Simplified Chinese Localization:** `public/assets/data/i18n-zh.json` — add matching `ZH_BOOKS[book.id]` entry (`t`, `s`, `k`, `sy`, etc.) for every new book ID.

## 2. Verify Locally
Run all four CI checks before committing:
```powershell
npm.cmd run typecheck
npm.cmd run test:schema
npm.cmd run test:slicer
npm.cmd run build
```

*(On macOS/Linux or Git Bash, use `npm run ...`.)*

## 3. Update Snapshot Counts & Publish
- If total books, omnibuses, edges, or curated spine picks changed, update the counts in `README.md`, `index.html` (`<meta name="description">`, `og:description`, `twitter:description`, `#colophon-currency`), and `src/components/colophon.ts` (when bumping version).
- Push to `main` — `.github/workflows/deploy.yml` runs all checks and deploys `dist/` automatically to GitHub Pages.
