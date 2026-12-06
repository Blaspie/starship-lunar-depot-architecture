// Architecture telemetry, phase metadata, camera views, and callout definitions
// Grounded directly in Starship_Lunar_Depot_Architecture.docx (December 2026)

export const PHASES = {
  1: {
    id: 1,
    short: 'Phase 1',
    title: 'Phase 1 — LEO Depot & Pre-ISRU Campaigns',
    summary:
      'Initial stretched 2-stage NBP LEO Methalox Depot (~2,300 t) deployed on a reusable Super Heavy booster. Temporary, mission-specific elliptical staging used only if pre-ISRU round-trip missions exceed single-tank capacity—no permanent FTO depot.',
    metrics: [
      { label: 'Active Nodes', value: '1 (LEO)' },
      { label: 'LEO Capacity', value: '2,300 t' },
      { label: 'Surface ISRU', value: 'In Dev' },
      { label: 'Surface LCH4 Cost', value: 'N/A' },
    ],
  },
  2: {
    id: 2,
    short: 'Phase 2',
    title: 'Phase 2 — Lunar Surface Methalox Activation',
    summary:
      'Dual LEO depots (~4,600 t total) online. Regolith-bermed Lunar Surface Depot activates alongside industrial lunar LOX ISRU (process open). Direct LEO → Surface LCH4 deliveries (~9.1 t LEO/t LCH4) supply initial surface buffer; elliptical staging retired.',
    metrics: [
      { label: 'Active Nodes', value: '2 (LEO + Surface)' },
      { label: 'Surface Leverage', value: '~4.5× (78%)' },
      { label: 'Direct LEO → Moon', value: '880–1,280 t' },
      { label: 'Surface LCH4 Cost', value: '~9.1 t/t (Direct)' },
    ],
  },
  3: {
    id: 3,
    short: 'Phase 3',
    title: 'Phase 3 — Mature Three-Node Network',
    summary:
      'Paired, gently spin-settled EML1 Methalox Depot activates with lightweight Lunar-Only Shuttles exporting LOX to EML1. All surface LCH4 routes via EML1 (~4.7–5.3 t LEO/t, −45% launches). Earth-aerocapturing methane tankers eliminate relaunches.',
    metrics: [
      { label: 'Active Nodes', value: '3 Unified Nodes' },
      { label: 'EML1 Leverage', value: '~1.6–1.9×' },
      { label: 'Surface Leverage', value: '~4.5× (78%)' },
      { label: 'Surface LCH4 Cost', value: '~4.7–5.3 t/t (−45%)' },
    ],
  },
  4: {
    id: 4,
    short: 'Phase 4',
    title: 'Phase 4 — Far-Term Mass Driver Upgrade',
    summary:
      'A 2.8–5.6 km Lunar Electromagnetic Mass Driver launches passive uncrewed LOX canisters at ~2.35 km/s (~1.5 kWh/kg, zero Earth CH4) to an EML1 catcher—lifting net EML1 orbital leverage from ~1.6–1.9× to the full ~4.5× (~78% Earth savings in orbit).',
    metrics: [
      { label: 'Active Nodes', value: '3 + Mass Driver' },
      { label: 'EML1 Leverage', value: '~4.5× (78%)' },
      { label: 'Launch Energy', value: '~1.5 kWh/kg' },
      { label: 'CH4 for LOX Export', value: '0 t (Electric)' },
    ],
  },
};

