import type { APIRoute } from 'astro';

interface JournalFeedItem {
  title: string;
  slug: string;
  image: string;
  description: string;
  pubDate: string;
  category: string;
}

const feedItems: JournalFeedItem[] = [
  {
    title: 'The Smoldering 9-Foot Fraser Fir: Why Seven Daisy-Chained Incandescent Strands Tripped a Living Room AFCI Breaker (UL 588 & NEC 210.12)',
    slug: 'christmas-tree-lights-incandescent-heat-ul-588-nec-210',
    image: '/images/journal/christmas-tree-ul588-overload.jpg',
    description: 'Residential electrical forensics on a 9-foot Christmas tree whose seven daisy-chained incandescent mini-light strings exceeded UL 588 210W cord limits and tripped a NEC 210.12 AFCI breaker.',
    pubDate: 'Sun, 13 Dec 2026 08:00:00 GMT',
    category: 'Electrical & Energy',
  },
  {
    title: 'The Christmas Eve Flue Fire: Why Burning 32% Moisture "Seasoned" Oak Turned a Chimney Into Stage-3 Glazed Creosote (NFPA 211 & CSIA Physics)',
    slug: 'christmas-eve-chimney-creosote-wet-firewood-nfpa-211',
    image: '/images/journal/christmas-eve-chimney-creosote.jpg',
    description: 'How unseasoned 32% moisture red oak loses ~970 BTU/lb boiling sap water, stalls exhaust below 250°F, and coats clay flue tiles in Stage-3 glazed creosote.',
    pubDate: 'Sun, 13 Dec 2026 10:00:00 GMT',
    category: 'Roofing & Envelope',
  },
  {
    title: 'The Thanksgiving Cold Shower: Why a 199,000 BTU Tankless Water Heater Starved on a 1/2-Inch Gas Line (and Hit the 42°F Groundwater Wall)',
    slug: 'tankless-water-heater-gas-starvation-winter-groundwater-ifgc',
    image: '/images/journal/tankless-gas-pipe-starvation.jpg',
    description: 'IFGC Table 402.4(2) gas pipe capacities, winter 42°F groundwater ΔT physics, sediment traps, and condensate neutralization for 199k BTU tankless retrofits.',
    pubDate: 'Tue, 24 Nov 2026 08:00:00 GMT',
    category: 'Plumbing & Drainage',
  },
  {
    title: 'Why Outdoor Christmas Lights Trip GFCI Outlets and Melt Splitters: NEC 590, Wet-Cover Leakage, and the 16 AWG Cord Trap',
    slug: 'outdoor-christmas-lights-gfci-overload-nec-590',
    image: '/images/journal/holiday-lights-gfci-overload.jpg',
    description: 'NEC Article 590 90-day rules, Extra-Duty wet-location outlet covers, 80% continuous branch circuit caps, and 16 AWG voltage drop math.',
    pubDate: 'Sat, 14 Nov 2026 08:00:00 GMT',
    category: 'Electrical & Energy',
  },
  {
    title: 'The Conduit Heat Trap: Why Bundling Six Romex Cables Inside Spray Foam Melted Insulation Jackets',
    slug: 'the-conduit-heat-trap-spray-foam-romex-derating',
    image: '/images/journal/conduit-spray-foam-heat-trap.jpg',
    description: 'Bundling six 12/2 NM-B circuits through a crowded PVC sleeve inside closed-cell spray foam triggered NEC ampacity derating and insulation scorching.',
    pubDate: 'Fri, 13 Nov 2026 08:00:00 GMT',
    category: 'Electrical & Energy',
  },
  {
    title: 'The Rotten Rim Joist: Why Lag Screws Through Vinyl Siding Nearly Collapsed an $18,000 Deck',
    slug: 'the-rotten-rim-joist-deck-ledger-collapse',
    image: '/images/journal/rotten-deck-ledger-rim-joist.jpg',
    description: 'Structural failure autopsy of bolting a deck ledger board directly over vinyl siding without Z-flashing or IRC R507 lateral tension ties.',
    pubDate: 'Fri, 06 Nov 2026 08:00:00 GMT',
    category: 'Structural Carpentry',
  },
  {
    title: 'The Peeling Epoxy Disaster: Why a $5,400 Garage Floor Lifted in Sheets After One Summer',
    slug: 'the-peeling-epoxy-disaster-moisture-vapor-transmission',
    image: '/images/journal/peeling-garage-epoxy-failure.jpg',
    description: 'How hydrostatic capillary draw, ASTM F1869 osmotic pressure, and acid-etch prep destroyed an un-primed garage epoxy floor.',
    pubDate: 'Sun, 25 Oct 2026 08:00:00 GMT',
    category: 'Concrete & Earthwork',
  },
  {
    title: 'The 3-Inch Frost Heave: Why Straight Sonotube Piers Jacked a $9,500 Timber Pergola',
    slug: 'the-3-inch-frost-heave-sonotube-pier-pergola-failure',
    image: '/images/journal/sonotube-frost-heave-pergola.jpg',
    description: 'Adfreeze bond shear on straight concrete piers, missing flared footings, and shallow frost depth alignment failure.',
    pubDate: 'Sun, 18 Oct 2026 08:00:00 GMT',
    category: 'Concrete & Earthwork',
  },
  {
    title: 'The Attic Mold Catastrophe: How 18 Inches of Blown Insulation Suffocated the Soffit Baffles',
    slug: 'the-attic-mold-catastrophe-blown-insulation-soffit-baffles',
    image: '/images/journal/attic-mold-soffit-blockage.jpg',
    description: 'How stuffing loose-fill cellulose into roof eaves blocked IRC R806 continuous soffit ventilation and soaked roof sheathing.',
    pubDate: 'Sun, 11 Oct 2026 08:00:00 GMT',
    category: 'Roofing & Envelope',
  },
  {
    title: 'The $14,000 Bowing Retaining Wall: Hydrostatic Surcharge, Clay Backfill, and the 4-Foot Code Threshold',
    slug: 'the-14000-dollar-bowing-retaining-wall-hydrostatic-surcharge',
    image: '/images/journal/retaining-wall-bowing-failure.jpg',
    description: 'Clay backfill, missing geogrid reinforcement, and zero #57 gravel drainage stone generated 4,800 lbs of hydrostatic surcharge.',
    pubDate: 'Sun, 04 Oct 2026 08:00:00 GMT',
    category: 'Concrete & Earthwork',
  },
  {
    title: 'The 1/4" Slope Drainage Mistake: Why a Buried French Drain Flooded the Basement Wall',
    slug: 'the-quarter-inch-slope-drainage-mistake-perforated-pipe-physics',
    image: '/images/journal/french-drain-slope-failure.jpg',
    description: 'Upside-down pipe perforations, uncompacted trench settlement, and geotextile fabric clogged an exterior perimeter French drain.',
    pubDate: 'Sat, 26 Sep 2026 08:00:00 GMT',
    category: 'Plumbing & Drainage',
  },
  {
    title: 'Why Cold-Weather Grout Crumbled: Efflorescence, Slump, and ANSI A118.6 Forensic Chemistry',
    slug: 'why-cold-weather-grout-crumbled-efflorescence-chemistry',
    image: '/images/journal/cold-weather-grout-failure.jpg',
    description: 'How 42°F curing temperatures, excess mixing water, and premature sponge washing weakened a cementitious tile grout bed.',
    pubDate: 'Thu, 24 Sep 2026 08:00:00 GMT',
    category: 'Tile & Waterproofing',
  },
  {
    title: 'The $6,200 Ice Dam Catastrophe: Why Standard Felt Paper Failed on a 3:12 Pitch Roof',
    slug: 'the-6200-dollar-ice-dam-roofing-failure-eave-warm-wall',
    image: '/images/journal/ice-dam-roofing-failure.jpg',
    description: 'Capillary meltwater intrusion on a low-slope roof, IRC R905.1.2 ice barrier widths, and self-adhered membrane flashing.',
    pubDate: 'Tue, 22 Sep 2026 08:00:00 GMT',
    category: 'Roofing & Envelope',
  },
  {
    title: 'The Thermal Bridge Trapped Inside Our Walls: How Continuous Rainscreen Cladding Slashed Heating Loads by 38%',
    slug: 'thermal-bridge-rainscreen-cladding-cascadia-clip-forensics',
    image: '/images/journal/cascadia-clip-rainscreen.jpg',
    description: 'Infrared thermography comparing steel Z-girt thermal bridging vs. fiberglass Cascadia Clips under ASHRAE 90.1 continuous insulation.',
    pubDate: 'Tue, 22 Sep 2026 06:00:00 GMT',
    category: 'Roofing & Envelope',
  },
  {
    title: 'The 100-Amp Reality Check: Why Adding an EV Charger and Heat Pump Broke My Service Panel Budget',
    slug: 'the-100-amp-reality-check-ev-charger-heat-pump-subpanel',
    image: '/images/journal/ev-charger-panel-install.jpg',
    description: 'NEC Article 220 continuous 125% EV charger load math and managing heat-pump panel budgets on a 100A residential service.',
    pubDate: 'Wed, 16 Sep 2026 12:00:00 GMT',
    category: 'Electrical & Energy',
  },
  {
    title: 'The $9,000 Shower Pan Leak: Why Preslope Matters More Than Tile Choice',
    slug: 'the-9000-dollar-shower-pan-leak-preslope-curbless-failure',
    image: '/images/journal/shower-pan-preslope-leak.jpg',
    description: 'Forensic inspection of a flat liner leak beneath ceramic shower tiles and TCNA 1/4-inch per foot pre-slope requirements.',
    pubDate: 'Wed, 16 Sep 2026 10:00:00 GMT',
    category: 'Tile & Waterproofing',
  },
  {
    title: "When 4 Inches Isn't Enough: Concrete Driveway Spalling and the Frost Line Mistake",
    slug: 'when-4-inches-isnt-enough-concrete-driveway-frost-heave',
    image: '/images/journal/concrete-driveway-spalling.jpg',
    description: 'Missing air entrainment, premature bleed-water finishing, and frost heave cracking in residential concrete flatwork.',
    pubDate: 'Wed, 16 Sep 2026 08:00:00 GMT',
    category: 'Concrete & Earthwork',
  },
  {
    title: 'Why "Waterproof" Luxury Vinyl Plank Buckled & Separated in 90 Days: Subfloor Flatness & Acclimation',
    slug: 'why-luxury-vinyl-plank-separated-subfloor-flatness-acclimation',
    image: '/images/journal/lvp-flooring-buckling.jpg',
    description: 'How 1/4-inch subfloor dips, double underlayment bounce, and pinned perimeter baseboards snap floating LVP locking tongues.',
    pubDate: 'Wed, 16 Sep 2026 06:00:00 GMT',
    category: 'Flooring & Interiors',
  },
  {
    title: 'The $4,800 Sump Pump Mistake: What Three Days of Relentless Rain Taught Me About Hydrostatic Pressure',
    slug: 'the-4800-dollar-sump-pump-mistake-hydrostatic-pressure',
    image: '/images/journal/basement-sump-pump-pit.jpg',
    description: 'Total Dynamic Head (TDH) friction calculations, weeping tile inflow volume, and sizing battery-backup sump capacity.',
    pubDate: 'Tue, 15 Sep 2026 08:00:00 GMT',
    category: 'Plumbing & Drainage',
  },
  {
    title: 'Tearing Down an 80-Year-Old Plaster Ceiling: The Dust, the Framing Realities, and Why We Went with Level 5 Drywall',
    slug: 'tearing-down-80-year-old-plaster-ceiling-level-5-drywall',
    image: '/images/journal/plaster-ceiling-demolition.jpg',
    description: 'Horsehair lime plaster demolition weights, bowed 1940s ceiling joists, furring strips, and Level 5 skim-coat finishing.',
    pubDate: 'Tue, 08 Sep 2026 08:00:00 GMT',
    category: 'Flooring & Interiors',
  },
  {
    title: 'When the Inspector Arrives: The Anatomy of a Deck Stair Stringer Rejection (and the Geometry That Saved It)',
    slug: 'anatomy-of-deck-stair-stringer-rejection-irc-r311',
    image: '/images/journal/deck-stair-stringer-framing.jpg',
    description: 'IRC Section R311.7.5 riser variance limits (3/8-inch max), throat depth safety, and LVL stringer framing fixes.',
    pubDate: 'Tue, 01 Sep 2026 08:00:00 GMT',
    category: 'Structural Carpentry',
  },
];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = () => {
  const site = 'https://calcfordiy.com';
  const itemsXml = feedItems
    .map((item) => {
      const link = `${site}/journal/${item.slug}/`;
      const imgUrl = `${site}${item.image}`;
      return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${item.pubDate}</pubDate>
      <category>${escapeXml(item.category)}</category>
      <description>${escapeXml(item.description)}</description>
      <enclosure url="${imgUrl}" length="180000" type="image/jpeg" />
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>CalcForDIY Field Journal — Trade Forensics &amp; Building Code Investigations</title>
    <link>${site}/journal/</link>
    <description>Real residential inspection reports covering NEC electrical codes, IRC structural framing, TCNA waterproofing, and building physics from CalcForDIY.</description>
    <language>en-us</language>
    <lastBuildDate>${feedItems[0].pubDate}</lastBuildDate>
    <atom:link href="${site}/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
