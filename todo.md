# CalcForDIY — Intermediate Active Task Checklist (`todo.md`)

*This file tracks all remaining tasks, features, calculators, and moats for CalcForDIY.com. Update this checklist as tasks are completed.*

---

## 1. 🏆 Competitive Moats & Differentiators

### 📐 Moat 1: Dynamic SVG Visual Cut & Layout Diagrams (COMPLETE ✅ 15 of 15 Live)
- [x] Stair Stringer Cut Diagram (`/calculators/stair-stringer`)
- [x] Board & Batten Elevation (`/calculators/board-and-batten`)
- [x] Wainscoting Picture Frame Layout (`/calculators/wainscoting-layout`)
- [x] Wall Framing Stud Elevation (`/calculators/wall-framing`)
- [x] Coffered Ceiling Grid Layout (`/calculators/coffered-ceiling`)
- [x] Rebar Mesh Grid (`/calculators/rebar`)
- [x] Roof Pitch & Rafter Bird's Mouth Notch (`/calculators/roof-pitch-rafter`)
- [x] French Drain Trench Cross-Section Diagram (`/calculators/french-drain`)
- [x] Retaining Wall Elevation & Geogrid Diagram (`/calculators/retaining-wall`)
- [x] Paver Sub-Base Cross-Section Diagram (`/calculators/paver-base-sand`)
- [x] Deck Joist Framing Plan Diagram (`/calculators/deck-joist-span`)
- [x] Fence Picket Elevation Diagram (`/calculators/fence-pickets`)
- [x] Subfloor Plywood Staggering Grid (`/calculators/subfloor`)
- [x] Recessed Lighting Ceiling Grid Diagram (`/calculators/recessed-lights-living-room`)
- [x] Shiplap Nickel-Gap Elevation Diagram (`/calculators/shiplap`)

### 📋 Moat 2: One-Click `📋 Copy Shopping List` Button (COMPLETE ✅)
- [x] Global clipboard handler in `Layout.astro` with auto-injection across all calculator result cards.

### 💰 Moat 3: Dual "DIY Material Cost" vs. "Contractor Installed Cost" Module (COMPLETE ✅)
- [x] Global RSMeans & Homewyse cost benchmarking module in `Layout.astro` auto-injected into results cards with location adjustment multipliers (-15% Rural, Base National Avg, +25% Metro) and cost distribution bar.

### 🗺️ Moat 4: Project Workflow Hubs (14 of 14 COMPLETE ✅)
- [x] Deck Construction Hub (`/projects/deck-building`)
- [x] Yard Drainage & Landscaping Hub (`/projects/yard-drainage`)
- [x] Basement & Room Finishing Hub (`/projects/basement-finishing`)
- [x] Bathroom & Shower Remodel Hub (`/projects/bathroom-remodel`)
- [x] Interior Accent Wall & Trim Hub (`/projects/room-accent-wall`)
- [x] Roofing & Exterior Siding Hub (`/projects/roofing-exterior`)
- [x] Outdoor Patio & Hardscaping Hub (`/projects/outdoor-patio`)
- [x] Garage Workshop & EV Electrical Hub (`/projects/garage-ev-workshop`)
- [x] Off-Grid Solar & Backup Power Hub (`/projects/offgrid-solar-backup`)
- [x] Pergola & Outdoor Living Patio Hub (`/projects/pergola-outdoor-living`)
- [x] Whole-Home Energy & HVAC Efficiency Hub (`/projects/hvac-energy-efficiency`)
- [x] Shed & Workshop Construction Hub (`/projects/shed-building`)
- [x] Basement Waterproofing & Drainage Hub (`/projects/basement-waterproofing`)
- [x] Hardwood & Laminate Flooring Makeover Hub (`/projects/flooring-installation`)

### 🛡️ E-E-A-T & Google Sandbox Trust Signals (COMPLETE ✅)
- [x] Sitewide "Last Verified & Sourced from IRC, TCNA, NWFA & IES Standards" badge auto-injected on all calculator pages in `Layout.astro`.
- [x] Sitewide footer creator attribution & methodology links (`/about` and `/contact`).
- [x] Public contact email (`invictusetfortis@gmail.com`) and FormSubmit form live on `/contact`.
- [x] Content-Signal policy added to `public/robots.txt` (`ai-train=no, search=yes, ai-input=no`).

---

## 2. 🧮 Unbuilt High-Value Expansion Calculators

