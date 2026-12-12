// Architecture telemetry, phase metadata, camera views, and route hover tooltips
// Grounded in Starship_Lunar_Depot_Architecture.docx (December 2026)
// Four-phase baseline with orthogonal Mass Driver toggle in Phases 3 & 4.
// Core abbreviations kept minimal for readability: LEO, EML1, LOX, ISRU, NASA, V4.

export const PHASES = {
  1: {
    id: 1,
    short: 'Phase 1',
    title: 'Phase 1 — Pre-ISRU',
    summary:
      'Early NASA Artemis landings before lunar oxygen ISRU exists: an initial stretched V4 LEO depot (~3,000 t normal-boiling-point capacity) plus a temporary final tanking orbit depot (~281 × 34,500 km) provide the top-off required to carry all Earth-origin return propellant. Retired in Phase 2.',
    metrics: [
      { label: 'Active Nodes', value: 'LEO + Temp. Orbit' },
      { label: 'LEO Capacity', value: '~3,000 t (V4)' },
      { label: 'LOX Mining', value: '0 t / 100 t' },
      { label: 'Temp. Orbit', value: '281 × 34,500 km' },
    ],
    launchesPer100t: '~6.9–7.8',
    launchesDelta: 'Baseline (V4)',
    effNote: 'Steady-state V4 Earth launches per 100 t cargo (~200 t reusable lift to LEO, ideal zero loss). Mass driver toggle unlocks in Phases 3 and 4.',
  },
  2: {
    id: 2,
    short: 'Phase 2',
    title: 'Phase 2 — Lunar ISRU Oxygen',
    summary:
      'Dual V4 LEO depots (~5,250 t / ~7,220 m³ combined: Depot A ~3,000 t methalox + Depot B ~2,250 t methane-heavy) and the regolith-shielded Lunar South Pole depot activate alongside local lunar LOX production (process open). Ships fly direct LEO → South Pole (~1,644–1,785 t propellant) and immediately retire temporary elliptical staging.',
    metrics: [
      { label: 'Active Nodes', value: '2 (LEO + Pole)' },
      { label: 'Surface Leverage', value: '~4.5× (78%)' },
      { label: 'LOX Mining', value: '~86 t / 100 t' },
      { label: 'Methane Cost', value: '~7.9 t/t (Direct)' },
    ],
    launchesPer100t: '~4.6–5.1',
    launchesDelta: '−27% to −33%',
    effNote: 'Steady-state V4 Earth launches per 100 t cargo (~4.8–5.4 at 5% loss/hop). Retires temporary elliptical staging immediately.',
  },
  3: {
    id: 3,
    short: 'Phase 3',
    title: 'Phase 3 — EML1 Depot (Chemical Shuttle)',
    summary:
      'Paired, non-rotating V4 EML1 depot (~6,000 t) activates using 8–12 day powered lunar flybys (~3.50 km/s out, ~0.44 km/s return). 200 t cargo swaps to a tile-less 110 t Lunar-Only Shuttle while chemical shuttles export ~1,050 t LOX per ascent to EML1.',
    metrics: [
      { label: 'Cargo Batch', value: '200 t / flight' },
      { label: 'LOX Export', value: 'Chemical Shuttle' },
      { label: 'EML1 Leverage', value: '~1.8–1.9×' },
      { label: 'LOX Mining', value: '~415 t / 100 t' },
    ],
    launchesPer100t: '~3.5',
    launchesDelta: '−49% vs. P1',
    effNote: 'Ideal zero loss (~3.9 at 5% loss/hop; ~4.0 on straight 4–5 d transfer). Toggle Mass Driver (M) to replace chemical LOX ascents with electric canisters.',
    withMassDriver: {
      title: 'Phase 3 — EML1 Depot + Mass Driver',
      summary:
        'Same 200 t EML1 hub-and-spoke network, upgraded with a 2.8–5.6 km Lunar Electromagnetic Mass Driver firing passive LOX canisters (~2.35 km/s, ~1.5 kWh/kg, zero Earth methane) to an EML1 catcher—lifting EML1 leverage to ~4.5× and slashing LOX mining by 54%.',
      metrics: [
        { label: 'Cargo Batch', value: '200 t / flight' },
        { label: 'LOX Export', value: 'Mass Driver (0 CH₄)' },
        { label: 'EML1 Leverage', value: '~4.5× (78%)' },
        { label: 'LOX Mining', value: '~192 t / 100 t' },
      ],
      launchesPer100t: '~2.6',
      launchesDelta: '−62% vs. P1',
      effNote: 'Ideal zero loss (~2.8 at 5% loss/hop; ~2.9 on straight 4–5 d transfer). Cuts lunar oxygen mining −54% vs. chemical export shuttles.',
    },
  },
  4: {
    id: 4,
    short: 'Phase 4',
    title: 'Phase 4 — Cargo Batching (Chemical Shuttle)',
    summary:
      'Adds two dedicated heavy freighters (2,300 t V4 cores): a tile-less, all-propulsive Open-Spine Tug hauling 1,200 t (6 × 200 t pallets) from LEO to EML1 and a wide-stance Saddlebag Lander making 2 × 600 t descents—matching a Phase 3 mass driver on launches with zero surface rail.',
    metrics: [
      { label: 'Cargo Batch', value: '1,200 t / 2×600 t' },
      { label: 'LOX Export', value: 'Chemical Shuttle' },
      { label: 'Batch Total', value: '~31.0 launches' },
      { label: 'LOX Mining', value: '~301 t / 100 t' },
    ],
    launchesPer100t: '~2.6',
    launchesDelta: '−63% vs. P1',
    effNote: 'Ideal zero loss (~2.9 at 5% loss/hop; ~3.2 with +6% return pallet tare; includes +4%/+5% rack & leg mass). Toggle Mass Driver (M) to reach ~1.9.',
    withMassDriver: {
      title: 'Phase 4 — Cargo Batching + Mass Driver',
      summary:
        'Combines the 1,200 t all-propulsive Open-Spine Freight Tug and 2 × 600 t Saddlebag Flatbed Lander with the electromagnetic mass driver (~1.5 kWh/kg). Captures 71% of the room remaining above the 1.56 massless flyby floor while cutting LOX mining −68% vs. Phase 3 shuttle.',
      metrics: [
        { label: 'Cargo Batch', value: '1,200 t / 2×600 t' },
        { label: 'LOX Export', value: 'Mass Driver (0 CH₄)' },
        { label: 'Batch Total', value: '~22.7 launches' },
        { label: 'LOX Mining', value: '~131 t / 100 t' },
      ],
      launchesPer100t: '~1.9',
      launchesDelta: '−73% vs. P1',
      effNote: 'Ideal zero loss (~2.0 at 5% loss/hop; ~2.2 with +6% return pallet tare; ~1.7 via 80–120 d ballistic transfer; 1.56 massless flyby floor).',
    },
  },
};

export function isMassDriverActive(phase, massDriver) {
  return phase >= 3 && !!massDriver;
}

