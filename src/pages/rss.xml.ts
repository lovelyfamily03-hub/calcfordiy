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
    title: "Seven Incandescent Light Strands on a 9-Foot Tree Tripped Our Living Room AFCI",
    slug: 'christmas-tree-lights-incandescent-heat-ul-588-nec-210',
    image: '/images/journal/christmas-tree-ul588-overload.jpg',
    description: 'Residential electrical forensics on a 9-foot Christmas tree whose seven daisy-chained incandescent mini-light strings exceeded UL 588 210W cord limits and tripped a NEC 210.12 AFCI breaker.',
    pubDate: 'Sun, 13 Dec 2026 08:00:00 GMT',
    category: 'Electrical & Energy',
  },
  {
    title: "Burning 32% Moisture Oak Coated Our Chimney Flue in Glazed Creosote",
    slug: 'christmas-eve-chimney-creosote-wet-firewood-nfpa-211',
    image: '/images/journal/christmas-eve-chimney-creosote.jpg',
    description: 'How unseasoned 32% moisture red oak loses ~970 BTU/lb boiling sap water, stalls exhaust below 250°F, and coats clay flue tiles in Stage-3 glazed creosote.',
    pubDate: 'Sun, 13 Dec 2026 10:00:00 GMT',
    category: 'Roofing & Envelope',
  },
  {
    title: "What Happens When a 199,000 BTU Tankless Heater Runs on a 1/2-Inch Gas Line",
    slug: 'tankless-water-heater-gas-starvation-winter-groundwater-ifgc',
    image: '/images/journal/tankless-gas-pipe-starvation.jpg',
    description: 'IFGC Table 402.4(2) gas pipe capacities, winter 42°F groundwater ΔT physics, sediment traps, and condensate neutralization for 199k BTU tankless retrofits.',
    pubDate: 'Tue, 24 Nov 2026 08:00:00 GMT',
    category: 'Plumbing & Drainage',
  },
  {
    title: "Why Outdoor Christmas Lights Keep Tripping Porch GFCIs and Melting Splitters",
    slug: 'outdoor-christmas-lights-gfci-overload-nec-590',
    image: '/images/journal/holiday-lights-gfci-overload.jpg',
    description: 'NEC Article 590 90-day rules, Extra-Duty wet-location outlet covers, 80% continuous branch circuit caps, and 16 AWG voltage drop math.',
    pubDate: 'Sat, 14 Nov 2026 08:00:00 GMT',
    category: 'Electrical & Energy',
  },
  {
    title: "Six Romex Cables Bundled Inside Spray Foam Melted Their Insulation Jackets",
    slug: 'the-conduit-heat-trap-spray-foam-romex-derating',
    image: '/images/journal/conduit-spray-foam-heat-trap.jpg',
    description: 'Bundling six 12/2 NM-B circuits through a crowded PVC sleeve inside closed-cell spray foam triggered NEC ampacity derating and insulation scorching.',
    pubDate: 'Fri, 13 Nov 2026 08:00:00 GMT',
    category: 'Electrical & Energy',
  },
  {
    title: "Lag Screws Through Vinyl Siding Nearly Pulled a Deck Ledger Off the House",
    slug: 'the-rotten-rim-joist-deck-ledger-collapse',
    image: '/images/journal/rotten-deck-ledger-rim-joist.jpg',
    description: 'Structural failure autopsy of bolting a deck ledger board directly over vinyl siding without Z-flashing or IRC R507 lateral tension ties.',
    pubDate: 'Fri, 06 Nov 2026 08:00:00 GMT',
    category: 'Structural Carpentry',
  },
  {
    title: "A $5,400 Garage Epoxy Floor Lifted in Sheets After One Humid Summer",
    slug: 'the-peeling-epoxy-disaster-moisture-vapor-transmission',
    image: '/images/journal/peeling-garage-epoxy-failure.jpg',
    description: 'How hydrostatic capillary draw, ASTM F1869 osmotic pressure, and acid-etch prep destroyed an un-primed garage epoxy floor.',
    pubDate: 'Sun, 25 Oct 2026 08:00:00 GMT',
    category: 'Concrete & Earthwork',
  },
  {
    title: "Straight Sonotube Piers Heaved 3 Inches Under a Timber Pergola",
    slug: 'the-3-inch-frost-heave-sonotube-pier-pergola-failure',
    image: '/images/journal/sonotube-frost-heave-pergola.jpg',
    description: 'Adfreeze bond shear on straight concrete piers, missing flared footings, and shallow frost depth alignment failure.',
    pubDate: 'Sun, 18 Oct 2026 08:00:00 GMT',
    category: 'Concrete & Earthwork',
  },
  {
    title: "How 18 Inches of Blown Insulation Suffocated Soffit Baffles and Bred Attic Mold",
    slug: 'the-attic-mold-catastrophe-blown-insulation-soffit-baffles',
    image: '/images/journal/attic-mold-soffit-blockage.jpg',
    description: 'How stuffing loose-fill cellulose into roof eaves blocked IRC R806 continuous soffit ventilation and soaked roof sheathing.',
    pubDate: 'Sun, 11 Oct 2026 08:00:00 GMT',
    category: 'Roofing & Envelope',
  },
  {
    title: "Clay Backfill and Hydrostatic Pressure Bowed a $14,000 Retaining Wall",
    slug: 'the-14000-dollar-bowing-retaining-wall-hydrostatic-surcharge',
    image: '/images/journal/retaining-wall-bowing-failure.jpg',
    description: 'Clay backfill, missing geogrid reinforcement, and zero #57 gravel drainage stone generated 4,800 lbs of hydrostatic surcharge.',
    pubDate: 'Sun, 04 Oct 2026 08:00:00 GMT',
    category: 'Concrete & Earthwork',
  },
  {
    title: "A Buried French Drain Without Enough Slope Flooded Our Basement Wall",
    slug: 'the-quarter-inch-slope-drainage-mistake-perforated-pipe-physics',
    image: '/images/journal/french-drain-slope-failure.jpg',
    description: 'Upside-down pipe perforations, uncompacted trench settlement, and geotextile fabric clogged an exterior perimeter French drain.',
    pubDate: 'Sat, 26 Sep 2026 08:00:00 GMT',
    category: 'Plumbing & Drainage',
  },
  {
    title: "Why Cold-Weather Tile Grout Crumbles and Turns Chalky White",
    slug: 'why-cold-weather-grout-crumbled-efflorescence-chemistry',
    image: '/images/journal/cold-weather-grout-failure.jpg',
    description: 'How 42°F curing temperatures, excess mixing water, and premature sponge washing weakened a cementitious tile grout bed.',
    pubDate: 'Thu, 24 Sep 2026 08:00:00 GMT',
    category: 'Tile & Waterproofing',
  },
  {
    title: "Standard Felt Paper Failed on a 3:12 Roof Pitch Under Heavy Ice Dams",
    slug: 'the-6200-dollar-ice-dam-roofing-failure-eave-warm-wall',
    image: '/images/journal/ice-dam-roofing-failure.jpg',
    description: 'Capillary meltwater intrusion on a low-slope roof, IRC R905.1.2 ice barrier widths, and self-adhered membrane flashing.',
    pubDate: 'Tue, 22 Sep 2026 08:00:00 GMT',
    category: 'Roofing & Envelope',
  },
  {
    title: "Continuous Rainscreen Cladding Cut Our Wall Heating Load by 38%",
    slug: 'thermal-bridge-rainscreen-cladding-cascadia-clip-forensics',
    image: '/images/journal/cascadia-clip-rainscreen.jpg',
    description: 'Infrared thermography comparing steel Z-girt thermal bridging vs. fiberglass Cascadia Clips under ASHRAE 90.1 continuous insulation.',
    pubDate: 'Tue, 22 Sep 2026 06:00:00 GMT',
    category: 'Roofing & Envelope',
  },
  {
    title: "Can a 100-Amp Panel Handle Both an EV Charger and a Heat Pump?",
    slug: 'the-100-amp-reality-check-ev-charger-heat-pump-subpanel',
    image: '/images/journal/ev-charger-panel-install.jpg',
    description: 'NEC Article 220 continuous 125% EV charger load math and managing heat-pump panel budgets on a 100A residential service.',
    pubDate: 'Wed, 16 Sep 2026 12:00:00 GMT',
    category: 'Electrical & Energy',
  },
  {
    title: "Skipping the Mortar Preslope Caused a $9,000 Shower Pan Leak",
    slug: 'the-9000-dollar-shower-pan-leak-preslope-curbless-failure',
    image: '/images/journal/shower-pan-preslope-leak.jpg',
    description: 'Forensic inspection of a flat liner leak beneath ceramic shower tiles and TCNA 1/4-inch per foot pre-slope requirements.',
    pubDate: 'Wed, 16 Sep 2026 10:00:00 GMT',
    category: 'Tile & Waterproofing',
  },
  {
    title: "When a 4-Inch Concrete Driveway Spalls and Heaves Over Frozen Subgrade",
    slug: 'when-4-inches-isnt-enough-concrete-driveway-frost-heave',
    image: '/images/journal/concrete-driveway-spalling.jpg',
    description: 'Missing air entrainment, premature bleed-water finishing, and frost heave cracking in residential concrete flatwork.',
    pubDate: 'Wed, 16 Sep 2026 08:00:00 GMT',
    category: 'Concrete & Earthwork',
  },
  {
    title: "Luxury Vinyl Plank End Joints Separate When You Skip Subfloor Leveling",
    slug: 'why-luxury-vinyl-plank-separated-subfloor-flatness-acclimation',
    image: '/images/journal/lvp-flooring-buckling.jpg',
    description: 'How 1/4-inch subfloor dips, double underlayment bounce, and pinned perimeter baseboards snap floating LVP locking tongues.',
    pubDate: 'Wed, 16 Sep 2026 06:00:00 GMT',
    category: 'Flooring & Interiors',
  },
  {
    title: "Three Days of Rain Exposed an Undersized Sump Pump (and Cost $4,800)",
    slug: 'the-4800-dollar-sump-pump-mistake-hydrostatic-pressure',
    image: '/images/journal/basement-sump-pump-pit.jpg',
    description: 'Total Dynamic Head (TDH) friction calculations, weeping tile inflow volume, and sizing battery-backup sump capacity.',
    pubDate: 'Tue, 15 Sep 2026 08:00:00 GMT',
    category: 'Plumbing & Drainage',
  },
  {
    title: "Tearing Down an 80-Year-Old Plaster Ceiling and Finishing It to Level 5",
    slug: 'tearing-down-80-year-old-plaster-ceiling-level-5-drywall',
    image: '/images/journal/plaster-ceiling-demolition.jpg',
    description: 'Horsehair lime plaster demolition weights, bowed 1940s ceiling joists, furring strips, and Level 5 skim-coat finishing.',
    pubDate: 'Tue, 08 Sep 2026 08:00:00 GMT',
    category: 'Flooring & Interiors',
  },
  {
    title: "Why Building Inspectors Reject DIY Deck Stair Stringers (IRC R311.7 Geometry)",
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