### 🚀 Wave 1: High-Search Forum Calculators (Reddit/Trade Audit - COMPLETE ✅ 63 Live Calculators)
- [x] NEC Electrical Conduit Fill & Wire Sizing Calculator (`/calculators/conduit-fill`)
- [x] Blown-In Attic Insulation Bag & R-Value Calculator (`/calculators/attic-insulation`)
- [x] Sod Pallet & Lawn Roll Calculator (`/calculators/sod-pallet`)
- [x] Compound Miter & Bevel Angle Calculator (`/calculators/compound-miter`)
- [x] Construction Tape Measure & Imperial Fraction Calculator (`/calculators/construction-fraction`)
- [x] Septic Tank & Leach Field Drain Calculator (`/calculators/septic-tank-sizing`)

### 🌊 Wave 2: Phase 4C–4F Masterplan Expansion Calculators (COMPLETE ✅ 68 Live Calculators)
- [x] **Pergola & Gazebo Lumber Estimator** (`/calculators/pergola-lumber`) — Post size (4x4 vs 6x6), double beam plies, rafter spacing, shade purlins, concrete footings, Simpson Strong-Tie hardware schedule, and live SVG elevation diagram.
- [x] **Electrical Subpanel Sizing Calculator** (`/calculators/subpanel-sizing`) — Subpanel ampacity (60A to 125A), feeder cable gauge (Aluminum SER vs Copper THHN), NEC Article 220 demand loads, voltage drop, separate neutral/ground bar rules, and live SVG schematic.
- [x] **Whole-House Fan Sizing Calculator** (`/calculators/whole-house-fan`) — Fan CFM, air changes per hour (ACH), HVI 1:750 Net Free Vent Area (NFVA sq ft), soffit vs ridge vent schedule, and live SVG airflow diagram.
- [x] **Radiant Floor Heating Loop Calculator** (`/calculators/radiant-floor-heating`) — PEX-a tubing linear feet, 300 ft maximum loop counts, manifold port sizes, heat output (BTU/hr), water supply temps, and live SVG hydronic schematic.
- [x] **Solar Panel & Battery Storage Estimator** (`/calculators/solar-battery-sizing`) — Solar panel count (400W panels), system kW DC size, LiFePO4 battery capacity (kWh/Ah), hybrid inverter wattage, annual dollar savings, and live SVG solar PV schematic.

### 🚀 Wave 3: Advanced Trade & Plumbing Expansion Calculators (COMPLETE ✅ 73 Live Calculators)
- [x] **Sump Pump Sizing & Flow Rate Calculator** (`/calculators/sump-pump-sizing`) — GPH flow rate, Total Dynamic Head (TDH), horsepower (1/3, 1/2, 3/4 HP), battery backup runtime, and live SVG basin elevation schematic.
- [x] **Plumbing Pipe Slope & Sewer Fall Calculator** (`/calculators/pipe-slope`) — Total elevation fall in inches, IPC Section 704.1 code slope rates (1/8" vs 1/4" per ft), trench invert depth, and live SVG cross-section diagram.
- [x] **Drywall Mud & Joint Compound Calculator** (`/calculators/drywall-mud`) — 4.5 gal buckets (all-purpose vs lightweight topping), joint tape rolls, quick-set hot mud bags, corner beads, and live SVG 3-coat joint anatomy schematic.
- [x] **Firewood Cord & Wood Stove Heat Calculator** (`/calculators/firewood-cord`) — Full cords (128 cu ft), face cords/ricks, Million BTU energy output by wood species (Oak, Hickory, Maple, Ash, Pine), seasoned weight, and live SVG firewood rick schematic.
- [x] **Polymeric Sand & Paver Joint Calculator** (`/calculators/polymeric-sand`) — 50 lb bags of polymeric sand by paver dimensions and joint width (1/8" to 1"), compaction procedures, and live SVG paver joint cross-section.