export function getPhaseInfo(phase, massDriver = false) {
  const base = PHASES[phase] || PHASES[3];
  if (isMassDriverActive(phase, massDriver) && base.withMassDriver) {
    return { ...base, ...base.withMassDriver };
  }
  return base;
}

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
    desc: 'Loaded lunar Starship V4 cargo ship launches from Earth with ~200 t payload and docks at LEO Depot A to load ~545 t methalox before departing via powered lunar flyby to EML1.',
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
    desc: 'At true proportional scale, LEO hugs Earth just 0.06 Earth radii (~385 km) above the surface. This short purple link represents all Earth-to-LEO methalox tanker launches, cargo launches, and empty returns; switch to View 1 (Cislunar) to inspect individual arcs.',
  },
  p1_fto_orbit: {
    tag: 'PHASE 1 ONLY · TEMPORARY STAGING ORBIT',
    title: 'Temporary Final Tanking Orbit',
    color: '#c084fc',
    pills: ['~281 × 34,500 km', '28.5° inclination', 'Retired in Phase 2'],
    desc: 'Mission-specific elliptical orbit used only during Phase 1 NASA Artemis campaigns before lunar oxygen ISRU exists. Without surface refueling, round-trip propellant (~2,507 t on V4) exceeds a single normal-boiling-point Starship tank. Retired in Phase 2.',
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
    desc: 'After elliptical top-off, the Phase 1 lander departs to the Lunar South Pole carrying all Earth-origin LOX and methane needed for both descent and ascent (~2,534–2,718 t LEO propellant for 200 t cargo on V4).',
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
    desc: 'V4 tanker carrying Earth-supplied liquid methane (22% of methalox mass) from LEO Depot B to EML1 via a ~150–200 km powered lunar flyby (~3.10 trans-lunar injection + ~0.35 perilune Oberth + ~0.05 insertion). Saves ~0.30 km/s vs. straight 4–5 d transfer, boosting delivery from ~734 t to ~808 t.',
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
    pills: ['Δv ~3.50 km/s', '8–12 days', '~200 t · 545 t prop'],
    desc: 'In Phase 3, V4 cargo Starships use a powered lunar flyby (~150–200 km perilune Oberth burn, ~545 t LEO propellant) to reach EML1—cutting total Earth launches to ~3.5/100 t (or ~2.6 with the Mass Driver). Urgent crew can still fly the faster 4–5 d straight transfer (~3.80 km/s).',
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
    desc: 'After unloading cargo at the South Pole depot, the empty lander or shuttle refuels on local surface methalox and ascends back to the EML1 hub for turnaround.',
  },
  cargo_eml1_earth_ret: {
    tag: 'EMPTY RETURN · FLYBY TO EARTH ENTRY',
    title: 'EML1 → Moon Flyby → Earth (Cargo Return)',
    color: '#94a3b8',
    pills: ['Return ~0.44 km/s', '8–12 days', '~47 t EML1 prop'],
    desc: 'Empty Earth cargo Starship (or up to ~20 t return payload at ~49 t total) loads ~37 t lunar LOX + ~10 t methane at EML1 (including 25 t landing reserve), swings past the Moon for an Oberth boost, and returns to Earth atmospheric entry and tower catch.',
  },
  cargo_eml1_leo_ret: {
    tag: 'PHASE 4 · ALL-PROPULSIVE TUG RETURN',
    title: 'EML1 → Moon Flyby → LEO Depot A (Empty Freight Tug)',
    color: '#94a3b8',
    pills: ['Δv ~3.50 km/s', 'No heat shield', '~226 t EML1 prop'],
    desc: 'Tile-less Open-Spine Heavy Freight Tug (~145 t dry, empty external pallet rack) loads ~176 t lunar LOX + ~50 t methane at EML1 and brakes propulsively back into LEO Depot A—eliminating a 10.8 km/s heat shield and orbital tile inspection at only ~0.04 extra launches/100 t (with Mass Driver).',
  },
  lox_up: {
    tag: 'LUNAR LOX EXPORT · CHEMICAL SHUTTLE',
    title: 'South Pole → EML1 (LOX Export Shuttle)',
    color: '#38bdf8',
    pills: ['Δv ~2.55 km/s', '~1,050 t LOX up', '~966 t net'],
    desc: 'Lightweight tile-less V4 Lunar-Only Shuttle (~110 t dry, 6 Raptor Vacuum engines, no heat shield or aero flaps) lifts locally manufactured ISRU liquid oxygen up to EML1. Press M or toggle Mass Driver ON to replace chemical LOX ascents with electric canisters.',
  },
  ch4_down: {
    tag: 'SURFACE FUELING · DESCENT',
    title: 'EML1 → South Pole (Methane Supply)',
    color: '#f59e0b',
    pills: ['Δv ~2.55 km/s', '~4.5 t LEO/t', '−44% launches'],
    desc: 'Returning lunar shuttle carries Earth-supplied liquid methane down to the South Pole depot using exported lunar LOX as descent oxidizer—cutting Earth launches by ~44% vs. direct V4 surface delivery (~7.9 t/t).',
  },
  direct_mode_a: {
    tag: 'PHASE 2 · DIRECT CARGO FLIGHT',
    title: 'LEO Depot A → Lunar South Pole (Direct)',
    color: '#22c55e',
    pills: ['Δv ~6.00 km/s', '3–4 days', '200 t cargo'],
    desc: 'Interim direct heavy cargo flight (~1,644–1,785 t LEO propellant including return methane) before EML1 is built. Activating EML1 in Phase 3 trims launches/100 t to ~3.5 (or ~2.6 with Mass Driver).',
  },
  cargo_return: {
    tag: 'PHASE 2 · EMPTY DIRECT RETURN',
    title: 'South Pole → Earth (Direct Return)',
    color: '#94a3b8',
    pills: ['Δv ~2.80 km/s', '~221 t loaded', '196 t burn + 25 t res.'],
    desc: 'Phase 2 direct return after unloading 200 t cargo at the Lunar South Pole: loads ~221 t methalox (~172 t local ISRU LOX + ~49 t methane) for a 150 t dry Starship V4 — burning ~196 t for trans-Earth injection while retaining ~25 t for atmospheric entry and tower landing.',
  },
  p2_ch4_direct: {
    tag: 'PHASE 2 ONLY · INTERIM SUPPLY',
    title: 'LEO → South Pole (Direct Methane Tanker)',
    color: '#f59e0b',
    pills: ['Δv ~6.00 km/s', '~7.9 t LEO/t', '~290 t methane'],
    desc: 'Temporary pre-EML1 bulk methane delivery directly from LEO to the South Pole buffer via V4 tanker. Replaced in Phase 3 by EML1 powered-flyby routing to save ~44% in Earth tanker launches.',
  },
  mass_driver: {
    tag: 'MASS DRIVER ACTIVE · ELECTRIC LOX EXPORT',
    title: 'South Pole → EML1 (Mass Driver LOX)',
    color: '#bae6fd',
    pills: ['v ~2.35 km/s', '~1.5 kWh/kg', '0 t methane'],
    desc: '2.8–5.6 km surface electromagnetic accelerator (50–100 g) fires passive uncrewed LOX canisters straight to the EML1 catcher—lifting net EML1 orbital leverage from ~1.8–1.9× to the full ~4.5× and cutting lunar mining demand by ~54–56%.',
  },
  eml1_halo: {
    tag: 'ORBITAL NODE · LAGRANGE HUB',
    title: 'EML1 Orbit (Specific Family Open)',
    color: '#38bdf8',
    pills: ['~58,000 km lunar ctr.', '10–30 m/s/yr keep', '<0.1% sky view'],
    desc: 'Thermally quiet orbit near the Earth–Moon L1 saddle (~58,000 km from lunar center; ~56,260 km surface altitude; exact family—e.g. small-to-medium Lissajous vs. Halo—kept open). Anytime low-penalty access to the Lunar South Pole.',
  },
  mars_direct: {
    tag: 'INTERPLANETARY · MARS ESCAPE',
    title: 'LEO Depot A → Mars (Direct Departure)',
    color: '#ef4444',
    pills: ['Δv ~3.75–4.01 km/s', '~853–941 t prop', '5–7 months'],
    desc: 'Hyperbolic departure straight from LEO Depot A exploiting Earth’s Oberth effect (~7.68 km/s perigee speed). Because Mars offers free atmospheric aerobraking (~0.85 km/s landing reserve), even 200 t cargo or 3.5-month crew sprints fit easily inside one 2,300 t V4 boiling-point tank. Note: Purely visual—Mars departure propellant (~4.3–4.7 extra tankers per Mars ship) is excluded from all lunar launch counts, propellant calculations, and Earth-to-LEO flight frequencies.',
  },
};