export const VIEWS = {
  cislunar: {
    id: 'cislunar',
    stage: 'cislunar',
    label: 'Cislunar Overview',
    key: '1',
    badge: 'SYSTEM VIEW · SCHEMATIC SCALE',
    title: 'Three-Node Unified Methalox Network',
    subtitle: 'LEO (350–420 km) · EML1 (~58,000 km lunar alt.) · Lunar Surface',
    description:
      'Co-locates Normal-Boiling-Point (NBP) liquid oxygen (~90.2 K) and liquid methane (~111 K) at every refueling node—eliminating permanent FTO precession lockouts and gravity-well propellant splits. Click any depot node to fly into a detailed 3D inspection.',
    specs: [
      { k: 'O/F Mass Ratio', v: '3.55 : 1 (78% LOX / 22% LCH4)' },
      { k: 'Storage Standard', v: 'NBP ~90.2 K LOX / ~111 K LCH4' },
      { k: 'LEO → Surface Direct', v: '~6.00 km/s (880–1,280 t prop)' },
      { k: 'LEO ↔ EML1 LCH4', v: '3.45–3.80 km/s (BLT / Direct)' },
      { k: 'Surface ↔ EML1', v: '~2.55 km/s each way' },
      { k: 'ISRU LOX Method', v: 'Open Trade (Latitude-Agnostic)' },
    ],
    highlights: [
      { color: 'cyan', text: 'Lunar LOX exported UP from Surface → EML1 (78% of methalox mass).' },
      { color: 'amber', text: 'Earth LCH4 routed LEO Depot B → EML1 → Surface (−45% launches vs. direct).' },
      { color: 'rose', text: 'Toggle "Retired FTO" to see why the 281 × 34,500 km depot was cut (Van Allen belts + 50-day J2 RAAN drift).' },
    ],
  },
  leo: {
    id: 'leo',
    stage: 'leo',
    label: 'Dual LEO Depots',
    key: '2',
    badge: 'NODE 1 · 350–420 KM CIRCULAR · 28–33° INC.',
    title: 'Dual Stretched 2-Stage LEO Depots',
    subtitle: '2× ~2,300 t Combined (~4,600 t) · Reusable Super Heavy Launch',
    description:
      'Two stripped, stretched 2-stage Starship depots (no heat shield, no aero flaps, 3 RVacs each) launched on 100% reusable Super Heavy boosters. Offers ~130–150 t mass margin per hull for heavy Whipple MMOD armor, active ZBO cryocoolers, and N+1 redundancy over a monolithic SSTO booster.',
    specs: [
      { k: 'Combined Capacity', v: '~4,600 t (2× ~2,300 t)' },
      { k: 'Depot A / Depot B', v: '3.55:1 Methalox / LCH4-Heavy' },
      { k: 'Boosters Expended', v: '0 (only 6 RVacs total)' },
      { k: 'Common Bulkhead', v: 'Vacuum-Jacketed Double Dome' },
      { k: 'Earth View Factor', v: '~140–145° (~31–34% of sky)' },
      { k: 'ZBO Power (each)', v: '~27 kWe · ~270 m² solar' },
    ],
    highlights: [
      { color: 'cyan', text: 'NBP ~90.2 K cuts theoretical Carnot cryocooler power by ~41% vs. 70 K subcooling.' },
      { color: 'amber', text: 'Enable "Tank Cutaway" (C) to inspect the double common bulkhead preventing 90.7 K solid-methane freezing.' },
      { color: 'emerald', text: 'Depot A dispatches lunar direct & aerobraking Mars ships; Depot B stages bulk LCH4 for EML1.' },
    ],
  },
  eml1: {
    id: 'eml1',
    stage: 'eml1',
    label: 'EML1 Spin Hub',
    key: '3',
    badge: 'NODE 2 · EARTH–MOON L1 HALO / LISSAJOUS',
    title: 'Paired Spin-Settled EML1 Depot',
    subtitle: '~58,000 km Lunar Alt. · Benign Thermal · Anytime Global Access',
    description:
      'Two stretched Starship depot modules joined nose-to-nose across a central truss rotating gently (~0.5–1 rpm → 0.005–0.01 g) for continuous passive centrifugal liquid-vapor settling. Outside the Van Allen belts with <0.1% planetary sky view and permanent unobstructed sightlines to Earth and the lunar nearside.',
    specs: [
      { k: 'Orbit / Station-Keep', v: 'EML1 Halo · ~10–30 m/s/yr' },
      { k: 'Spin Settling', v: '~0.5–1 rpm (~0.005–0.01 g)' },
      { k: 'Planetary Sky View', v: 'Moon 3.3° · Earth 2.2° (<0.1%)' },
      { k: 'EML1 → Surface Δv', v: '~2.55 km/s (any latitude)' },
      { k: 'EML1 → Earth TEI', v: '~0.68 km/s direct entry' },
      { k: 'Net Mass Leverage', v: '~1.6–1.9× (P3) → ~4.5× (P4)' },
    ],
    highlights: [
      { color: 'emerald', text: 'Green-striped tank is the physically isolated multi-mission Crew Return Reserve.' },
      { color: 'violet', text: 'Hosts dual-use optical/RF comm relay & lunar PNT navigation beacon.' },
      { color: 'cyan', text: 'Switch to Phase 4 to see the electromagnetic Mass-Driver LOX Catcher frame active.' },
    ],
  },
  surface: {
    id: 'surface',
    stage: 'surface',
    label: 'Lunar Surface',
    key: '4',
    badge: 'NODE 3 · BASE-ADJACENT · LATITUDE OPEN',
    title: 'Regolith-Shielded Surface Depot',
    subtitle: 'Local ISRU LOX (78%) + EML1-Routed LCH4 Buffer (22%)',
    description:
      'Unified NBP methalox tanks tucked under ~0.5–1.0 m of lunar regolith overburden to damp the 100 K ↔ 390 K diurnal swing while shielding against micrometeoroids, cosmic radiation, and supersonic Raptor plume ejecta. Separated from sintered hex-tile landing pads by raised blast berms.',
    specs: [
      { k: 'Surface Mass Leverage', v: '~4.5× (~78% Earth mass saved)' },
      { k: 'Thermal Overburden', v: '0.5–1.0 m regolith shielding' },
      { k: 'ISRU O2 Production', v: 'Open Trade (Regolith / Ice)' },
      { k: 'Lunar-Night Backup', v: '100 kWe = 23 t methalox' },
      { k: 'vs. Li-Ion Batteries', v: '23 t vs. ~142 t (14.8 d night)' },
      { k: 'Surface Shuttle Dry', v: '~80–95 t (no TPS or flaps)' },
    ],
    highlights: [
      { color: 'cyan', text: 'Enable "Tank Cutaway" (C) to peer beneath the regolith mound at the buried LOX, LCH4 & reserve tanks.' },
      { color: 'emerald', text: 'SOFC / recuperated turbine provides 100 kWe lunar-night backup using stored methalox.' },
      { color: 'violet', text: 'Switch to Phase 4 to deploy the 2.8–5.6 km Electromagnetic Mass Driver on the ridge.' },
    ],
  },
  mars: {
    id: 'mars',
    stage: 'cislunar',
    label: 'Mars Departures',
    key: '5',
    badge: 'INTERPLANETARY TRADE · OBERTH ANALYSIS',
    title: 'Mars & Deep-Space Departure Geometry',
    subtitle: 'Direct from LEO Depot A vs. Specialized EML1 Oberth Staging',
    description:
      'Because reaching EML1 (~3.80 km/s) already costs as much Δv as a full cargo TMI from LEO (~3.83 km/s), standard aerobraking Mars Starships depart directly from LEO Depot A in a single tank (~620 t cargo / ~796 t fast crew). EML1 is reserved for high-C3, non-aerobraking, or permanently space-based deep-space vehicles.',
    specs: [
      { k: 'Mars Cargo (LEO Direct)', v: '~620 t prop (v∞ 3.5 km/s)' },
      { k: 'Mars Fast Crew (LEO)', v: '~796 t prop (v∞ 6.0 km/s)' },
      { k: 'Mars via EML1 Penalty', v: '+9% to +40% extra tankers' },
      { k: 'Propulsive Mars Orbit', v: 'EML1 wins (−10% launches)' },
      { k: 'Outer System (v∞≥8.5)', v: 'EML1 wins (−3% to −5%)' },
      { k: 'Earth Flyby Perigee', v: '10.75 km/s Oberth boost' },
    ],
    highlights: [
      { color: 'amber', text: 'Amber-red departure arc: standard aerobraking Mars Starships leave straight from LEO Depot A.' },
      { color: 'violet', text: 'Violet Oberth flyby arc: specialized non-aerobraking / high-C3 missions drop from EML1 past Earth.' },
    ],
  },
  truescale: {
    id: 'truescale',
    stage: 'cislunar',
    label: 'True Distance',
    key: '6',
    badge: 'PROPORTIONAL EARTH–MOON SPACING (60.2 R⊕)',
    title: 'True Earth–EML1–Moon Distance Ratio',
    subtitle: 'Earth–Moon: 384,400 km · EML1: 326,400 km (84.9% to Moon)',
    description:
      'Shows true proportional spacing between Earth (R = 6,378 km), the Moon (R = 1,737 km, 60.2 Earth radii away), and EML1 sitting 84.9% of the way to the Moon (~58,000 km lunar altitude). Notice why EML1 is thermally benign: Earth subtends only 2.2° and the Moon 3.3°.',
    specs: [
      { k: 'Earth–Moon Distance', v: '384,400 km (60.2 R⊕)' },
      { k: 'Earth–EML1 Distance', v: '326,400 km (51.2 R⊕)' },
      { k: 'Moon–EML1 Altitude', v: '~58,000 km (33.4 R☾)' },
      { k: 'LEO Depot Altitude', v: '350–420 km (0.06 R⊕)' },
      { k: 'Retired FTO Apogee', v: '34,500 km (5.4 R⊕)' },
      { k: 'Earth / Moon Radius', v: '6,378 km / 1,737 km (3.67:1)' },
    ],
    highlights: [
      { color: 'cyan', text: 'Depot icons remain subtly enlarged so you can locate and click them across the 60 R⊕ gap.' },
      { color: 'rose', text: 'Toggle "Retired FTO" to see how tightly the 34,500 km orbit sits inside Earth’s Van Allen belts.' },
    ],
  },
};
