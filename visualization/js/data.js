// Architecture telemetry, phase metadata, camera views, and route hover tooltips
// Grounded in Starship_Lunar_Depot_Architecture.docx (December 2026)
// Core abbreviations kept minimal for readability: LEO, EML1, LOX, ISRU, NASA.

export const PHASES = {
  1: {
    id: 1,
    short: 'Phase 1',
    title: 'Phase 1 — Artemis Pre-ISRU Landings',
    summary:
      'Follows NASA Artemis plans before lunar ISRU exists: an initial V4-derived stretched LEO depot (~3,000 t boiling-point capacity) plus a temporary, mission-specific final tanking orbit depot (~281 × 34,500 km) provide the top-off required for early South Pole landings carrying Earth-origin return propellant. Retired in Phase 2.',
    metrics: [
      { label: 'Active Nodes', value: 'LEO + Temp. Orbit' },
      { label: 'LEO Capacity', value: '~3,000 t (V4)' },
      { label: 'Temp. Orbit', value: '281 × 34,500 km' },
      { label: 'Surface ISRU', value: 'None Yet' },
    ],
    launchesPer100t: '~6.9–7.8',
    launchesDelta: 'Baseline (V4)',
  },
  2: {
    id: 2,
    short: 'Phase 2',
    title: 'Phase 2 — Lunar Surface Depot Activation',
    summary:
      'Dual V4 LEO depots (~6,000 t total) online. The regolith-bermed Lunar South Pole depot activates alongside industrial lunar LOX production (process open). Direct LEO → South Pole V4 tankers (~7.9 t LEO/t methane) supplement self-carried return methane.',
    metrics: [
      { label: 'Active Nodes', value: '2 (LEO + Pole)' },
      { label: 'Surface Leverage', value: '~4.5× (78%)' },
      { label: 'Direct 200 t Cargo', value: '~1,644–1,785 t' },
      { label: 'Methane Cost', value: '~7.9 t/t (Direct)' },
    ],
    launchesPer100t: '~4.6–5.1',
    launchesDelta: '−27% to −33%',
  },
  3: {
    id: 3,
    short: 'Phase 3',
    title: 'Phase 3 — Mature Three-Node Network',
    summary:
      'Paired, three-axis-stabilized V4 EML1 depot (~6,000 t) activates using powered lunar flybys (~3.50 km/s out, ~0.44 km/s return, ~8–12 d) plus tile-less V4 Lunar-Only Shuttles exporting ~1,050 t LOX per ascent. Surface methane drops to ~4.5 t LEO/t (−44%) and staged cargo saves ~26–32% propellant.',
    metrics: [
      { label: 'Active Nodes', value: '3 Unified Nodes' },
      { label: 'EML1 Leverage', value: '~1.8–1.9×' },
      { label: 'EML1 Flyby Δv', value: '~3.50 km/s' },
      { label: 'Methane Cost', value: '~4.5 t/t (−44%)' },
    ],
    launchesPer100t: '~3.5',
    launchesDelta: '−49% vs. P1',
  },
  4: {
    id: 4,
    short: 'Phase 4',
    title: 'Phase 4 — Far-Term Mass Driver Upgrade',
    summary:
      'A 2.8–5.6 km Lunar Electromagnetic Mass Driver launches passive uncrewed LOX canisters at ~2.35 km/s (~1.5 kWh/kg, zero Earth methane burned) to an EML1 catcher—lifting net EML1 orbital leverage to the full ~4.5× and cutting lunar mining demand by ~53% (paired with powered lunar flybys).',
    metrics: [
      { label: 'Active Nodes', value: '3 + Mass Driver' },
      { label: 'EML1 Leverage', value: '~4.5× (78%)' },
      { label: 'Launch Energy', value: '~1.5 kWh/kg' },
      { label: 'Methane Export Cost', value: '0 t (Electric)' },
    ],
    launchesPer100t: '~2.6',
    launchesDelta: '−62% vs. P1',
  },
};