export function getRouteInfo(key, phase, massDriver = false) {
  const base = ROUTE_INFO[key];
  if (!base) return null;
  const md = isMassDriverActive(phase, massDriver);
  if (phase === 1) {
    if (key === 'earth_tanker_up') {
      return {
        ...base,
        title: 'Earth → Initial LEO Depot (Methalox Tankers)',
        desc: 'Rapidly reusable Starship V4 Super Heavy (33 engines) + 9-engine V4 Tanker flights (~70 m tall) delivering ~200 t combined methalox to the initial 350–420 km LEO Depot (Depot A, ~3,000 t) to stage NASA Artemis missions.',
      };
    }
    if (key === 'earth_tanker_ret') {
      return {
        ...base,
        title: 'Initial LEO Depot → Earth (Tanker Return)',
        desc: 'After transferring propellant into the initial LEO Depot (Depot A), the empty Earth tanker performs a small deorbit burn, reenters, and returns to the launch pad for rapid turnaround reuse.',
      };
    }
    if (key === 'earth_cargo_up') {
      return {
        ...base,
        tag: 'PHASE 1 · PRE-ISRU CARGO LAUNCH',
        title: 'Earth → LEO Depot A (Artemis Cargo)',
        pills: ['Δv ~9.2 km/s', '~200 t cargo', 'To temp. ellipse'],
        desc: 'Loaded lunar Starship V4 cargo ship launches from Earth with ~200 t payload, refuels at the initial LEO Depot (Depot A), and boosts into the temporary ~281 × 34,500 km final tanking orbit for top-off prior to lunar landing (~2,534–2,718 t total LEO propellant; no EML1 or lunar ISRU yet).',
      };
    }
  }
  if (phase === 2) {
    if (key === 'earth_cargo_up') {
      return {
        ...base,
        tag: 'PHASE 2 · DIRECT LUNAR CARGO LAUNCH',
        title: 'Earth → LEO Depot A (Direct Cargo)',
        pills: ['Δv ~9.2 km/s', '~200 t cargo', '~1,644 t LEO prop'],
        desc: 'Loaded lunar Starship V4 cargo ship launches from Earth with ~200 t payload and docks at LEO Depot A to load ~1,644 t methalox (including ~49 t self-carried return methane, or ~1,401 t if paired with surface methane tankers) for direct Lunar South Pole flight—retiring temporary elliptical staging.',
      };
    }
  }
  if (phase === 4) {
    if (key === 'earth_cargo_up') {
      return {
        ...base,
        tag: 'PHASE 4 · STRIPPED LEO-ONLY CARGO LIFTER',
        title: 'Earth → LEO Marshaling Rack (200 t Pallet)',
        pills: ['Δv ~9.2 km/s', '7.8 km/s shield only', '6× per batch'],
        desc: 'Stripped Earth-to-LEO V4 cargo lifter delivers 200 t of standardized 25–50 t modular cassettes to the marshaling rack at LEO Depot A, then returns straight to Starbase. Six flights assemble one 1,200 t cislunar shipment—no 10.8 km/s lunar heat shield needed.',
      };
    }
    if (key === 'cargo_leo_eml1') {
      return {
        ...base,
        tag: 'PHASE 4 · BATCHED HEAVY FREIGHT TUG',
        title: 'LEO Depot A → Moon Flyby → EML1 (1,200 t Tug)',
        pills: ['1,200 t (6×200 t)', '2,095 t LEO prop', 'All-propulsive'],
        desc: `Dedicated tile-less Open-Spine Heavy Freight Tug (~145 t dry, 2,300 t tank, +40 t external rack) hauls six consolidated 200 t pallet loads across the 8–12 d powered lunar flyby (2–3 perigee kicks, 0.50 initial TWR). Cuts total fleet cost to ${md ? '~1.9' : '~2.6'} launches/100 t (optional 80–120 d ballistic mode drops to ${md ? '~1.7' : '~2.3'}).`,
      };
    }
    if (key === 'cargo_eml1_pole') {
      return {
        ...base,
        tag: md ? 'PHASE 4 · SADDLEBAG LANDER (INCL. ASCENT CH₄)' : 'PHASE 4 · SADDLEBAG FLATBED LANDER',
        title: 'EML1 → South Pole (600 t Batched Descent)',
        pills: ['600 t (2× / batch)', '773 t fill (745 burn + 28 CH₄)', '758 t touchdown'],
        desc: md
          ? 'Dedicated tile-less Saddlebag Flatbed Lander (~130 t dry, 6 Raptor Vacuum engines) loads 773 t at EML1—burning 745 t for descent and touching down at 758 t (730 t dry+cargo + 28 t retained ascent methane). With the mass driver active, this covers 100% of surface methane demand with zero separate methane shuttles.'
          : 'Dedicated tile-less, fairing-less Saddlebag Flatbed Lander (~130 t dry, 6 Raptor Vacuum engines, 6.9 starting lunar TWR) loads 773 t at EML1—burning 745 t for descent and touching down at 758 t (730 t dry+cargo + 28 t retained ascent methane) across two 600 t sorties per 1,200 t batch.',
      };
    }
    if (key === 'cargo_pole_eml1_ret') {
      return {
        ...base,
        tag: 'PHASE 4 · EMPTY FLATBED ASCENT',
        title: 'South Pole → EML1 (Empty 600 t Lander Return)',
        pills: ['Δv ~2.55 km/s', '~100 t surface LOX', '~28 t retained CH₄'],
        desc: 'After rolling off 600 t of cargo pallets at Pad 2, the empty Saddlebag Flatbed Lander loads ~100 t of local ISRU LOX (paired with its ~28 t retained methane brought down from EML1) and ascends back to EML1 for the next batch.',
      };
    }
  }
  if (key === 'ch4_down' && md) {
    return {
      ...base,
      pills: ['Δv ~2.55 km/s', '~3.4 t LEO/t', 'Mass driver LOX'],
      desc: 'With the mass driver eliminating chemical LOX shuttle ascents, surface methane deliveries drop ~8×—only replenishing methane burned by returning cargo, crew, and utility shuttles.',
    };
  }
  return base;
}

