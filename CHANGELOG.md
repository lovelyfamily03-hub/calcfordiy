# CalcForDIY Engineering & SEO Changelog

Permanent change log tracking technical SEO, UX, E-E-A-T trust hardening, Field Journal publications, and monetization-readiness updates on `calcfordiy.com`.

---

## [2026-12-17] — Cold-Climate Heat Pump Upgrade (`mini-split-sizing.astro`)

### 1. Winter Heating Derating, Thermal Balance SVG & AHRI/NEEP Lookup Table
- Upgraded [mini-split-sizing.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/calculators/mini-split-sizing.astro) ahead of peak January cold-climate demand (Category **(a)** calculator upgrade):
  - **Title Trim**: Shortened `<title>` from `73` to `57` characters (`Mini-Split Sizing Calculator — Heat Pump BTU | CalcForDIY`) while preserving `Layout.astro` RSMeans cost benchmark matching.
  - **Cold-Climate Sizing Inputs & Quick Room Presets**: Added `winterDesignTemp` (`47°F` / `17°F` / `5°F` / `-5°F` across IECC Zones 1–8), `unitTier` (`Cold-Climate NEEP ccASHP` vs `Standard Inverter`), and 4 one-click room presets (`12×12 Bedroom`, `20×20 Living Room`, `24×24 Garage Workshop`, `28×24 Bonus Room`).
  - **Live SVG Heating Output vs. Room Load Curve**: Added auto-scaled `<svg>` plotting heating capacity vs. room heat loss from `47°F` to `-5°F`, highlighting the active winter design temperature and exact **Thermal Balance Point (°F)** alongside a dashed comparison curve for the alternate compressor tier.
  - **AHRI 210/240 & NEEP ccASHP Reference Table + E-E-A-T Components**: Added a `47°F / 17°F / 5°F` capacity & COP derating lookup table (`COP >= 1.75 @ 5°F`), updated `FAQPage` JSON-LD, added `<FieldNote>`, `<CostlyMistakes>`, updated `<AuthorReviewer>` (`December 2026`), and wired `<RelatedGuidesProjects>` to `/projects/mini-split-installation/` and `/guides/mini-split-vacuum-micron-gauge/` plus `/guides/dual-fuel-heat-pump-vs-gas-furnace-cost/`.

---

## [2026-12-13] — Human Field Journal Headlines & Autonomous Operations Setup

