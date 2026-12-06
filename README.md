# Starship Lunar Propellant Depot Architecture

A permanent, three-node SpaceX Starship-derived cislunar propellant depot architecture (**LEO**, **EML1**, and **Lunar Surface**) paired with an offline-ready interactive **Three.js 3D visualization**.

## Repository Contents

* **`Starship_Lunar_Depot_Architecture.docx`** — Full architecture specification covering the unified methalox (`O/F ≈ 3.55:1`, NBP `~90.2 K` LOX / `~111 K` LCH4) three-node network, delta-v & mass-budget closures, key trade rationales, open lunar oxygen ISRU interface, dual-use infrastructure synergies, and phased evolution path through Phase 4 (far-term Lunar Electromagnetic Mass Driver).
* **`visualization/`** — Interactive Three.js (r170, bundled locally) 3D web application featuring:
  * **Cislunar Overview & True Distance Ratio (`60.2 R⊕`)** with real NASA/LRO high-resolution Earth (4K day + 2K topographic normal, ocean specular, Black Marble night lights, 2K satellite clouds) and Moon (2K LRO color mosaic + LRO laser altimetry relief with Lommel-Seeliger photometry), direct fast Earth–EML1 transfers (`~3.80 km/s`, 4–5 days), color-coded spacecraft routes (cyan LOX, amber LCH4, green outbound cargo, grey empty returns including South Pole → Earth cargo return), interactive mouseover telemetry tooltips, selective **HDR Bloom** (`UnrealBloomPass`), and a **3D CR3BP Gravity-Potential Contour Mesh** highlighting the Roche figure-8 saddle under EML1.
  * **Dual Stretched 2-Stage LEO Depots** (`2× ~2,300 t`) close-up over the curved Earth horizon, with internal tank cutaway showing the vacuum-jacketed double common bulkhead (`90.2 K` LOX / `111 K` LCH4, preventing `90.7 K` methane solidification).
  * **Paired Spin-Settled EML1 Depot** (`~0.5–1 rpm`, `~0.005–0.01 g`), isolated multi-mission Crew Return Reserve tank, optical/RF comm relay & lunar PNT beacon, and Phase 4 electromagnetic LOX catcher.
  * **Regolith-Shielded Lunar South Pole Depot** (`~89°S` illuminated rim) diorama with low-angle grazing sunlight, Earth hovering near the horizon, buried cryo tanks (`C` cutaway), open-trade ISRU O₂ plant, lunar-night backup power (SOFC/turbine), blast berm, sintered hex-tile landing pads, autonomous tanker rover, tile-less Lunar-Only Shuttle, and Phase 4 Electromagnetic Mass Driver.

> **Note:** Mars missions start directly from the LEO depot.

## Running the 3D Visualization Locally

From the repository root:

```bash
python -m http.server 8765 --directory visualization --bind 127.0.0.1
```

Then open **http://127.0.0.1:8765/** in any modern WebGL-capable browser.

### Controls & Shortcuts
* **Mouse:** Drag to orbit · Scroll to zoom · Click any 3D depot node or label to inspect
* **Keys `1`–`5`:** Switch camera views (`Cislunar`, `LEO Dual Depots`, `EML1 Spin Hub`, `Lunar Surface`, `True Distance`)
* **`C`:** Toggle internal tank / regolith mound cutaway · **`G`:** Toggle 3D Gravity-Potential Contour Mesh · **`B`:** Toggle HDR Bloom
* **`L`:** Toggle 3D callout labels · **`H`:** Toggle Inspector drawer · **`Space`:** Play/Pause

## Planetary Texture Attribution
* **Earth day (4K), topographic normal (2K), ocean specular (2K), and night lights (2K):** NASA Visible Earth / Blue Marble & Black Marble via Three.js MIT examples.
* **Earth clouds (2K) & Moon color mosaic (2K):** Solar System Scope (CC BY 4.0), derived from NASA satellite imagery & LRO data.
* **Moon elevation / bump map:** NASA Scientific Visualization Studio (SVS) CGI Moon Kit (LRO LOLA `ldem_3_8bit`).