export function getActiveRouteKeys(phase, massDriver = false, isTrueScale = false) {
  const md = isMassDriverActive(phase, massDriver);
  const keys = [];
  if (isTrueScale) {
    keys.push('earth_leo_combined');
  } else {
    keys.push('earth_tanker_up', 'earth_cargo_up', 'earth_tanker_ret');
  }
  if (phase === 1) {
    keys.push('p1_fto_orbit', 'p1_leo_fto', 'p1_fto_pole', 'p1_pole_earth_ret');
  } else if (phase === 2) {
    keys.push('direct_mode_a', 'p2_ch4_direct', 'cargo_return');
  } else if (phase === 3) {
    keys.push('eml1_halo', 'ch4_direct', 'aero_return', 'cargo_leo_eml1', 'cargo_eml1_pole', 'cargo_pole_eml1_ret', 'cargo_eml1_earth_ret');
    if (md) keys.push('mass_driver', 'ch4_down');
    else keys.push('lox_up', 'ch4_down');
  } else {
    keys.push('eml1_halo', 'ch4_direct', 'aero_return', 'cargo_leo_eml1', 'cargo_eml1_leo_ret', 'cargo_eml1_pole', 'cargo_pole_eml1_ret');
    if (md) keys.push('mass_driver');
    else keys.push('lox_up', 'ch4_down');
  }
  keys.push('mars_direct');
  return keys;
}

