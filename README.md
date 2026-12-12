# Starship Lunar Propellant Depot Architecture

A permanent, three-node SpaceX Starship `V4`–derived cislunar propellant depot architecture (**LEO**, **EML1**, and **Lunar South Pole**) paired with an offline-ready interactive **Three.js 3D visualization**.

* **Live 3D Visualization:** https://blaspie.github.io/starship-lunar-depot-architecture/
* **Architecture Specification (PDF):** [Starship_Lunar_Depot_Architecture.pdf](https://blaspie.github.io/starship-lunar-depot-architecture/assets/Starship_Lunar_Depot_Architecture.pdf) *(editable Word source: `Starship_Lunar_Depot_Architecture.docx`)*

## Repository Contents

* **`Starship_Lunar_Depot_Architecture.docx`** *(Rev. 2.2)* — Full architecture specification covering the unified methalox (`3.55:1` oxidizer-to-fuel ratio, normal boiling point `~90.2 K` liquid oxygen / `~111 K` liquid methane) three-node network across four phases with an independent **Lunar Electromagnetic Mass Driver** toggle in Phases 3–4: **Phase 1: Pre-ISRU** (`~6.9–7.8` launches/100 t), **Phase 2: Lunar ISRU Oxygen** (`~4.6–5.1`), **Phase 3: EML1 Depot** (`~3.5` shuttle / `~2.6` mass driver), and **Phase 4: Cargo Batching** (`1,200 t` all-propulsive Open-Spine Heavy Freight Tug + `2 × 600 t` Saddlebag Flatbed Lunar Lander: `~2.6` shuttle / `~1.9` mass driver; `~1.7` on optional 80–120 d ballistic lunar transfers). Includes delta-v and mass-budget closures (`~8–12 d` powered lunar flybys), Section 4.1 third-depot trade study (with expanded polar elliptical & frozen-orbit analysis and open `EML1` orbit selection), and Phase 2 surface-first sequencing rationale.
* **`visualization/`** — Interactive Three.js (`r170`, bundled locally) 3D web application featuring:
  * **Cislunar Overview & True Distance Ratio (`60.3` Earth radii)** with real NASA high-resolution Earth (4K day + 2K topographic normal, ocean specular, night lights, 2K satellite clouds) and Moon (2K color mosaic + laser altimetry relief with lunar dust photometry), low-poly **Starship V4 overview depot miniatures** (both LEO markers placed strictly on the `1.060 R⊕` / `385 km` circular ring in True Distance view with a single short purple Earth–LEO link, while spacecraft and flyby/transfer curves are visually enlarged and spread for legibility), Phase 1 NASA Artemis temporary final tanking orbit (`~281 × 34,500 km`, retired in Phase 2), **symmetric vertical-plane `LEO – Moon Flyby – EML1 – Lunar South Pole` trajectories** (`+Y` outbound, `−Y` inbound in the `z = 0` Earth–Moon centerline plane, with smooth concentric clockwise lunar flyby arcs and a 4-lane vertical `EML1 ↔ South Pole` fan), **exact steady-state V4 flight frequencies per phase**, **constant-size volumetric Raptor methalox thruster plumes**, **direct `LEO Depot A → Mars` hyperbolic departure curve**, mouseover telemetry + cadence tooltips, selective **Bloom Glow**, and a **3D Earth–Moon Gravity-Potential Contour Mesh** highlighting the Roche figure-8 saddle under EML1.
  * **Starbase, Louisiana Coastal Spaceport** (Vermilion Parish near Pecan Island, `~29.6°N`, `~125,000 acres`, synthesized from SpaceX's August 2026 disclosures and community speculation) featuring a sunlit Gulf Coast sky dome, procedural chenier marsh / Gulf of Mexico / White Lake coastline, offshore rock breakwaters & marsh restoration cells, **5 phase-scaled dual-pad launch complexes (`4 → 6 → 8 → 10` active pads across Phases 1–4)** with lattice catch towers and flame trenches, live launching `~150 m` Starship `V4` stack with deluge steam plume & catching Super Heavy booster, Starfactory + `1–4` Gigabays, pipeline-fed liquid methane liquefaction & air separation plant (`C` cutaway fill levels), on-site combined-cycle power plant & solar field, airport runway, Starbase Village employee housing, and Freshwater Bayou deep-water barge wharf with animated transport barge.
  * **Dual Stretched Two-Stage Starship V4 LEO Depots** (`~5,250 t` across `2× ~3,610 m³` usable boiling-point volume: Depot A `~3,000 t` at `3.55:1` methalox + methane-heavy Depot B `~2,250 t` at `28% LOX / 72% CH₄` vol, `~70 m × 9 m`, 6 Raptor Vacuum engines each) close-up over the curved Earth horizon, with SpaceX-style parallel side-by-side mated 9-engine **Starship V4** tankers, Phase 4 **1,200 t Open-Spine Heavy Freight Tug** and external cargo-marshaling truss rack side-mated to Depot A, double-sided outer Whipple shields, plus live internal tank cutaway (`C`) showing anti-slosh baffles, pressurization bottles, and the vacuum-jacketed double common bulkhead (`90.2 K` LOX / `111 K` methane).
  * **Paired EML1 Methalox Depot** (non-rotating, three-axis stabilized, parallel side-by-side twin hulls joined by rigid cross-trusses with fixed cryogenic manifolds, linear axial thruster ullage settling, and isolated multi-mission Crew Return Reserve tank), Phase 3 side-mated Lunar-Only Shuttle, Phase 4 live telescoping gantry-rail pallet transfer between the **1,200 t Open-Spine Freight Tug** and **600 t Saddlebag Flatbed Lunar Lander**, and toggleable electromagnetic `LOX` catcher (`M`, Phases 3–4).
  * **Regolith-Shielded Lunar South Pole Depot** (`~89°S` illuminated rim) diorama with low-angle grazing sunlight, buried cryo tanks (`C` cutaway), **Phase 3–4 regolith-buried horizontal Lunar Starship V4 habitats** (one in Phase 3, expanding to a tunnel-linked pair in Phase 4, full-hull two-deck cutaways), true `1:1` scale (`~1.9 m`) EVA astronauts, open-trade ISRU oxygen plant, lunar-night backup power (fuel cell / turbine), blast berm, sintered landing pads, autonomous tanker rover, tile-less Lunar-Only Shuttle, Phase 4 wide-stance **600 t Saddlebag Flatbed Lunar Lander** with offloaded cargo pallets on Pad 2, and toggleable **Electromagnetic Mass Driver** (`M`, Phases 3–4).

> **Note:** Mars missions start directly from the LEO depot.

## Running the 3D Visualization Locally

From the repository root:

```bash
python -m http.server 8765 --directory visualization --bind 127.0.0.1
```

Then open **http://127.0.0.1:8765/** in any modern WebGL-capable browser.

### Controls & Shortcuts
* **Mouse:** Drag to orbit · Scroll to zoom · Click any 3D depot node or label to inspect
* **Keys `1`–`6`:** Switch camera views (`Cislunar`, `Starbase, LA`, `LEO Dual Depots`, `EML1 Hub`, `Lunar Surface`, `True Distance`)
* **`M`:** Toggle Lunar Electromagnetic Mass Driver (`OFF` / `ON`, available in Phases 3 & 4)
* **`C`:** Toggle internal tank / regolith mound cutaway · **`G`:** Toggle 3D Gravity-Potential Contour Mesh · **`B`:** Toggle HDR Bloom
* **`L`:** Toggle 3D callout labels · **`H`:** Toggle Inspector drawer · **`Space`:** Play/Pause

## Planetary Texture Attribution
* **Earth day (4K), topographic normal (2K), ocean specular (2K), and night lights (2K):** NASA Visible Earth / Blue Marble & Black Marble via Three.js MIT examples.
* **Earth clouds (2K) & Moon color mosaic (2K):** Solar System Scope (CC BY 4.0), derived from NASA satellite imagery & LRO data.
* **Moon elevation / bump map:** NASA Scientific Visualization Studio (SVS) CGI Moon Kit (LRO LOLA `ldem_3_8bit`).
