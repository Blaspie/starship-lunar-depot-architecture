// Architecture telemetry, phase metadata, camera views, and route hover tooltips
// Grounded in Starship_Lunar_Depot_Architecture.docx (December 2026)
// Core abbreviations kept minimal for readability: LEO, EML1, LOX, ISRU, NASA.

export const PHASES = {
  1: {
    id: 1,
    short: 'Phase 1',
    title: 'Phase 1 — LEO Depot & Early Campaigns',
    summary:
      'Initial stretched two-stage Low Earth Orbit (LEO) methalox depot (~2,300 t) deployed on a reusable Super Heavy booster to aggregate Earth tanker flights and support early lunar missions before surface oxygen production comes online.',
    metrics: [
      { label: 'Active Nodes', value: '1 (LEO)' },
      { label: 'LEO Capacity', value: '2,300 t' },
      { label: 'Surface ISRU', value: 'In Dev' },
      { label: 'Surface Methane', value: 'N/A' },
    ],
  },
  2: {
    id: 2,
    short: 'Phase 2',
    title: 'Phase 2 — Lunar Surface Depot Activation',
    summary:
      'Dual LEO depots (~4,600 t total) online. The regolith-bermed Lunar South Pole depot activates alongside industrial lunar LOX production (process open). Direct LEO → South Pole tankers (~9.1 t LEO/t methane) supply the initial methane buffer.',
    metrics: [
      { label: 'Active Nodes', value: '2 (LEO + Pole)' },
      { label: 'Surface Leverage', value: '~4.5× (78%)' },
      { label: 'Direct LEO → Moon', value: '880–1,280 t' },
      { label: 'Methane Cost', value: '~9.1 t/t (Direct)' },
    ],
  },
  3: {
    id: 3,
    short: 'Phase 3',
    title: 'Phase 3 — Mature Three-Node Network',
    summary:
      'Paired, gently spin-settled Earth–Moon L1 (EML1) depot activates with lightweight Lunar-Only Shuttles exporting LOX to EML1. Surface methane routes via EML1 (~4.7–5.3 t LEO/t, −45% launches) and cargo stages at EML1 (−11–18% propellant).',
    metrics: [
      { label: 'Active Nodes', value: '3 Unified Nodes' },
      { label: 'EML1 Leverage', value: '~1.6–1.9×' },
      { label: 'Surface Leverage', value: '~4.5× (78%)' },
      { label: 'Methane Cost', value: '~4.7–5.3 t/t (−45%)' },
    ],
  },
  4: {
    id: 4,
    short: 'Phase 4',
    title: 'Phase 4 — Far-Term Mass Driver Upgrade',
    summary:
      'A 2.8–5.6 km Lunar Electromagnetic Mass Driver launches passive uncrewed LOX canisters at ~2.35 km/s (~1.5 kWh/kg, zero Earth methane burned) to an EML1 catcher—lifting net EML1 orbital leverage from ~1.6–1.9× to the full ~4.5×.',
    metrics: [
      { label: 'Active Nodes', value: '3 + Mass Driver' },
      { label: 'EML1 Leverage', value: '~4.5× (78%)' },
      { label: 'Launch Energy', value: '~1.5 kWh/kg' },
      { label: 'Methane Export Cost', value: '0 t (Electric)' },
    ],
  },
};