export const ROUTE_INFO = {
  earth_tanker_up: {
    tag: 'EARTH LAUNCH · METHALOX RESUPPLY',
    title: 'Earth → LEO Depot (Methalox Tankers)',
    color: '#a855f7',
    pills: ['Δv ~9.2 km/s', '~200 t/flight', 'LOX + Methane'],
    desc: 'Rapidly reusable Starship V4 Super Heavy (33 engines) + 9-engine V4 Tanker flights (~70 m tall) delivering ~200 t combined methalox—both liquid oxygen and liquid methane—to the 350–420 km LEO depots.',
  },
  earth_cargo_up: {
    tag: 'EARTH LAUNCH · CARGO FLIGHT',
    title: 'Earth → LEO Depot (Cargo Launch)',
    color: '#22c55e',
    pills: ['Δv ~9.2 km/s', '~200 t cargo', 'Refuels at LEO'],
    desc: 'Loaded lunar Starship V4 cargo ship launches from Earth with ~200 t payload and docks at LEO Depot A to load ~545 t methalox before departing via powered lunar flyby to EML1 (or ~1,596–1,644 t in Phase 2 direct mode).',
  },
  earth_tanker_ret: {
    tag: 'EARTH RETURN · EMPTY TANKER',
    title: 'LEO Depot → Earth (Tanker Return)',
    color: '#94a3b8',
    pills: ['Deorbit ~0.12 km/s', 'Empty return', 'Tower catch'],
    desc: 'After transferring propellant into the Dual LEO Depots, the empty Earth tanker performs a small deorbit burn, reenters, and returns to the launch pad for rapid turnaround reuse.',
  },
  earth_leo_combined: {
    tag: 'TRUE SCALE · EARTH ↔ LEO CORRIDOR',
    title: 'Earth ↔ LEO Depot (350–420 km)',
    color: '#a855f7',
    pills: ['0.06 Earth radii', 'Δv ~9.2 km/s', 'Methalox + Cargo'],
    desc: 'At true proportional scale, LEO hugs Earth just 0.06 Earth radii (~385 km) above the surface. This short purple link represents all Earth-to-LEO methalox tanker launches, cargo launches, and empty tanker returns; switch to View 1 (Cislunar) to inspect individual arcs.',
  },
  p1_fto_orbit: {
    tag: 'PHASE 1 ONLY · TEMPORARY STAGING ORBIT',
    title: 'Temporary Final Tanking Orbit',
    color: '#c084fc',
    pills: ['~281 × 34,500 km', '28.5° inclination', 'Retired in Phase 2'],
    desc: 'Mission-specific elliptical orbit used only during Phase 1 NASA Artemis campaigns before lunar oxygen ISRU exists. Without surface refueling, round-trip propellant (~1,665–1,829 t) exceeds a single Starship tank. Retired in Phase 2—no permanent elliptical depot is kept.',
  },
  p1_leo_fto: {
    tag: 'PHASE 1 ONLY · METHALOX TOP-OFF',
    title: 'LEO → Temp. Final Tanking Orbit',
    color: '#a855f7',
    pills: ['Δv ~2.41 km/s', 'Methalox top-off', 'Single-window'],
    desc: 'For each Phase 1 Artemis campaign, the mobile depot and lander boost from LEO into a temporary ~281 × 34,500 km final tanking orbit matched to the target lunar window, avoiding multi-year precession lockouts and long-term radiation exposure.',
  },
  p1_fto_pole: {
    tag: 'PHASE 1 ONLY · ARTEMIS LANDING',
    title: 'Temp. Orbit → Lunar South Pole',
    color: '#22c55e',
    pills: ['Δv ~3.60 km/s', 'No ISRU yet', 'Carries return prop'],
    desc: 'After elliptical top-off, the Phase 1 lander departs to the Lunar South Pole carrying all Earth-origin LOX and methane needed for both descent and ascent (~2,534–2,718 t LEO propellant for 200 t cargo on V4; ~2,026–2,172 t for 150 t on earlier V3).',
  },
  p1_pole_earth_ret: {
    tag: 'PHASE 1 ONLY · RETURN ON EARTH PROP',
    title: 'Lunar South Pole → Earth (Pre-ISRU)',
    color: '#94a3b8',
    pills: ['Δv ~2.80 km/s', 'Earth-origin prop', 'No surface refill'],
    desc: 'Phase 1 return using Earth-origin methalox hauled down during landing (no lunar surface depot yet). Once surface LOX ISRU activates in Phase 2, round-trip mass drops sharply and temporary elliptical staging is retired.',
  },
  ch4_direct: {
    tag: 'METHANE SUPPLY · POWERED LUNAR FLYBY',
    title: 'LEO Depot B → Moon Flyby → EML1 (Methane Tanker)',
    color: '#f59e0b',
    pills: ['Δv ~3.50 km/s', '8–12 days', '~808 t methane'],
    desc: 'V4 tanker carrying Earth-supplied liquid methane (22% of methalox mass) from LEO Depot B to EML1 via a ~150–200 km powered lunar flyby (~3.10 trans-lunar injection + ~0.35 perilune Oberth + ~0.05 halo insertion). Saves ~0.30 km/s vs. straight 4–5 d transfer, boosting delivery from ~734 t to ~808 t.',
  },
  aero_return: {
    tag: 'TANKER RETURN · FLYBY + AEROCAPTURE',
    title: 'EML1 → Moon Flyby → LEO Depot B (Empty Return)',
    color: '#94a3b8',
    pills: ['Return ~0.44 km/s', '~10.8 km/s skim', '~24 t EML1 prop'],
    desc: 'Empty V4 methane tanker loads ~19 t lunar LOX + ~5 t methane at EML1 (~24 t including LEO trim), executes a powered lunar Oberth flyby back toward Earth (8–12 d), and performs a single skip-pass aerocapture into LEO Depot B—avoiding a Super Heavy relaunch.',
  },
  cargo_leo_eml1: {
    tag: 'CARGO FLIGHT · LEG 1 (LUNAR FLYBY)',
    title: 'LEO Depot A → Moon Flyby → EML1 (Cargo)',
    color: '#22c55e',
    pills: ['Δv ~3.50 km/s', '8–12 days', '−26–52% LEO prop'],
    desc: 'In Phases 3 and 4, V4 cargo Starships use a powered lunar flyby (~150–200 km perilune Oberth burn, ~545 t LEO propellant) to enter EML1—cutting total Earth propellant by ~26–32% in Phase 3 and ~48–52% in Phase 4 vs. direct landings. Urgent crew flights can still fly the 4–5 d direct transfer (~3.80 km/s).',
  },
  cargo_eml1_pole: {
    tag: 'CARGO FLIGHT · LEG 2 (DESCENT)',
    title: 'EML1 → South Pole (Cargo Descent)',
    color: '#22c55e',
    pills: ['Δv ~2.55 km/s', '~200 t cargo', 'Lunar LOX fueled'],
    desc: 'Cargo descends from EML1 to the Lunar South Pole using lunar-produced LOX stored at EML1—transferred onto a lighter tile-less V4 Lunar-Only Shuttle (~110 t dry, 6 Raptor Vacuum engines).',
  },
  cargo_pole_eml1_ret: {
    tag: 'EMPTY RETURN · LUNAR ASCENT',
    title: 'South Pole → EML1 (Empty Cargo Return)',
    color: '#94a3b8',
    pills: ['Δv ~2.55 km/s', '0–20 t up-cargo', 'ISRU LOX fueled'],
    desc: 'After unloading cargo at the South Pole depot, the empty lander or shuttle refuels on local surface methalox and ascends back to the EML1 hub for turnaround or Earth-return refueling.',
  },
  cargo_eml1_earth_ret: {
    tag: 'EMPTY RETURN · FLYBY TO EARTH ENTRY',
    title: 'EML1 → Moon Flyby → Earth (Cargo Return)',
    color: '#94a3b8',
    pills: ['Return ~0.44 km/s', '8–12 days', '~47 t EML1 prop'],
    desc: 'Empty Earth cargo Starship (or up to ~20 t return payload at ~49 t total) loads ~37 t lunar LOX + ~10 t methane at EML1 (including 25 t landing reserve), swings past the Moon for an Oberth boost, and returns to Earth atmospheric entry and tower catch.',
  },
  lox_up: {
    tag: 'LUNAR LOX EXPORT · PHASE 3 ONLY',
    title: 'South Pole → EML1 (LOX Export Shuttle)',
    color: '#38bdf8',
    pills: ['Δv ~2.55 km/s', '~1,050 t LOX up', '~966 t net'],
    desc: 'Lightweight tile-less V4 Lunar-Only Shuttle (~110 t dry, 6 Raptor Vacuum engines, no heat shield or aero flaps) lifts locally manufactured ISRU liquid oxygen up to EML1. Retired in Phase 4 when the electromagnetic mass driver takes over all LOX export.',
  },
  ch4_down: {
    tag: 'SURFACE FUELING · DESCENT',
    title: 'EML1 → South Pole (Methane Supply)',
    color: '#f59e0b',
    pills: ['Δv ~2.55 km/s', '~4.5 t LEO/t', '−44% launches'],
    desc: 'Returning V4 Lunar-Only Shuttle carries Earth-supplied liquid methane down to the South Pole depot using exported lunar LOX as descent oxidizer—cutting Earth launches by ~44% vs. direct V4 surface delivery (~7.9 t/t).',
  },
  direct_mode_a: {
    tag: 'PHASE 2 · DIRECT CARGO FLIGHT',
    title: 'LEO Depot A → Lunar South Pole (Direct)',
    color: '#22c55e',
    pills: ['Δv ~6.00 km/s', '3–4 days', '200 t cargo'],
    desc: 'Interim direct heavy cargo flight (~1,644–1,785 t LEO propellant including return methane) before EML1 is built. Once EML1 activates in Phase 3 with powered lunar flybys, total Earth propellant drops ~26–32% (and ~48–52% in Phase 4).',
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
    pills: ['Δv ~6.00 km/s', '~7.9 t LEO/t', '~290 t methane'],
    desc: 'Temporary pre-EML1 bulk methane delivery directly from LEO to the South Pole buffer via V4 tanker. Replaced in Phase 3 by EML1 powered-flyby routing to save ~44% in Earth tanker launches.',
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
  mars_direct: {
    tag: 'INTERPLANETARY · MARS ESCAPE',
    title: 'LEO Depot A → Mars (Direct Departure)',
    color: '#ef4444',
    pills: ['Δv ~3.75–4.01 km/s', '~853–941 t prop', '5–7 months'],
    desc: 'Hyperbolic departure straight from LEO Depot A exploiting Earth’s Oberth effect (~7.68 km/s perigee speed). Because Mars offers free atmospheric aerobraking (~0.85 km/s landing reserve), even 200 t cargo or 3.5-month crew sprints fit easily inside one 2,300 t V4 boiling-point tank—no higher Earth depot required. Note: This route is purely visual—Mars departure propellant (~4.3–4.7 extra tankers per Mars ship) is excluded from all lunar launch counts, propellant calculations, and Earth-to-LEO flight frequencies.',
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
      'Co-locates normal-boiling-point liquid oxygen (~90.2 K) and liquid methane (~111 K) at every refueling node so no vehicle must cross a gravity well to pair propellants. Animated flight frequencies match exact Starship V4 departures per lunar cargo mission—hover any route for telemetry and cadence.',
    marsNote: 'Note: Mars missions depart directly from LEO Depot A (red escape arc, shown for visual reference only—excluded from all lunar launch counts and propellant math).',
    specs: [
      { k: 'Oxidizer / Fuel', v: '3.55 : 1 (78% LOX / 22% CH₄)' },
      { k: 'Storage Temp', v: '90.2 K LOX / 111 K Methane' },
      { k: 'Cargo via EML1 (P3)', v: '−26% to −32% vs. direct' },
      { k: 'Cargo via EML1 (P4)', v: '−48% to −52% vs. direct' },
      { k: 'Vehicle Baseline', v: 'Starship V4 (~70 m × 9 m)' },
      { k: 'Flight Rate Scale', v: 'Exact per 200 t cargo cycle' },
    ],
    highlights: [
      { color: 'violet', text: 'Watch Earth → LEO tankers drop from ~13× per cargo flight (P1) to ~8.6× (P2), ~6.1× (P3), and ~4.3× (P4).' },
      { color: 'emerald', text: 'Phase 3 and 4 ships use a powered lunar Oberth flyby (~3.50 km/s, 8–12 d) to cut cargo propellant 26–52%.' },
      { color: 'amber', text: 'Bulk methane tankers deliver ~808 t/trip (~1 per 3.4 cargo in P3; ~1 per 7.4 in P4).' },
    ],
  },
  starbase_la: {
    id: 'starbase_la',
    stage: 'starbase_la',
    label: 'Starbase, LA',
    key: '2',
    badge: 'EARTH SPACEPORT · VERMILION PARISH, LOUISIANA',
    title: 'Starbase, Louisiana (Gulf Coast)',
    subtitle: 'Near Pecan Island (~29.6°N, 92.4°W) · ~125,000 Acres · 5 Dual-Pad Complexes',
    description:
      'Planned mega-spaceport announced by SpaceX and Louisiana in August 2026 on ~125,000 acres of coastal marshland near Pecan Island (most acreage preserved as wetland and acoustic buffer). Combines five dual-pad Starship launch complexes (10 initial pads), pipeline-fed natural gas methane liquefaction and air separation units, on-site power generation, Starfactory and Gigabay processing, an airport, employee housing, and a Freshwater Bayou deep-water barge wharf.',
    marsNote: 'Concept note: Layout synthesizes SpaceX’s August 2026 Starbase, LA disclosures (spacex.com/sites/starbase-la) and Vermilion Parish geography with community speculation; rocket and tower heights are emphasized for overview clarity.',
    specs: [
      { k: 'Total Footprint', v: '~125,000 acres (~506 km²)' },
      { k: 'Site Latitude', v: '~29.6°N (28.5–30° LEO fit)' },
      { k: 'Planned Pads', v: '5 complexes × 2 = 10 pads' },
      { k: 'Cadence Target', v: 'Up to ~30 flights/day' },
      { k: 'Target Schedule', v: 'Build ~2027 · Launch ~2029' },
      { k: 'Marine Access', v: 'Freshwater Bayou barge port' },
    ],
    highlights: [
      { color: 'violet', text: 'Switch Phases P1–P4 to watch active launch complexes scale from 4 pads (2 complexes) up to all 10 pads and 4 Gigabays.' },
      { color: 'amber', text: 'Regional natural gas pipelines feed on-site liquid methane liquefaction and air separation units—eliminating tanker trucking (press C for tank cutaway).' },
      { color: 'cyan', text: 'Offshore rock breakwaters, hurricane ring levees, and dredged marsh restoration cells protect the surrounding Pecan Island coast.' },
    ],
  },
  leo: {
    id: 'leo',
    stage: 'leo',
    label: 'Dual LEO Depots',
    key: '3',
    badge: 'NODE 1 · 350–420 KM CIRCULAR · STARSHIP V4',
    title: 'Dual V4 Stretched LEO Depots',
    subtitle: '2× ~3,000 t Combined (~6,000 t) · ~70 m × 9 m · Reusable Launch',
    description:
      'Two stripped, stretched two-stage Starship V4 depots (~70 m tall, 9 m diameter, no heat shield or aero flaps, 6 Raptor Vacuum engines each) launched on 100% reusable Super Heavy boosters. Converts the forward payload bay into extra boiling-point tankage (~3,000 t each) with heavy Whipple armor and zero-boil-off cooling.',
    marsNote: 'Note: Mars missions start directly from the LEO depot (Depot A).',
    specs: [
      { k: 'Combined Capacity', v: '~6,000 t (2× ~3,000 t)' },
      { k: 'Hull Dimensions', v: '~70 m tall × 9 m dia. (V4)' },
      { k: 'Engines (each)', v: '6 Raptor Vacuum (0 sea-level)' },
      { k: 'Common Bulkhead', v: 'Vacuum-Jacketed Double Dome' },
      { k: 'V4 Tanker Lift', v: '~200 t reusable to LEO' },
      { k: 'Cooling Power (each)', v: '~32 kW · ~320 m² solar' },
    ],
    highlights: [
      { color: 'cyan', text: 'Normal-boiling-point storage (90.2 K) cuts theoretical cryocooler power by ~41% vs. 70 K subcooling.' },
      { color: 'amber', text: 'Enable "Tank Cutaway" (C) to inspect anti-slosh baffles, pressurization bottles, and the double common bulkhead.' },
      { color: 'emerald', text: 'Depot A fuels EML1 cargo departures; Depot B stages bulk liquid methane bound for EML1.' },
    ],
  },
  eml1: {
    id: 'eml1',
    stage: 'eml1',
    label: 'EML1 Hub',
    key: '4',
    badge: 'NODE 2 · EARTH–MOON L1 HALO / LISSAJOUS',
    title: 'Paired EML1 Methalox Depot',
    subtitle: '~58,000 km Lunar Alt. · Benign Thermal · Anytime Polar Access',
    description:
      'Two stretched Starship depot modules joined parallel side-by-side across rigid cross-truss bridges in a non-rotating, three-axis-stabilized attitude—eliminating rotary cryogenic fluid seals, matching SpaceX side-by-side orbital refilling so gentle linear settling pushes propellant aft in all tanks simultaneously, and keeping sunshields oriented toward the Sun.',
    specs: [
      { k: 'Station-Keeping', v: '~10–30 m/s per year' },
      { k: 'Mating / Attitude', v: 'Side-by-side · Non-rotating' },
      { k: 'Planetary Sky View', v: 'Moon 3.3° · Earth 2.2° (<0.1%)' },
      { k: 'EML1 → South Pole', v: '~2.55 km/s (anytime window)' },
      { k: 'Earth-Return Burn', v: '~0.44 km/s (lunar flyby)' },
      { k: 'Net Mass Leverage', v: '~1.8–1.9× (P3) → ~4.5× (P4)' },
    ],
    highlights: [
      { color: 'emerald', text: 'Green-striped tank is the physically isolated multi-mission Crew Return Reserve.' },
      { color: 'amber', text: 'Powered lunar flybys save ~26–32% Earth propellant in Phase 3 and ~48–52% in Phase 4 vs. direct landings.' },
      { color: 'cyan', text: 'Switch to Phase 4 to see the electromagnetic Mass-Driver LOX Catcher active.' },
    ],
  },
  surface: {
    id: 'surface',
    stage: 'surface',
    label: 'Lunar South Pole',
    key: '5',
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
    key: '6',
    badge: 'PROPORTIONAL EARTH–MOON SPACING (60.3 EARTH RADII)',
    title: 'True Earth–EML1–Moon Distance Ratio',
    subtitle: 'Earth–Moon: 384,400 km · EML1: 326,400 km (84.9% to Moon)',
    description:
      'Shows true proportional spacing between Earth (radius 6,378 km), LEO (385 km = 0.06 Earth radii, hugging Earth’s limb via a single short purple link), the Moon (radius 1,737 km, 60.3 Earth radii away), and EML1 at 84.9% distance (~58,000 km lunar altitude). In Phase 1, the temporary final tanking orbit extends to 6.41 Earth radii (34,500 km apogee).',
    marsNote: 'Note: Mars missions depart directly from LEO Depot A (red escape arc, shown for visual reference only—excluded from all lunar launch counts and propellant math).',
    specs: [
      { k: 'Earth–Moon Distance', v: '384,400 km (60.3 R⊕)' },
      { k: 'Earth–EML1 Distance', v: '326,400 km (51.2 R⊕)' },
      { k: 'Moon–EML1 Altitude', v: '~58,000 km (33.4 R☾)' },
      { k: 'LEO Orbit Radius', v: '1.060 R⊕ (~385 km alt.)' },
      { k: 'P1 Temp. Apogee', v: '6.41 R⊕ (34,500 km)' },
      { k: 'Sky View at EML1', v: '<0.1% of full sky' },
    ],
    highlights: [
      { color: 'cyan', text: 'LEO orbit & depot position sit at true proportional altitude (1.060 R⊕); zoom into Earth to inspect closely.' },
      { color: 'violet', text: 'Individual Earth ↔ LEO arcs collapse into one short purple methalox link at true scale.' },
      { color: 'amber', text: 'Switch to Phase 1 (P1) to see how far the temporary 34,500 km final tanking orbit reaches from Earth.' },
    ],
  },
};

// Phase-aware Inspector metadata so zoomed depot & surface stages accurately match Phases 1–4
export function getViewForPhase(viewId, phase) {
  const base = VIEWS[viewId];
  if (!base) return null;

  if (viewId === 'starbase_la') {
    const map = {
      1: { badge: 'EARTH SPACEPORT · PHASE 1 · ~2029–2030 INITIAL OPS', active: '4 pads (LC-1 & LC-2)', bays: '1 Gigabay · 3 sites in build', note: 'Early orbital tanker ramp-up begins at LC-1 and LC-2 nearest Freshwater Bayou Wharf while LC-3 through LC-5 sit under dredged fill construction.' },
      2: { badge: 'EARTH SPACEPORT · PHASE 2 · EXPANDING CADENCE', active: '6 pads (LC-1 to LC-3)', bays: '2 Gigabays · 2 sites in build', note: 'Third dual-pad complex and expanded Starfactory wing come online to feed ~8.6 Earth tankers per lunar cargo flight alongside Texas and Florida sites.' },
      3: { badge: 'EARTH SPACEPORT · PHASE 3 · HIGH-CADENCE TANKER HUB', active: '8 pads (LC-1 to LC-4)', bays: '3 Gigabays · 1 site in build', note: 'Pipeline-fed methane liquefaction and air separation sustain routine EML1 tanker and cargo waves (~6.1 tankers per 200 t lunar cargo mission).' },
      4: { badge: 'EARTH SPACEPORT · PHASE 4 · FULL 10-PAD MASTER PLAN', active: '10 pads (LC-1 to LC-5)', bays: '4 Gigabays · Full buildout', note: 'All five dual-pad launch complexes active—built to scale long-term toward 30+ daily Starship flights for mature lunar bases and Mars waves.' },
    };
    const m = map[phase] || map[3];
    return {
      ...base,
      badge: m.badge,
      specs: [
        { k: 'Active Launch Pads', v: m.active },
        { k: 'Vertical Integration', v: m.bays },
        { k: 'Total Footprint', v: '~125,000 acres (~29.6°N)' },
        { k: 'Propellant Feed', v: 'Gas pipeline + air separation' },
        { k: 'Marine Access', v: 'Freshwater Bayou (~16 mi road)' },
        { k: 'Long-Term Target', v: 'Up to ~30 flights/day' },
      ],
      highlights: [
        { color: 'violet', text: m.note },
        { color: 'amber', text: 'Press C (Cutaway) to inspect internal liquid oxygen (cyan) and liquid methane (amber) levels in the central and pad tank farms.' },
        { color: 'cyan', text: 'Live simulation shows a full ~150 m V4 stack launching southeast over the Gulf while a returning Super Heavy catches at LC-1.' },
      ],
    };
  }

  if (viewId === 'leo') {
    if (phase === 1) {
      return {
        ...base,
        badge: 'NODE 1 · PHASE 1 · 350–420 KM · STARSHIP V4',
        title: 'Initial V4 Stretched LEO Depot',
        subtitle: '1× ~3,000 t (Depot A) · ~70 m × 9 m · Reusable Launch',
        description:
          'Single stripped, stretched two-stage Starship V4 depot (~70 m × 9 m, no heat shield or aero flaps, 6 Raptor Vacuum engines) aggregating Earth-launched methalox to support NASA Artemis campaigns and temporary final tanking orbit top-offs before Depot B launches in Phase 2.',
        specs: [
          { k: 'Active Capacity', v: '~3,000 t (1× V4 Depot A)' },
          { k: 'Hull Dimensions', v: '~70 m tall × 9 m dia.' },
          { k: 'Engines', v: '6 Raptor Vacuum (0 sea-level)' },
          { k: 'Common Bulkhead', v: 'Vacuum-Jacketed Double Dome' },
          { k: 'V4 Tanker Lift', v: '~200 t reusable (9 engines)' },
          { k: 'Cooling Power', v: '~32 kW · ~320 m² solar' },
        ],
        highlights: [
          { color: 'violet', text: 'Tanker docks parallel side-by-side (SpaceX concept) to transfer combined methalox into Depot A.' },
          { color: 'cyan', text: 'Depot B (methane-heavy, +3,000 t) joins in Phase 2 once surface ISRU begins.' },
          { color: 'amber', text: 'Enable "Tank Cutaway" (C) to inspect anti-slosh baffles and the vacuum-jacketed double common bulkhead.' },
        ],
      };
    }
    if (phase === 2) {
      return {
        ...base,
        badge: 'NODE 1 · PHASE 2 · 350–420 KM · STARSHIP V4',
        highlights: [
          { color: 'cyan', text: 'Normal-boiling-point storage (90.2 K) cuts theoretical cryocooler power by ~41% vs. 70 K subcooling.' },
          { color: 'amber', text: 'Depot B stages bulk liquid methane for interim direct LEO → South Pole V4 tankers (~7.9 t/t).' },
          { color: 'emerald', text: 'Depot A fuels direct South Pole cargo departures and Mars missions.' },
        ],
      };
    }
  }

  if (viewId === 'eml1') {
    if (phase === 3) {
      return {
        ...base,
        badge: 'NODE 2 · PHASE 3 · EARTH–MOON L1 HALO',
        specs: [
          { k: 'Station-Keeping', v: '~10–30 m/s per year' },
          { k: 'Mating / Attitude', v: 'Side-by-side · Non-rotating' },
          { k: 'LOX Export Method', v: 'Lunar-Only Shuttle (Chemical)' },
          { k: 'EML1 → South Pole', v: '~2.55 km/s (anytime window)' },
          { k: 'Earth-Return Burn', v: '~0.44 km/s (lunar flyby)' },
          { k: 'Net Mass Leverage', v: '~1.8–1.9× (~45–48% saved)' },
        ],
        highlights: [
          { color: 'emerald', text: 'Green-striped tank is the physically isolated multi-mission Crew Return Reserve.' },
          { color: 'cyan', text: 'Side-mated V4 Lunar-Only Shuttle lifts ~1,050 t LOX from the South Pole and returns methane via flank couplers.' },
          { color: 'amber', text: 'Switch to Phase 4 to activate the electromagnetic Mass-Driver LOX Catcher.' },
        ],
      };
    }
    if (phase >= 4) {
      return {
        ...base,
        badge: 'NODE 2 · PHASE 4 · MASS DRIVER ACTIVE',
        specs: [
          { k: 'Station-Keeping', v: '~10–30 m/s per year' },
          { k: 'Mating / Attitude', v: 'Side-by-side · Non-rotating' },
          { k: 'LOX Export Method', v: 'Electromagnetic Mass Driver' },
          { k: 'EML1 → South Pole', v: '~2.55 km/s (anytime window)' },
          { k: 'Earth-Return Burn', v: '~0.44 km/s (lunar flyby)' },
          { k: 'Net Mass Leverage', v: '~4.5× (78% saved in orbit)' },
        ],
        highlights: [
          { color: 'cyan', text: 'Electromagnetic catcher receives passive LOX canisters from the South Pole with zero methane burned.' },
          { color: 'emerald', text: 'Green-striped tank holds the physically isolated multi-mission Crew Return Reserve.' },
          { color: 'amber', text: 'Lunar-Only Shuttles focus on cargo, crew, and methane descent—saving 48–52% cargo propellant via flyby.' },
        ],
      };
    }
  }

  if (viewId === 'surface') {
    if (phase === 1) {
      return {
        ...base,
        badge: 'PHASE 1 · PRE-ISRU ARTEMIS LANDING SITE',
        title: 'South Pole Artemis Landing Site',
        subtitle: 'Unprepared Regolith · Early Outpost · No Depot Yet',
        description:
          'Early NASA Artemis expedition site on an illuminated South Pole ridge (~89°S) prior to industrial oxygen ISRU. Landers arrive after temporary final tanking orbit top-off carrying all Earth-origin return propellant alongside a compact portable habitat, vertical polar solar towers, and a small ISRU pilot demo.',
        specs: [
          { k: 'Site Location', v: 'Lunar South Pole (~89°S rim)' },
          { k: 'Surface Depot', v: 'Not Built Yet (Phase 2)' },
          { k: 'ISRU Oxygen', v: 'Pilot Demo Only (0 t/yr)' },
          { k: 'Landing Surface', v: 'Natural Polar Regolith' },
          { k: 'Return Propellant', v: 'Carried Down from Earth' },
          { k: 'Power Supply', v: 'Portable Polar Solar Towers' },
        ],
        highlights: [
          { color: 'emerald', text: 'Earth-return Starship carries ceramic heat-shield tiles and flaps directly onto the polar ridge.' },
          { color: 'cyan', text: 'Switch to Phase 2 to deploy the regolith-shielded depot, blast berm, sintered pad, and ISRU plant.' },
          { color: 'amber', text: 'One-way direct cargo flights from LEO can deliver the Phase 2 power and ISRU plant.' },
        ],
      };
    }
    if (phase === 2) {
      return {
        ...base,
        badge: 'NODE 3 · PHASE 2 · SURFACE ISRU ACTIVATION',
        subtitle: 'Local ISRU LOX (78%) + Direct-Supplied Methane (22%)',
        specs: [
          { k: 'Site Location', v: 'Lunar South Pole (~89°S rim)' },
          { k: 'Active Pads', v: '1 Sintered Pad (V4 Ship)' },
          { k: 'LOX Demand', v: '~86 t / 100 t landed cargo' },
          { k: 'Methane Supply', v: 'Self-Carried / Direct (~7.9 t/t)' },
          { k: 'Thermal Overburden', v: '0.5–1.0 m regolith shielding' },
          { k: 'Lunar-Night Backup', v: '100 kW = 23 t methalox' },
        ],
        highlights: [
          { color: 'cyan', text: 'Enable "Tank Cutaway" (C) to inspect the buried LOX and methane tanks under the regolith mound.' },
          { color: 'amber', text: 'Direct 70 m V4 cargo Starship refuels local ISRU LOX on Pad 2 (Pad 1 opens in Phase 3).' },
          { color: 'emerald', text: 'Retires the temporary elliptical final tanking orbit immediately (−27% to −33% launches/100 t).' },
        ],
      };
    }
    if (phase === 3) {
      return {
        ...base,
        badge: 'NODE 3 · PHASE 3 · DUAL-PAD EML1 FEEDER',
        specs: [
          { k: 'Site Location', v: 'Lunar South Pole (~89°S rim)' },
          { k: 'Active Pads', v: '2 Sintered Pads (V4 Shuttles)' },
          { k: 'LOX Demand', v: '~415 t / 100 t landed (4.8× P2)' },
          { k: 'Methane Supply', v: 'Via EML1 (~4.5 t/t, −44%)' },
          { k: 'Crew Habitat', v: 'Buried horizontal Starship V4' },
          { k: 'Thermal Overburden', v: '0.5–1.0 m regolith shielding' },
        ],
        highlights: [
          { color: 'amber', text: 'Buried horizontal Starship V4 habitat converts the entire ~70 m × 9 m hull into pressurized decks (press C for cutaway).' },
          { color: 'cyan', text: 'Expanded ISRU plant + Pad 1 V4 LOX Shuttle lift ~1,050 t oxygen up to the EML1 hub.' },
          { color: 'emerald', text: 'Zoom in beside the habitat ends and Pad 2 to spot true-scale (~1.9 m) EVA astronauts next to the 70 m hulls.' },
        ],
      };
    }
    if (phase >= 4) {
      return {
        ...base,
        badge: 'NODE 3 · PHASE 4 · MASS DRIVER ACTIVE',
        specs: [
          { k: 'Site Location', v: 'Lunar South Pole (~89°S rim)' },
          { k: 'Active Pads', v: '2 Sintered Pads (V4 Shuttles)' },
          { k: 'LOX Demand', v: '~195 t / 100 t landed (−53%)' },
          { k: 'Mass Driver Track', v: '2.8–5.6 km · 2.35 km/s' },
          { k: 'Crew Habitat', v: '2× Buried horizontal V4 hubs' },
          { k: 'Launch Energy', v: '~1.5 kWh/kg (0 t methane)' },
        ],
        highlights: [
          { color: 'violet', text: 'Electromagnetic Mass Driver launches passive LOX canisters straight to the EML1 catcher (−53% LOX demand vs. P3).' },
          { color: 'amber', text: 'A second tunnel-linked buried Starship V4 habitat joins in Phase 4—press C to cut away both full-hull pressurized interiors.' },
          { color: 'emerald', text: 'Zoom in beside the habitat airlocks, cupolas, and Pad 2 to see true-scale (~1.9 m) astronauts beside the 70 m hulls.' },
        ],
      };
    }
  }

  return base;
}

// Exact steady-state Starship V4 flight frequency normalized to 1.00 = 1 lunar cargo round-trip (200 t landed, 200 t tanker, 0% loss)
export const ROUTE_CADENCE = {
  earth_tanker_up: {
    1: { rate: 13.13, label: '~12.7–13.6× cargo' },
    2: { rate: 8.57,  label: '~8.2–8.9× cargo' },
    3: { rate: 6.06,  label: '~6.1× cargo' },
    4: { rate: 4.29,  label: '~4.3× cargo' },
  },
  earth_tanker_ret: {
    1: { rate: 13.13, label: '~12.7–13.6× cargo' },
    2: { rate: 8.57,  label: '~8.2–8.9× cargo' },
    3: { rate: 6.06,  label: '~6.1× cargo' },
    4: { rate: 4.29,  label: '~4.3× cargo' },
  },
  earth_leo_combined: {
    1: { rate: 14.13, label: '~13.8–15.6 launches / cargo' },
    2: { rate: 9.57,  label: '~9.2–10.1 launches / cargo' },
    3: { rate: 7.06,  label: '~7.1 launches / cargo' },
    4: { rate: 5.29,  label: '~5.3 launches / cargo' },
  },
  earth_cargo_up:       { all: { rate: 1.00, label: '1.0× (baseline)' } },
  p1_leo_fto:           { 1:   { rate: 1.57, label: '~1.1–2.0× cargo' } },
  p1_fto_pole:          { 1:   { rate: 1.00, label: '1.0× (baseline)' } },
  p1_pole_earth_ret:    { 1:   { rate: 1.00, label: '1.0× (baseline)' } },
  direct_mode_a:        { 2:   { rate: 1.00, label: '1.0× (baseline)' } },
  cargo_return:         { 2:   { rate: 1.00, label: '1.0× (baseline)' } },
  p2_ch4_direct:        { 2:   { rate: 0.17, label: '0.17× (1 per 6 cargo)' } },
  cargo_leo_eml1:       { all: { rate: 1.00, label: '1.0× (baseline)' } },
  cargo_eml1_pole:      { all: { rate: 1.00, label: '1.0× (baseline)' } },
  cargo_pole_eml1_ret:  { all: { rate: 1.00, label: '1.0× (baseline)' } },
  cargo_eml1_earth_ret: { all: { rate: 1.00, label: '1.0× (baseline)' } },
  ch4_direct: {
    3: { rate: 0.29, label: '0.29× (1 per 3.4 cargo)' },
    4: { rate: 0.14, label: '0.14× (1 per 7.4 cargo)' },
  },
  aero_return: {
    3: { rate: 0.29, label: '0.29× (1 per 3.4 cargo)' },
    4: { rate: 0.14, label: '0.14× (1 per 7.4 cargo)' },
  },
  lox_up: {
    3: { rate: 0.39, label: '0.39× (1 per 2.6 cargo)' },
  },
  ch4_down: {
    3: { rate: 0.39, label: '0.39× (1 per 2.6 cargo)' },
    4: { rate: 0.05, label: '0.05× (1 per 19 cargo)' },
  },
  mass_driver: {
    4: { rate: 60.0, label: '~60 canisters / cargo (~300 t)' },
  },
  mars_direct: {
    all: { rate: 0.35, label: 'Visual only (excluded from lunar math)' },
  },
};

export function getRouteCadence(routeKey, phase) {
  const entry = ROUTE_CADENCE[routeKey];
  if (!entry) return null;
  return entry[phase] || entry.all || null;
}
