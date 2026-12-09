# Starship Lunar Propellant Depot Architecture

A permanent, three-node SpaceX Starship `V4`–derived cislunar propellant depot architecture (**LEO**, **EML1**, and **Lunar South Pole**) paired with an offline-ready interactive **Three.js 3D visualization**.

* **Live 3D Visualization:** https://blaspie.github.io/starship-lunar-depot-architecture/
* **Architecture Specification (PDF):** [Starship_Lunar_Depot_Architecture.pdf](https://blaspie.github.io/starship-lunar-depot-architecture/assets/Starship_Lunar_Depot_Architecture.pdf) *(editable Word source: `Starship_Lunar_Depot_Architecture.docx`)*

## Repository Contents

* **`Starship_Lunar_Depot_Architecture.docx`** — Full architecture specification covering the unified methalox (`3.55:1` oxidizer-to-fuel ratio, normal boiling point `~90.2 K` liquid oxygen / `~111 K` liquid methane) three-node network, delta-v and mass-budget closures (using `~8–12 d` powered lunar flybys for routine `LEO ↔ EML1` legs), third-depot location trade study (why `EML1` over elliptical/low lunar, `EML2`, `NRHO`, `DRO`, and `HEO`), Phase 2 surface-depot-first sequencing rationale, unified `launches per 100 t landed` efficiency metric (`~6.9–7.8 → ~4.6–5.1 → ~3.5 → ~2.6`), open lunar oxygen In-Situ Resource Utilization (ISRU) interface, EML1-staged cargo savings (`−26–52%` on `V4`), dual-use infrastructure synergies, and phased evolution through Phase 4 (far-term Lunar Electromagnetic Mass Driver).
* **`visualization/`** — Interactive Three.js (`r170`, bundled locally) 3D web application featuring:
  * **Cislunar Overview & True Distance Ratio (`60.3` Earth radii)** with real NASA high-resolution Earth (4K day + 2K topographic normal, ocean specular, night lights, 2K satellite clouds) and Moon (2K color mosaic + laser altimetry relief with lunar dust photometry), low-poly **Starship V4 overview depot miniatures** (drawn at exact `1.060 R⊕` / `385 km` altitude in True Distance view with a single short purple Earth–LEO link), Phase 1 NASA Artemis temporary final tanking orbit (`~281 × 34,500 km`, retired in Phase 2), **symmetric vertical-plane `LEO – Moon Flyby – EML1 – Lunar South Pole` trajectories** (`+Y` outbound, `−Y` inbound in the `z = 0` Earth–Moon centerline plane, with smooth concentric clockwise lunar flyby arcs and a 4-lane vertical `EML1 ↔ South Pole` fan), **exact steady-state V4 flight frequencies per phase**, **constant-size volumetric Raptor methalox thruster plumes**, **direct `LEO Depot A → Mars` hyperbolic departure curve**, mouseover telemetry + cadence tooltips, selective **Bloom Glow**, and a **3D Earth–Moon Gravity-Potential Contour Mesh** highlighting the Roche figure-8 saddle under EML1.
  * **Starbase, Louisiana Coastal Spaceport** (Vermilion Parish near Pecan Island, `~29.6°N`, `~125,000 acres`, synthesized from SpaceX's August 2026 disclosures and community speculation) featuring a sunlit Gulf Coast sky dome, procedural chenier marsh / Gulf of Mexico / White Lake coastline, offshore rock breakwaters & marsh restoration cells, **5 phase-scaled dual-pad launch complexes (`4 → 6 → 8 → 10` active pads across Phases 1–4)** with lattice catch towers and flame trenches, live launching `~150 m` Starship `V4` stack with deluge steam plume & catching Super Heavy booster, Starfactory + `1–4` Gigabays, pipeline-fed liquid methane liquefaction & air separation plant (`C` cutaway fill levels), on-site combined-cycle power plant & solar field, airport runway, Starbase Village employee housing, and Freshwater Bayou deep-water barge wharf with animated transport barge.
  * **Dual Stretched Two-Stage Starship V4 LEO Depots** (`2× ~3,000 t` boiling-point capacity, `~70 m × 9 m`, 6 Raptor Vacuum engines each) close-up over the curved Earth horizon, with SpaceX-style parallel side-by-side mated 9-engine **Starship V4** tankers (6 Raptor Vacuum + 3 sea-level, leeward tucked forward flaps, `1024×1024` interlocking hexagonal ceramic heat-shield tiles & 30-ring 304L stainless steel), double-sided outer Whipple shields, plus live internal tank cutaway (`C`) showing anti-slosh baffles, pressurization bottles, and the vacuum-jacketed double common bulkhead (`90.2 K` LOX / `111 K` methane).
  * **Paired EML1 Methalox Depot** (non-rotating, three-axis stabilized, parallel side-by-side twin hulls joined by rigid cross-trusses with fixed cryogenic manifolds, side-mated Lunar-Only Shuttle, and linear axial thruster ullage settling), isolated multi-mission Crew Return Reserve tank, and Phase 4 electromagnetic LOX catcher.
  * **Regolith-Shielded Lunar South Pole Depot** (`~89°S` illuminated rim) diorama with low-angle grazing sunlight, Earth hovering near the horizon, buried cryo tanks (`C` cutaway), **Phase 3–4 regolith-buried horizontal Lunar Starship V4 habitats** (one in Phase 3, expanding to a tunnel-linked pair in Phase 4, with entire `~70 m × 9 m` hulls converted to two-deck pressurized space visible on `C` cutaway), true `1:1` scale (`~1.9 m`) EVA astronauts for human scale, open-trade ISRU oxygen plant, lunar-night backup power (fuel cell / turbine), blast berm, sintered landing pads, autonomous tanker rover, tile-less Lunar-Only Shuttle, and Phase 4 Electromagnetic Mass Driver.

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
* **`C`:** Toggle internal tank / regolith mound cutaway · **`G`:** Toggle 3D Gravity-Potential Contour Mesh · **`B`:** Toggle HDR Bloom
* **`L`:** Toggle 3D callout labels · **`H`:** Toggle Inspector drawer · **`Space`:** Play/Pause

## Planetary Texture Attribution
* **Earth day (4K), topographic normal (2K), ocean specular (2K), and night lights (2K):** NASA Visible Earth / Blue Marble & Black Marble via Three.js MIT examples.
* **Earth clouds (2K) & Moon color mosaic (2K):** Solar System Scope (CC BY 4.0), derived from NASA satellite imagery & LRO data.
* **Moon elevation / bump map:** NASA Scientific Visualization Studio (SVS) CGI Moon Kit (LRO LOLA `ldem_3_8bit`).