### 🚀 Wave 4: High-Demand Carpentry, Hardscape & Insulation Calculators (COMPLETE ✅ 78 Live Calculators)
- [x] **Crown Molding Miter & Bevel Calculator** (`/calculators/crown-molding`) — Exact compound miter and bevel angles for 90°, 135° bay windows, 4-direction cut guide, and live SVG miter saw protractor gauge.
- [x] **Paver Walkway & Stepping Stone Calculator** (`/calculators/paver-walkway`) — Paver units, 4" crushed stone base tons, 1" bedding sand, polymeric sand, snap-edge restraints, stepping stone stride spacing, and live SVG cross-section.
- [x] **Spray Foam Insulation Calculator** (`/calculators/spray-foam-insulation`) — Board feet volume, 200/600 bd ft canister kits, closed-cell (R-6.7/in) vs open-cell (R-3.7/in), Class II vapor barrier depth, and live SVG stud bay cavity diagram.
- [x] **Sonotube Concrete Pier Calculator** (`/calculators/sonotube-concrete`) — Round tube diameters (8" to 24"), frost depth, concrete cubic yards, 60lb/80lb bag counts, rebar vertical dowels, flared bell base footings, and live SVG pier diagram.
- [x] **Gravel Driveway & Crushed Stone Calculator** (`/calculators/gravel-driveway`) — 3-layer aggregate system (#3 ballast rock, #57 stone, crusher run / DGA), total tonnage, cubic yards, tri-axle dump truck loads, geotextile fabric, and live SVG crowned driveway profile.

### 🏆 Moat 5: Embeddable Calculator Widget Engine (COMPLETE ✅)
- [x] Auto-injected `< / > Embed on Your Website` button and modal across all 78 calculators with 1-click HTML iframe generator and permanent do-follow canonical backlink attribution.

---

## 3. 📝 SEO Content & Guide Expansion (`/guides/` - COMPLETE ✅ 21 Live Guides)

- [x] `"How Many Squares of Shingles Do I Need for a 2,000 Sq Ft Roof?"` (`/guides/how-many-roofing-squares`)
- [x] `"How Many Fence Pickets Do I Need for 100 Feet?"` (`/guides/how-many-fence-pickets`)
- [x] `"How Much Blown-In Insulation Do I Need for My Attic?"` (`/guides/how-much-attic-insulation`)
- [x] `"What Size Conduit Do I Need for 3 Wires?"` (`/guides/conduit-size-for-3-wires`)
- [x] `"How Far Can a 2x8 Deck Joist Span?"` (`/guides/how-far-can-2x8-deck-joist-span`)
- [x] `"What Gauge Wire for a 50-Amp EV Charger?"` (`/guides/what-gauge-wire-for-50-amp-ev-charger`)
- [x] `"How Many Bags of Concrete for a 4x4 Fence Post?"` (`/guides/how-many-bags-of-concrete-for-4x4-post`)
- [x] `"How to Calculate Soffit & Attic Ventilation (1:300 Rule)"` (`/guides/how-to-calculate-soffit-ventilation`)
- [x] `"How Much Tile Do I Need for a Standard Shower?"` (`/guides/how-much-tile-for-standard-shower`)
- [x] `"Ice & Water Shield Code Requirements & Sizing"` (`/guides/ice-and-water-shield-requirements`)
- [x] `"How to Measure & Cut Crown Molding (Miter & Bevel Chart)"` (`/guides/how-to-cut-crown-molding`)
- [x] `"How Many Bags of Concrete for a Sonotube (8, 10, 12, 16 In)?"` (`/guides/how-many-bags-of-concrete-for-sonotube`)
- [x] `"How Deep Should a Gravel Driveway Be? (3-Layer Guide)"` (`/guides/how-deep-should-a-gravel-driveway-be`)

### 📰 Field Journal Dispatches (`/journal/` - COMPLETE ✅ 21 Live Dispatches with Photos)
- [x] `"The Smoldering 9-Foot Fraser Fir: Why Seven Daisy-Chained Incandescent Strands Tripped a Living Room AFCI Breaker (UL 588 & NEC 210.12)"` (`/journal/christmas-tree-lights-incandescent-heat-ul-588-nec-210/`)
- [x] `"The Christmas Eve Flue Fire: Why Burning 32% Moisture \"Seasoned\" Oak Turned a Chimney Into Stage-3 Glazed Creosote (NFPA 211 & CSIA Physics)"` (`/journal/christmas-eve-chimney-creosote-wet-firewood-nfpa-211/`)
- [x] `"The Thanksgiving Cold Shower: Why a 199,000 BTU Tankless Water Heater Starved on a 1/2-Inch Gas Line (and Hit the 42°F Groundwater Wall)"` (`/journal/tankless-water-heater-gas-starvation-winter-groundwater-ifgc/`)
- [x] `"Why Outdoor Christmas Lights Trip GFCI Outlets and Melt Splitters: NEC 590, Wet-Cover Leakage, and the 16 AWG Cord Trap"` (`/journal/outdoor-christmas-lights-gfci-overload-nec-590/`)
- [x] `"The Conduit Heat Trap: Why Bundling Six Romex Cables Inside Spray Foam Melted Insulation Jackets"` (`/journal/the-conduit-heat-trap-spray-foam-romex-derating/`)
- [x] `"The Rotten Rim Joist: Why Lag Screws Through Vinyl Siding Nearly Collapsed an $18,000 Deck"` (`/journal/the-rotten-rim-joist-deck-ledger-collapse/`)
- [x] `"The Peeling Epoxy Disaster: Why a $5,400 Garage Floor Lifted in Sheets After One Summer"` (`/journal/the-peeling-epoxy-disaster-moisture-vapor-transmission`)
- [x] `"The 3-Inch Frost Heave: Why Straight Sonotube Piers Jacked a $9,500 Timber Pergola"` (`/journal/the-3-inch-frost-heave-sonotube-pier-pergola-failure`)
- [x] `"The $14,000 Bowing Retaining Wall: Hydrostatic Surcharge, Clay Backfill, and the 4-Foot Code Threshold"` (`/journal/the-14000-dollar-bowing-retaining-wall-hydrostatic-surcharge`)
- [x] `"The Attic Mold Catastrophe: How 18 Inches of Blown Insulation Suffocated the Soffit Baffles"` (`/journal/the-attic-mold-catastrophe-blown-insulation-soffit-baffles`)
- [x] `"The 1/4\" Slope Drainage Mistake: Why a Buried French Drain Flooded the Basement Wall"` (`/journal/the-quarter-inch-slope-drainage-mistake-perforated-pipe-physics`)
- [x] `"Why Cold-Weather Grout Crumbled: Efflorescence, Slump, and ANSI A118.6 Forensic Chemistry"` (`/journal/why-cold-weather-grout-crumbled-efflorescence-chemistry`)
- [x] `"The $6,200 Ice Dam Catastrophe: Why Standard Felt Paper Failed on a 3:12 Pitch Roof"` (`/journal/the-6200-dollar-ice-dam-roofing-failure-eave-warm-wall`)
- [x] `"The Thermal Bridge Trapped Inside Our Walls: Cascadia Clip Forensics"` (`/journal/thermal-bridge-rainscreen-cladding-cascadia-clip-forensics`)
- [x] `"The $4,800 Sump Pump Mistake: Hydrostatic Pressure"` (`/journal/the-4800-dollar-sump-pump-mistake-hydrostatic-pressure`)
- [x] `"The 100-Amp Reality Check: EV Charger & Heat Pump Subpanel"` (`/journal/the-100-amp-reality-check-ev-charger-heat-pump-subpanel`)
- [x] `"The $9,000 Shower Pan Leak: Preslope & Curbless Failure"` (`/journal/the-9000-dollar-shower-pan-leak-preslope-curbless-failure`)
- [x] `"When 4 Inches Isn't Enough: Concrete Driveway Spalling"` (`/journal/when-4-inches-isnt-enough-concrete-driveway-frost-heave`)
- [x] `"Why My Luxury Vinyl Plank Separated: Subfloor Flatness"` (`/journal/why-luxury-vinyl-plank-separated-subfloor-flatness-acclimation`)
- [x] `"Tearing Down an 80-Year-Old Plaster Ceiling: Level 5 Drywall"` (`/journal/tearing-down-80-year-old-plaster-ceiling-level-5-drywall`)
- [x] `"Anatomy of a Deck Stair Stringer Rejection (IRC R311)"` (`/journal/anatomy-of-deck-stair-stringer-rejection-irc-r311`)

---

## 4. 💵 Monetization & Hardened AdSense Re-Submission Plan

> **Strategic Explanation**: AdSense flagged the initial submission for *"Low Value Content"*. Rather than mass-padding calculators with 500 words of generic boilerplate (which risks Google's Scaled Content Abuse penalty), we are executing a **Hardened E-E-A-T Quality & Trust Plan** focusing on domain trust signals, explicit calculation formulas, transparent assumptions, and tool-specific job site guidance.

### Phase 1: Domain-Level Trust & Methodology (E-E-A-T Infrastructure - COMPLETE ✅)
- [x] **AdSense Privacy Policy Compliance**: Updated `/privacy` with explicit third-party vendor advertising, Google AdSense cookie collection, DART cookies, and opt-out mechanisms (`aboutads.info` & NAI).
- [x] **Calculation Methodology Page (`/methodology`)**: Built dedicated page detailing formula research, building code standards (IRC 2021/2024, TCNA, NEC, IES, NWFA), testing procedures, and density constants.
- [x] **Code Maintenance & Audit Governance Schedule (`/methodology`)**: Formalized 4-tier code review schedule (Triennial model codes, Annual trade manuals, Bi-annual packaging/cost indices, Continuous automated CI/CD) and documented 2024–2026 code audit log (IRC 2024 R318/R507, NEC 2026 Art 120, TCNA 2024, ACI 332, IECC 2024).
- [x] **Standardized Localized Disclaimer**: Added localized AHJ disclaimer across all tools: *"Planning estimate, not a permit-ready design or code determination. Confirm local requirements with your AHJ."*

### Phase 2: Tiered Content Enhancement for Top 10 Flagship Calculators (COMPLETE ✅)
Enhanced top 10 core tools with unique, non-templated, tool-specific technical value below the UI (keeping tools strictly above the fold):
- [x] `concrete-slab` — Explicit cubic yard math, 1.35 ton/yd³ density defaults, ACI 4" vs 6" guidelines, sub-base compaction FAQs.
- [x] `wall-framing` — Explicit stud count formula (16" o.c. + California corners + header jacks + 10% waste), sheathing layout notes.
- [x] `shower-tile` — Explicit net wall/floor area math, TCNA waste percentages by pattern (10% straight, 15% diagonal, 20% herringbone).
- [x] `asphalt-shingles` — Slope expansion multipliers (1.118 for 6/12 pitch), 3-bundle per square rule, starter/ridge caps.
- [x] `ev-charger-wiring` — NEC 80% continuous load rule (60A breaker for 48A charger), 60°C Romex NM-B vs 75°C THHN conduit specs.
- [x] `retaining-wall` — NCMA block volume math, cap stones, geogrid soil reinforcement layers, gravel backfill depth.
- [x] `deck-joist-span` — IRC Table R507.5 allowable spans, ledger flashing, fastener specs.
- [x] `french-drain` — Pipe displacement volume subtraction, 3/4" stone density, geotextile fabric envelope overlap.
- [x] `stair-stringer` — IRC Section R311.7 geometry (7-3/4" max riser, 10" min tread), 2x12 stock math, bottom step tread thickness deduction.
- [x] `mini-split-sizing` — ACCA Manual J BTU/sq ft load matrix by ceiling height, sun exposure, and insulation grade.

### Phase 3: Homepage & Navigation UX Polish (COMPLETE ✅)
- [x] **Homepage Intro & Methodology**: Added 150-word mission statement, category hubs, and planning estimate statement to `/index.astro`.
- [x] **Footer Navigation**: Verified all policy, about, contact, and methodology links are visible in global footer.

### Phase 4: Pre-Resubmission Checklist & Organic Crawl Cycle (COMPLETE ✅)
- [x] Confirmed all 103 URLs return 200 OK with zero broken internal links across the entire built site.
- [x] Verified mobile viewport rendering and numeric keypad inputs across all tools.
- [x] Re-verified `public/ads.txt` (`ca-pub-6410565511961171`).
- [x] Added `/terms` Terms of Service page and updated `/about` to reflect 68+ live calculators.
- [x] Completed full competitive analysis against Omni Calculator, Blocklayer, and Calculator.net.
- [x] **Googlebot Re-Crawl Buffer**: Completed (over 2 weeks elapsed with active crawling on GSC).
- [x] **AdSense Dashboard Re-Submission**: Site is 100% ready for "Request Review".

---

## 5. ⚙️ Technical Polish & UX Enhancements (COMPLETE ✅)

- [x] **Pre-Calculated Coverage Lookup Tables**: Integrated static reference tables below key calculators (`concrete-slab`, `thinset`, `conduit-fill`, `wall-framing`, `asphalt-shingles`).
- [x] **Instant Live Search Filter**: Integrated real-time keyword search bar and auto-expanding category filter on `/calculators/index.astro`.
- [x] **Clipboard GA4 Event Tracking**: Added custom `copy_shopping_list` GA4 event tracking in `Layout.astro`.
- [x] **Mobile Input Keypad Polish**: Auto-injected `inputmode="decimal"` across all numeric input fields sitewide.

---

## 6. 🚀 100-Calculator Expansion Roadmap & GSC Target Queue

### 📦 Immediate Drafts Batch (#79 – #81 - COMPLETE ✅)
- [x] **#79 — Countersink Depth & Screw Pilot Hole Calculator** (`/calculators/countersink-depth`) — ASME B18.6.1 & ISO 10642 plunge depth & shank clearance.
- [x] **#80 — Tyvek® & House Wrap Material Takeoff Calculator** (`/calculators/tyvek-house-wrap`) — IRC R703.2 WRB rolls, seam tape, plastic cap fasteners.
- [x] **#81 — Trestlewood & Reclaimed Siding Calculator** (`/calculators/trestlewood-siding-lumber`) — Linear feet to board feet (BDFT) conversions for wedgelap, shiplap, and barnwood.

### 🔍 GSC-Discovered Niche Calculators (#82 – #86 - COMPLETE ✅)
- [x] **#82 — Cascadia Rainscreen & Wall Clip Calculator** (`/calculators/cascadia-clip`) — GSC Query: `cascadia clip calculator`. Fiberglass thermal isolation clips.
- [x] **#83 — Self-Leveling Underlayment (SLU) & Deck Mud Calculator** (`/calculators/self-leveling-underlayment`) — GSC Queries: `self leveling calculator`, `deck mud calculator square feet`.
- [x] **#84 — DRIcore® Subfloor & Tile Leveling Clip Calculator** (`/calculators/dricore-subfloor`) — GSC Query: `dricore subfloor calculator`. 2x2/2x4 OSB basement panels & tile leveling clips.
- [x] **#85 — Epoxy Moisture Vapor Barrier (MVB) Calculator** (`/calculators/moisture-vapor-barrier`) — GSC Query: `moisture vapor barrier calculator`. MVT emissions → 2-part epoxy coverage.
- [x] **#86 — Ice & Water Shield Roofing Roll Calculator** (`/calculators/ice-water-shield`) — GSC Query: `ice and water shield calculator`. Eave line 24" warm wall overlap + valley rolls.

### 🛠️ Trade Expansion Queue (#87 – #100)
- [x] **#87 — Pergola & Gazebo Lumber Estimator** (`/calculators/pergola-lumber`) — Post size (4x4 vs 6x6), double beam plies, rafter spacing.
- [x] **#88 — OSB & Plywood Sheathing Calculator** (`/calculators/osb-sheathing`) — 4x8 panel count, 1/8" expansion gaps, IRC R602.3 8d nail schedule.
- [x] **#89 — IRC Egress Window Rough Opening Calculator** (`/calculators/egress-window`) — IRC Section R310 (5.7 sq ft net opening, 44" max sill height).
- [x] **#90 — Blown-In Attic Insulation Bag Estimator** (`/calculators/attic-insulation`) — R-30 to R-60 target upgrade, cellulose vs fiberglass bag tables.
- [x] **#91 — Extension Cord Wire Gauge & Voltage Drop Calculator** (`/calculators/extension-cord-drop`) — 14 AWG / 12 AWG / 10 AWG voltage drop over 25–100 ft runs.
- [x] **#92 — Low-Voltage Landscape Lighting Transformer & Wire Calculator** (`/calculators/landscape-lighting-wire/`) — 12V/15V taps, wattage headroom, 12/2 vs 10/2 AWG wire selection.
- [x] **#93 — Kitchen Backsplash Tile & Mosaic Takeoff** (`/calculators/kitchen-backsplash-tile/`) — Countertop linear runs, outlet box subtractions, herringbone/subway waste, mastic/thinset and grout bags.
- [x] **#94 — Bathroom Floor Tile & Underlayment Estimator** (`/calculators/bathroom-floor-tile/`) — Vanity/toilet rough-in deductions, CBU cement backer vs DITRA membrane roll count.
- [x] **#95 — Countertop Square Footage & Overhang Support Calculator** (`/calculators/countertop-sqft/`) — Granite/quartz slab area, corbel/steel plate spacing for >10" island overhangs, dead weight.
- [x] **#96 — Sod Pallet & Lawn Roll Estimator** (`/calculators/sod-pallet/`) — Pallets (450–500 sq ft), starter fertilizer bags, topsoil layer.
- [ ] **#97 — Drip Irrigation Emitter & Line Pressure Drop Calculator** (`/calculators/drip-irrigation`) — GPH emitter count per plant zone.
- [ ] **#98 — Topsoil & Lawn Dressing Overseeding Calculator** (`/calculators/topsoil-lawn-dressing`) — Cubic yards for 1/4"–1/2" topdressing.
- [ ] **#99 — Split-Rail & Post-and-Rail Fence Estimator** (`/calculators/split-rail-fence`) — Line/corner/end posts, 2-rail vs 3-rail lumber.
- [ ] **#100 — Window Replacement Energy & HVAC Savings Calculator** (`/calculators/window-replacement-energy`) — Single pane U-1.0 → double pane Low-E U-0.28 × HDD → annual savings.

---

## 7. ⚙️ GSC Query Feature Enhancements for Existing Tools
- [x] **Laminate Calculator**: Added "Box Count & Sq Ft per Box Converter" widget with brand carton coverage presets (Pergo, LifeProof, Mohawk, TrafficMaster), attic stock reserve, and lookup table (`how many boxes of laminate flooring do i need calculator` - Pos 9.0).
- [x] **Carpet Calculator**: Added automatic bidirectional "Square Feet ⇄ Square Yards" converter, 12ft/15ft broadloom roll linear cut estimator, pricing comparison converter, and lookup table (`square yard calculator carpet` - Pos 16.0).
- [x] **Garage Lighting Calculator**: Added preset room size quick buttons (`20x20 Garage`, `24x24 Workshop`, `32x24 3-Car`), IES LP-2 standard foot-candles (20-75 FC), 20x20 layout guide, and symmetrical grid visualizer (`how many garage lights do i need for a 20x20 space?` - Pos 18.0).
- [x] **Tile & Grout Calculators**: Added quick tile presets, 10 lb & 25 lb bag yield metrics, and authoritative ANSI A118.6 / TCNA "Grout Coverage per Bag Reference Table" (`grout coverage per bag` - Pos 54.5).
- [x] **Recessed Lighting Interior Calculators**: Added preset room size quick buttons, IES RP-11 & NKBA standards, CCT circadian recommendations, and centerline spacing tables (`Kitchen`, `Bedroom`, `Hallway`).

---

## 8. 🔍 Technical SEO & Google Search Console Indexing Resolution (COMPLETE ✅)
- [x] **Sitewide Trailing Slash Standardization**: Standardized internal links, hash fragments, and BreadcrumbList schema items to strictly end with `/` — including Nov 13, 2026 remediation of 290 template links in `index.astro`, `projects/index.astro`, and `RelatedGuidesProjects.astro` (0 non-trailing internal links remaining across all 350+ built pages).
- [x] **Canonical & Schema Alignment**: Fixed all schema `@type: ListItem` breadcrumb items (`https://calcfordiy.com/`, `/calculators/`, `/projects/`, `/guides/`) across 285 pages to use trailing slashes, added `"image"` + `max-image-preview:large` + dynamic `og:image`/`ogType` across all Journal dispatches / guide & project heroes, and fixed `SearchAction` target (`https://calcfordiy.com/calculators/?q={search_term_string}`) + live `?q=` query handling.
- [x] **Git-Derived Sitemap `<lastmod>` & `/sitemap.xml` Redirect**: Configured `@astrojs/sitemap` in `astro.config.mjs` using committed `src/data/sitemap-lastmod.json` + git history so Cloudflare shallow CI builds preserve distinct historical `<lastmod>` dates, and added `/sitemap.xml -> /sitemap-index.xml 301` in `public/_redirects`.
- [x] **Mobile-First Image Compression & Zero-CLS Media**: Compressed all site JPEGs (`43.98 MB -> 7.96 MB` across initial 48 JPEGs, plus progressive `mozjpeg` compression on Dispatches #18–#19) and enforced explicit `width`/`height` attributes across every rendered `<img>` (`0` missing dimension attributes).
- [x] **Flagship Project Hub Deepening & Internal Link Graph**: Deepened all 16 thin flagship project hubs (`147–247` words -> `435–534` words each) with IRC/NEC/TCNA/NWFA inspection checklists and contextual links into guides and dispatches, cutting single-inbound pages to `0` (`0` orphan routes) and resolving the duplicate `<h1>` on `/` + category filter bug on `/journal/`.
- [x] **Category Anchor Standardization**: Converted all footer and about page category hash links from `/calculators#category` to `/calculators/#category`.
- [x] **Apex Domain & Single-Hop `www` Redirect Enforcement**: Configured Cloudflare Single Redirect Order 1 rule (`Redirect www missing trailing slash`) so both `http://www.` and `https://www.` resolve to `https://calcfordiy.com/.../` in one `301` hop while preserving query strings and skipping file extensions.

---

## 9. 💸 E-Commerce, UX Attraction & Monetization Readiness (IN PROGRESS / TRACKED IN `CHANGELOG.md`)
- [x] **E-E-A-T & Zero-Deception Audit (`Nov 24, 2026`)**: Refactored `AuthorReviewer.astro`, `FieldNote.astro` (also fixing 28 empty `content=` blocks), `CommunityReviews.astro` (converted fake reviews across 150 pages to factual Reference Application Benchmarks + added missing `keyTakeaway` checks on 7 projects), `HelpfulFeedback.astro` (removed fake counters, added real GA4 `page_helpful` + `/contact/?page=` feedback links), `about.astro`, `contact.astro`, 14 calculators (`Viktor`/`Antigravity`), and switched 90 `Person` JSON-LD schemas to `Organization` (`CalcForDIY Editorial Team`) + trade editorial desks.
- [x] **Homepage Above-the-Fold Quick Calculator Finder (`Nov 24, 2026`)**: Added `#heroCalcFinder` (`#heroCalcSearch`) with live dropdown filtering across all 115 calculators and 8 popular tool chips directly above the Field Journal lead story.
- [x] **Cross-Calculator Project Shopping List Drawer, Shareable `?c_*` Links & Live Defaults (`Nov 24, 2026`)**: Implemented `localStorage`-backed `#projectListDrawer` + isolated print checklist (`#projectPrintArea`), URL state hydration (`buildShareUrl()`), debounced recalculation, `Metric ⇄ Imperial` quick converter (`#metricHelper`), and centralized `src/config/monetization.ts` (`ADSENSE_CONFIG` slot mounted pre-approval with zero blank ad boxes).
- [x] **Dual Imperial (US) ⇄ Metric (SI) Conversion Helper**: Added collapsible `Metric ⇄ Imperial Converter (m, cm, m², m³, L ⇄ ft, in, sq ft, cu yd, gal)` inside every calculator verification strip (`Layout.astro`).
- [x] **GSC Query-Driven SEO Sweep (`Nov 25, 2026`)**: Built `/calculators/drywall-kerf-bending/` and `/calculators/icf-block/`, upgraded all `10` GSC-active calculators (AttiCat bag mode/chart, ASTM MVB chart, APA Sturd-I-Floor chart, TCNA deck-mud bag chart, Angle of Repose soil table, pitch/roll/box tables, titles `<= 59` chars), merged `8` cannibalizing duplicate pairs (`cascadia-clip-insulation` -> `cascadia-clip` + `7` project hubs via `301` redirects), and added silent IndexNow (`public/bcc69aeaeb73878d6444700e094c23bf.txt` + `scripts/indexnow-ping.mjs`).
- [x] **Batch 1 Quality, Consolidation, Interactive Project List & RSS (`Dec 13, 2026`)**: Replaced all `29` remaining boilerplate `"How to Use This Calculator"` `<ol>` blocks, merged `3` overlapping `/guides/` pairs with `6` `301` rules in `public/_redirects` (`345` built pages, `104` guides), normalized verification dates to `December 2026`, upgraded `#projectListDrawer` with interactive checkboxes, persistent notes, and `⬇️ CSV` export (`#exportProjectCsvBtn`), wired `calcfordiy_recent_calcs` + `#heroRecentCalcs` homepage chips, and launched static `/rss.xml` for all `21` Field Journal dispatches.
- [x] **Human Field Journal Headlines & Scheduled Ops (`Dec 13, 2026`)**: Rewrote all `21` Field Journal headlines across `src/pages/journal/*.astro`, `journal/index.astro`, `index.astro`, `rss.xml.ts`, and calculator callouts to remove `"The [Noun]: Why..."` colon-split repetition without changing slugs; added natural-headline rules to `AGENTS.md` and created Monday (`Audit`) + Thursday (`Build & Publish`) weekly cron automations.
- [ ] **Activate Live AdSense Slot IDs**: Populate `ADSENSE_CONFIG.calculatorBelowResultsSlot` and `articleInFeedSlot` in `src/config/monetization.ts` once Google AdSense approves the site.
- [ ] **E-Commerce Material Takeoff Affiliate Integration**: Populate `AFFILIATE_CONFIG` in `src/config/monetization.ts` once Amazon Associates / Home Depot / Lowe's (Impact.com) accounts are approved.

---

## 10. 🤖 Weekly Scheduled Ops Queue (Audited Dec 14, 2026; Updated Dec 17, 2026)
- [ ] **Priority 1 — Trim Remaining `205` Long Non-Journal `<title>` Tags (`> 65` chars) Across Calculators & Projects**: Dec 14 `dist/` audit flagged `206` non-journal `<title>` tags `> 65` chars (`68` calculators, `64` guides, `73` projects, `1` root `/`; plus `22` journal routes). On Dec 17, `mini-split-sizing` was trimmed (`73 -> 57` chars); remaining top winter/core calculator offenders (`holiday-power-load` 82, `recessed-lights-hallway` 82, `asphalt-shingles` 81, `concrete-block-cmu` 80, `roof-pitch-rafter` 80, `tankless-water-heater` 77) and the repetitive `"Hub — Step-by-Step ... Workflow"` suffix on `/projects/` pages (`83–87` chars) should be trimmed down to `<= 60` chars.
- [~] **Priority 2 — Late-Dec / January Deep-Freeze & Cold-Climate Heat Pump Upgrade**:
  - [x] Upgraded `mini-split-sizing.astro` with AHRI 210/240 (`47°F / 17°F / 5°F`) & NEEP ccASHP cold-climate capacity/COP derating curve, live thermal balance SVG diagram, quick room presets, lookup table, `FieldNote`, `CostlyMistakes`, and `<RelatedGuidesProjects>` cross-links (Dec 17, 2026).
  - [ ] Next winter cycle: add `IRC P2603.5` / `IPC 305.4` (`<= 32°F` freeze protection) & `IECC R403.5` (`R-3` pipe insulation) callouts + title trim on `tankless-water-heater.astro` (and/or publish one human-voiced January rim-joist pipe-freeze Field Journal dispatch).
- [ ] **Priority 3 — Deepen the `8` Sub-350-Word Guides & Projects (of `23` Under 450 Words) for AdSense Readiness**: Expand the thinnest verified pages in `dist/` with concrete code tables, tolerances, and job-site failure modes — starting with `/projects/gravel-driveway-pathway/` (272w), `/guides/how-to-cut-crown-molding/` (282w), `/guides/how-deep-should-a-gravel-driveway-be/` (284w), `/projects/kitchen-tile-backsplash/` (293w), `/projects/monolithic-slab-pour/` (311w), `/guides/how-many-bags-of-concrete-for-sonotube/` (325w), `/projects/200a-service-upgrade/` (328w), and `/projects/level-5-drywall-finish/` (349w).