export const ROUTE_INFO = {
  earth_tanker_up: {
    tag: 'EARTH LAUNCH · METHALOX RESUPPLY',
    title: 'Earth → LEO Depot (Methalox Tankers)',
    color: '#a855f7',
    pills: ['Δv ~9.2 km/s', '~150 t/flight', 'LOX + Methane'],
    desc: 'Rapidly reusable Super Heavy + Tanker Starship flights delivering combined methalox—both liquid oxygen and liquid methane—from Starbase and Kennedy Space Center to the 350–420 km LEO depots.',
  },
  earth_cargo_up: {
    tag: 'EARTH LAUNCH · CARGO FLIGHT',
    title: 'Earth → LEO Depot (Cargo Launch)',
    color: '#22c55e',
    pills: ['Δv ~9.2 km/s', '100–200 t cargo', 'Refuels at LEO'],
    desc: 'Loaded lunar cargo Starship launches from Earth with ~100–200 t payload and docks at LEO Depot A to load ~390–570 t methalox before departing for EML1 (or ~880–1,280 t in Phase 2 direct mode).',
  },
  earth_tanker_ret: {
    tag: 'EARTH RETURN · EMPTY TANKER',
    title: 'LEO Depot → Earth (Tanker Return)',
    color: '#94a3b8',
    pills: ['Deorbit ~0.12 km/s', 'Empty return', 'Tower catch'],
    desc: 'After transferring propellant into the Dual LEO Depots, the empty Earth tanker performs a small deorbit burn, reenters, and returns to the launch pad for rapid turnaround reuse.',
  },
  ch4_direct: {
    tag: 'METHANE SUPPLY · OUTBOUND',
    title: 'LEO Depot B → EML1 (Methane Tanker)',
    color: '#f59e0b',
    pills: ['Δv ~3.80 km/s', '4–5 days', '330–455 t methane'],
    desc: 'Direct fast transfer carrying Earth-supplied liquid methane (22% of methalox mass) from LEO Depot B to EML1. Uses stretched-volume tankage to handle methane’s lower density (423 kg/m³ vs. 1,141 kg/m³ for LOX).',
  },
  aero_return: {
    tag: 'TANKER RETURN · EMPTY FLIGHT',
    title: 'EML1 → LEO Depot B (Empty Return)',
    color: '#94a3b8',
    pills: ['Return ~0.68 km/s', '~10.8 km/s skim', '~48 t EML1 prop'],
    desc: 'Empty methane tanker refuels ~38 t lunar LOX + ~11 t methane at EML1, drops to graze Earth’s upper atmosphere, and executes a single skip-pass aerocapture directly back into LEO Depot B—avoiding a Super Heavy relaunch.',
  },
  cargo_leo_eml1: {
    tag: 'CARGO FLIGHT · LEG 1 (EML1-STAGED)',
    title: 'LEO Depot A → EML1 (Cargo Outbound)',
    color: '#22c55e',
    pills: ['Δv ~3.80 km/s', '4–5 days', '−11–39% LEO prop'],
    desc: 'In Phases 3 and 4, cargo Starships stop at EML1 instead of carrying heavy lunar-descent propellant out of Earth’s deep well. Cuts total Earth propellant by ~11–18% in Phase 3 and ~33–39% in Phase 4.',
  },
  cargo_eml1_pole: {
    tag: 'CARGO FLIGHT · LEG 2 (DESCENT)',
    title: 'EML1 → South Pole (Cargo Descent)',
    color: '#22c55e',
    pills: ['Δv ~2.55 km/s', '100–200 t cargo', 'Lunar LOX fueled'],
    desc: 'Cargo descends from EML1 to the Lunar South Pole using lunar-produced LOX stored at EML1—either via the same ship refueled at EML1 or transferred onto a lighter tile-less Lunar-Only Shuttle (~90 t dry).',
  },
  cargo_pole_eml1_ret: {
    tag: 'EMPTY RETURN · LUNAR ASCENT',
    title: 'South Pole → EML1 (Empty Cargo Return)',
    color: '#94a3b8',
    pills: ['Δv ~2.55 km/s', '0–20 t up-cargo', 'ISRU LOX fueled'],
    desc: 'After unloading cargo at the South Pole depot, the empty lander or shuttle refuels on local surface methalox and ascends back to the EML1 hub for turnaround or Earth-return refueling.',
  },
  cargo_eml1_earth_ret: {
    tag: 'EMPTY RETURN · EARTH ENTRY',
    title: 'EML1 → Earth (Empty Cargo Return)',
    color: '#94a3b8',
    pills: ['Return ~0.68 km/s', '3–4 days', '~48–72 t EML1 prop'],
    desc: 'Empty Earth cargo Starship (or up to ~20 t return payload) takes on ~56 t lunar LOX + ~16 t methane at EML1 and returns directly to Earth atmospheric entry and tower catch.',
  },
  lox_up: {
    tag: 'LUNAR LOX EXPORT · ASCENT',
    title: 'South Pole → EML1 (LOX Export Shuttle)',
    color: '#38bdf8',
    pills: ['Δv ~2.55 km/s', '600–900 t LOX up', '410–665 t net'],
    desc: 'Lightweight Lunar-Only Shuttle (~80–95 t dry, no heat shield or aero flaps) lifts locally manufactured ISRU liquid oxygen (78% of methalox mass) from the Lunar South Pole base up to EML1.',
  },
  ch4_down: {
    tag: 'SURFACE FUELING · DESCENT',
    title: 'EML1 → South Pole (Methane Supply)',
    color: '#f59e0b',
    pills: ['Δv ~2.55 km/s', '4.7–5.3 t LEO/t', '−45% launches'],
    desc: 'Returning Lunar-Only Shuttle carries Earth-supplied liquid methane down to the South Pole depot using exported lunar LOX as descent oxidizer—cutting Earth launches by ~45% vs. direct surface delivery (~9.1 t/t).',
  },
  direct_mode_a: {
    tag: 'PHASE 2 · DIRECT CARGO FLIGHT',
    title: 'LEO Depot A → Lunar South Pole (Direct)',
    color: '#22c55e',
    pills: ['Δv ~6.00 km/s', '3–4 days', '100–200 t cargo'],
    desc: 'Interim direct heavy cargo flight (~880–1,280 t LEO propellant) before EML1 is built. Once EML1 activates in Phase 3, cargo shifts to EML1 staging to cut total Earth propellant by 11–39%.',
  },
  cargo_return: {
    tag: 'PHASE 2 · EMPTY DIRECT RETURN',
    title: 'South Pole → Earth (Direct Return)',
    color: '#94a3b8',
    pills: ['Δv ~2.80 km/s', '3–4 days', '~157–179 t prop'],
    desc: 'Phase 2 direct return after unloading cargo at the Lunar South Pole: refuels locally produced ISRU LOX plus surface-buffered methane and reenters directly at Earth.',
  },
  p2_ch4_direct: {
    tag: 'PHASE 2 ONLY · INTERIM SUPPLY',
    title: 'LEO → South Pole (Direct Methane Tanker)',
    color: '#f59e0b',
    pills: ['Δv ~6.00 km/s', '~9.1 t LEO/t', '~165 t methane'],
    desc: 'Temporary pre-EML1 bulk methane delivery directly from LEO to the South Pole buffer. Replaced in Phase 3 by EML1 shuttle routing to save ~45% in Earth tanker launches.',
  },
  mass_driver: {
    tag: 'PHASE 4 · FAR-TERM UPGRADE',
    title: 'South Pole → EML1 (Mass Driver LOX)',
    color: '#bae6fd',
    pills: ['v ~2.35 km/s', '~1.5 kWh/kg', '0 t methane'],
    desc: '2.8–5.6 km surface electromagnetic accelerator (50–100 g) fires passive uncrewed LOX canisters straight to the EML1 catcher—lifting net EML1 orbital leverage from ~1.6–1.9× to the full ~4.5×.',
  },
  eml1_halo: {
    tag: 'ORBITAL NODE · LAGRANGE HUB',
    title: 'EML1 Halo / Lissajous Orbit',
    color: '#38bdf8',
    pills: ['~58,000 km alt.', '10–30 m/s/yr keep', '<0.1% sky view'],
    desc: 'Thermally quiet orbit sitting on the Earth–Moon gravity saddle outside Earth’s Van Allen belts, offering anytime low-penalty access to the Lunar South Pole.',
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
    subtitle: 'LEO (350–420 km) · EML1 (~58,000 km lunar alt.) · Lunar South Pole',
    description:
      'Co-locates normal-boiling-point liquid oxygen (~90.2 K) and liquid methane (~111 K) at every refueling node so no vehicle must cross a gravity well to pair propellants. Hover any route for telemetry, or click a depot node to inspect.',
    marsNote: 'Note: Mars missions start directly from the LEO depot.',
    specs: [
      { k: 'Oxidizer / Fuel', v: '3.55 : 1 (78% LOX / 22% CH₄)' },
      { k: 'Storage Temp', v: '90.2 K LOX / 111 K Methane' },
      { k: 'Cargo via EML1 (P3)', v: '−11% to −18% vs. direct' },
      { k: 'Cargo via EML1 (P4)', v: '−33% to −39% vs. direct' },
      { k: 'LEO → EML1', v: '~3.80 km/s (Direct · 4–5 d)' },
      { k: 'South Pole ↔ EML1', v: '~2.55 km/s each way' },
    ],
    highlights: [
      { color: 'emerald', text: 'Phase 3 and 4 cargo stages through EML1 (lunar LOX pays descent, saving 11–39% propellant).' },
      { color: 'cyan', text: 'Lunar LOX is exported up from the South Pole to EML1 (78% of methalox mass).' },
      { color: 'amber', text: 'Earth methane routes LEO Depot B → EML1 → South Pole (−45% launches vs. direct).' },
    ],
  },
  leo: {
    id: 'leo',
    stage: 'leo',
    label: 'Dual LEO Depots',
    key: '2',
    badge: 'NODE 1 · 350–420 KM CIRCULAR · 28–33° INCLINATION',
    title: 'Dual Stretched Two-Stage LEO Depots',
    subtitle: '2× ~2,300 t Combined (~4,600 t) · Reusable Super Heavy Launch',
    description:
      'Two stripped, stretched two-stage Starship depots (no heat shield, no aero flaps, 3 Raptor Vacuum engines each) launched on 100% reusable Super Heavy boosters. Offers ~130–150 t mass margin per hull for micrometeoroid armor, zero-boil-off cooling, and redundancy.',
    marsNote: 'Note: Mars missions start directly from the LEO depot (Depot A).',
    specs: [
      { k: 'Combined Capacity', v: '~4,600 t (2× ~2,300 t)' },
      { k: 'Depot A / Depot B', v: 'Methalox / Methane-Heavy' },
      { k: 'Boosters Expended', v: '0 (6 Vacuum engines total)' },
      { k: 'Common Bulkhead', v: 'Vacuum-Jacketed Double Dome' },
      { k: 'Earth View Factor', v: '~140–145° (~31–34% of sky)' },
      { k: 'Cooling Power (each)', v: '~27 kW · ~270 m² solar' },
    ],
    highlights: [
      { color: 'cyan', text: 'Normal-boiling-point storage (90.2 K) cuts theoretical cryocooler power by ~41% vs. 70 K subcooling.' },
      { color: 'amber', text: 'Enable "Tank Cutaway" (C) to inspect the double common bulkhead preventing 90.7 K methane freezing.' },
      { color: 'emerald', text: 'Depot A fuels cargo departures; Depot B stages bulk liquid methane bound for EML1.' },
    ],
  },
  eml1: {
    id: 'eml1',
    stage: 'eml1',
    label: 'EML1 Spin Hub',
    key: '3',
    badge: 'NODE 2 · EARTH–MOON L1 HALO / LISSAJOUS',
    title: 'Paired Spin-Settled EML1 Depot',
    subtitle: '~58,000 km Lunar Alt. · Benign Thermal · Anytime Polar Access',
    description:
      'Two stretched Starship depot modules joined nose-to-nose across a central truss rotating gently (~0.5–1 rpm → 0.005–0.01 g) for continuous passive centrifugal liquid-vapor settling. Sits outside the Van Allen belts with less than 0.1% planetary sky view.',
    specs: [
      { k: 'Station-Keeping', v: '~10–30 m/s per year' },
      { k: 'Spin Settling', v: '~0.5–1 rpm (~0.005–0.01 g)' },
      { k: 'Planetary Sky View', v: 'Moon 3.3° · Earth 2.2° (<0.1%)' },
      { k: 'EML1 → South Pole', v: '~2.55 km/s (anytime window)' },
      { k: 'Earth-Return Burn', v: '~0.68 km/s direct entry' },
      { k: 'Net Mass Leverage', v: '~1.6–1.9× (P3) → ~4.5× (P4)' },
    ],
    highlights: [
      { color: 'emerald', text: 'Green-striped tank is the physically isolated multi-mission Crew Return Reserve.' },
      { color: 'amber', text: 'Staging cargo through EML1 saves 11–18% Earth propellant in Phase 3 and 33–39% in Phase 4.' },
      { color: 'cyan', text: 'Switch to Phase 4 to see the electromagnetic Mass-Driver LOX Catcher active.' },
    ],
  },
  surface: {
    id: 'surface',
    stage: 'surface',
    label: 'Lunar South Pole',
    key: '4',
    badge: 'NODE 3 · LUNAR SOUTH POLE · SUNLIT RIDGE',
    title: 'South Pole Surface Methalox Depot',
    subtitle: 'Local ISRU LOX (78%) + EML1-Routed Methane Buffer (22%)',
    description:
      'Sited on an illuminated rim at the Lunar South Pole (low-angle grazing sunlight, Earth hovering near the horizon). Unified boiling-point methalox tanks sit under ~0.5–1.0 m of regolith overburden for thermal damping and shielding against debris, radiation, and landing plume ejecta.',
    specs: [
      { k: 'Site Location', v: 'Lunar South Pole (~89°S rim)' },
      { k: 'Surface Mass Leverage', v: '~4.5× (~78% Earth mass saved)' },
      { k: 'Thermal Overburden', v: '0.5–1.0 m regolith shielding' },
      { k: 'ISRU Oxygen Method', v: 'Open Trade (Regolith / Ice)' },
      { k: 'Lunar-Night Backup', v: '100 kW = 23 t methalox' },
      { k: 'vs. Li-Ion Batteries', v: '23 t vs. ~142 t (14.8 d night)' },
    ],
    highlights: [
      { color: 'cyan', text: 'Enable "Tank Cutaway" (C) to peer beneath the regolith mound at the buried LOX, methane, and reserve tanks.' },
      { color: 'emerald', text: 'Fuel-cell / recuperated turbine backup provides 100 kW during polar eclipses using stored methalox.' },
      { color: 'violet', text: 'Switch to Phase 4 to deploy the 2.8–5.6 km Electromagnetic Mass Driver on the ridge.' },
    ],
  },
  truescale: {
    id: 'truescale',
    stage: 'cislunar',
    label: 'True Distance',
    key: '5',
    badge: 'PROPORTIONAL EARTH–MOON SPACING (60.2 EARTH RADII)',
    title: 'True Earth–EML1–Moon Distance Ratio',
    subtitle: 'Earth–Moon: 384,400 km · EML1: 326,400 km (84.9% to Moon)',
    description:
      'Shows true proportional spacing between Earth (radius 6,378 km), the Moon (radius 1,737 km, 60.2 Earth radii away), and EML1 sitting 84.9% of the way to the Moon (~58,000 km lunar altitude). Notice why EML1 is thermally benign: Earth subtends only 2.2° and the Moon 3.3°.',
    marsNote: 'Note: Mars missions start directly from the LEO depot.',
    specs: [
      { k: 'Earth–Moon Distance', v: '384,400 km (60.2 R⊕)' },
      { k: 'Earth–EML1 Distance', v: '326,400 km (51.2 R⊕)' },
      { k: 'Moon–EML1 Altitude', v: '~58,000 km (33.4 R☾)' },
      { k: 'LEO Depot Altitude', v: '350–420 km (0.06 R⊕)' },
      { k: 'Earth / Moon Radius', v: '6,378 km / 1,737 km (3.67:1)' },
      { k: 'Sky View at EML1', v: '<0.1% of full sky' },
    ],
    highlights: [
      { color: 'cyan', text: 'Depot icons remain slightly enlarged so you can locate and click them across the 60-radius gap.' },
      { color: 'amber', text: 'Hover any spacecraft route to read transfer time, velocity change, and propellant closure.' },
    ],
  },
};