export const VIEWS = {
  cislunar: {
    id: 'cislunar',
    stage: 'cislunar',
    label: 'Cislunar Overview',
    key: '1',
    badge: 'SYSTEM VIEW · SCHEMATIC SCALE',
    title: 'Three-Node Unified Methalox Network',
    subtitle: 'LEO (350–420 km) · EML1 (~58,000 km lunar center) · Lunar South Pole',
    description:
      'Co-locates normal-boiling-point liquid oxygen (~90.2 K) and liquid methane (~111 K) at every refueling node so no vehicle must cross a gravity well to pair propellants. Animated flight frequencies match exact Starship V4 departures per 200 t of landed cargo—hover any route for telemetry and cadence.',
    marsNote: 'Note: Mars missions depart directly from LEO Depot A (red escape arc, shown for visual reference only—excluded from all lunar launch counts and propellant math).',
    specs: [
      { k: 'Oxidizer / Fuel', v: '3.55 : 1 (78% LOX / 22% CH₄)' },
      { k: 'Storage Temp', v: '90.2 K LOX / 111 K Methane' },
      { k: 'P3 EML1 Depot', v: '~3.5 (Shuttle) / ~2.6 (MD)' },
      { k: 'P4 Cargo Batching', v: '~2.6 (Shuttle) / ~1.9 (MD)' },
      { k: 'Vehicle Baseline', v: 'Starship V4 (~70 m × 9 m)' },
      { k: 'Flight Rate Scale', v: 'Normalized to 200 t landed' },
    ],
    highlights: [
      { color: 'violet', text: 'Earth → LEO tankers drop from ~13.1× per 200 t cargo (P1) to ~8.6× (P2), ~6.1× (P3), ~4.2× (P4), and ~2.8× (P4 + Mass Driver).' },
      { color: 'emerald', text: 'Use Phases P3–P4 with the Mass Driver toggle (M) to isolate orbital staging, electric LOX export, and 1,200 t cargo batching.' },
      { color: 'amber', text: 'Routine EML1 legs fly an 8–12 d powered lunar Oberth flyby (~3.50 km/s out); crew can still take fast 4–5 d direct shots.' },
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
    subtitle: '~5,250 t Combined (~7,220 m³) · Depot A ~3,000 t · Depot B ~2,250 t',
    description:
      'Two identical stripped, stretched two-stage Starship V4 hulls (~70 m × 9 m, ~3,610 m³ usable liquid volume each, no heat shield or aero flaps, 6 Raptor Vacuum engines) launched on 100% reusable Super Heavy boosters. Depot A stores ~3,000 t of 3.55:1 methalox (57% LOX / 43% CH₄ vol); Depot B shifts its bulkhead to 28% LOX / 72% CH₄ (~2,250 t) to match the 1.02:1 draw of LEO → EML1 methane tankers.',
    marsNote: 'Note: Mars missions start directly from the LEO depot (Depot A).',
    specs: [
      { k: 'Usable Volume', v: '~7,220 m³ (2× ~3,610 m³)' },
      { k: 'Depot A (3.55:1)', v: '~3,000 t (2,340 t LOX / 660 t CH₄)' },
      { k: 'Depot B (1.05:1)', v: '~2,250 t (1,150 t LOX / 1,100 t CH₄)' },
      { k: 'Combined LEO Mass', v: '~5,250 t (3,490 t LOX / 1,760 t CH₄)' },
      { k: 'Engines (each)', v: '6 Raptor Vacuum (0 sea-level)' },
      { k: 'Cooling Power (each)', v: '~32 kW · ~320 m² solar' },
    ],
    highlights: [
      { color: 'cyan', text: 'Normal-boiling-point storage (90.2 K) vs. 70 K subcooling cuts ideal Carnot cryocooler input power by ~29% and ideal radiator area by ~22% (at a 300 K sink; subcooling to 70 K adds ~41% power and ~29% radiator area).' },
      { color: 'amber', text: 'Enable "Tank Cutaway" (C) to inspect anti-slosh baffles, pressurization bottles, and the double common bulkhead.' },
      { color: 'emerald', text: 'Depot A fuels EML1 cargo departures; Depot B stages bulk liquid methane bound for EML1.' },
    ],
  },
  eml1: {
    id: 'eml1',
    stage: 'eml1',
    label: 'EML1 Hub',
    key: '4',
    badge: 'NODE 2 · EARTH–MOON L1 ORBIT (OPEN TRADE)',
    title: 'Paired EML1 Methalox Depot',
    subtitle: '~58,000 km from Lunar Center · Benign Thermal · Anytime Polar Access',
    description:
      'Two stretched Starship depot modules joined parallel side-by-side across rigid cross-truss bridges in a non-rotating, three-axis-stabilized attitude—eliminating rotary cryogenic fluid seals, matching SpaceX side-by-side orbital refilling so gentle linear settling pools propellant aft in all tanks simultaneously, and keeping sunshields oriented toward the Sun.',
    specs: [
      { k: 'Station-Keeping', v: '~10–30 m/s per year' },
      { k: 'Mating / Attitude', v: 'Side-by-side · Non-rotating' },
      { k: 'Planetary Sky View', v: 'Moon 3.3° · Earth 2.2° (<0.1%)' },
      { k: 'EML1 → South Pole', v: '~2.55 km/s (anytime window)' },
      { k: 'Earth-Return Burn', v: '~0.44 km/s (lunar flyby)' },
      { k: 'Net Mass Leverage', v: '~1.8–1.9× → ~4.5× (w/ MD)' },
    ],
    highlights: [
      { color: 'emerald', text: 'Green-striped tank is the physically isolated multi-mission Crew Return Reserve.' },
      { color: 'amber', text: 'Press M to toggle the electromagnetic Mass-Driver LOX Catcher on or off in both Phase 3 and Phase 4.' },
      { color: 'cyan', text: 'Switch to Phase 4 to inspect automated pallet transfer between the 1,200 t Freight Tug and 600 t Saddlebag Lander.' },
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
      { color: 'violet', text: 'Press M in Phases 3 or 4 to toggle the 2.8–5.6 km Electromagnetic Mass Driver on the rear ridge.' },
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
      'Shows true proportional spacing between Earth (radius 6,378 km), LEO (385 km = 0.06 Earth radii, hugging Earth’s limb via a single short purple link), the Moon (radius 1,737 km, 60.3 Earth radii away), and EML1 at 84.9% distance (~58,000 km from lunar center; ~56,260 km above surface). In Phase 1, the temporary final tanking orbit extends to 6.41 Earth radii (34,500 km apogee). Vehicle markers and flyby/transfer arcs are visually enlarged and spread for legibility (actual flyby perilune is ~150–200 km).',
    marsNote: 'Note: Planetary radii, Earth–EML1–Moon spacing, and LEO orbit radius are to true scale; spacecraft markers and trajectory curves are exaggerated for clarity. Mars arc is visual only.',
    specs: [
      { k: 'Earth–Moon Distance', v: '384,400 km (60.3 R⊕)' },
      { k: 'Earth–EML1 Distance', v: '326,400 km (51.2 R⊕)' },
      { k: 'Moon–EML1 Center Dist.', v: '~58,000 km (56,263 km alt.)' },
      { k: 'LEO Orbit Radius', v: '1.060 R⊕ (~385 km alt.)' },
      { k: 'P1 Temp. Apogee', v: '6.41 R⊕ (34,500 km)' },
      { k: 'Arcs / Ship Scale', v: 'Exaggerated for clarity' },
    ],
    highlights: [
      { color: 'cyan', text: 'Both LEO depot markers sit strictly on the 1.060 R⊕ (~385 km) orbital ring; zoom into Earth to inspect closely.' },
      { color: 'violet', text: 'Individual Earth ↔ LEO arcs collapse into one short purple link; flyby curves are spread for legibility (~150–200 km mission perilune).' },
      { color: 'amber', text: 'Switch to Phase 1 (P1) to see how far the temporary 34,500 km final tanking orbit reaches from Earth.' },
    ],
  },
};

// Phase- and mass-driver-aware Inspector metadata across all camera stages
export function getViewForPhase(viewId, phase, massDriver = false) {
  const base = VIEWS[viewId];
  if (!base) return null;
  const md = isMassDriverActive(phase, massDriver);

  if (viewId === 'cislunar') {
    if (phase === 4) {
      return {
        ...base,
        badge: md ? 'SYSTEM VIEW · PHASE 4 · BATCHING + MASS DRIVER' : 'SYSTEM VIEW · PHASE 4 · CARGO BATCHING',
        specs: [
          { k: 'Cargo Batch Size', v: '1,200 t tug · 2× 600 t lander' },
          { k: 'LEO Tug Variant', v: 'All-propulsive · 145 t dry' },
          { k: 'Lunar Lander', v: 'Saddlebag barge · 130 t dry' },
          { k: 'LOX Export Mode', v: md ? 'Mass Driver (0 CH₄)' : 'Chemical Shuttle (~1,050 t)' },
          { k: 'Launches / 100 t', v: md ? '~1.9 (~2.0 @ 5% loss)' : '~2.6 (~2.9 @ 5% loss)' },
          { k: 'ISRU LOX / 100 t', v: md ? '~131 t (−68% vs. P3)' : '~301 t (−27% vs. P3)' },
        ],
        highlights: [
          { color: 'emerald', text: `1 Open-Spine Heavy Freight Tug departs every 6 Earth cargo launches (1,200 t), unloading into 2 × 600 t Saddlebag Landers at EML1.` },
          { color: 'violet', text: `Per 1,200 t batch: 6 stripped LEO cargo lifters + ${md ? '16.7' : '25.0'} LEO tankers = ${md ? '22.7' : '31.0'} Earth launches (${md ? '~1.9' : '~2.6'}/100 t).` },
          { color: 'amber', text: md ? 'Only 0.54 cislunar methane-tanker flight per 1,200 t landed (~1 trip per 2,200 t). Press M to compare without the mass driver.' : 'Matches a Phase 3 mass driver on Earth launches (~2.6/100 t) without building a surface rail. Press M to add the mass driver (~1.9).' },
        ],
      };
    }
    if (phase === 3) {
      return {
        ...base,
        badge: md ? 'SYSTEM VIEW · PHASE 3 · EML1 + MASS DRIVER' : 'SYSTEM VIEW · PHASE 3 · EML1 DEPOT',
        specs: [
          { k: 'Oxidizer / Fuel', v: '3.55 : 1 (78% LOX / 22% CH₄)' },
          { k: 'Cargo Batch Size', v: '200 t Earth V4 → 110 t shuttle' },
          { k: 'LOX Export Mode', v: md ? 'Mass Driver (0 CH₄)' : 'Chemical Shuttle (~1,050 t)' },
          { k: 'EML1 Leverage', v: md ? '~4.5× (78% saved)' : '~1.8–1.9× (~46–48%)' },
          { k: 'Launches / 100 t', v: md ? '~2.6 (~2.8 @ 5% loss)' : '~3.5 (~3.9 @ 5% loss)' },
          { k: 'ISRU LOX / 100 t', v: md ? '~192 t (−54% vs. shuttle)' : '~415 t (4.8× P2)' },
        ],
        highlights: [
          { color: 'violet', text: `Earth → LEO tankers drop from ~13.1× (P1) and ~8.6× (P2) down to ${md ? '~4.3×' : '~6.1×'} per 200 t cargo mission.` },
          { color: 'emerald', text: 'Powered lunar Oberth flybys (~3.50 km/s out, ~0.44 km/s return, 8–12 d) trim cargo propellant sharply vs. straight transfers.' },
          { color: 'amber', text: md ? 'Mass driver retires chemical LOX ascents; methane tankers drop to ~1 per 7.7 cargo. Switch to P4 for 1,200 t batching (~1.9).' : 'Press M to toggle the Mass Driver ON (~2.6/100 t), or switch to P4 to batch cargo into 1,200 t freighters.' },
        ],
      };
    }
  }

  if (viewId === 'starbase_la') {
    const map = {
      1: { badge: 'EARTH SPACEPORT · PHASE 1 · ~2029–2030 INITIAL OPS', active: '4 pads (LC-1 & LC-2)', bays: '1 Gigabay · 3 sites in build', note: 'Early orbital tanker ramp-up begins at LC-1 and LC-2 nearest Freshwater Bayou Wharf while LC-3 through LC-5 sit under dredged fill construction.' },
      2: { badge: 'EARTH SPACEPORT · PHASE 2 · EXPANDING CADENCE', active: '6 pads (LC-1 to LC-3)', bays: '2 Gigabays · 2 sites in build', note: 'Third dual-pad complex and expanded Starfactory wing come online to feed ~8.6 Earth tankers per 200 t lunar cargo flight alongside Texas and Florida sites.' },
      3: { badge: 'EARTH SPACEPORT · PHASE 3 · HIGH-CADENCE TANKER HUB', active: '8 pads (LC-1 to LC-4)', bays: '3 Gigabays · 1 site in build', note: `Pipeline-fed methane liquefaction and air separation sustain routine EML1 flights (${md ? '~4.3' : '~6.1'} tankers per 200 t cargo mission).` },
      4: { badge: 'EARTH SPACEPORT · PHASE 4 · FULL 10-PAD MASTER PLAN', active: '10 pads (LC-1 to LC-5)', bays: '4 Gigabays · Full buildout', note: `All five dual-pad complexes launch waves of 6 stripped LEO cargo lifters + ${md ? '16.7' : '25.0'} tankers per 1,200 t lunar batch—built to scale toward 30+ daily flights.` },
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
        subtitle: '1× ~3,000 t (~3,610 m³ · Depot A) · ~70 m × 9 m · Reusable Launch',
        description:
          'Single stripped, stretched two-stage Starship V4 depot (~70 m × 9 m, ~3,610 m³ usable tankage, no heat shield or aero flaps, 6 Raptor Vacuum engines) aggregating ~3,000 t of 3.55:1 methalox (2,340 t LOX / 660 t methane) to support NASA Artemis campaigns and temporary final tanking orbit top-offs before methane-heavy Depot B launches in Phase 2.',
        specs: [
          { k: 'Active Capacity', v: '~3,000 t (~3,610 m³ · Depot A)' },
          { k: 'Propellant Split', v: '2,340 t LOX / 660 t CH₄ (3.55:1)' },
          { k: 'Engines', v: '6 Raptor Vacuum (0 sea-level)' },
          { k: 'Common Bulkhead', v: 'Vacuum-Jacketed Double Dome' },
          { k: 'V4 Tanker Lift', v: '~200 t reusable (9 engines)' },
          { k: 'Cooling Power', v: '~32 kW · ~320 m² solar' },
        ],
        highlights: [
          { color: 'violet', text: 'Tanker docks parallel side-by-side (SpaceX concept) to transfer combined methalox into Depot A.' },
          { color: 'cyan', text: 'Depot B (methane-heavy, ~2,250 t across ~3,610 m³) joins in Phase 2 once surface ISRU begins.' },
          { color: 'amber', text: 'Enable "Tank Cutaway" (C) to inspect anti-slosh baffles and the vacuum-jacketed double common bulkhead.' },
        ],
      };
    }
    if (phase === 2) {
      return {
        ...base,
        badge: 'NODE 1 · PHASE 2 · 350–420 KM · STARSHIP V4',
        highlights: [
          { color: 'cyan', text: 'Normal-boiling-point storage (90.2 K) vs. 70 K subcooling cuts ideal Carnot cryocooler input power by ~29% and ideal radiator area by ~22% (at a 300 K sink; subcooling to 70 K adds ~41% power and ~29% radiator area).' },
          { color: 'amber', text: 'Depot B stages bulk liquid methane for interim direct LEO → South Pole V4 tankers (~7.9 t/t).' },
          { color: 'emerald', text: 'Depot A fuels direct South Pole cargo departures and Mars missions.' },
        ],
      };
    }
    if (phase >= 4) {
      return {
        ...base,
        badge: 'NODE 1 · PHASE 4 · HEAVY CARGO MARSHALING HUB',
        subtitle: '~5,250 t Dual LEO Depots + 1,200 t Open-Spine Freight Tug Berth',
        description:
          'Same ~7,220 m³ dual stretched V4 LEO depots (~3,000 t Depot A + ~2,250 t methane-heavy Depot B)—no new orbital tankage required—augmented with an open cargo-marshaling frame beside Depot A. Six stripped LEO-only cargo lifters deposit 200 t modular pallets onto the tile-less, all-propulsive Open-Spine Heavy Freight Tug, which loads 2,095 t of methalox (70% of Depot A) before departing for EML1.',
        specs: [
          { k: 'Combined Capacity', v: '~5,250 t (2× ~3,610 m³)' },
          { k: 'Freight Tug Draw', v: '2,095 t / batch (70% Depot A)' },
          { k: 'Depot B (Methane)', v: '~2,250 t (1,150 t LOX / 1,100 t CH₄)' },
          { k: 'Batched Cargo', v: '1,200 t (6 × 200 t pallets)' },
          { k: 'Tug Variant', v: 'All-propulsive · 145 t dry' },
          { k: 'LEO Departure TWR', v: '0.50 (2–3 perigee kicks)' },
        ],
        highlights: [
          { color: 'emerald', text: 'Side-mated to Depot A: the tile-less Open-Spine Heavy Freight Tug carrying six consolidated 200 t cargo pallet modules with zero fairing volume limit.' },
          { color: 'cyan', text: 'External marshaling rack queues incoming modular cassettes dropped off by stripped 7.8 km/s Earth-to-LEO cargo lifters.' },
          { color: 'amber', text: 'Foreground Depot B continues staging bulk methane for aerocapturing EML1 tankers (press C for tank cutaway).' },
        ],
      };
    }
  }

  if (viewId === 'eml1') {
    if (phase === 3) {
      return {
        ...base,
        badge: md ? 'NODE 2 · PHASE 3 · MASS DRIVER ACTIVE' : 'NODE 2 · PHASE 3 · EARTH–MOON L1 DEPOT',
        specs: [
          { k: 'Station-Keeping', v: '~10–30 m/s per year' },
          { k: 'Mating / Attitude', v: 'Side-by-side · Non-rotating' },
          { k: 'LOX Export Method', v: md ? 'Electromagnetic Mass Driver' : 'Lunar-Only Shuttle (Chemical)' },
          { k: 'Cargo Transfer', v: '200 t → 110 t V4 Shuttle' },
          { k: 'Earth-Return Burn', v: '~0.44 km/s (lunar flyby)' },
          { k: 'Net Mass Leverage', v: md ? '~4.5× (78% saved in orbit)' : '~1.8–1.9× (~46–48% saved)' },
        ],
        highlights: md
          ? [
              { color: 'cyan', text: 'Electromagnetic catcher receives passive LOX canisters from the South Pole with zero methane burned (~54% less mining).' },
              { color: 'emerald', text: 'Green-striped tank holds the physically isolated multi-mission Crew Return Reserve.' },
              { color: 'amber', text: 'Lunar-Only Shuttle focuses on 200 t cargo, crew, and methane descent. Switch to P4 for 1,200 t cargo batching.' },
            ]
          : [
              { color: 'emerald', text: 'Green-striped tank is the physically isolated multi-mission Crew Return Reserve.' },
              { color: 'cyan', text: 'Side-mated V4 Lunar-Only Shuttle lifts ~1,050 t LOX from the South Pole and returns methane via flank couplers.' },
              { color: 'amber', text: 'Press M to activate the electromagnetic Mass-Driver LOX Catcher (~2.6 launches/100 t).' },
            ],
      };
    }
    if (phase >= 4) {
      return {
        ...base,
        badge: md ? 'NODE 2 · PHASE 4 · BATCHING + MASS DRIVER' : 'NODE 2 · PHASE 4 · INTERMODAL CARGO HUB',
        subtitle: '~6,000 t Hub · 1,200 t Tug ↔ 600 t Saddlebag Lander Transfer',
        description:
          'At EML1’s ultra-quiet gravity gradient (2.86 × 10⁻¹⁰ g across 35 m), rigid telescoping gantry rails clamp the arriving 1,200 t Open-Spine Freight Tug directly alongside the wide-stance 600 t Saddlebag Flatbed Lander, translating standardized modular cargo pallets at a few cm/s while linear settling pauses.',
        specs: [
          { k: 'Hub Draw / Batch', v: '~1,772 t (30% of 6,000 t)' },
          { k: 'Freight Tug Return', v: '226 t (176 t LOX / 50 t CH₄)' },
          { k: 'Lander Sortie Fill', v: '2 × 773 t (incl. 28 t CH₄)' },
          { k: 'LOX Export Method', v: md ? 'Electromagnetic Mass Driver' : 'Lunar-Only Shuttle (Chemical)' },
          { k: 'Methane / 1,200 t', v: md ? '433 t (0.54 tanker trip)' : '~1,000 t (1.25 tanker trips)' },
          { k: 'Net Mass Leverage', v: md ? '~4.5× (78% saved in orbit)' : '~1.8–1.9× (~46–48% saved)' },
        ],
        highlights: [
          { color: 'emerald', text: 'Live telescoping gantry rails translate a modular cargo cassette between the foreground 1,200 t Open-Spine Tug and the 600 t Saddlebag Lander.' },
          { color: 'cyan', text: md ? 'Electromagnetic Mass-Driver LOX Catcher supplies ~1,368 t LOX per 1,200 t batch with zero Earth methane.' : 'Chemical V4 LOX shuttles supply EML1 (~1.73 flights per 1,200 t batch). Press M to switch to the Mass Driver (~1.9 launches/100 t).' },
          { color: 'amber', text: 'Moving a 200 t pod across 15 m at 2 cm/s carries just 40 J of kinetic energy (~80 N to stop).' },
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
        badge: 'NODE 3 · PHASE 2 · LUNAR ISRU OXYGEN',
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
        badge: md ? 'NODE 3 · PHASE 3 · MASS DRIVER ACTIVE' : 'NODE 3 · PHASE 3 · DUAL-PAD EML1 FEEDER',
        specs: [
          { k: 'Site Location', v: 'Lunar South Pole (~89°S rim)' },
          { k: 'Active Pads', v: '2 Sintered Pads (V4 Shuttles)' },
          { k: 'LOX Demand', v: md ? '~192 t / 100 t (−54%)' : '~415 t / 100 t landed (4.8× P2)' },
          { k: 'LOX Export', v: md ? 'Mass Driver · 2.35 km/s' : 'Pad 1 Shuttle (~1,050 t up)' },
          { k: 'Crew Habitat', v: 'Buried horizontal Starship V4' },
          { k: 'Thermal Overburden', v: '0.5–1.0 m regolith shielding' },
        ],
        highlights: [
          { color: 'amber', text: 'Buried horizontal Starship V4 habitat converts the entire ~70 m × 9 m hull into pressurized decks (press C for cutaway).' },
          { color: md ? 'violet' : 'cyan', text: md ? '2.8–5.6 km Electromagnetic Mass Driver launches passive LOX canisters to EML1 (~1.5 kWh/kg, zero methane).' : 'Expanded ISRU plant + Pad 1 V4 LOX Shuttle lift ~1,050 t oxygen up to EML1. Press M to deploy the Mass Driver.' },
          { color: 'emerald', text: 'Zoom in beside the habitat ends and Pad 2 to spot true-scale (~1.9 m) EVA astronauts next to the 70 m hulls.' },
        ],
      };
    }
    if (phase >= 4) {
      return {
        ...base,
        badge: md ? 'NODE 3 · PHASE 4 · BATCHING + MASS DRIVER' : 'NODE 3 · PHASE 4 · HEAVY CARGO TERMINAL',
        specs: [
          { k: 'Pad 2 Vehicle', v: '600 t Saddlebag Lander' },
          { k: 'Touchdown Mass', v: '758 t (730 t dry+cargo + 28 t CH₄)' },
          { k: 'LOX Demand', v: md ? '~131 t / 100 t (−68% vs. P3)' : '~301 t / 100 t (−27% vs. P3)' },
          { k: 'LOX Export', v: md ? 'Mass Driver · 2.35 km/s' : 'Pad 1 Shuttle (~1,050 t up)' },
          { k: 'Crew Habitat', v: '2× Buried horizontal V4 hubs' },
          { k: 'Surface Ascent LOX', v: '~100 t / empty 600 t lander' },
        ],
        highlights: [
          { color: 'emerald', text: 'Pad 2 hosts the wide-stance 600 t Saddlebag Flatbed Lander: six low-slung perimeter cargo pods + wide outrigger legs + upper terminal thrusters for ground-level unloading.' },
          { color: md ? 'violet' : 'cyan', text: md ? 'Mass driver pairs with cargo batching to cut lunar mining −68% vs. Phase 3 shuttle (~131 vs. ~415 t LOX/100 t).' : 'Even without a mass driver, 600 t batch landings cut mining −27% vs. Phase 3 (~301 t/100 t). Press M to toggle the Mass Driver ON.' },
          { color: 'amber', text: 'Twin tunnel-linked buried Starship V4 habitats support industrial base crews (press C to cut away both pressurized decks).' },
        ],
      };
    }
  }

  return base;
}

// Exact steady-state Starship V4 flight frequency normalized to 1.00 = 1 × 200 t Earth cargo launch (200 t lift, 0% loss)
// Keys for Phases 3 & 4 use '3_off', '3_on', '4_off', '4_on' keyed by mass-driver toggle state.
export const ROUTE_CADENCE = {
  earth_tanker_up: {
    1:       { rate: 13.13, label: '~12.7–13.6× cargo' },
    2:       { rate: 8.57,  label: '~8.2–8.9× cargo' },
    '3_off': { rate: 6.06,  label: '~6.1× cargo (12.1 / 400 t)' },
    '3_on':  { rate: 4.25,  label: '~4.3× cargo (−30% vs. shuttle)' },
    '4_off': { rate: 4.16,  label: '~4.2× per 200 t (25.0 / batch)' },
    '4_on':  { rate: 2.78,  label: '~2.8× per 200 t (16.7 / batch)' },
  },
  earth_tanker_ret: {
    1:       { rate: 13.13, label: '~12.7–13.6× cargo' },
    2:       { rate: 8.57,  label: '~8.2–8.9× cargo' },
    '3_off': { rate: 6.06,  label: '~6.1× cargo' },
    '3_on':  { rate: 4.25,  label: '~4.3× cargo' },
    '4_off': { rate: 4.16,  label: '~4.2× per 200 t (25.0 / batch)' },
    '4_on':  { rate: 2.78,  label: '~2.8× per 200 t (16.7 / batch)' },
  },
  earth_leo_combined: {
    1:       { rate: 14.13, label: '~13.8–15.6 launches / 200 t' },
    2:       { rate: 9.57,  label: '~9.2–10.1 launches / 200 t' },
    '3_off': { rate: 7.06,  label: '~7.1 launches / 200 t (~3.5/100 t)' },
    '3_on':  { rate: 5.25,  label: '~5.2 launches / 200 t (~2.6/100 t)' },
    '4_off': { rate: 5.16,  label: '~31.0 launches / 1,200 t (~2.6/100 t)' },
    '4_on':  { rate: 3.78,  label: '~22.7 launches / 1,200 t (~1.9/100 t)' },
  },
  earth_cargo_up: {
    1:       { rate: 1.00, label: '1.0× (200 t baseline)' },
    2:       { rate: 1.00, label: '1.0× (200 t baseline)' },
    '3_off': { rate: 1.00, label: '1.0× (200 t baseline)' },
    '3_on':  { rate: 1.00, label: '1.0× (200 t baseline)' },
    '4_off': { rate: 1.00, label: '6.0× per 1,200 t batch' },
    '4_on':  { rate: 1.00, label: '6.0× per 1,200 t batch' },
  },
  p1_leo_fto:           { 1: { rate: 1.57, label: '~1.1–2.0× cargo' } },
  p1_fto_pole:          { 1: { rate: 1.00, label: '1.0× (baseline)' } },
  p1_pole_earth_ret:    { 1: { rate: 1.00, label: '1.0× (baseline)' } },
  direct_mode_a:        { 2: { rate: 1.00, label: '1.0× (baseline)' } },
  cargo_return:         { 2: { rate: 1.00, label: '1.0× (baseline)' } },
  p2_ch4_direct:        { 2: { rate: 1 / 6, label: '0.17× (1 per 6 cargo)' } },
  cargo_leo_eml1: {
    '3_off': { rate: 1.00,  label: '1.0× (200 t ship)' },
    '3_on':  { rate: 1.00,  label: '1.0× (200 t ship)' },
    '4_off': { rate: 1 / 6, label: '0.17× (1 tug per 6 cargo = 1,200 t)' },
    '4_on':  { rate: 1 / 6, label: '0.17× (1 tug per 6 cargo = 1,200 t)' },
  },
  cargo_eml1_pole: {
    '3_off': { rate: 1.00,  label: '1.0× (200 t shuttle)' },
    '3_on':  { rate: 1.00,  label: '1.0× (200 t shuttle)' },
    '4_off': { rate: 2 / 6, label: '0.33× (2 × 600 t sorties / batch)' },
    '4_on':  { rate: 2 / 6, label: '0.33× (2 × 600 t sorties / batch)' },
  },
  cargo_pole_eml1_ret: {
    '3_off': { rate: 1.00,  label: '1.0× (empty shuttle)' },
    '3_on':  { rate: 1.00,  label: '1.0× (empty shuttle)' },
    '4_off': { rate: 2 / 6, label: '0.33× (2 empty sorties / batch)' },
    '4_on':  { rate: 2 / 6, label: '0.33× (2 empty sorties / batch)' },
  },
  cargo_eml1_earth_ret: {
    '3_off': { rate: 1.00, label: '1.0× (Earth entry return)' },
    '3_on':  { rate: 1.00, label: '1.0× (Earth entry return)' },
  },
  cargo_eml1_leo_ret: {
    '4_off': { rate: 1 / 6, label: '0.17× (1 tug return / 1,200 t)' },
    '4_on':  { rate: 1 / 6, label: '0.17× (1 tug return / 1,200 t)' },
  },
  ch4_direct: {
    '3_off': { rate: 0.29, label: '0.29× (1 per 3.4 cargo)' },
    '3_on':  { rate: 0.13, label: '0.13× (1 per 7.7 cargo)' },
    '4_off': { rate: 0.21, label: '0.21× (1.25 / 1,200 t batch)' },
    '4_on':  { rate: 0.09, label: '0.09× (0.54 / batch · 1 per 2,200 t)' },
  },
  aero_return: {
    '3_off': { rate: 0.29, label: '0.29× (1 per 3.4 cargo)' },
    '3_on':  { rate: 0.13, label: '0.13× (1 per 7.7 cargo)' },
    '4_off': { rate: 0.21, label: '0.21× (1.25 / 1,200 t batch)' },
    '4_on':  { rate: 0.09, label: '0.09× (0.54 / 1,200 t batch)' },
  },
  lox_up: {
    '3_off': { rate: 0.38, label: '0.38× (1 per 2.6 cargo)' },
    '4_off': { rate: 0.29, label: '0.29× (1.73 / 1,200 t batch)' },
  },
  ch4_down: {
    '3_off': { rate: 0.38, label: '0.38× (1 per 2.6 cargo)' },
    '3_on':  { rate: 0.05, label: '0.05× (1 per 19 cargo)' },
    '4_off': { rate: 0.29, label: '0.29× (1.73 / 1,200 t batch)' },
  },
  mass_driver: {
    '3_on':  { rate: 61.0, label: '~61 × 5 t canisters / 200 t (~307 t)' },
    '4_on':  { rate: 46.0, label: '~46 × 5 t canisters / 200 t (~1,368 t/batch)' },
  },
  mars_direct: {
    all: { rate: 0.35, label: 'Visual only (excluded from lunar math)' },
  },
};

export function getRouteCadence(routeKey, phase, massDriver = false) {
  const entry = ROUTE_CADENCE[routeKey];
  if (!entry) return null;
  if (phase >= 3) {
    const key = `${phase}_${massDriver ? 'on' : 'off'}`;
    if (entry[key]) return entry[key];
  }
  return entry[phase] || entry.all || null;
}