### 1. Eliminated Repetitive Field Journal Title Formulas (`21` Dispatches)
- Rewrote all `21` Field Journal dispatch titles across `src/pages/journal/*.astro`, [journal/index.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/journal/index.astro), [index.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/index.astro), [rss.xml.ts](file:///Users/minastirith/Documents/calcfordiy/src/pages/rss.xml.ts), [firewood-cord.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/calculators/firewood-cord.astro), and [christmas-tree-lights.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/calculators/christmas-tree-lights.astro), replacing the `"The [Noun]: Why..."` colon-split formula with varied, human-sounding trade headlines while preserving all canonical URL slugs (`0` redirects needed).

### 2. Editorial Guardrails & Scheduled Weekly Ops
- Added a **Natural, Human Headlines (No Copy/Paste Templates)** rule to [AGENTS.md](file:///Users/minastirith/Documents/calcfordiy/AGENTS.md) so future updates avoid copy/paste headline formulas.
- Configured two recurring weekly automations (`CalcForDIY Weekly Health & SEO Audit` on Mondays at 10:00 AM `America/Denver`, and `CalcForDIY Weekly Build & Publish` on Thursdays at 10:00 AM `America/Denver`) focused on live health audits, AdSense readiness, seasonal research, calculator improvements, and at most one human-voiced addition per week.

---

## [2026-12-13] — Quality, Consolidation, UX Drawer & RSS Batch 1

### 1. Eliminated All Remaining Calculator Instructional Boilerplate (`29` Calculators)
- Replaced every remaining copy-pasted `"How to Use This Calculator"` `<ol>` block across `29` calculator pages in `src/pages/calculators/` (`attic-insulation`, `baseboard-shoe-molding`, `board-and-batten-siding`, `brick-calculator`, `concrete-block-cmu`, `concrete-footing`, `construction-fraction`, `deck-screws-hardware`, `deck-stain`, `deck-stair-railing`, `dricore-subfloor`, `drywall-primer-sealer`, `egress-window`, `epoxy-floor`, `extension-cord-drop`, `fence-stain`, `garage-door-header`, `ice-water-shield`, `lawn-overseeding`, `moisture-vapor-barrier`, `mortar-mix`, `osb-sheathing`, `pergola-lumber`, `retaining-wall-backfill`, `roof-sheathing`, `self-leveling-underlayment`, `soffit-fascia`, `trestlewood-siding-lumber`, `vinyl-plank-flooring`) with tool-specific numbered steps referencing real inputs, code thresholds, and outputs (`0` boilerplate matches remaining).

### 2. Overlapping Guide Consolidation, Title Trimming & `301` Redirects
- Merged `3` overlapping `/guides/` cannibalization pairs, updated all internal links site-wide, trimmed kept guide `<title>` tags `<= 60` chars, removed the `3` retired `.astro` files, and added `6` trailing/non-trailing-slash `301` rules to `public/_redirects`:
  - `/guides/how-much-tile-for-standard-shower/` → `301` to `/guides/how-much-tile-do-i-need-for-a-shower/` (folded footprint sizing table into canonical guide)
  - `/guides/tankless-water-heater-gas-pipe-size-btu/` → `301` to `/guides/tankless-water-heater-gas-line-size/` (`Tankless Gas Line Sizing (NFPA 54 Tables) | CalcForDIY`, folded 10–12 ft `1/2"` rule)
  - `/guides/header-span-tables-irc-r602-7/` → `301` to `/guides/garage-door-header-size-span-table-irc-r602/` (`Header & Garage Door Span Tables (IRC R602.7) | CalcForDIY`, preserved framing cluster links)
- Page count adjusted cleanly from `348` to `345` built pages (`344` sitemap URLs across `104` guides + `116` calculators + `93` projects + `21` journal dispatches + core pages + `404.html`).

### 3. Date Normalization, Interactive Project List & Homepage Quick-Access UX
- Normalized conflicting reviewer/verification dates in [AuthorReviewer.astro](file:///Users/minastirith/Documents/calcfordiy/src/components/AuthorReviewer.astro) and [Layout.astro](file:///Users/minastirith/Documents/calcfordiy/src/layouts/Layout.astro) (`Last Verified: December 2026`, corrected dynamic count label to `116 Calculators`).
- Upgraded `#projectListDrawer` in [Layout.astro](file:///Users/minastirith/Documents/calcfordiy/src/layouts/Layout.astro) with persistent check-off boxes (`entry.checked`), inline editable per-entry notes (`entry.note`), updated plain-text/print formatting, and a 3-button action bar with one-click `⬇️ CSV` export (`#exportProjectCsvBtn` → `calcfordiy-project-list.csv`).
- Added client-side `calcfordiy_recent_calcs` history tracking in [Layout.astro](file:///Users/minastirith/Documents/calcfordiy/src/layouts/Layout.astro) and hydrated `#heroRecentCalcs` chips above the fold in [index.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/index.astro).

### 4. Static RSS 2.0 Feed & Image Audit
- Added [rss.xml.ts](file:///Users/minastirith/Documents/calcfordiy/src/pages/rss.xml.ts) generating `/rss.xml` for all `21` Field Journal dispatches, wired `<link rel="alternate" type="application/rss+xml">` in `<head>`, and added `Journal RSS Feed` to the global footer in [Layout.astro](file:///Users/minastirith/Documents/calcfordiy/src/layouts/Layout.astro).
- Benchmarked `sips` recompression on the `5` remaining `272–307 KB` progressive `mozjpeg` journal images; confirmed existing `mozjpeg` assets remain cleaner and smaller than `sips` outputs (`274 KB` at q40 vs `307 KB` mozjpeg q78), keeping originals untouched.

---

## [2026-12-13] — Christmas Field Journal Dispatches #20 & #21

### 1. New Seasonal Field Investigations
- **Dispatch #20 ([christmas-tree-lights-incandescent-heat-ul-588-nec-210.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/journal/christmas-tree-lights-incandescent-heat-ul-588-nec-210.astro))**: *The Smoldering 9-Foot Fraser Fir: Why Seven Daisy-Chained Incandescent Strands Tripped a Living Room AFCI Breaker (UL 588 & NEC 210.12)* — covers UL 588 `210W`/`1.75A` lead-cord limits on `22 AWG` SPT-1 wire, NIST dry-tree flashover heat (`~975 BTU/hr` vs `~115 BTU/hr` 5mm LEDs), Combination AFCI arc signatures, comparison table, and custom inspection photo (`public/images/journal/christmas-tree-ul588-overload.jpg`, `1200×900`, `229,556` bytes).
- **Dispatch #21 ([christmas-eve-chimney-creosote-wet-firewood-nfpa-211.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/journal/christmas-eve-chimney-creosote-wet-firewood-nfpa-211.astro))**: *The Christmas Eve Flue Fire: Why Burning 32% Moisture "Seasoned" Oak Turned a Chimney Into Stage-3 Glazed Creosote (NFPA 211 & CSIA Physics)* — covers USDA Wood Handbook `970 BTU/lb` latent heat loss, the `<250°F` chimney condensation threshold, IRC R1003.11 / CSIA Stage 1–3 creosote physics, oak vs seasoned pine burn myths, species seasoning table, and custom inspection photo (`public/images/journal/christmas-eve-chimney-creosote.jpg`, `1200×900`, `227,654` bytes).

### 2. Reciprocal Cluster Wiring & Title Polish
- Promoted Dispatch #20 to lead featured slot on [index.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/index.astro) and [journal/index.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/journal/index.astro) (updated Journal masthead to `Volume 1 • Issue 5 • December 2026`).
- Wired reciprocal callouts/links across [christmas-tree-lights.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/calculators/christmas-tree-lights.astro) (also trimmed `<title>` to `55` chars), [exterior-holiday-lighting-safe-wiring.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/projects/exterior-holiday-lighting-safe-wiring.astro), [firewood-cord.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/calculators/firewood-cord.astro), [firewood-shed-seasoning-rack.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/projects/firewood-shed-seasoning-rack.astro), and [fireplace-stone-veneer-hearth.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/projects/fireplace-stone-veneer-hearth.astro).

---

## [2026-11-25] — GSC Query-Driven SEO Sweep, Duplicate Consolidation & IndexNow

### 1. GSC Active Query Upgrades (`10` Calculators Enhanced + `11` Titles Trimmed `<= 60` Chars)
- **`src/pages/calculators/attic-insulation.astro`**: Added **Owens Corning AttiCat® (29.5 lb)** fiberglass option + math branch (`~32.5` bags/1,000 sq ft @ R-38), AttiCat vs. Cellulose coverage table (`R-19` to `R-60`), FAQ, and trimmed `<title>` to `59` chars (`Attic Insulation & AttiCat Coverage Calculator | CalcForDIY`).
- **`src/pages/calculators/moisture-vapor-barrier.astro`**: Added ASTM F1869 (MVER) & ASTM F2170 (RH) vs. 100%-solids epoxy coat mil-thickness & V-notch squeegee chart.
- **`src/pages/calculators/subfloor.astro`**: Trimmed `<title>` to `59` chars, added APA Rated Sturd-I-Floor® span/thickness/fastener schedule table, and added DRIcore® Subfloor cross-link.
- **`src/pages/calculators/self-leveling-underlayment.astro`**: Trimmed `<title>` to `55` chars, surfaced 60 lb Sand Topping Mix equivalents inside `deckmud` mode, and added TCNA B415 / IPC 421.5.2 Shower Pan Deck Mud & SLU yield table.
- **`src/pages/calculators/countersink-depth.astro`**: Trimmed `<title>` from `96` to `58` chars highlighting `82°, 90°, 100°`.
- **`src/pages/calculators/concrete-footing.astro`**: Trimmed `<title>` to `55` chars and added an Angle of Repose & Stepped Footing Influence Zone (`1:1 / 45°`) subsoil clearance table.
- **`src/pages/calculators/exterior-christmas-lights.astro`**, **`trestlewood-siding-lumber.astro`**, **`tyvek-house-wrap.astro`**, **`hardwood-flooring.astro`**: Trimmed all `<title>` tags (`<= 59` rendered chars), scrubbed legacy reviewer prop on `trestlewood-siding-lumber.astro`, and added scannable pitch/exposure/roll-lap/box-coverage HTML lookup tables.

### 2. Two New Zero-Competition GSC Demand Calculators
- **Drywall Kerf Bending Calculator ([drywall-kerf-bending.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/calculators/drywall-kerf-bending.astro))**: Calculates relief kerf center-to-center spacing (`in` + nearest `1/16"`), total kerf cuts, saw plunge depth, curved wall area, dynamic `<svg id="kerfSvg">`, and Gypsum Association GA-226 minimum bend radius table. Registered in `index.astro` and `calculators/index.astro`.
- **ICF Block & Concrete Cost Calculator ([icf-block.astro](file:///Users/minastirith/Documents/calcfordiy/src/pages/calculators/icf-block.astro))**: Calculates `48"×16"` / `48"×12"` straight and 90° corner ICF blocks, `4"`–`12"` concrete core cubic yards (+5% pump allowance), IRC R608 #4 rebar sticks, dynamic `<svg id="icfSvg">`, core yield chart, and editable cost estimator. Registered in `index.astro` and `calculators/index.astro`.

### 3. Cannibalizing Duplicate Consolidation (`8` Pairs -> `16` `301` Rules in `public/_redirects`)
- Merged `cascadia-clip-insulation` -> `/calculators/cascadia-clip/` (preserving live `#wallSvg`, effective R-value cards, IECC 2024 table, and `50`-char title) + `7` overlapping `/projects/` hub pairs (`curbless-walk-in-shower` -> `curbless-shower-linear-drain`, `coffered-ceiling-layout` -> `coffered-ceiling-box-beams`, `floating-vinyl-plank` -> `lvp-flooring-renovation`, `tankless-water-heater-retrofit-gas` -> `tankless-water-heater-installation`, `whole-home-generator` -> `home-generator-transfer-switch`, `soundproofing-theater-room` -> `soundproof-wall-green-glue`, `deep-well-submersible-pump` -> `well-pump-pressure-tank-replacement`). Updated all inbound links and preserved `0` single-inbound / `0` orphan pages.

### 4. Silent Multi-Engine Indexing (`IndexNow`)
- Added `public/bcc69aeaeb73878d6444700e094c23bf.txt` + [`scripts/indexnow-ping.mjs`](file:///Users/minastirith/Documents/calcfordiy/scripts/indexnow-ping.mjs) + `"indexnow"` npm script in [`package.json`](file:///Users/minastirith/Documents/calcfordiy/package.json).

---

## [2026-11-24] — E-E-A-T Trust Hardening, UX Upgrades & Monetization Architecture

### 1. E-E-A-T & Zero-Deception Audit
- **`src/components/AuthorReviewer.astro`**: Replaced fictional personal credential boxes (`David Miller, PE`, `Elena Rostova, CBO`, `Marcus Vance`, `Viktor Taturevych`, `Antigravity Engineering Board`) across `258` pages with `CalcForDIY Engineering Reference` (`Standards Verified`) linking to `/methodology/`.
- **AI/Synthetic Props Cleaned (`14` Calculators)**: Cleaned `<AuthorReviewer />` props on `ice-water-shield`, `cascadia-clip`, `egress-window`, `self-leveling-underlayment`, `attic-insulation`, `countertop-sqft`, `dricore-subfloor`, `landscape-lighting-wire`, `osb-sheathing`, `pergola-lumber`, `extension-cord-drop`, `bathroom-floor-tile`, `kitchen-backsplash-tile`, `moisture-vapor-barrier`, plus `countersink-depth`. Zero calculator titles, H1s, inputs, or formulas were modified.
- **`src/components/FieldNote.astro`**: Supported both `note` and `content` props (fixing `28` previously empty boxes across guides/hubs) and replaced personal/CBO defaults with institutional `Trade Engineering Note` callouts.
- **`src/components/CommunityReviews.astro`**: Converted synthetic `★★★★★` / `98% Permit Accuracy` / savings testimonials across `150` pages into factual `Reference Application Benchmarks` (`Common Project Scenarios & Critical Takeaways`). Added domain-specific `keyTakeaway` engineering checks to the `7` project hubs that lacked them (`exterior-continuous-insulation-rainscreen`, `heat-pump-furnace-replacement`, `knockdown-texture-wall-painting`, `smart-recessed-lighting-retrofit`, `wall-to-wall-carpet-installation`, `wallpaper-accent-wall-installation`, `wood-fence-restoration-staining`).
- **`src/components/HelpfulFeedback.astro` & `src/pages/contact.astro`**: Removed hardcoded fake vote counters (`{initialYesCount}`) across `157` pages; added per-path `localStorage` vote state + real GA4 `page_helpful` event + dynamic `/contact/?page=...` formula/code issue prefill (`?sent=true` confirmation banner).
- **`src/pages/about.astro`**: Replaced the 3-person fictional advisory board with a 3-pillar `Standards & Verification Governance` breakdown (`Structural & Framing`, `Electrical & Mechanical`, `Finish & Envelope`).
- **JSON-LD & Journal Author Attribution**: Switched `90` `Person` structured-data blocks across `src/pages/guides/` (`71`) and `src/pages/journal/` (`19`) to Google Search Central-compliant `Organization` (`CalcForDIY Editorial Team`, `https://calcfordiy.com/about/`). Reattributed Journal dispatches (`index.astro`, `journal/index.astro`, and all `19` articles) to trade editorial desks and scrubbed prose persona mentions (including `anatomy-of-deck-stair-stringer-rejection-irc-r311`, `tearing-down-80-year-old-plaster-ceiling-level-5-drywall`, `the-100-amp-reality-check-ev-charger-heat-pump-subpanel`, `the-4800-dollar-sump-pump-mistake-hydrostatic-pressure`).

### 2. Above-the-Fold Homepage Finder (`src/pages/index.astro`)
- Added `#heroCalcFinder` (`#heroCalcSearch`) directly beneath the homepage masthead and above the Lead Field Dispatch, with instant client-side dropdown filtering over all `115` tools, `Enter`-to-`/calculators/?q=...` handoff, and `8` quick-launch tool chips.

### 3. Universal Calculator UX & Monetization Engine
- **`src/config/monetization.ts`**: Added typed `ADSENSE_CONFIG` (`ca-pub-6410565511961171` with empty pre-approval slot IDs) and disabled `AFFILIATE_CONFIG` placeholder (`enabled: false`).
- **`src/layouts/Layout.astro`**:
  - Fixed redundant `isCalculatorPage` check and updated verification strip date (`Last Verified: November 2026`).
  - Added header `🧰 Project List` drawer toggle (`#openProjectListBtn`) + slide-over `#projectListDrawer` backed by `localStorage['calcfordiy_project_list']` with combined checklist copy and isolated `@media print` checklist printing (`#projectPrintArea`).
  - Added collapsible `📏 Quick Metric ⇄ Imperial Converter` (`#metricHelper`) inside the top calculator banner (`m/cm/m²/m³/L ⇄ ft/in/sq ft/cu yd/gal`).
  - Mounted post-content `<AdSlot type="in-feed" ... />` below `<slot />` on calculator pages (renders zero DOM while `slotId` is empty pre-approval).
  - Upgraded global inline script: supports `#results`, `#resultCard`, and fallback metric containers; injects `.calc-utility-bar` (`Copy Shopping List`, `➕ Save to Project List`, `🔗 Share Estimate Link`, `Embed Tool`); hydrates `?c_*` query parameters and performs safe silent initial auto-calculation only when all required visible default values are populated; adds debounced (`220ms`) live updates; gates GA4 `calculate_button_click` (`e.isTrusted`) and `calculator_used` (`!window.__calcSilent`).

---

## [2026-11-24] — Field Journal Dispatch #19 (`3e6be09`)
- Published [`src/pages/journal/tankless-water-heater-gas-starvation-winter-groundwater-ifgc.astro`](file:///Users/minastirith/Documents/calcfordiy/src/pages/journal/tankless-water-heater-gas-starvation-winter-groundwater-ifgc.astro) (`IFGC Table 402.4(2)`, `42°F` winter groundwater ΔT physics, `IFGC 408.4` sediment traps, `IPC 803.1` condensate neutralization) with optimized hero image `public/images/journal/tankless-gas-pipe-starvation.jpg` (`1200×896`, `145,504` bytes).
- Wired reciprocal links across `index.astro`, `journal/index.astro`, `projects/tankless-water-heater-retrofit-gas.astro`, and `projects/tankless-water-heater-installation.astro`.
- Verified live `351/351` sitemap URLs returning `HTTP 200`.

---

## [2026-11-14] — Field Journal Dispatch #18 & Cloudflare `www` Single-Hop Fix (`050b4cc`)
- Published [`src/pages/journal/outdoor-christmas-lights-gfci-overload-nec-590.astro`](file:///Users/minastirith/Documents/calcfordiy/src/pages/journal/outdoor-christmas-lights-gfci-overload-nec-590.astro) (`NEC 590.3(B)`, `NEC 406.9(B)(1)`, `NEC Chapter 9 Table 8`, `UL 588` `210W` limits) with optimized image `public/images/journal/holiday-lights-gfci-overload.jpg` (`1200×896`, `211,935` bytes), connecting `exterior-christmas-lights`, `christmas-tree-lights`, `holiday-power-load`, `c9-vs-c7-commercial-christmas-lights-spacing`, and `exterior-holiday-lighting-safe-wiring`.
- Added Cloudflare Single Redirect rule (`Redirect www missing trailing slash` at Order `1`), collapsing both `http://www.` and `https://www.` non-slashed URLs to a single `301` hop to `https://calcfordiy.com/.../` while preserving query strings and skipping file extensions.

---

## [2026-11-13] — GSC Visibility, CWV & Crawl-Efficiency Sweep (`81ff632`, `45792cf`)
- Compressed all `48` JPEGs (`43.98 MB -> 7.96 MB`, `-81.9%`) with progressive `mozjpeg` (`q78`, keeping `>=1200px` widths) and added explicit `width`/`height` dimensions on all `<img>` tags (`0` missing).
- Added git-derived per-route ISO `<lastmod>` serialization in `astro.config.mjs` backed by committed `src/data/sitemap-lastmod.json` (preserving historical timestamps on Cloudflare shallow `--depth=1` CI clones) + `/sitemap.xml -> /sitemap-index.xml 301` in `public/_redirects`.
- Added `max-image-preview:large`, dynamic `og:image`/`ogType`, `BlogPosting` `"image"` schemas, fixed `BreadcrumbList` apex URLs (`https://calcfordiy.com/`) across `285` pages, fixed `SearchAction` `?q=` handling, removed duplicate homepage `<h1>` collision with `/journal/`, and fixed `/journal/` filter `data-group` mapping.
- Deepened all `16` thin flagship project hubs (`435–534` words each with trade/code checklists & cross-links), eliminating all `13` single-inbound pages (`0` zero-inbound / `0` single-inbound routes across the site).
