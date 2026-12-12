import * as THREE from '../vendor/three.module.min.js';
import {
  createEarthMaterial,
  createCloudMaterial,
  createMoonMaterial,
  createAtmosphereMaterial,
  createPlasmaMaterial,
  createMethanePlumeMaterial,
  createGlowTexture,
} from './shaders.js?v=12';

export function createMaterialLibrary(tex) {
  return {
    steel: new THREE.MeshStandardMaterial({
      map: tex.steel.map,
      bumpMap: tex.steel.bumpMap,
      bumpScale: 0.032,
      roughnessMap: tex.steel.roughnessMap,
      roughness: 0.24,
      metalness: 0.94,
      side: THREE.DoubleSide,
      envMapIntensity: 1.35,
    }),
    steelChrome: new THREE.MeshStandardMaterial({
      color: 0xdce4ee,
      roughness: 0.16,
      metalness: 0.96,
      side: THREE.DoubleSide,
      envMapIntensity: 1.45,
    }),
    steelDark: new THREE.MeshStandardMaterial({
      color: 0x4b5563,
      roughness: 0.42,
      metalness: 0.86,
      side: THREE.DoubleSide,
      envMapIntensity: 1.1,
    }),
    steelCutaway: new THREE.MeshPhysicalMaterial({
      color: 0xb8c9dc,
      roughness: 0.2,
      metalness: 0.3,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    whipple: new THREE.MeshStandardMaterial({
      map: tex.whipple,
      bumpMap: tex.whipple,
      bumpScale: 0.025,
      roughness: 0.36,
      metalness: 0.78,
      side: THREE.DoubleSide,
      envMapIntensity: 1.15,
    }),
    tpsBlack: new THREE.MeshStandardMaterial({
      map: tex.tps ? tex.tps.map : null,
      bumpMap: tex.tps ? tex.tps.bumpMap : null,
      bumpScale: 0.075,
      roughnessMap: tex.tps ? tex.tps.roughnessMap : null,
      color: 0xffffff,
      roughness: 0.62,
      metalness: 0.22,
      side: THREE.DoubleSide,
      envMapIntensity: 1.05,
    }),
    tpsFlat: new THREE.MeshStandardMaterial({
      color: 0x1b1f27,
      roughness: 0.66,
      metalness: 0.22,
      side: THREE.DoubleSide,
    }),
    hlsWhite: new THREE.MeshStandardMaterial({
      color: 0xedf2f7,
      roughness: 0.34,
      metalness: 0.08,
      side: THREE.DoubleSide,
      envMapIntensity: 0.95,
    }),
    solar: new THREE.MeshStandardMaterial({
      map: tex.solar,
      roughness: 0.18,
      metalness: 0.58,
      emissive: new THREE.Color(0x0b224a),
      emissiveIntensity: 0.42,
      side: THREE.DoubleSide,
      envMapIntensity: 1.25,
    }),
    radiator: new THREE.MeshStandardMaterial({
      map: tex.radiator,
      roughness: 0.46,
      metalness: 0.18,
      side: THREE.DoubleSide,
    }),
    mliGold: new THREE.MeshStandardMaterial({
      map: tex.mliGold,
      bumpMap: tex.mliGold,
      bumpScale: 0.05,
      roughness: 0.28,
      metalness: 0.92,
      side: THREE.DoubleSide,
      envMapIntensity: 1.3,
    }),
    mliSilver: new THREE.MeshStandardMaterial({
      map: tex.mliSilver,
      bumpMap: tex.mliSilver,
      bumpScale: 0.035,
      roughness: 0.22,
      metalness: 0.94,
      side: THREE.DoubleSide,
      envMapIntensity: 1.35,
    }),
    raptorBell: new THREE.MeshStandardMaterial({
      color: 0x454b54,
      roughness: 0.32,
      metalness: 0.94,
      side: THREE.DoubleSide,
      envMapIntensity: 1.2,
    }),
    raptorBronze: new THREE.MeshStandardMaterial({
      color: 0x7c6a55,
      roughness: 0.38,
      metalness: 0.88,
      side: THREE.DoubleSide,
    }),
    raptorCavity: new THREE.MeshStandardMaterial({
      color: 0x14171c,
      roughness: 0.85,
      metalness: 0.3,
      side: THREE.DoubleSide,
    }),
    cabinGlass: new THREE.MeshPhysicalMaterial({
      color: 0x0a1628,
      emissive: new THREE.Color(0xffe0a8),
      emissiveIntensity: 0.42,
      roughness: 0.06,
      metalness: 0.85,
      clearcoat: 1.0,
      side: THREE.DoubleSide,
    }),
    loxBand: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: new THREE.Color(0x0c4a6e),
      emissiveIntensity: 0.55,
      roughness: 0.32,
      metalness: 0.42,
      side: THREE.DoubleSide,
    }),
    ch4Band: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: new THREE.Color(0x78350f),
      emissiveIntensity: 0.55,
      roughness: 0.32,
      metalness: 0.42,
      side: THREE.DoubleSide,
    }),
    methBand: new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: new THREE.Color(0x581c87),
      emissiveIntensity: 0.52,
      roughness: 0.32,
      metalness: 0.42,
      side: THREE.DoubleSide,
    }),
    reserveBand: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: new THREE.Color(0x064e3b),
      emissiveIntensity: 0.65,
      roughness: 0.32,
      metalness: 0.38,
      side: THREE.DoubleSide,
    }),
    copvWrap: new THREE.MeshStandardMaterial({
      color: 0x3a3632,
      roughness: 0.44,
      metalness: 0.35,
    }),
    loxLiquid: new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: new THREE.Color(0x0284c7),
      emissiveIntensity: 0.58,
      roughness: 0.14,
      metalness: 0.06,
      transparent: true,
      opacity: 0.72,
    }),
    ch4Liquid: new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      emissive: new THREE.Color(0xb45309),
      emissiveIntensity: 0.54,
      roughness: 0.14,
      metalness: 0.06,
      transparent: true,
      opacity: 0.72,
    }),
    bulkheadDome: new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      emissive: new THREE.Color(0x64748b),
      emissiveIntensity: 0.35,
      roughness: 0.24,
      metalness: 0.88,
      side: THREE.DoubleSide,
    }),
    bulkheadGlow: new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.9,
    }),
    truss: new THREE.MeshStandardMaterial({
      color: 0x8b98a8,
      roughness: 0.38,
      metalness: 0.82,
      side: THREE.DoubleSide,
    }),
    whitePaint: new THREE.MeshStandardMaterial({
      color: 0xe8eef5,
      roughness: 0.42,
      metalness: 0.14,
      side: THREE.DoubleSide,
    }),
    glowCyan: createGlowTexture('rgba(186,230,253,1)', 'rgba(56,189,248,0.45)'),
    glowAmber: createGlowTexture('rgba(254,243,199,1)', 'rgba(245,158,11,0.45)'),
    glowViolet: createGlowTexture('rgba(237,233,254,1)', 'rgba(167,139,250,0.45)'),
    glowMethane: createGlowTexture('rgba(255,255,255,1)', 'rgba(72,188,255,0.74)', 'rgba(139,92,246,0)'),
    glowSun: createGlowTexture('rgba(255,253,240,1)', 'rgba(255,220,160,0.35)'),
  };
}

// Helper: authentic Starship tangent-ogive radius profile (t in [0..1])
function ogiveRadius(r, t) {
  return r * Math.pow(Math.max(0, Math.cos(t * Math.PI * 0.5)), 0.70);
}

// Smooth Starship ogive nosecone LatheGeometry (supports partial phi half-shell for seamless TPS tiling!)
function createOgiveGeometry(r, h, segs = 36, phiStart = 0, phiLength = Math.PI * 2, tStart = 0, tEnd = 1) {
  const pts = [];
  const steps = 22;
  for (let i = 0; i <= steps; i++) {
    const t = tStart + (tEnd - tStart) * (i / steps);
    const y = t * h;
    const rad = Math.max(0.004, ogiveRadius(r, t));
    pts.push(new THREE.Vector2(rad, y));
  }
  return new THREE.LatheGeometry(pts, segs, phiStart, phiLength);
}

// Proposed Starship V4 Raptor 3/V4 Engine Cluster:
//   - Earth Starship V4: 9 engines total (6 outer Raptor Vacuum + 3 inner Sea-Level Raptors)
//   - V4 Depots & Lunar-Only Shuttles: 6 outer Raptor Vacuum engines only (zero sea-level engines)
function createRaptorCluster(mats, radius, { includeSL = false, detail = 'hero' } = {}) {
  const g = new THREE.Group();
  const vacCount = 6;

  // Recessed dark thrust-puck thermal dome inside aft skirt
  const puck = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.94, radius * 0.94, 0.08, detail === 'hero' ? 28 : 14),
    mats.raptorCavity
  );
  puck.position.y = 0.05;
  g.add(puck);

  // Outer 6 Raptor Vacuum (expansion ratio ~90) regeneratively cooled bells
  const bellPts = [
    new THREE.Vector2(radius * 0.085, 0.04),
    new THREE.Vector2(radius * 0.115, -radius * 0.14),
    new THREE.Vector2(radius * 0.195, -radius * 0.44),
    new THREE.Vector2(radius * 0.242, -radius * 0.72),
    new THREE.Vector2(radius * 0.254, -radius * 0.88),
  ];
  const vacGeo = new THREE.LatheGeometry(bellPts, detail === 'hero' ? 20 : 10);
  const ringRadii = detail === 'hero'
    ? [[radius * 0.175, -radius * 0.36], [radius * 0.228, -radius * 0.62], [radius * 0.256, -radius * 0.86]]
    : [];

  for (let i = 0; i < vacCount; i++) {
    const a = (i / vacCount) * Math.PI * 2;
    const bx = Math.cos(a) * radius * 0.59;
    const bz = Math.sin(a) * radius * 0.59;
    const bell = new THREE.Mesh(vacGeo, mats.raptorBell);
    bell.position.set(bx, 0, bz);
    g.add(bell);

    if (detail === 'hero') {
      // Brazed regeneratively-cooled circumferential stiffening bands
      ringRadii.forEach(([rr, ry]) => {
        const hoop = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.011, 6, 18), mats.raptorBronze);
        hoop.rotation.x = Math.PI / 2;
        hoop.position.set(bx, ry, bz);
        g.add(hoop);
      });
      // Dark bell throat plug
      const plug = new THREE.Mesh(new THREE.CircleGeometry(radius * 0.23, 14), mats.raptorCavity);
      plug.rotation.x = Math.PI / 2;
      plug.position.set(bx, -radius * 0.55, bz);
      g.add(plug);
    }
  }

  // Inner 3 gimbaled Sea-Level Raptor 3 engines (nested cleanly at +30° angular offset)
  if (includeSL) {
    const slPts = [
      new THREE.Vector2(radius * 0.055, 0.04),
      new THREE.Vector2(radius * 0.078, -radius * 0.14),
      new THREE.Vector2(radius * 0.115, -radius * 0.38),
      new THREE.Vector2(radius * 0.125, -radius * 0.52),
    ];
    const slGeo = new THREE.LatheGeometry(slPts, detail === 'hero' ? 16 : 8);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const sx = Math.cos(a) * radius * 0.205;
      const sz = Math.sin(a) * radius * 0.205;
      const bell = new THREE.Mesh(slGeo, mats.raptorBronze);
      bell.position.set(sx, 0, sz);
      g.add(bell);
    }
  }
  return g;
}

// Standardized open cryogenic Quick-Disconnect (QD) docking ring (12-petal adapter + dual fluid couplers)
function createDockingCollar(mats, outerR = 0.48, detail = 'hero') {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(outerR * 0.88, outerR * 1.06, 0.36, 24), mats.steelDark);
  base.position.y = 0.18;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(outerR * 0.82, outerR * 0.86, 0.18, 24), mats.steelChrome);
  collar.position.y = 0.44;
  const seal = new THREE.Mesh(new THREE.TorusGeometry(outerR * 0.84, 0.042, 10, 28), mats.reserveBand);
  seal.rotation.x = Math.PI / 2;
  seal.position.y = 0.54;
  g.add(base, collar, seal);

  if (detail === 'hero') {
    // 3 alignment guide petals (120° apart)
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const petal = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.04), mats.steelChrome);
      petal.position.set(Math.cos(a) * outerR * 0.68, 0.58, Math.sin(a) * outerR * 0.68);
      petal.rotation.y = -a + Math.PI / 2;
      petal.rotation.x = -0.35;
      g.add(petal);
    }
    // Concentric LOX (cyan) & liquid methane (amber) quick-disconnect couplers inside port face
    const loxPort = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 12), mats.loxBand);
    loxPort.position.set(-outerR * 0.32, 0.52, 0);
    const ch4Port = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 12), mats.ch4Band);
    ch4Port.position.set(outerR * 0.32, 0.52, 0);
    const hatch = new THREE.Mesh(new THREE.CylinderGeometry(outerR * 0.22, outerR * 0.22, 0.06, 16), mats.raptorCavity);
    hatch.position.y = 0.52;
    g.add(loxPort, ch4Port, hatch);
  }
  return g;
}

// Shared underexpanded Raptor Vacuum methalox plume LatheGeometries (tip -> nozzle for outward FrontSide normals)
let sharedPlumeGeos = null;
function getSharedPlumeGeometries() {
  if (sharedPlumeGeos) return sharedPlumeGeos;
  const outerPts = [];
  const outerLen = 28.0;
  for (let i = 20; i >= 0; i--) {
    const a = i / 20;
    const rad = Math.max(0.04, (0.86 * (1 - a) + 2.38 * Math.sin(Math.pow(a, 0.56) * Math.PI)) * Math.pow(1 - a, 0.44));
    outerPts.push(new THREE.Vector2(rad, -a * outerLen));
  }
  const innerPts = [];
  const innerLen = 17.5;
  for (let i = 18; i >= 0; i--) {
    const a = i / 18;
    const rad = Math.max(0.03, (0.68 * (1 - a) + 1.05 * Math.sin(Math.pow(a, 0.50) * Math.PI)) * Math.pow(1 - a, 0.58));
    innerPts.push(new THREE.Vector2(rad, -a * innerLen));
  }
  sharedPlumeGeos = {
    outer: new THREE.LatheGeometry(outerPts, 18),
    inner: new THREE.LatheGeometry(innerPts, 16),
  };
  return sharedPlumeGeos;
}

const noopRaycast = () => {};

// Reusable proposed Starship V4 vehicle builder (~70 m × 9 m, 7.78:1 fineness ratio, 9 engines = 6 RVac + 3 SL!)
// Scale 1:5 hero units: r = 0.9 (dia 1.8 = 9.0 m), bodyH = 10.6 (53 m), noseH = 3.4 (17 m) -> 14.0 units = 70.0 m
// Roles: 'tanker' | 'aerocapture' | 'crew' | 'lunar_shuttle'
export function createStarshipVehicle(mats, {
  role = 'tanker',
  scale = 1.0,
  legsDeployed = false,
  detail = 'hero',
  hasPlume = false,
  plumeSeed = 0.0,
  plumeLength = 1.0,
} = {}) {
  const g = new THREE.Group();
  const r = 0.9;
  const bodyH = role === 'aerocapture' ? 11.4 : 10.6;
  const noseH = 3.4;
  const isHero = detail === 'hero';
  const segs = isHero ? 40 : 18;
  const isLunar = role === 'lunar_shuttle';
  const hasTPS = !isLunar;

  // Main cylindrical 304L stainless steel barrel
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(r, r, bodyH, segs),
    mats.steel
  );
  body.position.y = bodyH / 2;
  body.castShadow = isHero;
  body.receiveShadow = isHero;
  g.add(body);

  // Smooth tangent-ogive nosecone (304L stainless or crisp thermal-white HLS upper fairing for lunar shuttle!)
  const nose = new THREE.Mesh(
    createOgiveGeometry(r, noseH, segs),
    isLunar ? mats.hlsWhite : mats.steel
  );
  nose.position.y = bodyH;
  nose.castShadow = isHero;
  g.add(nose);

  // Lunar-Only Shuttle (HLS-derived V4): gleaming white thermal upper payload/habitat barrel + solar belt + 18 mid-thrusters!
  if (isLunar) {
    const upperWhiteH = 3.55;
    const upperWhite = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 1.005, r * 1.005, upperWhiteH, segs),
      mats.hlsWhite
    );
    upperWhite.position.y = bodyH - upperWhiteH / 2;
    upperWhite.castShadow = isHero;
    g.add(upperWhite);

    // Flush cylindrical photovoltaic solar-array belt wrapped beneath nosecone (authentic HLS signature!)
    const solarBand = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 1.012, r * 1.012, 0.92, segs, 1, true),
      mats.solar
    );
    solarBand.position.y = bodyH - 0.55;
    g.add(solarBand);

    // Expanded cyan LOX export stripe on lower tank section
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 1.008, r * 1.008, 0.58, segs),
      mats.loxBand
    );
    band.position.y = bodyH * 0.34;
    g.add(band);

    // Subtle bulkhead transition ring
    const trimRing = new THREE.Mesh(new THREE.TorusGeometry(r * 1.009, 0.022, 6, segs), mats.steelDark);
    trimRing.rotation.x = Math.PI / 2;
    trimRing.position.y = bodyH - upperWhiteH;
    g.add(trimRing);

    // High-mounted lunar landing thruster ring (18 recessed nozzles in 6 triple-pod fairings to cut plume ejecta!)
    const podCount = isHero ? 6 : 6;
    for (let i = 0; i < podCount; i++) {
      const a = (i / podCount) * Math.PI * 2;
      const fairing = new THREE.Group();
      fairing.rotation.y = a;
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.62, 0.16), mats.steelDark);
      housing.position.set(0, bodyH - upperWhiteH + 0.58, r + 0.03);
      fairing.add(housing);
      if (isHero) {
        [-0.12, 0, 0.12].forEach((nx) => {
          const noz = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.052, 0.24, 8), mats.raptorBronze);
          noz.position.set(nx, bodyH - upperWhiteH + 0.30, r + 0.09);
          noz.rotation.x = -0.28; // angled cleanly outward to clear lower tanks!
          fairing.add(noz);
        });
      }
      g.add(fairing);
    }

    // Recessed dual-door cargo elevator hatch on upper white payload section + forward observation strip
    if (isHero) {
      const bayFrame = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.55, 0.07), mats.steelDark);
      bayFrame.position.set(0, bodyH - 2.05, r - 0.01);
      const baySeam = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.5, 0.09), mats.raptorCavity);
      baySeam.position.set(0, bodyH - 2.05, r - 0.005);
      const gantryTop = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.1, 0.14), mats.steelChrome);
      gantryTop.position.set(0, bodyH - 1.25, r + 0.02);
      const winBand = new THREE.Mesh(
        new THREE.CylinderGeometry(ogiveRadius(r, 0.28) * 1.01, ogiveRadius(r, 0.18) * 1.01, 0.34, 20, 1, true, -0.65, 1.3),
        mats.cabinGlass
      );
      winBand.position.y = bodyH + noseH * 0.23;
      g.add(bayFrame, baySeam, gantryTop, winBand);
    }

  // ---- LUNAR-ONLY SHUTTLE CLEAN OGIVE APEX (all orbital mating uses side-by-side flank quick-disconnects) ----
  }

  // Earth-returning role markings (clean seamless tangent-ogive nose tip — no nosecone cap/docking hat)
  if (role === 'aerocapture' || role === 'tanker') {
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 1.007, r * 1.007, role === 'aerocapture' ? 1.05 : 0.45, segs, 1, true, Math.PI * 0.5, Math.PI),
      role === 'aerocapture' ? mats.ch4Band : mats.methBand
    );
    band.position.y = bodyH * 0.66;
    g.add(band);
  }

  if (role === 'crew') {
    // Iconic curved multi-pane panoramic crew windows on leeward (-Z) stainless steel nosecone!
    const winY = bodyH + noseH * 0.26;
    const winRTop = ogiveRadius(r, 0.36) * 1.012;
    const winRBot = ogiveRadius(r, 0.17) * 1.012;
    const win = new THREE.Mesh(
      new THREE.CylinderGeometry(winRTop, winRBot, 0.64, 24, 1, true, Math.PI - 0.72, 1.44),
      mats.cabinGlass
    );
    win.position.y = winY;
    g.add(win);

    if (isHero) {
      // Vertical steel window mullions framing panes + secondary lower cabin deck windows
      for (let m = -3; m <= 3; m++) {
        const ang = Math.PI + m * 0.22;
        const mul = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.66, 0.05), mats.steelChrome);
        const mr = (winRTop + winRBot) * 0.5;
        mul.position.set(Math.sin(ang) * mr, winY, Math.cos(ang) * mr);
        mul.rotation.y = ang;
        mul.rotation.x = -0.18;
        g.add(mul);
      }
      // Subtle forward cargo bay door / lunar elevator seam on leeward barrel
      const hatch = new THREE.Mesh(new THREE.BoxGeometry(0.66, 1.35, 0.04), mats.steelDark);
      hatch.position.set(0, bodyH - 1.35, -r - 0.005);
      const emeraldBand = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 1.007, r * 1.007, 0.24, segs, 1, true, Math.PI * 0.5, Math.PI),
        mats.reserveBand
      );
      emeraldBand.position.y = bodyH - 2.35;
      g.add(hatch, emeraldBand);
    }
  }

  // ---- FULL INTERLOCKING HEXAGONAL HEAT SHIELD (+Z windward hemisphere ALL THE WAY TO NOSE TIP!) ----
  if (hasTPS) {
    const tpsBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 1.013, r * 1.013, bodyH, segs, 1, true, -Math.PI * 0.5, Math.PI),
      isHero ? mats.tpsBlack : mats.tpsFlat
    );
    tpsBarrel.position.y = bodyH / 2;
    g.add(tpsBarrel);

    // Seamless curved ogive heat-shield half-shell continuing straight up to the nosecone apex!
    const tpsNose = new THREE.Mesh(
      createOgiveGeometry(r * 1.013, noseH, segs, -Math.PI * 0.5, Math.PI, 0, 0.99),
      isHero ? mats.tpsBlack : mats.tpsFlat
    );
    tpsNose.position.y = bodyH;
    g.add(tpsNose);

    if (isHero) {
      // Crisp tile-boundary thermal edge sealing strips running up ±X sides
      [-1, 1].forEach((side) => {
        const edge = new THREE.Mesh(new THREE.BoxGeometry(0.032, bodyH, 0.055), mats.steelDark);
        edge.position.set(side * r * 1.005, bodyH / 2, 0);
        g.add(edge);
      });

      // Full-length leeward (-Z) stainless propellant & avionics raceway spine
      const spine = new THREE.Mesh(new THREE.BoxGeometry(0.18, bodyH * 0.88, 0.09), mats.steelChrome);
      spine.position.set(0, bodyH * 0.48, -r - 0.03);
      g.add(spine);

      // Twin Mechazilla chopstick catch pins / load-bearing aero fairings beneath nose hinge line
      [-1, 1].forEach((side) => {
        const pinFairing = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.34, 4, 8), mats.steelDark);
        pinFairing.position.set(side * (r + 0.06), bodyH - 0.42, -0.22);
        const pinStub = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.24, 8), mats.steelChrome);
        pinStub.rotation.z = Math.PI / 2;
        pinStub.position.set(side * (r + 0.14), bodyH - 0.36, -0.22);
        g.add(pinFairing, pinStub);
      });

      // Quick-disconnect ship-to-ship orbital refueling panel (lower leeward barrel)
      const qdPanel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.06), mats.steelDark);
      qdPanel.position.set(0.32, bodyH * 0.22, -r * 0.94);
      qdPanel.rotation.y = -0.34;
      const qdDotL = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.07, 8), mats.loxBand);
      qdDotL.rotation.x = Math.PI / 2;
      qdDotL.position.set(0.24, bodyH * 0.22, -r * 0.96);
      const qdDotC = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.07, 8), mats.ch4Band);
      qdDotC.rotation.x = Math.PI / 2;
      qdDotC.position.set(0.40, bodyH * 0.22, -r * 0.92);
      g.add(qdPanel, qdDotL, qdDotC);

      // Common bulkhead & forward dome external ring stiffener bands (leeward side)
      [bodyH * 0.44, bodyH * 0.78].forEach((ry) => {
        const weld = new THREE.Mesh(new THREE.TorusGeometry(r * 1.006, 0.015, 6, segs), mats.steelDark);
        weld.rotation.x = Math.PI / 2;
        weld.position.y = ry;
        g.add(weld);
      });

      // Cold/hot-gas RCS thruster vent pods near nose tip
      [-1, 1].forEach((side) => {
        const rcs = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 0.08), mats.steelDark);
        rcs.position.set(side * ogiveRadius(r, 0.72), bodyH + noseH * 0.72, -0.06);
        g.add(rcs);
      });
    }

    // ---- SCULPTED BEVELED AFT FLAPS (two-tone: black tiled windward + stainless leeward + aero hinge shroud!) ----
    const aftShape = new THREE.Shape();
    aftShape.moveTo(0, 0);
    aftShape.lineTo(1.26, 0.22);
    aftShape.lineTo(1.18, 0.75);
    aftShape.lineTo(0.84, 2.75);
    aftShape.lineTo(0, 3.35);
    aftShape.closePath();
    const aftGeo = new THREE.ExtrudeGeometry(aftShape, {
      depth: 0.06,
      bevelEnabled: isHero,
      bevelThickness: 0.032,
      bevelSize: 0.025,
      bevelSegments: 2,
    });
    const aftSteelGeo = new THREE.ExtrudeGeometry(aftShape, {
      depth: 0.03,
      bevelEnabled: false,
    });
    [-1, 1].forEach((side) => {
      const fGrp = new THREE.Group();
      const windFace = new THREE.Mesh(aftGeo, mats.tpsFlat);
      windFace.position.z = -0.01;
      windFace.castShadow = isHero;
      fGrp.add(windFace);
      if (isHero) {
        const leeFace = new THREE.Mesh(aftSteelGeo, mats.steel);
        leeFace.position.z = -0.048;
        fGrp.add(leeFace);
        // Sculpted cylindrical aero hinge fairing hugging fuselage
        const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 3.45, 10), mats.tpsFlat);
        hinge.position.set(0.02, 1.68, 0.0);
        fGrp.add(hinge);
        // 3 mechanical actuator collars
        [0.45, 1.65, 2.85].forEach((hy) => {
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.14, 10), mats.steelDark);
          col.position.set(0.02, hy, -0.02);
          fGrp.add(col);
        });
      }
      if (side < 0) fGrp.scale.x = -1;
      fGrp.position.set(side * (r * 0.94), 0.14, -0.04);
      g.add(fGrp);
    });

    // ---- STARSHIP V4 LEEWARD-SHIFTED, THINNER FORWARD FLAPS (Block 2/3/4 authentic placement!) ----
    const fwdShape = new THREE.Shape();
    fwdShape.moveTo(0, 0);
    fwdShape.lineTo(0.68, 0.18);
    fwdShape.lineTo(0.42, 1.48);
    fwdShape.lineTo(0, 1.85);
    fwdShape.closePath();
    const fwdGeo = new THREE.ExtrudeGeometry(fwdShape, {
      depth: 0.042,
      bevelEnabled: isHero,
      bevelThickness: 0.022,
      bevelSize: 0.018,
      bevelSegments: 2,
    });
    [-1, 1].forEach((side) => {
      const ff = new THREE.Group();
      const blade = new THREE.Mesh(fwdGeo, mats.tpsFlat);
      blade.castShadow = isHero;
      ff.add(blade);
      if (isHero) {
        const lee = new THREE.Mesh(new THREE.ExtrudeGeometry(fwdShape, { depth: 0.02, bevelEnabled: false }), mats.steel);
        lee.position.z = -0.028;
        ff.add(lee);
        // Aerodynamic hinge fairing along ogive taper
        const fHinge = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.088, 1.92, 8), mats.steelDark);
        fHinge.position.set(0.0, 0.92, 0.01);
        ff.add(fHinge);
      }
      if (side < 0) ff.scale.x = -1;
      // Shifted distinctly toward the leeward (-Z) stainless back & angled slightly leeward (V4 authentic!)
      ff.position.set(side * (r * 0.68), bodyH + 0.58, -r * 0.34);
      ff.rotation.y = side * 0.42;
      ff.rotation.z = side * 0.24;
      g.add(ff);
    });
  }

  // ---- HEAVY-DUTY TELESCOPING 4-LEG LUNAR LANDING GEAR ----
  if (legsDeployed) {
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const legGroup = new THREE.Group();
      legGroup.rotation.y = a;

      // Flared upper leg fairing housing bolted to aft skirt
      if (isHero) {
        const housing = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 1.85, 0.34),
          isLunar ? mats.hlsWhite : mats.steelDark
        );
        housing.position.set(r + 0.05, 1.35, 0);
        housing.castShadow = true;
        legGroup.add(housing);
      }
      // Dual A-frame telescoping upper struts + gold thermal shock-absorber sleeve
      const upperStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.058, 1.45, 10), mats.steelDark);
      upperStrut.position.set(r + 0.36, 0.68, 0);
      upperStrut.rotation.z = 0.44;
      upperStrut.castShadow = true;
      const shockSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.48, 10), mats.mliGold);
      shockSleeve.position.set(r + 0.56, 0.22, 0);
      shockSleeve.rotation.z = 0.44;
      const lowerPiston = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 1.15, 10), mats.steelChrome);
      lowerPiston.position.set(r + 0.78, -0.26, 0);
      lowerPiston.rotation.z = 0.44;
      // Twin lateral drag braces
      [-0.14, 0.14].forEach((bz) => {
        const brace = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.38, 6), mats.truss);
        brace.position.set(r + 0.38, -0.04, bz);
        brace.rotation.z = -0.78;
        brace.rotation.y = bz * 0.8;
        legGroup.add(brace);
      });
      // Wide articulated crush-core circular footpad
      const ankle = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), mats.steelDark);
      ankle.position.set(r + 1.0, -0.72, 0);
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.46, 0.12, 16), mats.steelDark);
      pad.position.set(r + 1.0, -0.82, 0);
      pad.castShadow = true;
      pad.receiveShadow = true;
      legGroup.add(upperStrut, shockSleeve, lowerPiston, ankle, pad);
      g.add(legGroup);
    }
  }

  // ---- AFT ENGINE SKIRT RIM + V4 RAPTOR 3/V4 CLUSTER (6 RVac + 3 SL for Earth ships; 6 RVac for lunar shuttle) ----
  const skirtLip = new THREE.Mesh(new THREE.TorusGeometry(r * 1.005, 0.028, 8, segs), mats.steelDark);
  skirtLip.rotation.x = Math.PI / 2;
  skirtLip.position.y = 0.02;
  g.add(skirtLip);

  const raptors = createRaptorCluster(mats, r, { includeSL: hasTPS, detail });
  raptors.position.y = 0.16;
  g.add(raptors);

  // Optional aerocapture plasma bow-shock shell
  let plasmaMat = null;
  if (role === 'aerocapture') {
    plasmaMat = createPlasmaMaterial();
    const shock = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 1.48, r * 1.56, bodyH + noseH * 0.82, 22, 1, true, -Math.PI * 0.45, Math.PI * 0.9),
      plasmaMat
    );
    shock.position.y = (bodyH + noseH * 0.4) / 2;
    g.add(shock);
  }

  // Optional volumetric Raptor methalox thruster plume (used on in-flight trajectory Starships)
  let plume = null;
  if (hasPlume) {
    const geos = getSharedPlumeGeometries();
    const plumeGroup = new THREE.Group();
    plumeGroup.position.y = -0.52;
    plumeGroup.scale.set(1, plumeLength, 1);

    const outerMat = createMethanePlumeMaterial({ isCore: false, seed: plumeSeed });
    const innerMat = createMethanePlumeMaterial({ isCore: true, seed: plumeSeed + 1.7 });

    const outerMesh = new THREE.Mesh(geos.outer, outerMat);
    outerMesh.renderOrder = 2;
    outerMesh.raycast = noopRaycast;
    outerMesh.userData.isPlume = true;

    const innerMesh = new THREE.Mesh(geos.inner, innerMat);
    innerMesh.renderOrder = 3;
    innerMesh.raycast = noopRaycast;
    innerMesh.userData.isPlume = true;

    plumeGroup.add(outerMesh, innerMesh);
    g.add(plumeGroup);

    // Incandescent blue-white nozzle-exit sprite so ship positions stay unmistakable from every angle
    const spriteMat = new THREE.SpriteMaterial({
      map: mats.glowMethane,
      color: 0xe0f2fe,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      toneMapped: false,
    });
    const nozzleSprite = new THREE.Sprite(spriteMat);
    nozzleSprite.position.y = -0.95;
    const baseSpriteScale = 6.4;
    nozzleSprite.scale.setScalar(baseSpriteScale);
    nozzleSprite.renderOrder = 4;
    nozzleSprite.raycast = noopRaycast;
    nozzleSprite.userData.isPlume = true;
    g.add(nozzleSprite);

    plume = {
      group: plumeGroup,
      outerMat,
      innerMat,
      sprite: nozzleSprite,
      baseLength: plumeLength,
      baseSpriteScale,
      seed: plumeSeed,
    };
  }

  g.scale.setScalar(scale);
  g.userData.plasmaMat = plasmaMat;
  g.userData.plume = plume;
  return g;
}

// Reusable aerospace modular cargo cassette / pallet (standardized Phase 4 intermodal unit)
function createCargoCassette(mats, w, h, d, skinIndex = 0, isHero = true) {
  const cg = new THREE.Group();
  const skins = [mats.hlsWhite, mats.mliSilver, mats.mliGold, mats.whitePaint];
  const bodyMat = skins[skinIndex % skins.length];
  const core = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bodyMat);
  core.castShadow = isHero;
  core.receiveShadow = isHero;
  cg.add(core);

  // Structural twist-lock end collars + vivid emerald intermodal stripe
  const stripe = new THREE.Mesh(
    new THREE.BoxGeometry(w * 1.03, h * 0.14, d * 1.03),
    skinIndex % 3 === 2 ? mats.ch4Band : mats.reserveBand
  );
  cg.add(stripe);

  if (isHero) {
    [-0.44, 0.44].forEach((frac) => {
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(w * 1.05, h * 0.10, d * 1.05),
        mats.steelDark
      );
      frame.position.y = frac * h;
      cg.add(frame);
    });
    const rib = new THREE.Mesh(new THREE.BoxGeometry(w * 0.10, h * 0.96, d * 1.04), mats.truss);
    cg.add(rib);
  }
  return cg;
}

// Shared 6-engine Raptor Vacuum aft ring + optional constant-size volumetric plume rig for Phase 4 freighters
function attachSixRaptorVacAndPlume(g, mats, r, isHero, hasPlume, plumeSeed, plumeLength, spriteScale = 7.0) {
  const segs = isHero ? 16 : 8;
  const cavity = new THREE.Mesh(new THREE.CircleGeometry(r * 0.95, isHero ? 28 : 14), mats.raptorCavity);
  cavity.rotation.x = Math.PI / 2;
  cavity.position.y = 0.04;
  g.add(cavity);

  const bellGeo = new THREE.CylinderGeometry(0.11, 0.285, 0.62, segs, 1, true);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const bell = new THREE.Mesh(bellGeo, mats.raptorBell);
    bell.position.set(Math.cos(a) * r * 0.56, -0.26, Math.sin(a) * r * 0.56);
    g.add(bell);
    if (isHero) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.022, 6, 14), mats.raptorBronze);
      band.rotation.x = Math.PI / 2;
      band.position.set(bell.position.x, -0.32, bell.position.z);
      g.add(band);
    }
  }

  let plume = null;
  if (hasPlume) {
    const geos = getSharedPlumeGeometries();
    const plumeGroup = new THREE.Group();
    plumeGroup.position.y = -0.56;
    plumeGroup.scale.set(1, plumeLength, 1);

    const outerMat = createMethanePlumeMaterial({ isCore: false, seed: plumeSeed });
    const innerMat = createMethanePlumeMaterial({ isCore: true, seed: plumeSeed + 1.7 });

    const outerMesh = new THREE.Mesh(geos.outer, outerMat);
    outerMesh.renderOrder = 2;
    outerMesh.raycast = noopRaycast;
    outerMesh.userData.isPlume = true;

    const innerMesh = new THREE.Mesh(geos.inner, innerMat);
    innerMesh.renderOrder = 3;
    innerMesh.raycast = noopRaycast;
    innerMesh.userData.isPlume = true;

    plumeGroup.add(outerMesh, innerMesh);
    g.add(plumeGroup);

    const spriteMat = new THREE.SpriteMaterial({
      map: mats.glowMethane,
      color: 0xe0f2fe,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      toneMapped: false,
    });
    const nozzleSprite = new THREE.Sprite(spriteMat);
    nozzleSprite.position.y = -0.98;
    nozzleSprite.scale.setScalar(spriteScale);
    nozzleSprite.renderOrder = 4;
    nozzleSprite.raycast = noopRaycast;
    nozzleSprite.userData.isPlume = true;
    g.add(nozzleSprite);

    plume = {
      group: plumeGroup,
      outerMat,
      innerMat,
      sprite: nozzleSprite,
      baseLength: plumeLength,
      baseSpriteScale: spriteScale,
      seed: plumeSeed,
    };
  }
  return plume;
}

// Phase 4 Variant A: LEO <-> EML1 All-Propulsive Open-Spine Heavy Freight Tug (1,200 t = 6 × 200 t pallet batch, ~145 t dry)
// Tile-less, flap-less, fairing-less 2,300 t V4 tank core + skeletal forward truss spine clamped with modular cassettes.
export function createBatchFreightTug(mats, {
  loaded = true,
  scale = 1.0,
  detail = 'hero',
  hasPlume = false,
  plumeSeed = 0.0,
  plumeLength = 1.32,
} = {}) {
  const g = new THREE.Group();
  const isHero = detail === 'hero';
  const segs = isHero ? 36 : 16;
  const r = 0.92;
  const tankH = 7.6;

  // Aft 2,300 t normal-boiling-point stainless tank core (no heat shield or aero flaps)
  const core = new THREE.Mesh(new THREE.CylinderGeometry(r, r, tankH, segs), mats.steel);
  core.position.y = tankH * 0.5;
  core.castShadow = isHero;
  core.receiveShadow = isHero;
  g.add(core);

  // Silver MLI thermal collar + LOX/CH4 indicator bands + clean low-profile forward bulkhead dome (no hat)
  const mliWrap = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.022, r * 1.022, tankH * 0.42, segs, 1, true), mats.mliSilver);
  mliWrap.position.y = tankH * 0.52;
  g.add(mliWrap);

  const loxBand = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.03, r * 1.03, 0.28, segs), mats.loxBand);
  loxBand.position.y = 1.45;
  const ch4Band = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.03, r * 1.03, 0.28, segs), mats.ch4Band);
  ch4Band.position.y = 5.95;
  const aftRing = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.04, r * 1.04, 0.46, segs), mats.steelDark);
  aftRing.position.y = 0.23;
  const fwdDome = new THREE.Mesh(
    new THREE.SphereGeometry(r * 0.98, segs, 12, 0, Math.PI * 2, 0, Math.PI * 0.42),
    mats.steelChrome
  );
  fwdDome.scale.y = 0.45;
  fwdDome.position.y = tankH;
  g.add(loxBand, ch4Band, aftRing, fwdDome);

  // Compact twin fold-out solar/radiator paddles mounted cleanly aft on ±X flanks
  [-1, 1].forEach((sx) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 0.08), mats.truss);
    arm.position.set(sx * (r + 0.2), 6.75, 0);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(isHero ? 1.85 : 1.5, 0.04, 0.72), mats.solar);
    panel.position.set(sx * (r + (isHero ? 1.32 : 1.12)), 6.75, 0);
    g.add(arm, panel);
  });

  // Forward square open spaceframe cargo spine (y = 7.6 .. 15.1) — holds 6 × 200 t modular pallet stations
  const spineStart = tankH;
  const spineLen = 7.5;
  const spHalf = 0.44;
  const railGeo = new THREE.CylinderGeometry(isHero ? 0.055 : 0.08, isHero ? 0.055 : 0.08, spineLen, 6);
  for (const cx of [-spHalf, spHalf]) {
    for (const cz of [-spHalf, spHalf]) {
      const rail = new THREE.Mesh(railGeo, mats.steelChrome);
      rail.position.set(cx, spineStart + spineLen * 0.5, cz);
      g.add(rail);
    }
  }
  const nBays = 3;
  for (let b = 0; b <= nBays; b++) {
    const by = spineStart + (b / nBays) * spineLen;
    const collar = new THREE.Mesh(
      new THREE.BoxGeometry(spHalf * 2.25, 0.14, spHalf * 2.25),
      b === nBays ? mats.steelDark : mats.truss
    );
    collar.position.y = by;
    g.add(collar);
  }
  // Tapered structural struts transferring spine thrust loads into the 9 m tank skirt ring
  for (let i = 0; i < 4; i++) {
    const sx = i < 2 ? -1 : 1;
    const sz = i % 2 === 0 ? -1 : 1;
    const pA = new THREE.Vector3(sx * r * 0.68, tankH - 0.08, sz * r * 0.68);
    const pB = new THREE.Vector3(sx * spHalf, tankH + 0.85, sz * spHalf);
    const dv = new THREE.Vector3().subVectors(pB, pA);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, dv.length(), 6), mats.truss);
    st.position.addVectors(pA, pB).multiplyScalar(0.5);
    st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dv.normalize());
    g.add(st);
  }

  // Standardized batched modular cassettes clamped radially around the 3 axial spine tiers (4 pods × 3 tiers = 1,200 t!)
  for (let tier = 0; tier < nBays; tier++) {
    const ty = spineStart + (tier + 0.5) * (spineLen / nBays);
    for (let side = 0; side < 4; side++) {
      const ang = (side / 4) * Math.PI * 2;
      const sx = Math.cos(ang);
      const sz = Math.sin(ang);
      if (loaded) {
        const pod = createCargoCassette(mats, 0.96, 2.04, 0.96, tier * 2 + side, isHero);
        pod.position.set(sx * (spHalf + 0.56), ty, sz * (spHalf + 0.56));
        g.add(pod);
      } else if (isHero) {
        // Empty exposed twist-lock latch brackets showing open unladen spine on EML1 -> LEO return
        const latch = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.55, 0.42), mats.reserveBand);
        latch.position.set(sx * (spHalf + 0.08), ty, sz * (spHalf + 0.08));
        latch.rotation.y = -ang;
        g.add(latch);
      }
    }
  }

  const plume = attachSixRaptorVacAndPlume(g, mats, r, isHero, hasPlume, plumeSeed, plumeLength, 7.2);
  g.scale.setScalar(scale);
  g.userData.plasmaMat = null;
  g.userData.plume = plume;
  return g;
}

// Phase 4 Variant B: EML1 <-> South Pole Wide-Stance Saddlebag Flatbed Lunar Lander (600 t sortie, ~130 t dry)
// Tile-less, fairing-less 2,300 t V4 core ringed low with 6 × 100 t perimeter cargo cassettes + wide outrigger legs.
export function createSaddlebagLander(mats, {
  loaded = true,
  legsDeployed = true,
  scale = 1.0,
  detail = 'hero',
  hasPlume = false,
  plumeSeed = 0.0,
  plumeLength = 0.92,
} = {}) {
  const g = new THREE.Group();
  const isHero = detail === 'hero';
  const segs = isHero ? 36 : 16;
  const r = 0.94;
  const coreH = 8.4;

  // Lower stainless LOX barrel + upper thermal-white cryogenic methane jacket (no nosecone fairing, no hat)
  const lower = new THREE.Mesh(new THREE.CylinderGeometry(r, r, coreH * 0.56, segs), mats.steel);
  lower.position.y = coreH * 0.28;
  lower.castShadow = isHero;
  lower.receiveShadow = isHero;
  const upper = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.01, r * 1.01, coreH * 0.44, segs), mats.hlsWhite);
  upper.position.y = coreH * 0.78;
  upper.castShadow = isHero;
  upper.receiveShadow = isHero;
  const topDome = new THREE.Mesh(
    new THREE.SphereGeometry(r * 0.99, segs, 12, 0, Math.PI * 2, 0, Math.PI * 0.38),
    mats.steelChrome
  );
  topDome.scale.y = 0.36;
  topDome.position.y = coreH;
  g.add(lower, upper, topDome);

  // Solar power collar + fuel stripe bands
  const solarBelt = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.028, r * 1.028, 1.15, segs, 1, true), mats.solar);
  solarBelt.position.y = 6.75;
  const idBand = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.026, r * 1.026, 0.36, segs), mats.reserveBand);
  idBand.position.y = 5.45;
  const aftRing = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.05, r * 1.05, 0.48, segs), mats.steelDark);
  aftRing.position.y = 0.24;
  g.add(solarBelt, idBand, aftRing);

  // Ring of 12 upper-mounted terminal lunar landing thrusters (avoids deep pad plume excavation at touchdown)
  if (isHero) {
    const thrGeo = new THREE.BoxGeometry(0.18, 0.32, 0.22);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const thr = new THREE.Mesh(thrGeo, mats.steelDark);
      thr.position.set(Math.cos(a) * (r + 0.08), 7.82, Math.sin(a) * (r + 0.08));
      thr.rotation.y = -a + Math.PI / 2;
      thr.rotation.x = 0.22;
      g.add(thr);
    }
  }

  // Wide low-CG hexagonal saddlebag cargo rack surrounding the waist (y = 1.45 .. 4.65)
  const ringR = 2.02;
  [1.45, 4.55].forEach((ry) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(ringR, isHero ? 0.075 : 0.10, 6, 6), mats.truss);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    g.add(ring);
  });

  const upAxis = new THREE.Vector3(0, 1, 0);
  const addStrut = (p1, p2, rad, mat) => {
    const d = new THREE.Vector3().subVectors(p2, p1);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, d.length(), 6), mat);
    m.position.addVectors(p1, p2).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(upAxis, d.normalize());
    m.castShadow = isHero;
    g.add(m);
  };

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    // Radial upper & lower truss booms + vertical outer corner stanchion
    addStrut(new THREE.Vector3(ca * r, 1.45, sa * r), new THREE.Vector3(ca * ringR, 1.45, sa * ringR), 0.065, mats.truss);
    addStrut(new THREE.Vector3(ca * r, 4.55, sa * r), new THREE.Vector3(ca * ringR, 4.55, sa * ringR), 0.065, mats.truss);
    addStrut(new THREE.Vector3(ca * ringR, 1.45, sa * ringR), new THREE.Vector3(ca * ringR, 4.55, sa * ringR), 0.06, mats.steelChrome);
    if (isHero) {
      // Upper diagonal tension brace tying heavy saddlebag ring into upper hull thrust frame
      addStrut(new THREE.Vector3(ca * r, 5.55, sa * r), new THREE.Vector3(ca * ringR, 4.55, sa * ringR), 0.048, mats.steelChrome);
    }

    // 6 wide-stance articulated outrigger landing legs (flush footpads at y = -1.00 when deployed, matching Pad 2 elevation!)
    if (legsDeployed) {
      const footR = 3.22;
      const foot = new THREE.Vector3(ca * footR, -0.94, sa * footR);
      addStrut(new THREE.Vector3(ca * ringR, 2.25, sa * ringR), foot, 0.085, mats.steelDark);
      addStrut(new THREE.Vector3(ca * ringR, 1.42, sa * ringR), new THREE.Vector3(ca * (footR * 0.86), -0.35, sa * (footR * 0.86)), 0.06, mats.steelChrome);
      addStrut(new THREE.Vector3(ca * r * 0.96, 0.35, sa * r * 0.96), foot, 0.06, mats.truss);
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.50, 0.14, 14), mats.steelDark);
      pad.position.set(foot.x, -0.94, foot.z);
      pad.receiveShadow = true;
      g.add(pad);
    } else if (isHero) {
      // Stowed landing leg struts tucked flat beneath the hexagonal cargo rack in orbit
      addStrut(new THREE.Vector3(ca * ringR * 0.96, 1.42, sa * ringR * 0.96), new THREE.Vector3(ca * r * 1.05, 0.25, sa * r * 1.05), 0.065, mats.steelDark);
    }

    // 6 low-slung radial 100 t modular cargo cassettes nestled mid-span on each hex face (6 × 100 t = 600 t!)
    const am = a + Math.PI / 6;
    const midR = r + 0.64;
    if (loaded) {
      const pod = createCargoCassette(mats, 1.18, 2.68, 1.02, i, isHero);
      pod.position.set(Math.cos(am) * midR, 3.0, Math.sin(am) * midR);
      pod.rotation.y = -am + Math.PI / 2;
      g.add(pod);
    }
  }

  const plume = attachSixRaptorVacAndPlume(g, mats, r, isHero, hasPlume, plumeSeed, plumeLength, 6.8);
  g.scale.setScalar(scale);
  g.userData.plasmaMat = null;
  g.userData.plume = plume;
  return g;
}

// Proposed Starship V4–Derived Stretched Two-Stage Depot Hull (~70 m × 9 m, ~3,610 m³ usable normal-boiling-point volume!)
//   - 57.5 m cylindrical barrel + two 2.6 m ellipsoidal domes (8.90 m ID) minus 1.2 m double bulkhead & 3% ullage
//   - Standard 3.55:1 (Depot A / EML1): 56.8% LOX / 43.2% CH4 vol (~2,340 t LOX + ~660 t CH4 = ~3,000 t)
//   - Methane-heavy 1.05:1 (LEO Depot B): 28% LOX / 72% CH4 vol (~1,150 t LOX + ~1,100 t CH4 = ~2,250 t)
//   - Zero heat shield, zero aero flaps, 6 Raptor Vacuum engines (no sea-level engines)
export function createStretchedDepotHull(mats, { variant = 'methalox', spinSettled = false, loxFill = 0.82, ch4Fill = 0.84 } = {}) {
  const g = new THREE.Group();
  const r = 0.95;
  const tankH = 12.2; // 57.5 m straight barrel + domes scaled inside ~70 m V4 hull (~3,610 m³ usable)
  const loxFrac = variant === 'lch4' ? 0.28 : 0.57; // Depot B 28% LOX / 72% CH4 vol matched to EML1 methane tanker draw!
  const bulkheadY = tankH * loxFrac;

  // Exterior opaque 304L steel shell (switches to translucent cutaway glass on toggle)
  const outerMeshes = [];
  const hull = new THREE.Mesh(new THREE.CylinderGeometry(r, r, tankH, 40), mats.steel);
  hull.position.y = tankH / 2;
  hull.castShadow = true;
  hull.receiveShadow = true;
  g.add(hull);
  outerMeshes.push(hull);

  // Forward machined elliptical dome + gold-MLI thermal insulation skirt
  const fwdDome = new THREE.Mesh(
    new THREE.SphereGeometry(r, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.5),
    mats.steel
  );
  fwdDome.scale.set(1, 0.72, 1);
  fwdDome.position.y = tankH;
  g.add(fwdDome);
  outerMeshes.push(fwdDome);

  // Clean rounded forward elliptical dome (all orbital refueling mating uses side-by-side flank couplers)

  // Aft engine skirt + gold MLI thermal shield + 6 Raptor Vacuum engines ONLY (zero sea-level Raptors!)
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.018, 1.18, 36, 1, true), mats.steelDark);
  skirt.position.y = -0.59;
  const skirtMli = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.99, r * 0.99, 0.36, 28), mats.mliGold);
  skirtMli.position.y = -0.18;
  const skirtLip = new THREE.Mesh(new THREE.TorusGeometry(r * 1.018, 0.032, 8, 36), mats.steelChrome);
  skirtLip.rotation.x = Math.PI / 2;
  skirtLip.position.y = -1.16;
  g.add(skirt, skirtMli, skirtLip);

  const raptors = createRaptorCluster(mats, r, { includeSL: false, detail: 'hero' });
  raptors.position.y = -0.40;
  g.add(raptors);

  // Stand-off Whipple micrometeoroid & debris bumper armor arcs + real stand-off struts & hoop bands!
  const whippleGroup = new THREE.Group();
  for (let s = 0; s < 4; s++) {
    const startA = (s / 4) * Math.PI * 2 + 0.12;
    const spanA = Math.PI * 0.38;
    const panel = new THREE.Mesh(
      new THREE.CylinderGeometry(r + 0.14, r + 0.14, tankH * 0.80, 14, 1, true, startA, spanA),
      mats.whipple
    );
    panel.position.y = tankH * 0.5;
    whippleGroup.add(panel);

    // Visible radial stand-off mounting pins anchoring bumper plate off the pressure vessel
    [0.14, 0.38, 0.62, 0.86].forEach((yf) => {
      [startA + 0.08, startA + spanA - 0.08].forEach((pa) => {
        const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.16, 6), mats.steelChrome);
        pin.position.set(Math.sin(pa) * (r + 0.07), tankH * yf, Math.cos(pa) * (r + 0.07));
        pin.rotation.z = -Math.sin(pa) * Math.PI / 2;
        pin.rotation.x = Math.cos(pa) * Math.PI / 2;
        whippleGroup.add(pin);
      });
    });
  }
  // Circumferential structural retention hoops
  [0.10, 0.30, 0.70, 0.90].forEach((yf) => {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(r + 0.15, 0.022, 6, 36), mats.steelDark);
    hoop.rotation.x = Math.PI / 2;
    hoop.position.y = tankH * yf;
    whippleGroup.add(hoop);
  });
  // External longitudinal cryogenic transfer conduit pipes running along ±Z channels between armor plates
  [0, Math.PI].forEach((ca) => {
    const conduit = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, tankH * 0.86, 8), mats.mliSilver);
    conduit.position.set(Math.sin(ca) * (r + 0.08), tankH * 0.5, Math.cos(ca) * (r + 0.08));
    whippleGroup.add(conduit);
  });
  g.add(whippleGroup);

  // External accent bands identifying LOX (cyan, 90.2 K) vs liquid methane (amber, 111 K) tank sections
  const loxStripe = new THREE.Mesh(
    new THREE.CylinderGeometry(r + 0.158, r + 0.158, 0.28, 36),
    mats.loxBand
  );
  loxStripe.position.y = bulkheadY * 0.46;
  const ch4Stripe = new THREE.Mesh(
    new THREE.CylinderGeometry(r + 0.158, r + 0.158, variant === 'lch4' ? 0.56 : 0.28, 36),
    mats.ch4Band
  );
  ch4Stripe.position.y = bulkheadY + (tankH - bulkheadY) * 0.54;

  // Bulkhead exterior glowing vacuum-jacket inspection ring
  const vacExtRing = new THREE.Mesh(
    new THREE.TorusGeometry(r + 0.155, 0.036, 8, 36),
    mats.bulkheadGlow
  );
  vacExtRing.rotation.x = Math.PI / 2;
  vacExtRing.position.y = bulkheadY;
  g.add(loxStripe, ch4Stripe, vacExtRing);

  // ---- INTERNAL CUTAWAY GROUP (hidden until 'C' Cutaway toggled ON) ----
  const internal = new THREE.Group();
  internal.visible = false;
  const ir = r * 0.87;

  // LOX liquid column (90.2 K, settled toward aft y=0) + bright meniscus cap
  const loxMaxH = bulkheadY - 0.62;
  const loxH = loxMaxH * loxFill;
  const loxMesh = new THREE.Mesh(new THREE.CylinderGeometry(ir, ir, loxH, 28), mats.loxLiquid);
  loxMesh.position.y = 0.28 + loxH / 2;
  const loxCap = new THREE.Mesh(new THREE.RingGeometry(0.14, ir, 28), new THREE.MeshBasicMaterial({ color: 0x7dd3fc, side: THREE.DoubleSide, transparent: true, opacity: 0.72 }));
  loxCap.rotation.x = Math.PI / 2;
  loxCap.position.y = 0.28 + loxH;
  internal.add(loxMesh, loxCap);

  // Aft LOX lower ellipsoidal dome
  const aftDome = new THREE.Mesh(
    new THREE.SphereGeometry(ir, 24, 14, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
    mats.bulkheadDome
  );
  aftDome.scale.set(1, 0.42, 1);
  aftDome.position.y = 0.28;
  internal.add(aftDome);

  // Internal anti-slosh circumferential ring baffles in both tanks
  for (let b = 1; b <= 3; b++) {
    const by = 0.4 + (bulkheadY - 0.9) * (b / 4);
    const baf = new THREE.Mesh(new THREE.RingGeometry(ir * 0.78, ir * 1.0, 24), mats.truss);
    baf.rotation.x = Math.PI / 2;
    baf.position.y = by;
    internal.add(baf);
  }
  for (let b = 1; b <= 2; b++) {
    const by = bulkheadY + 0.5 + (tankH - bulkheadY - 0.9) * (b / 3);
    const baf = new THREE.Mesh(new THREE.RingGeometry(ir * 0.78, ir * 1.0, 24), mats.truss);
    baf.rotation.x = Math.PI / 2;
    baf.position.y = by;
    internal.add(baf);
  }

  // VACUUM-JACKETED DOUBLE COMMON BULKHEAD (two machined domes + radial aerogel spacer struts + glowing vacuum gap!)
  const domeGeo = new THREE.SphereGeometry(ir * 1.02, 26, 14, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const lowerBulkhead = new THREE.Mesh(domeGeo, mats.bulkheadDome);
  lowerBulkhead.scale.set(1, 0.42, 1);
  lowerBulkhead.position.y = bulkheadY - 0.30;
  const upperBulkhead = new THREE.Mesh(domeGeo, mats.bulkheadDome);
  upperBulkhead.scale.set(1, 0.42, 1);
  upperBulkhead.position.y = bulkheadY + 0.12;
  const vacGapRing = new THREE.Mesh(
    new THREE.CylinderGeometry(ir * 1.03, ir * 1.03, 0.34, 32, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.76, side: THREE.DoubleSide })
  );
  vacGapRing.position.y = bulkheadY - 0.08;
  for (let sp = 0; sp < 8; sp++) {
    const sa = (sp / 8) * Math.PI * 2;
    const spacer = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.06), mats.steelDark);
    spacer.position.set(Math.cos(sa) * ir * 0.95, bulkheadY - 0.08, Math.sin(sa) * ir * 0.95);
    internal.add(spacer);
  }
  internal.add(lowerBulkhead, upperBulkhead, vacGapRing);

  // Liquid methane column (111 K, settled against upper common bulkhead) + bright meniscus cap
  const ch4StartY = bulkheadY + 0.44;
  const ch4MaxH = tankH - ch4StartY - 0.30;
  const ch4H = ch4MaxH * ch4Fill;
  const ch4Mesh = new THREE.Mesh(new THREE.CylinderGeometry(ir, ir, ch4H, 28), mats.ch4Liquid);
  ch4Mesh.position.y = ch4StartY + ch4H / 2;
  const ch4Cap = new THREE.Mesh(new THREE.RingGeometry(0.14, ir, 28), new THREE.MeshBasicMaterial({ color: 0xfcd34d, side: THREE.DoubleSide, transparent: true, opacity: 0.72 }));
  ch4Cap.rotation.x = Math.PI / 2;
  ch4Cap.position.y = ch4StartY + ch4H;
  internal.add(ch4Mesh, ch4Cap);

  // Twin vertical stainless cryogenic downcomer & pressurization transfer pipes
  const pipeL = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, tankH - 0.3, 12), mats.steelChrome);
  pipeL.position.set(-0.14, tankH / 2, 0);
  const pipeR = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, tankH - 0.3, 10), mats.truss);
  pipeR.position.set(0.16, tankH / 2, 0);
  internal.add(pipeL, pipeR);

  // Aft interstage pressurization gas bottles (COPVs) ring
  for (let c = 0; c < 6; c++) {
    const ca = (c / 6) * Math.PI * 2;
    const bottle = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.32, 4, 8), mats.copvWrap);
    bottle.position.set(Math.cos(ca) * ir * 0.72, 0.14, Math.sin(ca) * ir * 0.72);
    internal.add(bottle);
  }

  // Spin-settling outward micro-g indicator arrows (pointing toward aft y=0, away from spin hub!)
  if (spinSettled) {
    const arrowMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.8, 6), arrowMat);
      shaft.position.set(Math.cos(a) * (r + 0.52), tankH * 0.48, Math.sin(a) * (r + 0.52));
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.38, 8), arrowMat);
      cone.rotation.x = Math.PI; // point toward -Y (aft = outward!)
      cone.position.set(Math.cos(a) * (r + 0.52), tankH * 0.48 - 1.05, Math.sin(a) * (r + 0.52));
      internal.add(shaft, cone);
    }
  }

  g.add(internal);

  g.userData.setCutaway = (enabled) => {
    outerMeshes.forEach((m) => {
      m.material = enabled ? mats.steelCutaway : mats.steel;
      m.castShadow = !enabled;
    });
    whippleGroup.visible = !enabled;
    internal.visible = enabled;
  };
  return g;
}

// SpaceX-style side-by-side (parallel) orbital mating clamp latches + cryogenic quick-disconnect jumper bridge
// Spans cleanly from world point pA (depot centerline at axial x=0 ref) to pB (visiting ship centerline) along axis +X!
function createSideMatingAssembly(mats, pA, pB, {
  clampXs = [-3.0, 2.5],
  qdX = -0.8,
  glowColor = 0xf59e0b,
  rA = 1.02,
  rB = 0.84,
} = {}) {
  const g = new THREE.Group();
  const delta = new THREE.Vector3().subVectors(pB, pA);
  const fullDist = delta.length();
  const dir = delta.clone().normalize();
  const spanLen = Math.max(0.25, fullDist - rA - rB + 0.24);
  const midOff = rA - 0.12 + spanLen * 0.5;
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

  // Dual forward & aft structural alignment clamp struts with saddle pads & locking collars
  clampXs.forEach((cx) => {
    const cg = new THREE.Group();
    const base = new THREE.Vector3(cx, pA.y, pA.z).addScaledVector(dir, midOff);
    cg.position.copy(base);
    cg.quaternion.copy(quat);

    [-0.18, 0.18].forEach((ox) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, spanLen, 10), mats.steelChrome);
      strut.position.x = ox;
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, spanLen * 0.38, 10), mats.steelDark);
      sleeve.position.x = ox;
      cg.add(strut, sleeve);
    });
    const latchBar = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.34), mats.steelDark);
    const padA = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.14, 0.56), mats.steelDark);
    padA.position.y = -spanLen * 0.46;
    const padB = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.14, 0.52), mats.steelDark);
    padB.position.y = spanLen * 0.46;
    cg.add(latchBar, padA, padB);
    g.add(cg);
  });

  // Central side-mount cryogenic Quick-Disconnect (QD) feed plate + twin LOX / methane jumper hoses + glow pulse
  const qg = new THREE.Group();
  const qMid = new THREE.Vector3(qdX, pA.y, pA.z).addScaledVector(dir, midOff);
  qg.position.copy(qMid);
  qg.quaternion.copy(quat);

  const plateA = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.14, 0.72), mats.steelDark);
  plateA.position.y = -spanLen * 0.46;
  const plateB = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.14, 0.68), mats.steelDark);
  plateB.position.y = spanLen * 0.46;
  const loxJumper = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, spanLen, 12), mats.loxBand);
  loxJumper.position.set(-0.28, 0, 0.0);
  const ch4Jumper = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, spanLen, 12), mats.ch4Band);
  ch4Jumper.position.set(0.28, 0, 0.0);
  const sealRing = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.22, 0.46), mats.steelChrome);
  qg.add(plateA, plateB, loxJumper, ch4Jumper, sealRing);

  const glowMat = new THREE.MeshBasicMaterial({
    color: glowColor,
    transparent: true,
    opacity: 0.88,
    toneMapped: false,
  });
  const glowMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, spanLen * 0.92, 14), glowMat);
  qg.add(glowMesh);
  g.add(qg);

  return { group: g, glowMat };
}

// Forward maintenance/berthing bulkhead cap (primary propellant mating uses SpaceX-style side-by-side flank clamps!)
function attachSideQDPads(parent, mats, r, tankH, flankSign = 1) {
  const zPos = flankSign * (r + 0.14);
  [tankH * 0.24, tankH * 0.68].forEach((py) => {
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.68, 0.10), mats.steelDark);
    pad.position.set(0, py, zPos);
    const pinT = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 8), mats.steelChrome);
    pinT.rotation.x = Math.PI / 2;
    pinT.position.set(0, py + 0.18, zPos + flankSign * 0.06);
    const pinB = pinT.clone();
    pinB.position.y = py - 0.18;
    parent.add(pad, pinT, pinB);
  });
  const qdBox = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.08, 0.11), mats.steelDark);
  qdBox.position.set(0, tankH * 0.42, zPos);
  const qdL = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.14, 12), mats.loxBand);
  qdL.rotation.x = Math.PI / 2;
  qdL.position.set(0, tankH * 0.42 - 0.26, zPos + flankSign * 0.05);
  const qdC = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.14, 12), mats.ch4Band);
  qdC.rotation.x = Math.PI / 2;
  qdC.position.set(0, tankH * 0.42 + 0.26, zPos + flankSign * 0.05);
  const seal = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.12, 0.04), mats.reserveBand);
  seal.position.set(0, tankH * 0.42, zPos + flankSign * 0.04);
  parent.add(qdBox, qdL, qdC, seal);
}

// Add articulated truss-framed solar wings, manifold thermal radiators & active zero-boil-off cryocooler deck to V4 LEO depot
// radMode: 'both' (±Z symmetric) | 'v_neg_z' (dual V-angled radiators on -Z so the +Z flank stays clear for side-by-side docking!)
function attachZBOHardware(depot, mats, span = 5.4, radMode = 'v_neg_z') {
  const deckY = 11.45;
  // Multi-sided gold-MLI active cryocooler equipment collar near forward dome
  const deck = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 0.84, 12), mats.mliGold);
  deck.position.y = deckY;
  depot.add(deck);
  const deckTrimT = new THREE.Mesh(new THREE.TorusGeometry(1.24, 0.032, 8, 24), mats.steelDark);
  deckTrimT.rotation.x = Math.PI / 2;
  deckTrimT.position.y = deckY + 0.42;
  const deckTrimB = deckTrimT.clone();
  deckTrimB.position.y = deckY - 0.42;
  depot.add(deckTrimT, deckTrimB);

  // 4 cylindrical pulse-tube / turbo-Brayton cryocooler compressor pods around collar + nav strobes
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const comp = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.72, 12), mats.whitePaint);
    comp.position.set(Math.cos(a) * 1.24, deckY, Math.sin(a) * 1.24);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.09, 12), i % 2 === 0 ? mats.loxBand : mats.ch4Band);
    cap.position.set(Math.cos(a) * 1.24, deckY + 0.34, Math.sin(a) * 1.24);
    depot.add(comp, cap);
  }
  const navG = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), new THREE.MeshBasicMaterial({ color: 0x34d399, toneMapped: false }));
  navG.position.set(0, deckY + 0.55, 1.22);
  const navC = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), new THREE.MeshBasicMaterial({ color: 0x38bdf8, toneMapped: false }));
  navC.position.set(0, deckY + 0.55, -1.22);
  depot.add(navG, navC);

  // Two sun-tracking truss-framed solar array wings (+X / -X) with alpha rotary gimbal drums
  const wingGeo = new THREE.BoxGeometry(span, 0.045, 1.72);
  [-1, 1].forEach((dir) => {
    const gimbal = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.45, 14), mats.steelChrome);
    gimbal.rotation.z = Math.PI / 2;
    gimbal.position.set(dir * 1.28, deckY, 0);
    const wg = new THREE.Group();
    wg.position.set(dir * (1.42 + span / 2), deckY, 0);
    wg.rotation.x = 0.32;
    const wing = new THREE.Mesh(wingGeo, mats.solar);
    wg.add(wing);
    // Top/bottom metallic lattice boom rails + tip spreader bar
    [-0.89, 0.89].forEach((rz) => {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, span + 0.3, 6), mats.truss);
      rail.rotation.z = Math.PI / 2;
      rail.position.z = rz;
      wg.add(rail);
    });
    const centerMast = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, span + 0.5, 8), mats.steelChrome);
    centerMast.rotation.z = Math.PI / 2;
    wg.add(centerMast);
    const tipBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 1.88), mats.steelChrome);
    tipBar.position.x = dir * (span / 2 + 0.06);
    wg.add(tipBar);
    depot.add(gimbal, wg);
  });

  // Two white finned deployable thermal radiators (V-angled away from +Z side-by-side docking corridor when radMode === 'v_neg_z')
  const radGeo = new THREE.BoxGeometry(0.045, 5.2, 2.05);
  const radConfigs = radMode === 'both'
    ? [{ ang: 0, dir: -1 }, { ang: 0, dir: 1 }]
    : [{ ang: 0.48, dir: -1 }, { ang: -0.48, dir: -1 }];
  radConfigs.forEach(({ ang, dir }) => {
    const holder = new THREE.Group();
    holder.rotation.y = ang;
    const radY = 7.6;
    const rad = new THREE.Mesh(radGeo, mats.radiator);
    rad.position.set(0, radY, dir * 2.28);
    // Top & bottom aluminum coolant manifold pipes
    [-2.62, 2.62].forEach((hy) => {
      const hdr = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.15, 8), mats.steelChrome);
      hdr.rotation.x = Math.PI / 2;
      hdr.position.set(0, radY + hy, dir * 2.28);
      holder.add(hdr);
    });
    // Twin deployment support booms
    [-1.4, 1.4].forEach((ay) => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1.22, 6), mats.truss);
      arm.rotation.x = Math.PI / 2;
      arm.position.set(0, radY + ay, dir * 1.18);
      holder.add(arm);
    });
    holder.add(rad);
    depot.add(holder);
  });
}

// =========================================================================
// LOW-POLY STARSHIP V4 CISLUNAR OVERVIEW NODE MINIATURES
// Crisp 7.78:1 silhouettes matching the hero close-ups for zoomed overview inspection
// =========================================================================
function createMiniV4DepotHull(mats, { variant = 'methalox', withZBO = false, hullScale = 1.0 } = {}) {
  const g = new THREE.Group();
  const r = 0.115 * hullScale;
  const tankH = 1.48 * hullScale;
  const halfH = tankH * 0.5;
  const isFto = variant === 'fto';
  const isLch4 = variant === 'lch4';
  const loxFrac = isLch4 ? 0.28 : 0.57;
  const bulkheadY = -halfH + tankH * loxFrac;

  // Main stretched 304L stainless steel barrel
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(r, r, tankH, 16), mats.steel);
  g.add(barrel);

  // Forward machined elliptical dome (smooth nose — side-by-side flank mating only)
  const fwdDome = new THREE.Mesh(
    new THREE.SphereGeometry(r, 14, 7, 0, Math.PI * 2, 0, Math.PI * 0.5),
    mats.steel
  );
  fwdDome.scale.set(1, 0.72, 1);
  fwdDome.position.y = halfH;
  g.add(fwdDome);

  // Aft dark engine skirt + gold MLI thermal wrap + chrome lip + 6 Raptor Vacuum engine bells
  const skirtH = 0.145 * hullScale;
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.02, skirtH, 14, 1, true), mats.steelDark);
  skirt.position.y = -halfH - skirtH * 0.5;
  const skirtMli = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.99, r * 0.99, skirtH * 0.36, 12), mats.mliGold);
  skirtMli.position.y = -halfH - skirtH * 0.2;
  const skirtLip = new THREE.Mesh(new THREE.TorusGeometry(r * 1.02, r * 0.045, 5, 16), mats.steelChrome);
  skirtLip.rotation.x = Math.PI / 2;
  skirtLip.position.y = -halfH - skirtH;
  const aftPlug = new THREE.Mesh(new THREE.CircleGeometry(r * 0.95, 12), mats.raptorCavity);
  aftPlug.rotation.x = Math.PI / 2;
  aftPlug.position.y = -halfH - skirtH * 0.35;
  g.add(skirt, skirtMli, skirtLip, aftPlug);

  const bellGeo = new THREE.CylinderGeometry(r * 0.12, r * 0.245, r * 0.78, 7, 1, true);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const bell = new THREE.Mesh(bellGeo, mats.raptorBell);
    bell.position.set(Math.cos(a) * r * 0.58, -halfH - skirtH * 0.78, Math.sin(a) * r * 0.58);
    g.add(bell);
  }

  // Stand-off Whipple micrometeoroid bumper plates (permanent LEO & EML1 depots only)
  const stripeR = isFto ? r * 1.04 : r * 1.15;
  if (!isFto) {
    for (let s = 0; s < 4; s++) {
      const startA = (s / 4) * Math.PI * 2 + 0.15;
      const panel = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 1.12, r * 1.12, tankH * 0.78, 6, 1, true, startA, Math.PI * 0.35),
        mats.whipple
      );
      g.add(panel);
    }
    [-0.36, 0.36].forEach((yf) => {
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(r * 1.13, r * 0.032, 5, 16), mats.steelDark);
      hoop.rotation.x = Math.PI / 2;
      hoop.position.y = tankH * yf;
      g.add(hoop);
    });
  }

  // External propellant identity bands + glowing vacuum-jacketed common bulkhead ring
  if (isFto) {
    const ftoBand = new THREE.Mesh(
      new THREE.CylinderGeometry(stripeR, stripeR, tankH * 0.16, 16),
      mats.methBand
    );
    ftoBand.position.y = tankH * 0.12;
    const ftoTrim = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 1.07, r * 1.07, tankH * 0.07, 12),
      mats.mliGold
    );
    ftoTrim.position.y = halfH - tankH * 0.08;
    const vacRing = new THREE.Mesh(new THREE.TorusGeometry(stripeR, r * 0.04, 5, 16), mats.bulkheadGlow);
    vacRing.rotation.x = Math.PI / 2;
    vacRing.position.y = bulkheadY;
    g.add(ftoBand, ftoTrim, vacRing);
  } else {
    const loxStripe = new THREE.Mesh(
      new THREE.CylinderGeometry(stripeR, stripeR, tankH * 0.065, 16),
      mats.loxBand
    );
    loxStripe.position.y = -halfH + (bulkheadY + halfH) * 0.46;
    const ch4Stripe = new THREE.Mesh(
      new THREE.CylinderGeometry(stripeR, stripeR, tankH * (isLch4 ? 0.13 : 0.065), 16),
      mats.ch4Band
    );
    ch4Stripe.position.y = bulkheadY + (halfH - bulkheadY) * 0.54;
    const vacRing = new THREE.Mesh(new THREE.TorusGeometry(stripeR, r * 0.04, 5, 16), mats.bulkheadGlow);
    vacRing.rotation.x = Math.PI / 2;
    vacRing.position.y = bulkheadY;
    g.add(loxStripe, ch4Stripe, vacRing);
  }

  // Active zero-boil-off hardware (gold-MLI cryocooler collar, twin solar wings on ±X, radiators on ±Z)
  if (withZBO) {
    const deckY = halfH - tankH * 0.07;
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.28, r * 1.28, 0.105 * hullScale, 10), mats.mliGold);
    collar.position.y = deckY;
    g.add(collar);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.16, r * 0.16, 0.09 * hullScale, 6), mats.whitePaint);
      pod.position.set(Math.cos(a) * r * 1.32, deckY, Math.sin(a) * r * 1.32);
      g.add(pod);
    }

    // Twin sun-tracking solar wings (±X -> vertical ±Y when depot flies horizontally along +X!)
    const wingSpan = 0.56 * hullScale;
    const wingW = 0.21 * hullScale;
    const wingGeo = new THREE.BoxGeometry(wingSpan, 0.012 * hullScale, wingW);
    const mastGeo = new THREE.CylinderGeometry(0.010 * hullScale, 0.010 * hullScale, wingSpan + 0.08 * hullScale, 5);
    [-1, 1].forEach((dir) => {
      const wg = new THREE.Group();
      wg.position.set(dir * (r * 1.48 + wingSpan * 0.5), deckY, 0);
      wg.rotation.x = 0.30;
      const panel = new THREE.Mesh(wingGeo, mats.solar);
      const mast = new THREE.Mesh(mastGeo, mats.steelChrome);
      mast.rotation.z = Math.PI / 2;
      wg.add(panel, mast);
      g.add(wg);
    });

    // Twin white finned low-drag thermal radiators (±Z)
    const radH = 0.58 * hullScale;
    const radD = 0.21 * hullScale;
    const radGeo = new THREE.BoxGeometry(0.012 * hullScale, radH, radD);
    [-1, 1].forEach((dir) => {
      const rad = new THREE.Mesh(radGeo, mats.radiator);
      rad.position.set(0, tankH * 0.11, dir * (r * 1.38 + radD * 0.5));
      const stub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.009 * hullScale, 0.009 * hullScale, r * 0.55, 5),
        mats.truss
      );
      stub.rotation.x = Math.PI / 2;
      stub.position.set(0, tankH * 0.11, dir * r * 1.15);
      g.add(rad, stub);
    });

    // Subtle navigation beacon pinpoints
    const navG = new THREE.Mesh(
      new THREE.SphereGeometry(0.018 * hullScale, 6, 6),
      new THREE.MeshBasicMaterial({ color: 0x34d399, toneMapped: false })
    );
    navG.position.set(0, deckY + 0.07 * hullScale, r * 1.32);
    const navC = new THREE.Mesh(
      new THREE.SphereGeometry(0.018 * hullScale, 6, 6),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, toneMapped: false })
    );
    navC.position.set(0, deckY + 0.07 * hullScale, -r * 1.32);
    g.add(navG, navC);
  }

  return g;
}

// Low-poly Starship V4 Dual LEO Depot miniature for the Cislunar Overview
export function createMiniLEONode(mats) {
  const group = new THREE.Group();
  const wrapHorizontal = (variant) => {
    const holder = new THREE.Group();
    const hull = createMiniV4DepotHull(mats, { variant, withZBO: true, hullScale: 0.92 });
    hull.rotation.z = -Math.PI / 2; // nose along +X velocity vector, solar wings along ±Y, radiators along ±Z
    holder.add(hull);
    return holder;
  };

  const depotA = wrapHorizontal('methalox');
  const depotB = wrapHorizontal('lch4');
  depotA.position.set(0, 0.06, 0.44);
  depotB.position.set(0, -0.06, -0.44);

  const ringHalo = new THREE.Mesh(
    new THREE.TorusGeometry(1.12, 0.022, 8, 36),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.58 })
  );
  ringHalo.rotation.y = Math.PI / 2;

  const hitMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1.42, 10, 10),
    new THREE.MeshBasicMaterial({ visible: false })
  );

  group.add(depotA, depotB, ringHalo, hitMesh);
  return { group, depotA, depotB, ringHalo, hitMesh };
}

// Low-poly Paired Parallel Side-by-Side V4 EML1 Depot miniature (non-rotating twin hulls + cross-truss + P4 catcher)
export function createMiniEML1Node(mats) {
  const group = new THREE.Group();
  const hullFrame = new THREE.Group();
  group.add(hullFrame);

  // Two parallel side-by-side stretched V4 depot hulls (noses both pointing +X, matching SpaceX side-mating!)
  const hullScale = 0.80;
  const mod1 = createMiniV4DepotHull(mats, { variant: 'methalox', withZBO: false, hullScale });
  mod1.rotation.z = -Math.PI / 2;
  mod1.position.set(0, 0.14, -0.18);
  const mod2 = createMiniV4DepotHull(mats, { variant: 'methalox', withZBO: false, hullScale });
  mod2.rotation.z = -Math.PI / 2;
  mod2.position.set(0, -0.14, 0.18);
  hullFrame.add(mod1, mod2);

  // Twin rigid transverse cross-truss bridges + fixed LOX/methane cross-feed manifolds between parallel barrels
  const spanVec = new THREE.Vector3().subVectors(mod2.position, mod1.position);
  const spanLen = spanVec.length();
  const spanQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), spanVec.clone().normalize());
  [-0.28, 0.28].forEach((bx) => {
    const bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, spanLen, 8), mats.truss);
    bridge.position.set(bx, 0, 0);
    bridge.quaternion.copy(spanQuat);
    hullFrame.add(bridge);
  });
  const loxPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, spanLen, 6), mats.loxBand);
  loxPipe.position.set(-0.08, 0, 0);
  loxPipe.quaternion.copy(spanQuat);
  const ch4Pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, spanLen, 6), mats.ch4Band);
  ch4Pipe.position.set(0.08, 0, 0);
  ch4Pipe.quaternion.copy(spanQuat);
  hullFrame.add(loxPipe, ch4Pipe);

  // Compact radiator (+Y) & solar (-Y) paddles flanking rear module
  [-0.30, 0.30].forEach((xp) => {
    const rad = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.012), mats.radiator);
    rad.position.set(xp, 0.42, -0.18);
    const sol = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.36, 0.012), mats.solar);
    sol.position.set(xp, -0.42, -0.18);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.96, 5), mats.steelChrome);
    mast.position.set(xp, 0, -0.18);
    hullFrame.add(rad, sol, mast);
  });

  // Lightweight octagonal silver/gold multilayer sunshade screen behind pair (-Z)
  const shadeF = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.012, 8), mats.mliSilver);
  shadeF.rotation.x = Math.PI / 2;
  shadeF.position.z = -0.52;
  const shadeB = new THREE.Mesh(new THREE.CylinderGeometry(0.465, 0.465, 0.008, 8), mats.mliGold);
  shadeB.rotation.x = Math.PI / 2;
  shadeB.position.z = -0.532;
  const shadeBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.34, 6), mats.truss);
  shadeBoom.rotation.x = Math.PI / 2;
  shadeBoom.position.set(0, 0.08, -0.35);
  hullFrame.add(shadeF, shadeB, shadeBoom);

  // Isolated Multi-Mission Crew Return Reserve tank cradled atop the rear module (emerald stripe!)
  const resTank = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.22, 6, 12), mats.whitePaint);
  resTank.rotation.z = Math.PI / 2;
  resTank.position.set(0, 0.38, -0.02);
  const resStripe = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.076, 0.06, 12), mats.reserveBand);
  resStripe.rotation.z = Math.PI / 2;
  resStripe.position.set(0, 0.38, -0.02);
  hullFrame.add(resTank, resStripe);

  // Phase 4 ONLY: Miniature Electromagnetic Mass-Driver LOX Catcher coil frame aimed toward Lunar South Pole
  const catcherGroup = new THREE.Group();
  catcherGroup.position.set(1.12, -0.68, -0.18);
  catcherGroup.lookAt(new THREE.Vector3(3.5, -2.2, 0));
  for (let i = 0; i < 4; i++) {
    const coilR = 0.21 - i * 0.026;
    const coil = new THREE.Mesh(
      new THREE.TorusGeometry(coilR, 0.015, 6, 16),
      i % 2 === 0 ? mats.truss : mats.loxBand
    );
    coil.position.z = -i * 0.12;
    catcherGroup.add(coil);
  }
  const catchCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.36, 8),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.55 })
  );
  catchCore.rotation.x = Math.PI / 2;
  catchCore.position.z = -0.18;
  catcherGroup.add(catchCore);
  catcherGroup.visible = false;
  group.add(catcherGroup);

  const hitMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1.52, 10, 10),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  group.add(hitMesh);

  return { group, hullFrame, catcherGroup, hitMesh };
}

// Low-poly Phase 1 Temporary Final Tanking Orbit mobile V4 depot miniature
export function createMiniFTONode(mats) {
  const group = new THREE.Group();
  const hullGroup = new THREE.Group();
  const hull = createMiniV4DepotHull(mats, { variant: 'fto', withZBO: false, hullScale: 0.84 });
  hull.rotation.z = -Math.PI / 2;
  hullGroup.add(hull);

  // Lightweight temporary solar paddles (no heavy permanent Whipple armor or large ZBO radiator wing suite)
  const wingSpan = 0.38;
  const wingGeo = new THREE.BoxGeometry(0.14, 0.012, wingSpan);
  [-1, 1].forEach((dir) => {
    const w = new THREE.Mesh(wingGeo, mats.solar);
    w.position.set(0.38, 0, dir * (0.12 + wingSpan * 0.5));
    hullGroup.add(w);
  });
  group.add(hullGroup);

  // Dashed lilac mission-temporary orbital ring marker
  const ftoHaloPts = [];
  for (let i = 0; i <= 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    ftoHaloPts.push(new THREE.Vector3(0, Math.cos(a) * 0.84, Math.sin(a) * 0.84));
  }
  const ringHalo = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(ftoHaloPts),
    new THREE.LineDashedMaterial({ color: 0xd8b4fe, dashSize: 0.24, gapSize: 0.16, transparent: true, opacity: 0.78 })
  );
  ringHalo.computeLineDistances();
  group.add(ringHalo);

  return { group, hullGroup, ringHalo };
}

// =========================================================================
// HERO STAGE 1: DUAL STRETCHED 2-STAGE LEO METHALOX DEPOTS (350–420 km)
// =========================================================================
export function createHeroLEOStage(tex, mats, sunDir) {
  const stage = new THREE.Group();

  // Giant photorealistic 4K Earth horizon curving below (simulates ~142° angular diameter!)
  const eR = 135;
  const earthMat = createEarthMaterial(
    tex.earth.dayTex,
    tex.earth.nightTex,
    tex.earth.specTex,
    tex.earth.normalTex,
    tex.earth.cloudTex,
    sunDir
  );
  earthMat.uniforms.uNormalScale.value = 2.0;
  const earth = new THREE.Mesh(new THREE.SphereGeometry(eR, 128, 96), earthMat);
  earth.position.set(0, -eR - 9.5, -18);
  earth.rotation.set(0.42, -2.05, 0.14);
  stage.add(earth);

  const clouds = new THREE.Mesh(
    new THREE.SphereGeometry(eR + 0.55, 108, 72),
    createCloudMaterial(tex.earth.cloudTex, sunDir, 0.84)
  );
  clouds.position.copy(earth.position);
  clouds.rotation.copy(earth.rotation);
  stage.add(clouds);

  const atmoInner = new THREE.Mesh(
    new THREE.SphereGeometry(eR * 1.022, 80, 56),
    createAtmosphereMaterial(sunDir, new THREE.Color(0x52a8ff), 1.45)
  );
  atmoInner.position.copy(earth.position);
  const atmoOuter = new THREE.Mesh(
    new THREE.SphereGeometry(eR * 1.045, 72, 48),
    createAtmosphereMaterial(sunDir, new THREE.Color(0x2563eb), 0.72)
  );
  atmoOuter.position.copy(earth.position);
  stage.add(atmoInner, atmoOuter);

  // Depot A — V4 Stretched Standard 3.55:1 Methalox (~3,000 t normal boiling point, ~70 m × 9 m, elevated rear lane)
  const depotA = createStretchedDepotHull(mats, { variant: 'methalox', loxFill: 0.84, ch4Fill: 0.8 });
  attachZBOHardware(depotA, mats, 4.9, 'v_neg_z');
  attachSideQDPads(depotA, mats, 0.95, 12.2, 1);
  depotA.rotation.z = -Math.PI / 2; // nose flying along +X velocity vector (low drag!)
  depotA.position.set(-5.8, 3.0, -5.0);
  stage.add(depotA);

  // Depot B — V4 Stretched Methane-Heavy Staging (~2,250 t across ~3,610 m³: 28% LOX / 72% CH4 vol, ~70 m × 9 m)
  const depotB = createStretchedDepotHull(mats, { variant: 'lch4', loxFill: 0.78, ch4Fill: 0.9 });
  attachZBOHardware(depotB, mats, 4.9, 'v_neg_z');
  attachSideQDPads(depotB, mats, 0.95, 12.2, 1);
  depotB.rotation.z = -Math.PI / 2;
  depotB.position.set(-6.0, 0.4, 3.2);
  stage.add(depotB);

  // Phase 1 ONLY: Visiting V4 Earth Methalox Tanker mated PARALLEL SIDE-BY-SIDE on Depot A's +Z flank
  // Both noses point +X so gentle linear axial settling pools propellant aft in both tanks simultaneously!
  const tankerA = createStarshipVehicle(mats, { role: 'tanker', scale: 0.92 });
  tankerA.rotation.order = 'ZYX';
  tankerA.rotation.z = -Math.PI / 2; // local +Y nose points straight along +X (parallel to Depot A!)
  tankerA.rotation.y = 0.52;         // leeward (-Z) QD side clamps to Depot A; shows both gleaming steel & hex ceramic tiles
  tankerA.position.set(-5.5, 1.9, -2.15);
  stage.add(tankerA);

  const mateA = createSideMatingAssembly(mats, depotA.position, tankerA.position, {
    clampXs: [-2.8, 2.6],
    qdX: -0.6,
    glowColor: 0xa855f7,
    rA: 1.06,
    rB: 0.83,
  });
  stage.add(mateA.group);

  // Phase 4 ONLY: Dedicated 1,200 t All-Propulsive Open-Spine Heavy Freight Tug side-mated to Depot A + marshaling rack
  const batchTugLEOGroup = new THREE.Group();
  const batchTugLEO = createBatchFreightTug(mats, { loaded: true, scale: 0.78 });
  batchTugLEO.rotation.z = -Math.PI / 2; // +Y spine extends forward along +X parallel to Depot A
  batchTugLEO.position.set(-5.8, 1.75, -1.95);
  batchTugLEOGroup.add(batchTugLEO);

  const mateTugLEO = createSideMatingAssembly(mats, depotA.position, batchTugLEO.position, {
    clampXs: [-4.0, -0.4],
    qdX: -2.2,
    glowColor: 0x22c55e,
    rA: 1.06,
    rB: 0.74,
  });
  batchTugLEOGroup.add(mateTugLEO.group);

  // Compact open cargo-marshaling staging truss holding 2 queued 200 t cassettes above Depot A's forward dock lane
  const rackGroup = new THREE.Group();
  rackGroup.position.set(4.8, 4.45, -2.55);
  const rackSpine = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.16, 1.3), mats.truss);
  rackGroup.add(rackSpine);
  [-1.25, 1.25].forEach((rx, idx) => {
    const qPod = createCargoCassette(mats, 1.65, 0.92, 0.92, idx + 1, true);
    qPod.position.set(rx, 0.56, 0);
    rackGroup.add(qPod);
  });
  [-1.9, 1.9].forEach((rx) => {
    const brace = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.55, 6), mats.steelChrome);
    brace.position.set(rx, -0.9, -1.15);
    brace.rotation.x = 0.78;
    rackGroup.add(brace);
  });
  batchTugLEOGroup.add(rackGroup);
  batchTugLEOGroup.visible = false;
  stage.add(batchTugLEOGroup);

  // Phases 2–4: Visiting V4 Earth Methane Tanker mated PARALLEL SIDE-BY-SIDE on foreground Depot B's +Z flank!
  const tanker = createStarshipVehicle(mats, { role: 'aerocapture', scale: 0.90 });
  tanker.rotation.order = 'ZYX';
  tanker.rotation.z = -Math.PI / 2;  // local +Y nose points along +X (parallel side-by-side with Depot B!)
  tanker.rotation.y = 0.52;          // showcases sunlit stainless upper ridge + hex ceramic heat-shield tiles
  tanker.position.set(-5.7, -0.85, 6.05);
  stage.add(tanker);

  const mateB = createSideMatingAssembly(mats, depotB.position, tanker.position, {
    clampXs: [-3.0, 2.5],
    qdX: -0.8,
    glowColor: 0xf59e0b,
    rA: 1.06,
    rB: 0.81,
  });
  stage.add(mateB.group);

  // Subtle orbital velocity track lines (Track B hidden in Phase 1 before Depot B launches!)
  const trackMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.24 });
  const buildTrack = (zOff, yOff) => {
    const pts = [];
    for (let i = -36; i <= 36; i++) {
      const ang = i * 0.012;
      pts.push(new THREE.Vector3(Math.sin(ang) * 145, -144.5 + Math.cos(ang) * 145 + yOff, zOff));
    }
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), trackMat);
    stage.add(line);
    return line;
  };
  buildTrack(-5.0, 3.0);
  const trackB = buildTrack(3.2, 0.4);

  // Phase-aware labels anchored cleanly to each hull with zero occlusion
  const labels = [
    { pos: new THREE.Vector3(-0.6, 5.5, -5.0), text: 'V4 LEO Depot A · Methalox (~3,000 t)', sub: 'Phase 1 · 70 m × 9 m · 6 Raptor Vacuum', color: '#38bdf8', phaseMax: 1 },
    { pos: new THREE.Vector3(-0.6, 5.5, -5.0), text: 'V4 Depot A · Methalox (~3,000 t)', sub: '3.55:1 · Direct South Pole & Mars', color: '#38bdf8', phaseMin: 2, phaseMax: 2 },
    { pos: new THREE.Vector3(-0.6, 5.5, -5.0), text: 'V4 Depot A · Methalox (~3,000 t)', sub: '3.55:1 · EML1 cargo & Mars', color: '#38bdf8', phaseMin: 3, phaseMax: 3 },
    { pos: new THREE.Vector3(-4.2, 5.9, -5.0), text: 'V4 Depot A · Methalox (~3,000 t)', sub: '2,095 t tug draw (70%) + Mars', color: '#38bdf8', phaseMin: 4 },
    { pos: new THREE.Vector3(7.6, 6.4, -1.8), text: '1,200 t Open-Spine Freight Tug', sub: '6× 200 t pallets · Tile-less · Marshaling rack', color: '#22c55e', phaseMin: 4 },
    { pos: new THREE.Vector3(1.6, -0.3, -1.6), text: 'V4 Earth Tanker (Side-Mated)', sub: 'Parallel refueling · ~200 t lift · 9 engines', color: '#c084fc', phaseMax: 1 },
    { pos: new THREE.Vector3(-2.6, 2.5, 3.0), text: 'V4 Depot B · Methane-Heavy (~2,250 t)', sub: '28% LOX / 72% CH₄ vol · Direct South Pole methane', color: '#f59e0b', phaseMin: 2, phaseMax: 2 },
    { pos: new THREE.Vector3(-2.6, 2.5, 3.0), text: 'V4 Depot B · Methane-Heavy (~2,250 t)', sub: '1,150 t LOX / 1,100 t CH₄ · Stages EML1 tankers', color: '#f59e0b', phaseMin: 3 },
    { pos: new THREE.Vector3(1.8, -2.7, 6.5), text: 'V4 Methane Tanker (Side-Mated)', sub: 'Parallel side-by-side transfer active', color: '#e2e8f0', phaseMin: 2 },
    { pos: new THREE.Vector3(-0.2, 0.4, -5.0), text: 'Double Common Bulkhead', sub: 'Vacuum-jacketed · 90.2 K / 111 K · No freeze', color: '#e0f2fe', cutawayOnly: true },
  ];

  stage.userData = {
    earth,
    clouds,
    xferGlow: mateB.group,
    depotA,
    depotB,
    labels,
    setCutaway: (on) => {
      depotA.userData.setCutaway(on);
      depotB.userData.setCutaway(on);
    },
    setPhase: (phase) => {
      const isP1 = phase === 1;
      const isP4 = phase >= 4;
      tankerA.visible = isP1;
      mateA.group.visible = isP1;
      batchTugLEOGroup.visible = isP4;
      depotB.visible = phase >= 2;
      trackB.visible = phase >= 2;
      tanker.visible = phase >= 2;
      mateB.group.visible = phase >= 2;
    },
    update: (dt, t) => {
      earth.rotation.x += dt * 0.008;
      clouds.rotation.copy(earth.rotation);
      const pulse = 0.45 + 0.45 * Math.sin(t * 5.0);
      mateB.glowMat.opacity = pulse;
      mateA.glowMat.opacity = pulse;
      mateTugLEO.glowMat.opacity = pulse;
    },
  };
  return stage;
}

// =========================================================================
// HERO STAGE 2: PAIRED NON-ROTATING (THREE-AXIS-STABILIZED) EML1 METHALOX DEPOT
// =========================================================================
export function createHeroEML1Stage(tex, mats, sunDir) {
  const stage = new THREE.Group();

  // Strictly collinear Earth <-> EML1 Depot <-> Moon axis passing directly through the depot center (0, 0.8, 0.2)!
  // Axis angle (-55° in X-Z) sits nearly perpendicular to sunDir so both Moon (viewed from Earth side) and Earth
  // (viewed 180° opposite from Moon side) display crisp half-lit / quarter relief; radii match EML1's ~1.5× Moon/Earth ratio.
  const axisCenter = new THREE.Vector3(0.0, 0.8, 0.2);
  const axisAngle = (-55 * Math.PI) / 180;
  const toMoonDir = new THREE.Vector3(Math.cos(axisAngle), 0, Math.sin(axisAngle)).normalize();

  const bgEarth = new THREE.Mesh(
    new THREE.SphereGeometry(14.5, 64, 48),
    createEarthMaterial(
      tex.earth.dayTex,
      tex.earth.nightTex,
      tex.earth.specTex,
      tex.earth.normalTex,
      tex.earth.cloudTex,
      sunDir
    )
  );
  bgEarth.position.copy(axisCenter).addScaledVector(toMoonDir, -215);
  bgEarth.rotation.y = 0.65;
  stage.add(bgEarth);
  const bgClouds = new THREE.Mesh(
    new THREE.SphereGeometry(14.7, 56, 40),
    createCloudMaterial(tex.earth.cloudTex, sunDir, 0.78)
  );
  bgClouds.position.copy(bgEarth.position);
  bgClouds.rotation.copy(bgEarth.rotation);
  stage.add(bgClouds);
  const bgAtmo = new THREE.Mesh(
    new THREE.SphereGeometry(15.4, 40, 28),
    createAtmosphereMaterial(sunDir, new THREE.Color(0x3b8bff), 1.25)
  );
  bgAtmo.position.copy(bgEarth.position);
  stage.add(bgAtmo);

  const bgMoon = new THREE.Mesh(
    new THREE.SphereGeometry(15.5, 84, 60),
    createMoonMaterial(tex.moon.diffTex, tex.moon.bumpTex, sunDir, { earthshine: 0.14, bumpStrength: 4.8 })
  );
  bgMoon.position.copy(axisCenter).addScaledVector(toMoonDir, 152);
  bgMoon.rotation.y = -1.15;
  stage.add(bgMoon);

  // Subtle dashed Earth <-> Moon collinear axis guide lines extending symmetrically on both sides of the depot
  const axisMat = new THREE.LineDashedMaterial({
    color: 0x64748b,
    dashSize: 2.2,
    gapSize: 2.0,
    transparent: true,
    opacity: 0.26,
  });
  [
    [18.5, 134],
    [-16.0, -196],
  ].forEach(([d0, d1]) => {
    const p0 = axisCenter.clone().addScaledVector(toMoonDir, d0);
    const p1 = axisCenter.clone().addScaledVector(toMoonDir, d1);
    const axisLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([p0, p1]), axisMat);
    axisLine.computeLineDistances();
    stage.add(axisLine);
  });

  // Stationary Three-Axis-Stabilized Paired Parallel Side-by-Side Depot Assembly (SpaceX side-mating, zero rotary seals!)
  // All three ~70 m hulls align along +X (noses right, aft 6-Raptor-Vacuum clusters left) so axial settling works uniformly.
  const stationFrame = new THREE.Group();
  stage.add(stationFrame);

  // Module 1 (rear-upper ~70 m V4 stretched depot, ~3,000 t methalox)
  const mod1 = createStretchedDepotHull(mats, { variant: 'methalox', spinSettled: false, loxFill: 0.85, ch4Fill: 0.78 });
  mod1.rotation.z = -Math.PI / 2;
  mod1.position.set(-6.2, 2.1, -2.3);
  stationFrame.add(mod1);

  // Module 2 (center ~70 m V4 stretched depot, ~3,000 t methalox)
  const mod2 = createStretchedDepotHull(mats, { variant: 'methalox', spinSettled: false, loxFill: 0.8, ch4Fill: 0.86 });
  attachSideQDPads(mod2, mats, 0.95, 12.2, 1);
  mod2.rotation.z = -Math.PI / 2;
  mod2.position.set(-6.2, 0.0, 1.35);
  stationFrame.add(mod2);

  // Twin rigid open spaceframe cross-truss bridges + fixed gold-MLI LOX/methane cross-feed manifolds linking Module 1 & Module 2
  const pairDelta = new THREE.Vector3().subVectors(mod2.position, mod1.position);
  const pairDist = pairDelta.length();
  const pairDir = pairDelta.clone().normalize();
  const bridgeLen = pairDist - 1.95;
  const bridgeMidY = (mod1.position.y + mod2.position.y) * 0.5;
  const bridgeMidZ = (mod1.position.z + mod2.position.z) * 0.5;
  const bridgeQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), pairDir);

  [-3.2, 2.7].forEach((bx) => {
    const bg = new THREE.Group();
    bg.position.set(bx, bridgeMidY, bridgeMidZ);
    bg.quaternion.copy(bridgeQuat);
    const trussR = 0.56;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, bridgeLen, 6), mats.truss);
      bar.position.set(Math.cos(a) * trussR, 0, Math.sin(a) * trussR);
      bg.add(bar);
    }
    [-bridgeLen * 0.42, 0, bridgeLen * 0.42].forEach((ry) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(trussR, 0.045, 6, 18), mats.steelDark);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = ry;
      bg.add(ring);
    });
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, bridgeLen, 12), mats.mliGold);
    bg.add(core);
    stationFrame.add(bg);
  });

  // Central fixed cryogenic cross-feed jumper pipes (no rotary fluid union!)
  const feedGrp = new THREE.Group();
  feedGrp.position.set(-0.3, bridgeMidY, bridgeMidZ);
  feedGrp.quaternion.copy(bridgeQuat);
  const loxBridge = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, bridgeLen + 0.25, 12), mats.loxBand);
  loxBridge.position.x = -0.34;
  const ch4Bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, bridgeLen + 0.25, 12), mats.ch4Band);
  ch4Bridge.position.x = 0.34;
  const corePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, bridgeLen + 0.25, 14), mats.mliGold);
  const flange = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.22, 0.48), mats.steelDark);
  feedGrp.add(loxBridge, ch4Bridge, corePipe, flange);
  stationFrame.add(feedGrp);

  // Compact radiators & small solar paddles mounted along rear Module 1 (outer side clear of +Z docking flank!)
  [-3.2, 2.7].forEach((xPos) => {
    const rad = new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.6, 0.05), mats.radiator);
    rad.position.set(xPos, mod1.position.y + 3.05, mod1.position.z - 0.55);
    const sol = new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.8, 0.05), mats.solar);
    sol.position.set(xPos, mod1.position.y - 3.15, mod1.position.z - 0.85);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 9.8, 6), mats.steelChrome);
    mast.position.set(xPos, mod1.position.y - 0.05, mod1.position.z - 0.70);
    const stub = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.9, 6), mats.truss);
    stub.rotation.x = Math.PI / 2;
    stub.position.set(xPos, mod1.position.y, mod1.position.z - 0.40);
    stationFrame.add(rad, sol, mast, stub);
  });

  // Lightweight ribbed multilayer sunshade umbrella behind paired depots (-Z, silver/gold MLI octagonal screen)
  const shadeGroup = new THREE.Group();
  const shadePos = new THREE.Vector3(-0.2, 1.35, -6.5);
  const shadeDisc = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 4.8, 0.04, 8), mats.mliSilver);
  shadeDisc.rotation.x = Math.PI / 2;
  shadeDisc.position.copy(shadePos);
  const shadeBack = new THREE.Mesh(new THREE.CylinderGeometry(4.83, 4.83, 0.02, 8), mats.mliGold);
  shadeBack.rotation.x = Math.PI / 2;
  shadeBack.position.set(shadePos.x, shadePos.y, shadePos.z - 0.05);
  [-2.0, 2.0].forEach((bx) => {
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 4.1, 8), mats.truss);
    boom.rotation.x = Math.PI / 2;
    boom.position.set(bx, 1.85, -4.4);
    shadeGroup.add(boom);
  });
  for (let rIdx = 0; rIdx < 8; rIdx++) {
    const ra = (rIdx / 8) * Math.PI * 2 + Math.PI / 8;
    const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 4.72, 6), mats.steelChrome);
    rib.position.set(shadePos.x + Math.cos(ra) * 2.34, shadePos.y + Math.sin(ra) * 2.34, shadePos.z + 0.04);
    rib.rotation.z = ra - Math.PI / 2;
    shadeGroup.add(rib);
  }
  shadeGroup.add(shadeDisc, shadeBack);
  stationFrame.add(shadeGroup);

  // Physically Isolated Multi-Mission Crew Return Reserve Tank (emerald-striped independent cradle atop cross-truss!)
  const resGroup = new THREE.Group();
  resGroup.position.set(-0.2, 4.35, -0.5);
  const resTank = new THREE.Mesh(new THREE.CapsuleGeometry(0.76, 2.25, 12, 24), mats.whitePaint);
  resTank.rotation.z = Math.PI / 2;
  const resStripe = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.46, 24), mats.reserveBand);
  resStripe.rotation.z = Math.PI / 2;
  [-0.82, 0.82].forEach((sx) => {
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 2.9, 8), mats.steelDark);
    strut.position.set(sx, -1.75, -0.45);
    strut.rotation.x = 0.25;
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.79, 0.03, 6, 20), mats.steelChrome);
    hoop.rotation.y = Math.PI / 2;
    hoop.position.x = sx;
    resGroup.add(strut, hoop);
  });
  resGroup.add(resTank, resStripe);
  stationFrame.add(resGroup);

  // Visiting V4 Tile-Less Lunar-Only Shuttle mated PARALLEL SIDE-BY-SIDE on Module 2's +Z docking flank!
  const shuttle = createStarshipVehicle(mats, { role: 'lunar_shuttle', scale: 0.90, legsDeployed: false });
  shuttle.rotation.order = 'ZYX';
  shuttle.rotation.z = -Math.PI / 2; // nose pointed +X, aligned side-by-side with both EML1 depot modules!
  shuttle.rotation.y = 0.42;         // tilts HLS white fairing, solar belt & observation strip toward camera
  shuttle.position.set(-5.9, -1.35, 4.05);
  stage.add(shuttle);

  const shuttleMate = createSideMatingAssembly(mats, mod2.position, shuttle.position, {
    clampXs: [-3.1, 2.5],
    qdX: -0.7,
    glowColor: 0x38bdf8,
    rA: 1.06,
    rB: 0.81,
  });
  stage.add(shuttleMate.group);

  // Phase 4 ONLY: Intermodal cargo handoff — 600 t Saddlebag Lander docked to Module 2 + 1,200 t Open-Spine Tug linked via telescoping gantry rails!
  const batchEML1Group = new THREE.Group();
  const saddlebagEML1 = createSaddlebagLander(mats, { loaded: true, legsDeployed: false, scale: 0.68 });
  saddlebagEML1.rotation.z = -Math.PI / 2;
  saddlebagEML1.position.set(-1.1, -1.65, 4.45);
  batchEML1Group.add(saddlebagEML1);

  const landerMateEML1 = createSideMatingAssembly(mats, mod2.position, saddlebagEML1.position, {
    clampXs: [-0.4, 3.0],
    qdX: 1.3,
    glowColor: 0x38bdf8,
    rA: 1.06,
    rB: 0.66,
  });
  batchEML1Group.add(landerMateEML1.group);

  const batchTugEML1 = createBatchFreightTug(mats, { loaded: true, scale: 0.72 });
  batchTugEML1.rotation.z = -Math.PI / 2;
  batchTugEML1.position.set(-6.4, -3.25, 8.75);
  batchEML1Group.add(batchTugEML1);

  // Rigid twin telescoping rack-and-pinion cargo-transfer gantry rails bridging the Tug cargo spine directly to the Saddlebag Lander cargo ring
  const gantryStart = new THREE.Vector3(1.05, -2.55, 7.65);
  const gantryEnd = new THREE.Vector3(1.05, -1.45, 5.65);
  const gDelta = new THREE.Vector3().subVectors(gantryEnd, gantryStart);
  const gQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), gDelta.clone().normalize());
  [-0.95, 0.95].forEach((dx) => {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, gDelta.length() + 1.1, 8), mats.steelChrome);
    rail.position.addVectors(gantryStart, gantryEnd).multiplyScalar(0.5);
    rail.position.x += dx;
    rail.quaternion.copy(gQuat);
    const guide = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, gDelta.length() + 0.9, 6), mats.reserveBand);
    guide.position.copy(rail.position);
    guide.position.y += 0.1;
    guide.quaternion.copy(gQuat);
    batchEML1Group.add(rail, guide);
  });
  const transitCassette = createCargoCassette(mats, 1.35, 0.68, 0.72, 2, true);
  transitCassette.position.addVectors(gantryStart, gantryEnd).multiplyScalar(0.5);
  batchEML1Group.add(transitCassette);
  batchEML1Group.visible = false;
  stage.add(batchEML1Group);

  // Optional Mass-Driver LOX Catcher Frame mounted along the Moonward EML1 axis + incoming canisters!
  const catcherGroup = new THREE.Group();
  catcherGroup.position.copy(axisCenter).addScaledVector(toMoonDir, 15.5);
  catcherGroup.position.y = 1.6;
  catcherGroup.lookAt(bgMoon.position);
  const moonCanisterOrigin = axisCenter.clone().addScaledVector(toMoonDir, 136);
  for (let i = 0; i < 6; i++) {
    const rad = 2.6 - i * 0.25;
    const coil = new THREE.Mesh(
      new THREE.TorusGeometry(rad, 0.10, 10, 28),
      i % 2 === 0 ? mats.truss : mats.loxBand
    );
    coil.position.z = -i * 1.15;
    catcherGroup.add(coil);
  }
  for (let s = 0; s < 4; s++) {
    const a = (s / 4) * Math.PI * 2;
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 6.2, 6), mats.truss);
    rail.rotation.x = Math.PI / 2;
    rail.position.set(Math.cos(a) * 1.9, Math.sin(a) * 1.9, -2.9);
    catcherGroup.add(rail);
  }
  stage.add(catcherGroup);

  // Incoming glowing mass-driver LOX canisters
  const canisters = [];
  for (let i = 0; i < 6; i++) {
    const can = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.18, 0.55, 6, 10),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
    );
    can.userData.phase = i / 6;
    stage.add(can);
    canisters.push(can);
  }

  const labels = [
    { pos: new THREE.Vector3(1.2, 3.3, 1.35), text: 'Paired V4 Depot Modules (~6,000 t)', sub: '2× 70 m · Side-by-side · Non-rotating', color: '#38bdf8' },
    { pos: new THREE.Vector3(-0.2, 6.2, -0.5), text: 'Isolated Crew Return Reserve', sub: 'Independent multi-mission tank', color: '#10b981' },
    { pos: new THREE.Vector3(2.8, -3.1, 4.4), text: 'V4 Lunar-Only Shuttle (Side-Mated)', sub: '6 Vacuum engines · Parallel LOX & methane transfer', color: '#e2e8f0', phaseMin: 3, phaseMax: 3, massDriver: false },
    { pos: new THREE.Vector3(2.8, -3.1, 4.4), text: 'V4 Lunar-Only Shuttle (Side-Mated)', sub: '6 Vacuum engines · Cargo & methane refueling', color: '#e2e8f0', phaseMin: 3, phaseMax: 3, massDriver: true },
    { pos: new THREE.Vector3(7.2, -1.6, 4.6), text: '600 t Saddlebag Flatbed Lander', sub: '2 sorties / batch · Low-CG cargo ring · 130 t dry', color: '#e2e8f0', phaseMin: 4 },
    { pos: new THREE.Vector3(-4.8, -4.5, 8.9), text: '1,200 t Open-Spine Freight Tug', sub: 'All-propulsive · Gantry rail pallet transfer', color: '#22c55e', phaseMin: 4 },
    { pos: new THREE.Vector3(catcherGroup.position.x + 1.8, catcherGroup.position.y + 3.2, catcherGroup.position.z), text: 'Mass-Driver LOX Catcher', sub: '~4.5× EML1 leverage · 0 t Earth methane', color: '#7dd3fc', phaseMin: 3, massDriver: true },
    { pos: new THREE.Vector3(2.6, 0.4, 1.35), text: 'Double Common Bulkhead', sub: 'Vacuum-jacketed · 90.2 K / 111 K · No freeze', color: '#e0f2fe', cutawayOnly: true },
  ];

  stage.userData = {
    labels,
    setCutaway: (on) => {
      mod1.userData.setCutaway(on);
      mod2.userData.setCutaway(on);
    },
    setPhase: (phase, massDriverOn = false) => {
      const hasMD = phase >= 3 && !!massDriverOn;
      const isP4 = phase >= 4;
      shuttle.visible = !isP4;
      shuttleMate.group.visible = !isP4;
      batchEML1Group.visible = isP4;
      catcherGroup.visible = hasMD;
      canisters.forEach((c) => (c.visible = hasMD));
    },
    update: (dt, t) => {
      // Three-axis stabilized (non-rotating) parallel side-by-side depot; animate active cryogenic transfer glow
      const glowPulse = 0.45 + 0.45 * Math.sin(t * 4.8);
      shuttleMate.glowMat.opacity = glowPulse;
      landerMateEML1.glowMat.opacity = glowPulse;
      // Slow, gentle linear pallet handoff across telescoping gantry rails in Phase 4 (2 cm/s orbital concept)
      if (batchEML1Group.visible) {
        const u = 0.5 + 0.42 * Math.sin(t * 0.55);
        transitCassette.position.lerpVectors(gantryStart, gantryEnd, u);
        transitCassette.position.y += 0.28;
      }
      // Incoming mass-driver LOX canisters streaming straight along the Moon -> EML1 axis into the catcher
      if (catcherGroup.visible) {
        canisters.forEach((can) => {
          const u = (can.userData.phase + t * 0.18) % 1;
          can.position.lerpVectors(moonCanisterOrigin, catcherGroup.position, Math.pow(u, 0.85));
          can.lookAt(catcherGroup.position);
          can.rotateX(Math.PI / 2);
        });
      }
    },
  };
  return stage;
}

// Phase 3–4 Buried Horizontal Lunar Starship V4–Derived Habitat (~70 m × 9 m at exact 0.88 diorama scale!)
// Entire internal volume (aft LOX bay + mid methane bay + forward payload ogive) converted into 2-deck pressurized space.
function createBuriedStarshipHabitat(mats, moundMatOpaque, moundMatGhost, { variant = 'primary' } = {}) {
  const isExpansion = variant === 'expansion';
  const g = new THREE.Group();
  const s = 0.88; // matches standing V4 shuttles on Pad 1 & Pad 2 (14.0 * 0.88 = 12.32 units = 70 m!)
  const inner = new THREE.Group();
  inner.scale.setScalar(s);
  g.add(inner);

  const r = 0.90;
  const cy = 1.06;
  const aftX = -7.0;
  const noseStartX = 3.6;
  const noseH = 3.4;

  // Heavy sintered-regolith saddle cradles supporting horizontal V4 fuselage
  [-5.4, -2.1, 1.2, 4.1].forEach((cx) => {
    const cradle = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, r * 1.95), mats.steelDark);
    cradle.position.set(cx, 0.28, 0);
    cradle.receiveShadow = true;
    inner.add(cradle);
  });

  // Outer horizontal Lunar Starship V4 fuselage (switches to translucent glass in Cutaway 'C'!)
  const aftBarrelLen = 7.15; // former LOX + CH4 stainless steel barrel (x: -7.0 .. +0.15)
  const aftBarrel = new THREE.Mesh(new THREE.CylinderGeometry(r, r, aftBarrelLen, 36), mats.steel);
  aftBarrel.rotation.z = -Math.PI / 2;
  aftBarrel.position.set(aftX + aftBarrelLen * 0.5, cy, 0);
  aftBarrel.castShadow = true;

  const fwdBarrelLen = 3.45; // thermal-white HLS upper barrel (x: +0.15 .. +3.60)
  const fwdBarrel = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.004, r * 1.004, fwdBarrelLen, 36), mats.hlsWhite);
  fwdBarrel.rotation.z = -Math.PI / 2;
  fwdBarrel.position.set(aftX + aftBarrelLen + fwdBarrelLen * 0.5, cy, 0);
  fwdBarrel.castShadow = true;

  const noseShell = new THREE.Mesh(createOgiveGeometry(r, noseH, 36), mats.hlsWhite);
  noseShell.rotation.z = -Math.PI / 2;
  noseShell.position.set(noseStartX, cy, 0);
  noseShell.castShadow = true;

  const outerHullEntries = [
    { mesh: aftBarrel, opaqueMat: mats.steel },
    { mesh: fwdBarrel, opaqueMat: mats.hlsWhite },
    { mesh: noseShell, opaqueMat: mats.hlsWhite },
  ];
  inner.add(aftBarrel, fwdBarrel, noseShell);

  // Subtle Lunar Starship V4 signature collar bands + exposed forward cupola panoramic window (facing +Z/+X!)
  const solarTrim = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.012, r * 1.012, 0.42, 32, 1, true), mats.solar);
  solarTrim.rotation.z = -Math.PI / 2;
  solarTrim.position.set(noseStartX - 0.02, cy, 0);
  const habAccent = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.014, r * 1.014, 0.22, 32, 1, true), mats.reserveBand);
  habAccent.rotation.z = -Math.PI / 2;
  habAccent.position.set(noseStartX + 0.24, cy, 0);
  inner.add(solarTrim, habAccent);

  const cupRBot = ogiveRadius(r, 0.16) * 1.016;
  const cupRTop = ogiveRadius(r, 0.42) * 1.016;
  const cupolaWin = new THREE.Mesh(
    new THREE.CylinderGeometry(cupRTop, cupRBot, 0.88, 24, 1, true, -0.82, 1.64),
    mats.cabinGlass
  );
  cupolaWin.rotation.z = -Math.PI / 2;
  cupolaWin.position.set(noseStartX + noseH * 0.29, cy, 0);
  inner.add(cupolaWin);

  // Exposed aft steel ring (engines removed) + bolted pressurized EVA airlock vestibule, suitports & entry ramp (-X end)
  const aftCollar = new THREE.Mesh(new THREE.TorusGeometry(r * 1.02, 0.055, 8, 32), mats.steelDark);
  aftCollar.rotation.y = Math.PI / 2;
  aftCollar.position.set(aftX, cy, 0);
  const aftBulk = new THREE.Mesh(
    new THREE.SphereGeometry(r * 0.99, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.5),
    mats.steelChrome
  );
  aftBulk.rotation.z = Math.PI / 2;
  aftBulk.scale.set(1, 0.42, 1);
  aftBulk.position.set(aftX, cy, 0);
  const airlockTunnel = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, 1.45, 20), mats.hlsWhite);
  airlockTunnel.rotation.z = Math.PI / 2;
  airlockTunnel.position.set(aftX - 0.96, cy - 0.18, 0);
  airlockTunnel.castShadow = true;
  const airlockTrim = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.045, 8, 20), mats.reserveBand);
  airlockTrim.rotation.y = Math.PI / 2;
  airlockTrim.position.set(aftX - 1.66, cy - 0.18, 0);
  const hatchDoor = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.78, 0.56), mats.steelDark);
  hatchDoor.position.set(aftX - 1.70, cy - 0.22, 0);
  const hatchGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 0.20, 0.28),
    new THREE.MeshBasicMaterial({ color: 0xfef08a, toneMapped: false })
  );
  hatchGlass.position.set(aftX - 1.71, cy - 0.02, 0);
  const airlockStands = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.34, 0.95), mats.steelDark);
  airlockStands.position.set(aftX - 1.05, 0.17, 0);
  const ramp = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.08, 0.82), mats.truss);
  ramp.position.set(aftX - 2.28, 0.24, 0);
  ramp.rotation.z = 0.28;
  const evaApron = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 2.8), mats.steelDark);
  evaApron.position.set(aftX - 2.45, 0.06, 0);
  evaApron.receiveShadow = true;
  inner.add(aftCollar, aftBulk, airlockTunnel, airlockTrim, hatchDoor, hatchGlass, airlockStands, ramp, evaApron);

  // Thick solid beveled regolith overburden vault shielding barrel from radiation, micrometeoroids & thermal swings
  const vaultShape = new THREE.Shape();
  vaultShape.moveTo(-2.55, 0);
  vaultShape.quadraticCurveTo(-2.05, 1.85, -1.12, 2.38);
  vaultShape.quadraticCurveTo(0, 2.72, 1.12, 2.38);
  vaultShape.quadraticCurveTo(2.05, 1.85, 2.55, 0);
  vaultShape.closePath();
  const vaultLen = 9.35; // covers x: -6.10 .. +3.25 so aft airlock collar & white cupola nosecone remain clearly recognizable!
  const vaultGeo = new THREE.ExtrudeGeometry(vaultShape, {
    depth: vaultLen,
    bevelEnabled: true,
    bevelThickness: 0.52,
    bevelSize: 0.32,
    bevelSegments: 3,
  });
  vaultGeo.rotateY(Math.PI / 2); // extrude depth runs along +X
  const habMound = new THREE.Mesh(vaultGeo, moundMatOpaque);
  habMound.position.set(-6.10, -0.06, 0);
  habMound.castShadow = true;
  habMound.receiveShadow = true;
  inner.add(habMound);

  // Molded steel retaining-wall collar rings framing both ends where the Starship hull enters the regolith vault
  [-6.56, 3.68].forEach((rx) => {
    const collar = new THREE.Mesh(
      new THREE.TorusGeometry(r * 1.14, 0.14, 8, 28, Math.PI),
      mats.steelDark
    );
    collar.rotation.y = Math.PI / 2;
    collar.position.set(rx, cy - 0.05, 0);
    inner.add(collar);
  });

  // Top-ridge life-support thermal radiators, atmospheric scrubber vents & comms mast protruding cleanly above regolith
  [-3.2, 0.8].forEach((rx) => {
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.45, 0.7), mats.steelDark);
    plinth.position.set(rx, 2.52, 0);
    const rad = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.45, 0.07), mats.radiator);
    rad.position.set(rx, 3.45, 0);
    rad.castShadow = true;
    const scrub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.58, 12), mats.hlsWhite);
    scrub.position.set(rx + 1.55, 2.68, -0.28);
    inner.add(plinth, rad, scrub);
  });
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.065, 2.35, 6), mats.truss);
  mast.position.set(2.55, 3.55, -0.35);
  const dish = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.20, 14, 1, true), mats.hlsWhite);
  dish.rotation.x = Math.PI * 0.62;
  dish.position.set(2.55, 4.65, -0.25);
  const beacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0x34d399, toneMapped: false })
  );
  beacon.position.set(-4.95, 2.92, 0);
  inner.add(mast, dish, beacon);

  // ---- FULL-HULL PRESSURIZED INTERIOR (100% converted to habitable decks — zero propellant tanks! Visible in Cutaway 'C') ----
  const interior = new THREE.Group();
  interior.visible = false;
  const floorMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.55, metalness: 0.35, side: THREE.DoubleSide });
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.50, metalness: 0.40, side: THREE.DoubleSide });
  const greenPlantMat = new THREE.MeshStandardMaterial({
    color: 0x22c55e,
    emissive: new THREE.Color(0x16a34a),
    emissiveIntensity: 0.72,
    roughness: 0.7,
    side: THREE.DoubleSide,
  });

  // Two continuous longitudinal aluminum deck floors spanning aft bulkhead straight into nose ogive
  const lowerDeck = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.06, r * 1.66), floorMat);
  lowerDeck.position.set(-0.75, cy - 0.34, 0);
  const upperDeck = new THREE.Mesh(new THREE.BoxGeometry(11.3, 0.055, r * 1.72), floorMat);
  upperDeck.position.set(-0.95, cy + 0.14, 0);
  interior.add(lowerDeck, upperDeck);

  // Structural circular ring pressure bulkheads with open central inter-bay hatch passageways
  [-4.1, -0.6, 3.0].forEach((bx) => {
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.32, r * 0.94, 24), wallMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(bx, cy, 0);
    const frame = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.035, 6, 16), mats.steelDark);
    frame.rotation.y = Math.PI / 2;
    frame.position.set(bx, cy, 0);
    interior.add(ring, frame);
  });

  // Subtle glowing zone ceiling LED rails & atmospheric tint strips so each full-hull deck reads clearly on cutaway
  const zones = isExpansion
    ? [
        { x0: -6.75, x1: -4.2, color: 0xe0f2fe }, // 1. Aft medical clinic & pressurized cross-tunnel hub
        { x0: -4.0,  x1: -0.7, color: 0x86efac }, // 2. Expanded agricultural hydroponics bay A
        { x0: -0.5,  x1: 2.9,  color: 0x4ade80 }, // 3. Expanded agricultural hydroponics & bioregenerative bay B
        { x0: 3.1,   x1: 5.7,  color: 0xfde68a }, // 4. Crew recreation atrium & sunlit observation lounge
      ]
    : [
        { x0: -6.75, x1: -4.2, color: 0xe0f2fe }, // 1. Aft EVA suitport staging & robotics workshop (former aft LOX bay)
        { x0: -4.0,  x1: -0.7, color: 0x38bdf8 }, // 2. Science, geology & medical lab (former fwd LOX bay)
        { x0: -0.5,  x1: 2.9,  color: 0xfde68a }, // 3. Crew quarters, galley & wardroom (former liquid methane bay)
        { x0: 3.1,   x1: 5.7,  color: 0x86efac }, // 4. Hydroponics greenhouse & nose cupola lounge (former payload bay)
      ];
  zones.forEach((z) => {
    const len = z.x1 - z.x0;
    const xm = (z.x0 + z.x1) * 0.5;
    const ledMat = new THREE.MeshBasicMaterial({ color: z.color, toneMapped: false });
    const topStrip = new THREE.Mesh(new THREE.BoxGeometry(len - 0.14, 0.07, 0.24), ledMat);
    topStrip.position.set(xm, cy + 0.66, -0.05);
    const lowStrip = new THREE.Mesh(new THREE.BoxGeometry(len - 0.14, 0.05, 0.18), ledMat);
    lowStrip.position.set(xm, cy + 0.08, -0.05);
    const tintMat = new THREE.MeshBasicMaterial({ color: z.color, transparent: true, opacity: 0.22, depthWrite: false });
    const glowVol = new THREE.Mesh(new THREE.BoxGeometry(len - 0.10, r * 1.38, r * 1.36), tintMat);
    glowVol.position.set(xm, cy + 0.02, 0);
    interior.add(topStrip, lowStrip, glowVol);
  });

  // Zone 1 furniture: EVA suit locker pods + workshop bench
  for (let i = 0; i < 4; i++) {
    const suit = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.22, 4, 8), mats.hlsWhite);
    suit.position.set(-6.35 + i * 0.56, cy - 0.08, -0.34);
    interior.add(suit);
  }
  const workBench = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.22, 0.52), mats.steelDark);
  workBench.position.set(-5.45, cy + 0.28, -0.12);
  interior.add(workBench);

  // Zone 2–4 interior outfitting tailored to habitat role
  if (isExpansion) {
    // Full double-bay vertical hydroponics trays + recreation lounge seating in nosecone
    [-3.1, -1.65, 0.35, 1.95].forEach((gx) => {
      [-0.18, 0.32].forEach((gyOff) => {
        const tray = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.19, 1.06), greenPlantMat);
        tray.position.set(gx, cy + gyOff, -0.06);
        interior.add(tray);
      });
    });
    const lounge = new THREE.Mesh(
      new THREE.BoxGeometry(1.85, 0.22, 0.72),
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.6 })
    );
    lounge.position.set(4.15, cy - 0.19, 0);
    interior.add(lounge);
  } else {
    // Zone 2 furniture: Science & medical laboratory console racks
    [-3.25, -2.25, -1.30].forEach((lx) => {
      const rackU = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 0.48), mats.hlsWhite);
      rackU.position.set(lx, cy + 0.38, -0.28);
      const rackL = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.36, 0.52), mats.steelDark);
      rackL.position.set(lx, cy - 0.13, -0.18);
      interior.add(rackU, rackL);
    });

    // Zone 3 furniture: Crew quarter cabin dividers (upper deck) + communal wardroom dining table (lower deck)
    for (let c = 0; c < 4; c++) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.52, r * 1.15), wallMat);
      wall.position.set(-0.05 + c * 0.78, cy + 0.42, -0.16);
      interior.add(wall);
    }
    const table = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.18, 0.58), new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.6 }));
    table.position.set(1.2, cy - 0.20, 0.04);
    interior.add(table);

    // Zone 4 furniture: Stacked emerald hydroponics plant racks tapering inside the forward ogive nosecone
    [[3.75, 1.12, 0.96], [4.95, 1.02, 0.62]].forEach(([gx, glen, gw]) => {
      [-0.18, 0.32].forEach((gyOff) => {
        const tray = new THREE.Mesh(new THREE.BoxGeometry(glen, 0.18, gw), greenPlantMat);
        tray.position.set(gx, cy + gyOff, -0.06);
        interior.add(tray);
      });
    });
  }

  inner.add(interior);

  g.userData.setCutaway = (on) => {
    habMound.material = on ? moundMatGhost : moundMatOpaque;
    habMound.castShadow = !on;
    outerHullEntries.forEach(({ mesh, opaqueMat }) => {
      mesh.material = on ? mats.steelCutaway : opaqueMat;
      mesh.castShadow = !on;
    });
    interior.visible = on;
  };
  return g;
}

// True 1:1 scale suited lunar EVA astronaut (~1.90 m tall = 0.334 diorama units at 12.32 units = 70 m Starship V4!)
function createAstronaut(sharedMats, { stripeMat, pose = 'stand', staff = false } = {}) {
  const g = new THREE.Group();
  const rig = new THREE.Group();
  rig.scale.setScalar(0.176); // exact 12.32 / 70.0 diorama units per meter
  g.add(rig);

  const { suitWhite, visorGold, bootDark, ledCyan } = sharedMats;
  const addPart = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    rig.add(m);
    return m;
  };

  // Boots & pressurized legs (planted cleanly at y = 0)
  const stride = pose === 'walk' ? 0.28 : 0.0;
  addPart(new THREE.BoxGeometry(0.20, 0.14, 0.30), bootDark, -0.14, 0.07, stride * 0.45);
  addPart(new THREE.BoxGeometry(0.20, 0.14, 0.30), bootDark,  0.14, 0.07, -stride * 0.45);
  addPart(new THREE.CylinderGeometry(0.11, 0.10, 0.78, 8), suitWhite, -0.14, 0.52, stride * 0.22, -stride);
  addPart(new THREE.CylinderGeometry(0.11, 0.10, 0.78, 8), suitWhite,  0.14, 0.52, -stride * 0.22, stride);
  addPart(new THREE.CylinderGeometry(0.118, 0.118, 0.10, 8), stripeMat, -0.14, 0.62, stride * 0.14, -stride);
  addPart(new THREE.CylinderGeometry(0.118, 0.118, 0.10, 8), stripeMat,  0.14, 0.62, -stride * 0.14, stride);

  // Hard upper torso, chest control module & PLSS life-support backpack
  addPart(new THREE.BoxGeometry(0.48, 0.60, 0.32), suitWhite, 0, 1.19, 0);
  addPart(new THREE.BoxGeometry(0.24, 0.18, 0.10), bootDark, 0, 1.24, 0.19);
  addPart(new THREE.BoxGeometry(0.44, 0.68, 0.26), suitWhite, 0, 1.27, -0.26);
  addPart(new THREE.BoxGeometry(0.36, 0.07, 0.18), stripeMat, 0, 1.62, -0.26);
  addPart(new THREE.SphereGeometry(0.038, 6, 6), ledCyan, 0.14, 1.54, -0.39);

  // Helmet & reflective gold solar sun-visor (top at ~1.90 m)
  addPart(new THREE.SphereGeometry(0.215, 12, 10), suitWhite, 0, 1.68, 0.01);
  addPart(new THREE.SphereGeometry(0.188, 12, 10, -Math.PI * 0.42, Math.PI * 0.84, Math.PI * 0.18, Math.PI * 0.58), visorGold, 0, 1.69, 0.055);

  // Articulated arms (natural stand, walking stride, or raised pointing/waving arm)
  const rArmRx = pose === 'wave' ? -2.25 : staff ? -0.68 : -stride * 0.9;
  const rArmRz = pose === 'wave' ? -0.35 : -0.16;
  const rArmY  = pose === 'wave' ? 1.62 : 1.16;
  const rArmZ  = pose === 'wave' ? 0.14 : staff ? 0.18 : 0;
  addPart(new THREE.CylinderGeometry(0.085, 0.075, 0.58, 8), suitWhite, -0.32, 1.16, stride * 0.15, stride * 0.9, 0, 0.16);
  addPart(new THREE.CylinderGeometry(0.085, 0.075, 0.58, 8), suitWhite,  0.32, rArmY, rArmZ, rArmRx, 0, rArmRz);
  addPart(new THREE.CylinderGeometry(0.093, 0.093, 0.08, 8), stripeMat, -0.33, 1.26, stride * 0.10, stride * 0.9, 0, 0.16);

  if (staff) {
    addPart(new THREE.CylinderGeometry(0.025, 0.025, 2.05, 6), bootDark, 0.39, 1.02, 0.38, 0.06);
    addPart(new THREE.SphereGeometry(0.06, 6, 6), ledCyan, 0.39, 2.06, 0.44);
  }
  return g;
}

// =========================================================================
// HERO STAGE 3: REGOLITH-SHIELDED LUNAR SURFACE METHALOX DEPOT DIORAMA
// =========================================================================
export function createHeroSurfaceStage(tex, mats, sunDir) {
  const stage = new THREE.Group();

  // Blue 4K Earth hovering LOW near the Lunar South Pole crater horizon!
  const skyEarth = new THREE.Mesh(
    new THREE.SphereGeometry(12.2, 64, 48),
    createEarthMaterial(
      tex.earth.dayTex,
      tex.earth.nightTex,
      tex.earth.specTex,
      tex.earth.normalTex,
      tex.earth.cloudTex,
      sunDir
    )
  );
  skyEarth.position.set(-46, 23, -148);
  skyEarth.rotation.set(0.18, -1.9, 0.12);
  stage.add(skyEarth);
  const skyClouds = new THREE.Mesh(
    new THREE.SphereGeometry(12.38, 56, 40),
    createCloudMaterial(tex.earth.cloudTex, sunDir, 0.8)
  );
  skyClouds.position.copy(skyEarth.position);
  skyClouds.rotation.copy(skyEarth.rotation);
  stage.add(skyClouds);
  const skyAtmo = new THREE.Mesh(
    new THREE.SphereGeometry(12.95, 40, 28),
    createAtmosphereMaterial(sunDir, new THREE.Color(0x3b8bff), 1.3)
  );
  skyAtmo.position.copy(skyEarth.position);
  stage.add(skyAtmo);

  // Sculpted high-resolution cratered lunar terrain (160 x 160 units)
  const size = 190;
  const segs = 128;
  const terrGeo = new THREE.PlaneGeometry(size, size, segs, segs);
  terrGeo.rotateX(-Math.PI / 2);
  const posAttr = terrGeo.attributes.position;

  const heightAt = (x, z) => {
    const r = Math.hypot(x, z);
    // Keep central industrial & Phase 3–4 twin-habitat plateau (~r < 37) flat & graded
    const flatMask = Math.min(1, Math.max(0, (r - 37) / 20));
    const fm = flatMask * flatMask * (3 - 2 * flatMask);
    // Rolling ridges & distant crater rim wall
    const ridge =
      Math.sin(x * 0.065) * Math.cos(z * 0.055) * 3.8 +
      Math.sin(x * 0.16 + z * 0.12) * 1.1 +
      Math.max(0, (r - 58) * 0.26);
    // Several carved nearby craters outside flat zone
    const craters = [
      [-42, -26, 12, 2.2],
      [44, -32, 15, 2.6],
      [-38, 36, 10, 1.8],
      [36, 38, 11, 1.9],
      [0, -56, 18, 3.0],
    ];
    let cH = 0;
    for (const [cx, cz, cr, cd] of craters) {
      const d = Math.hypot(x - cx, z - cz) / cr;
      if (d < 1.35) {
        if (d < 0.85) cH -= cd * (1 - (d / 0.85) ** 2);
        else cH += cd * 0.36 * Math.exp(-Math.pow((d - 1.0) * 5.2, 2));
      }
    }
    return (ridge + cH) * fm;
  };

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    posAttr.setY(i, heightAt(x, z));
  }
  terrGeo.computeVertexNormals();

  const regolithMat = new THREE.MeshStandardMaterial({
    map: tex.regolith,
    bumpMap: tex.regolith,
    bumpScale: 0.25,
    roughness: 0.96,
    metalness: 0.0,
  });
  const terrain = new THREE.Mesh(terrGeo, regolithMat);
  terrain.receiveShadow = true;
  stage.add(terrain);

  // Scattered lunar rocks/boulders along perimeter
  const rockGeo = new THREE.DodecahedronGeometry(1, 0);
  for (let i = 0; i < 48; i++) {
    const ang = (i * 2.39996) % (Math.PI * 2);
    const rad = 39 + (i % 7) * 8.0;
    const rx = Math.cos(ang) * rad;
    const rz = Math.sin(ang) * rad;
    const rock = new THREE.Mesh(rockGeo, regolithMat);
    const s = 0.28 + ((i * 17) % 10) * 0.11;
    rock.scale.set(s * 1.3, s * 0.75, s);
    rock.position.set(rx, heightAt(rx, rz) + s * 0.25, rz);
    rock.rotation.set(i, i * 0.7, i * 0.3);
    rock.castShadow = true;
    rock.receiveShadow = true;
    stage.add(rock);
  }

  // ---- REGOLITH-BERMED / BURIED NBP METHALOX TANK FARM (x = -9, z = 2) ----
  const depotGroup = new THREE.Group();
  depotGroup.position.set(-10, 0, 2);
  stage.add(depotGroup);

  // Horizontal buried NBP cryogenic tanks (3x LOX + 1x LCH4 + 1x isolated Crew Return Reserve)
  const tankSpecs = [
    { z: -4.2, colorMat: mats.loxBand, liqMat: mats.loxLiquid, rad: 1.05, len: 5.8 },
    { z: -1.7, colorMat: mats.loxBand, liqMat: mats.loxLiquid, rad: 1.05, len: 5.8 },
    { z: 0.8,  colorMat: mats.loxBand, liqMat: mats.loxLiquid, rad: 1.05, len: 5.8 },
    { z: 3.3,  colorMat: mats.ch4Band, liqMat: mats.ch4Liquid, rad: 1.05, len: 5.8 },
  ];
  const tankCutawayMeshes = [];
  const tankLiquids = [];
  tankSpecs.forEach((sp) => {
    const shell = new THREE.Mesh(new THREE.CapsuleGeometry(sp.rad, sp.len, 10, 20), mats.steel);
    shell.rotation.z = Math.PI / 2;
    shell.position.set(0, sp.rad + 0.18, sp.z);
    shell.castShadow = true;
    depotGroup.add(shell);
    tankCutawayMeshes.push(shell);

    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(sp.rad + 0.03, sp.rad + 0.03, 0.32, 20), sp.colorMat);
    stripe.rotation.z = Math.PI / 2;
    stripe.position.set(2.4, sp.rad + 0.18, sp.z);
    depotGroup.add(stripe);

    // Internal liquid cylinder (shown in cutaway)
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(sp.rad * 0.85, sp.rad * 0.85, sp.len * 0.92, 18), sp.liqMat);
    liq.rotation.z = Math.PI / 2;
    liq.position.set(0, sp.rad + 0.08, sp.z);
    liq.visible = false;
    depotGroup.add(liq);
    tankLiquids.push(liq);

    // Concrete/sintered cradle legs
    [-2.0, 2.0].forEach((cx) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.55, sp.rad * 1.6), mats.steelDark);
      leg.position.set(cx, 0.25, sp.z);
      depotGroup.add(leg);
    });
  });

  // Sculpted regolith overburden mound (~0.5–1.0 m shielding covering tanks — DoubleSide so zero backface culling!)
  const moundMatOpaque = new THREE.MeshStandardMaterial({
    map: tex.regolith,
    color: 0x9c9d9f,
    roughness: 0.98,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
  const moundMatGhost = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.9,
    transparent: true,
    opacity: 0.15,
    wireframe: false,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const moundGeo = new THREE.CylinderGeometry(3.2, 5.2, 11.2, 20, 1, false, 0, Math.PI);
  moundGeo.rotateZ(Math.PI / 2);
  moundGeo.rotateY(Math.PI / 2);
  const mound = new THREE.Mesh(moundGeo, moundMatOpaque);
  mound.scale.set(0.95, 0.88, 1.0);
  mound.position.set(-0.6, 0.0, -0.45);
  mound.castShadow = true;
  mound.receiveShadow = true;
  depotGroup.add(mound);

  // Isolated Multi-Mission Crew Return Reserve Tank (outside main mound, emerald-striped!)
  const resTank = new THREE.Mesh(new THREE.CapsuleGeometry(0.88, 3.6, 10, 20), mats.whitePaint);
  resTank.rotation.z = Math.PI / 2;
  resTank.position.set(0.5, 1.15, 6.8);
  resTank.castShadow = true;
  const resBand = new THREE.Mesh(new THREE.CylinderGeometry(0.91, 0.91, 0.45, 22), mats.reserveBand);
  resBand.rotation.z = Math.PI / 2;
  resBand.position.set(0.5, 1.15, 6.8);
  depotGroup.add(resTank, resBand);

  // Vertical deep-space thermal radiator panels behind mound
  for (let i = 0; i < 3; i++) {
    const rad = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.2, 2.2), mats.radiator);
    rad.position.set(-5.8, 1.8, -3.2 + i * 3.0);
    rad.castShadow = true;
    depotGroup.add(rad);
  }

  // ---- GENERIC MODULAR ISRU OXYGEN PLANT (x = -12, z = -12; process kept open!) ----
  const isru = new THREE.Group();
  isru.position.set(-12, 0, -12);
  const isruPad = new THREE.Mesh(new THREE.BoxGeometry(9.5, 0.25, 7.2), mats.steelDark);
  isruPad.position.y = 0.12;
  isruPad.receiveShadow = true;
  isru.add(isruPad);
  // 3 modular cylindrical reactor/liquefier bays
  [-2.8, 0, 2.8].forEach((bx, idx) => {
    const vessel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.92, 0.92, 3.6 + (idx === 1 ? 0.8 : 0), 18),
      idx === 1 ? mats.mliGold : mats.whitePaint
    );
    vessel.position.set(bx, 2.0, -0.8);
    vessel.castShadow = true;
    isru.add(vessel);
  });
  // Generic feedstock hopper + angled conveyor (works for regolith or icy feedstock)
  const hopper = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.45, 1.8, 8), mats.truss);
  hopper.position.set(-3.2, 2.8, 1.9);
  hopper.castShadow = true;
  const conveyor = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.25, 0.65), mats.steelDark);
  conveyor.position.set(-1.3, 2.1, 1.6);
  conveyor.rotation.z = 0.34;
  isru.add(hopper, conveyor);
  // ISRU vertical cooling radiators
  const isruRad = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.6, 0.08), mats.radiator);
  isruRad.position.set(0.5, 3.1, -3.2);
  isruRad.castShadow = true;
  isru.add(isruRad);
  stage.add(isru);

  // ---- DUAL-USE LUNAR-NIGHT BACKUP POWER STATION (SOFC / Methalox Turbine, x = -11, z = 13.5) ----
  const powerHub = new THREE.Group();
  powerHub.position.set(-11, 0, 13.5);
  const pBase = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.25, 3.8), mats.steelDark);
  pBase.position.y = 0.12;
  powerHub.add(pBase);
  [-1.3, 1.3].forEach((px) => {
    const unit = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.7, 2.4), mats.whitePaint);
    unit.position.set(px, 1.05, 0);
    unit.castShadow = true;
    const led = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 0.08), mats.reserveBand);
    led.position.set(px, 1.65, 1.22);
    powerHub.add(unit, led);
  });
  const pRad = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.9, 0.08), mats.radiator);
  pRad.position.set(0, 2.2, -1.65);
  powerHub.add(pRad);
  stage.add(powerHub);

  // ---- RAISED TRIANGULAR BLAST BERMS (protect depot from supersonic Raptor plume ejecta!) ----
  const bermShape = new THREE.Shape();
  bermShape.moveTo(-2.4, 0);
  bermShape.lineTo(0, 3.2);
  bermShape.lineTo(2.4, 0);
  bermShape.closePath();
  const bermGeo = new THREE.ExtrudeGeometry(bermShape, { depth: 26, bevelEnabled: true, bevelSize: 0.25, bevelThickness: 0.25 });
  const berm = new THREE.Mesh(bermGeo, regolithMat);
  berm.position.set(1.5, -0.1, -13);
  berm.castShadow = true;
  berm.receiveShadow = true;
  stage.add(berm);

  // ---- PHASE 1 ONLY: EARLY ARTEMIS PRE-ISRU LANDING OUTPOST (before depot/ISRU exist!) ----
  const p1OutpostGroup = new THREE.Group();
  // Compact portable surface habitat module + gold-foil airlock cap
  const habBody = new THREE.Mesh(new THREE.CapsuleGeometry(1.45, 3.2, 10, 20), mats.whitePaint);
  habBody.rotation.z = Math.PI / 2;
  habBody.position.set(-4.5, 1.85, 6.5);
  habBody.castShadow = true;
  habBody.receiveShadow = true;
  const habCap = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.35, 0.85, 16), mats.mliGold);
  habCap.rotation.z = Math.PI / 2;
  habCap.position.set(-1.7, 1.85, 6.5);
  const habWin = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.34, 0.1),
    new THREE.MeshBasicMaterial({ color: 0xfef08a })
  );
  habWin.position.set(-4.5, 2.05, 7.96);
  [-5.7, -3.3].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.85, 2.2), mats.steelDark);
    leg.position.set(lx, 0.42, 6.5);
    p1OutpostGroup.add(leg);
  });
  p1OutpostGroup.add(habBody, habCap, habWin);

  // Two vertical deployable polar solar array towers catching low-angle South Pole sunlight
  [[-10.5, 1.8], [-10.5, 8.8]].forEach(([sx, sz]) => {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.85, 0.4, 12), mats.steelDark);
    base.position.set(sx, 0.2, sz);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 6.8, 8), mats.truss);
    mast.position.set(sx, 3.5, sz);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.6, 1.9), mats.solar);
    panel.position.set(sx, 4.4, sz);
    panel.rotation.y = 0.35;
    panel.castShadow = true;
    p1OutpostGroup.add(base, mast, panel);
  });

  // Small ISRU pilot demo / survey rig (pre-industrial proof of concept)
  const pilotBox = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.15, 1.4), mats.mliGold);
  pilotBox.position.set(-4.8, 0.65, -0.5);
  pilotBox.castShadow = true;
  const pilotMast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.1, 6), mats.truss);
  pilotMast.position.set(-4.1, 1.65, -0.5);
  const pilotDish = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.22, 14, 1, true), mats.whitePaint);
  pilotDish.rotation.x = Math.PI * 0.65;
  pilotDish.position.set(-4.1, 2.75, -0.5);
  p1OutpostGroup.add(pilotBox, pilotMast, pilotDish);

  // Subtle landing zone tripod marker beacons around the raw regolith touch-down zone (around Pad 2 spot)
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const bx = 14.5 + Math.cos(a) * 8.2;
    const bz = 10.5 + Math.sin(a) * 8.2;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.08, 1.1, 6), mats.truss);
    pole.position.set(bx, 0.55, bz);
    const strobe = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    strobe.position.set(bx, 1.15, bz);
    p1OutpostGroup.add(pole, strobe);
  }
  stage.add(p1OutpostGroup);

  // ---- PHASE 3–4 BURIED HORIZONTAL STARSHIP V4–DERIVED HABITATS (full hulls converted to pressurized space!) ----
  const starshipHab = createBuriedStarshipHabitat(mats, moundMatOpaque, moundMatGhost, { variant: 'primary' });
  starshipHab.position.set(-8.8, 0, 22.4);
  stage.add(starshipHab);

  // Phase 4 ONLY: Second parallel buried Starship V4 habitat linked at the aft EVA airlocks by a pressurized cross-tunnel!
  const starshipHab2 = createBuriedStarshipHabitat(mats, moundMatOpaque, moundMatGhost, { variant: 'expansion' });
  starshipHab2.position.set(-8.8, 0, 28.4);
  stage.add(starshipHab2);

  const habLinkTunnel = new THREE.Group();
  const linkX = -8.8 - 7.96 * 0.88; // aligns straight between Habitat 1 & Habitat 2 aft airlock vestibules!
  const linkY = (1.06 - 0.18) * 0.88;
  const linkTube = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 5.1, 20), mats.hlsWhite);
  linkTube.rotation.x = Math.PI / 2;
  linkTube.position.set(linkX, linkY, 25.4);
  linkTube.castShadow = true;
  habLinkTunnel.add(linkTube);
  [23.3, 25.4, 27.5].forEach((lz, idx) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.46, 0.042, 8, 20),
      idx === 1 ? mats.steelChrome : mats.reserveBand
    );
    ring.position.set(linkX, linkY, lz);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.62, linkY - 0.25, 0.24), mats.steelDark);
    leg.position.set(linkX, (linkY - 0.25) * 0.5, lz);
    habLinkTunnel.add(ring, leg);
  });
  const linkWin = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.18, 0.72),
    new THREE.MeshBasicMaterial({ color: 0xfef08a, toneMapped: false })
  );
  linkWin.position.set(linkX + 0.43, linkY + 0.06, 25.4);
  const linkO2 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 5.2, 8), new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.35, metalness: 0.65 }));
  linkO2.rotation.x = Math.PI / 2;
  linkO2.position.set(linkX + 0.62, 0.42, 25.4);
  const linkPwr = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 5.2, 8), mats.reserveBand);
  linkPwr.rotation.x = Math.PI / 2;
  linkPwr.position.set(linkX + 0.80, 0.42, 25.4);
  habLinkTunnel.add(linkWin, linkO2, linkPwr);
  stage.add(habLinkTunnel);

  // ---- TRUE 1:1 HUMAN-SCALE EVA ASTRONAUTS (~1.90 m tall beside 70 m Starship V4 hulls!) ----
  const astroShared = {
    suitWhite: new THREE.MeshStandardMaterial({ color: 0xf8fafc, emissive: new THREE.Color(0x475569), emissiveIntensity: 0.34, roughness: 0.38, metalness: 0.06 }),
    visorGold: new THREE.MeshStandardMaterial({ color: 0xf6c04c, emissive: new THREE.Color(0x854d0e), emissiveIntensity: 0.32, roughness: 0.08, metalness: 0.96 }),
    bootDark: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72, metalness: 0.25 }),
    ledCyan: new THREE.MeshBasicMaterial({ color: 0x38bdf8, toneMapped: false }),
  };
  const stripeRed = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.45 });
  const stripeBlue = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.45 });
  const stripeAmber = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.45 });
  const spawnCrew = (specs) => {
    const grp = new THREE.Group();
    specs.forEach(([x, z, ry, stripeMat, pose, staff = false]) => {
      const a = createAstronaut(astroShared, { stripeMat, pose, staff });
      a.position.set(x, 0, z);
      a.rotation.y = ry;
      grp.add(a);
    });
    stage.add(grp);
    return grp;
  };
  // Phase 1 Artemis early outpost crew (near portable habitat, pilot demo & footpad of 70 m lander)
  const astroP1 = spawnCrew([
    [-0.6, 6.2, 0.65, stripeRed, 'wave', false],
    [ 0.1, 7.1, -0.55, stripeBlue, 'stand', true],
    [-3.3, -0.4, -1.35, stripeAmber, 'walk', true],
    [11.4, 12.8, 2.35, stripeRed, 'stand', false],
    [12.2, 13.5, 2.55, stripeBlue, 'wave', true],
  ]);
  // Compact neutral expedition marker banner near Phase 1 portable habitat
  const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.56, 6), mats.steelChrome);
  flagPole.position.set(-1.9, 0.28, 8.6);
  const flagCloth = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.18, 0.012), mats.loxBand);
  flagCloth.position.set(-1.75, 0.47, 8.6);
  astroP1.add(flagPole, flagCloth);

  // Phases 2–4 base operations crew (beside Pad 2 70 m Starship, Crew Return Reserve & ISRU plant)
  const astroP2 = spawnCrew([
    [ 9.0, 13.6, 2.25, stripeRed, 'wave', false],
    [ 9.7, 14.3, 2.50, stripeBlue, 'stand', true],
    [-6.6,  8.9, -0.90, stripeAmber, 'stand', false],
    [-11.1, -7.8, 0.30, stripeBlue, 'walk', true],
    [-10.2, -7.4, -0.45, stripeAmber, 'stand', false],
  ]);
  // Phases 3–4 Habitat 1 EVA team (aft airlock apron + right beside white forward cupola nosecone!)
  const astroP3 = spawnCrew([
    [-17.4, 21.8, 0.80, stripeRed, 'stand', true],
    [-16.8, 23.0, 0.35, stripeBlue, 'walk', false],
    [ -2.1, 23.7, 0.55, stripeRed, 'wave', false],
    [ -1.3, 22.9, -0.40, stripeAmber, 'stand', true],
  ]);
  // Phase 4 expansion crew (Habitat 2 cupola apron & Mass Driver loading breech)
  const astroP4 = spawnCrew([
    [ -2.3, 29.4, 0.45, stripeBlue, 'walk', true],
    [ -1.5, 28.6, -0.60, stripeRed, 'wave', false],
    [-20.2, -18.8, -0.85, stripeAmber, 'stand', true],
  ]);

  // ---- PHASE 3–4 EXPANDED MODULAR ISRU WING (supports high-throughput EML1 LOX export!) ----
  const isruExpand = new THREE.Group();
  isruExpand.position.set(-21.2, 0, -11.5);
  const expPad = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.25, 6.2), mats.steelDark);
  expPad.position.y = 0.12;
  expPad.receiveShadow = true;
  isruExpand.add(expPad);
  [-1.4, 1.4].forEach((bx, idx) => {
    const v = new THREE.Mesh(
      new THREE.CylinderGeometry(0.92, 0.92, 4.1 + (idx === 0 ? 0.5 : 0), 18),
      idx === 0 ? mats.mliGold : mats.whitePaint
    );
    v.position.set(bx, 2.2, -0.4);
    v.castShadow = true;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.24, 18), mats.loxBand);
    band.position.set(bx, 2.8, -0.4);
    isruExpand.add(v, band);
  });
  const expRad = new THREE.Mesh(new THREE.BoxGeometry(5.0, 2.8, 0.08), mats.radiator);
  expRad.position.set(0, 3.2, -2.7);
  expRad.castShadow = true;
  const linkPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 4.8, 8), new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.35, metalness: 0.65 }));
  linkPipe.rotation.z = Math.PI / 2;
  linkPipe.position.set(4.1, 0.9, -0.4);
  isruExpand.add(expRad, linkPipe);
  stage.add(isruExpand);

  // ---- TWO SINTERED HEX-TILE LANDING PADS (Pad 2 activates in P2; Pad 1 expands in P3!) ----
  const padMat = new THREE.MeshStandardMaterial({
    map: tex.landingPad,
    roughness: 0.85,
    metalness: 0.08,
  });
  const pad1Group = new THREE.Group();
  const pad1 = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.6, 0.26, 36), padMat);
  pad1.position.set(14.5, 0.13, -7.5);
  pad1.receiveShadow = true;
  pad1Group.add(pad1);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b })
    );
    bulb.position.set(14.5 + Math.cos(a) * 6.9, 0.35, -7.5 + Math.sin(a) * 6.9);
    pad1Group.add(bulb);
  }
  stage.add(pad1Group);

  const pad2Group = new THREE.Group();
  const pad2 = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.6, 0.26, 36), padMat);
  pad2.position.set(14.5, 0.13, 10.5);
  pad2.receiveShadow = true;
  pad2Group.add(pad2);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b })
    );
    bulb.position.set(14.5 + Math.cos(a) * 6.9, 0.35, 10.5 + Math.sin(a) * 6.9);
    pad2Group.add(bulb);
  }
  stage.add(pad2Group);

  // ---- ELEVATED INSULATED CRYOGENIC TRANSFER PIPELINES ----
  const pipeMatLOX = new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.35, metalness: 0.65 });
  const pipeMatCH4 = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.35, metalness: 0.65 });
  const pipesP2 = new THREE.Group();
  const pipesP3 = new THREE.Group();
  const addPipe = (parent, pts, mat) => {
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.14, 8, false), mat);
    tube.castShadow = true;
    parent.add(tube);
  };
  // Phase 2+ core lines: ISRU -> Depot LOX, Depot -> Pad 2 (methane + LOX), Depot -> Backup power hub
  addPipe(pipesP2, [new THREE.Vector3(-10, 0.9, -9), new THREE.Vector3(-10, 0.9, -4.5), new THREE.Vector3(-7.2, 0.9, -2.2)], pipeMatLOX);
  addPipe(pipesP2, [new THREE.Vector3(-5.5, 0.7, 5.2), new THREE.Vector3(-1.0, 0.7, 14.2), new THREE.Vector3(6.5, 0.7, 14.2), new THREE.Vector3(10.5, 0.7, 11.5)], pipeMatCH4);
  addPipe(pipesP2, [new THREE.Vector3(-5.5, 0.7, 3.0), new THREE.Vector3(-1.0, 0.7, 13.4), new THREE.Vector3(6.5, 0.7, 13.4), new THREE.Vector3(10.5, 0.7, 10.6)], pipeMatLOX);
  addPipe(pipesP2, [new THREE.Vector3(-8.5, 0.7, 6.2), new THREE.Vector3(-10.5, 0.7, 11.8)], pipeMatCH4);
  // Phase 3+ Pad 1 LOX export line around north side of berm + power & breathing-O2 conduit to buried Starship V4 habitat
  addPipe(pipesP3, [new THREE.Vector3(-5.5, 0.7, -2.0), new THREE.Vector3(-1.5, 0.7, -14.2), new THREE.Vector3(6.5, 0.7, -14.2), new THREE.Vector3(10.5, 0.7, -10.5)], pipeMatLOX);
  addPipe(pipesP3, [new THREE.Vector3(-11.4, 0.45, 15.2), new THREE.Vector3(-12.6, 0.45, 18.8), new THREE.Vector3(-14.6, 0.45, 21.8)], pipeMatLOX);
  addPipe(pipesP3, [new THREE.Vector3(-10.6, 0.45, 15.2), new THREE.Vector3(-11.8, 0.45, 18.8), new THREE.Vector3(-13.8, 0.45, 21.4)], mats.reserveBand);
  stage.add(pipesP2, pipesP3);

  // ---- LANDED STARSHIP V4 VEHICLES (~70 m × 9 m true proportions, phase-matched!) ----
  // Pad 1 (P3–P4): Lightweight tile-less V4 Lunar-Only Shuttle (white HLS thermal top + steel tanks, 6 RVac)
  const lunarShuttle = createStarshipVehicle(mats, { role: 'lunar_shuttle', scale: 0.88, legsDeployed: true });
  lunarShuttle.position.set(14.5, 1.00, -7.5);
  lunarShuttle.rotation.y = 0.28;
  stage.add(lunarShuttle);

  // Pad 2 (P1–P2): Direct Earth-Return V4 Cargo/Crew Starship (angled to showcase both stainless 304L + panoramic windows & hex TPS!)
  const directShip = createStarshipVehicle(mats, { role: 'crew', scale: 0.88, legsDeployed: true });
  directShip.position.set(14.5, 1.00, 10.5);
  directShip.rotation.y = 2.05; // oblique angle showing both sunlit panoramic stainless leeward side & curved hex-tiled nose/belly!
  stage.add(directShip);

  // Pad 2 (P3–P4): Tile-less V4 EML1 Cargo/Crew Shuttle (keeps Earth heat-shield tiles cleanly at EML1!)
  const cargoShuttle = createStarshipVehicle(mats, { role: 'lunar_shuttle', scale: 0.88, legsDeployed: true });
  const cargoBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.9 * 1.015, 0.9 * 1.015, 0.56, 32),
    mats.reserveBand
  );
  cargoBand.position.y = 10.6 * 0.56;
  cargoShuttle.add(cargoBand);
  cargoShuttle.position.set(14.5, 1.00, 10.5);
  cargoShuttle.rotation.y = 0.35;
  stage.add(cargoShuttle);

  // Pad 2 (Phase 4): Wide-stance 600 t Saddlebag Flatbed Lunar Lander + offloaded modular cargo cassettes on apron
  const saddlebagPadGroup = new THREE.Group();
  const saddlebagPad2 = createSaddlebagLander(mats, { loaded: true, legsDeployed: true, scale: 0.90 });
  saddlebagPad2.position.set(14.5, 1.06, 10.5);
  saddlebagPad2.rotation.y = 0.42;
  saddlebagPadGroup.add(saddlebagPad2);

  [
    { x: 6.4, z: 12.2, ry: 0.25, skin: 0 },
    { x: 8.1, z: 14.3, ry: -0.18, skin: 2 },
  ].forEach((c) => {
    const skid = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.14, 1.15), mats.steelDark);
    skid.position.set(c.x, 0.08, c.z);
    skid.rotation.y = c.ry;
    const pod = createCargoCassette(mats, 1.52, 0.98, 0.96, c.skin, true);
    pod.position.set(c.x, 0.64, c.z);
    pod.rotation.y = c.ry;
    saddlebagPadGroup.add(skid, pod);
  });
  saddlebagPadGroup.visible = false;
  stage.add(saddlebagPadGroup);

  // ---- ANIMATED AUTONOMOUS CRYOGENIC TANKER ROVER ----
  const rover = new THREE.Group();
  const rChassis = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.35, 1.1), mats.steelDark);
  rChassis.position.y = 0.48;
  const rTank = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 1.0, 6, 14), mats.whitePaint);
  rTank.rotation.z = Math.PI / 2;
  rTank.position.y = 0.96;
  const rStripe = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.22, 14), mats.loxBand);
  rStripe.rotation.z = Math.PI / 2;
  rStripe.position.y = 0.96;
  rover.add(rChassis, rTank, rStripe);
  for (let wx = -0.7; wx <= 0.71; wx += 0.7) {
    [-0.6, 0.6].forEach((wz) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.16, 12), mats.tpsBlack);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, 0.24, wz);
      rover.add(wheel);
    });
  }
  rover.position.set(2, 0.05, 15.8);
  stage.add(rover);

  // ---- PHASE 4 FAR-TERM UPGRADE: LUNAR ELECTROMAGNETIC MASS DRIVER ----
  const massDriver = new THREE.Group();
  massDriver.position.set(-22, 1.0, -21);
  massDriver.rotation.y = -1.18; // sweeps clearly left-to-right across the rear ridge!
  const mdLen = 48;
  const mdPitch = 0.27; // rising smoothly toward upper-right sky
  const railGroup = new THREE.Group();
  railGroup.rotation.x = mdPitch; // +X rotation pitches -Z end UPWARD into sky!

  const coilGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: new THREE.Color(0x0ea5e9),
    emissiveIntensity: 1.35,
    roughness: 0.25,
    metalness: 0.5,
  });

  [-0.95, 0.95].forEach((rx) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, mdLen), mats.steel);
    rail.position.set(rx, 1.4, -mdLen / 2);
    rail.castShadow = true;
    railGroup.add(rail);
  });
  // Glowing central linear-motor guide strip
  const guideStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.12, mdLen),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.85 })
  );
  guideStrip.position.set(0, 1.22, -mdLen / 2);
  railGroup.add(guideStrip);

  for (let i = 0; i < 16; i++) {
    const zP = -i * (mdLen / 15);
    const coil = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.14, 10, 24), coilGlowMat);
    coil.position.set(0, 1.5, zP);
    railGroup.add(coil);
    // Support pylon anchored straight down to terrain
    const pylonH = 2.6 + i * 0.92;
    const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, pylonH, 8), mats.truss);
    pylon.position.set(0, 1.4 - pylonH * 0.48, zP);
    pylon.rotation.x = -mdPitch;
    railGroup.add(pylon);
  }
  massDriver.add(railGroup);
  stage.add(massDriver);

  // Fired glowing LOX canisters racing up the track & into black lunar sky!
  const mdCanisters = [];
  for (let i = 0; i < 4; i++) {
    const can = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.34, 1.15, 6, 12),
      new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
    );
    can.rotation.x = Math.PI / 2;
    can.userData.offset = i / 4;
    railGroup.add(can);
    mdCanisters.push(can);
  }

  const labels = [
    // Phase 1 ONLY (pre-ISRU Artemis outpost)
    { pos: new THREE.Vector3(-4.5, 4.3, 6.5), text: 'Early Artemis Outpost', sub: 'Portable habitat & polar solar · No depot yet', color: '#38bdf8', phaseMax: 1 },
    { pos: new THREE.Vector3(-4.8, 3.6, -0.5), text: 'ISRU Pilot Demo', sub: 'Small survey rig · Full plant arrives Phase 2', color: '#cbd5e1', phaseMax: 1 },
    { pos: new THREE.Vector3(14.5, 13.8, 10.5), text: 'Artemis Lander Starship V4', sub: '70 m × 9 m · 9 engines · Carries own return prop', color: '#22c55e', phaseMax: 1 },

    // Phases 2–4 (permanent industrial South Pole depot)
    { pos: new THREE.Vector3(-10, 4.4, 1.5), text: 'Regolith-Shielded Tank Farm', sub: '0.5–1.0 m overburden · LOX & methane', color: '#38bdf8', phaseMin: 2 },
    { pos: new THREE.Vector3(-9.5, 2.9, 8.8), text: 'Crew Return Reserve', sub: 'Isolated multi-mission safety tank', color: '#10b981', phaseMin: 2 },
    { pos: new THREE.Vector3(-8.5, 5.2, -12), text: 'ISRU Oxygen Plant (Open Trade)', sub: '~86 t LOX / 100 t landed · Local ascent', color: '#e2e8f0', phaseMin: 2, phaseMax: 2 },
    { pos: new THREE.Vector3(-8.5, 5.4, -12), text: 'Expanded ISRU Oxygen Plant', sub: '~415 t LOX / 100 t landed · Feeds EML1 shuttle', color: '#e2e8f0', phaseMin: 3, phaseMax: 3, massDriver: false },
    { pos: new THREE.Vector3(-8.5, 5.4, -12), text: 'ISRU Oxygen Plant (Open Trade)', sub: '~192 t LOX / 100 t landed · Mass driver (−54%)', color: '#e2e8f0', phaseMin: 3, phaseMax: 3, massDriver: true },
    { pos: new THREE.Vector3(-8.5, 5.4, -12), text: 'Expanded ISRU Oxygen Plant', sub: '~301 t LOX / 100 t landed · Batching (−27%)', color: '#e2e8f0', phaseMin: 4, massDriver: false },
    { pos: new THREE.Vector3(-8.5, 5.4, -12), text: 'ISRU Oxygen Plant (Open Trade)', sub: '~131 t LOX / 100 t landed · Batch + MD (−68%)', color: '#e2e8f0', phaseMin: 4, massDriver: true },
    { pos: new THREE.Vector3(-10.5, 1.4, 15.6), text: 'Lunar-Night Backup Power', sub: 'Fuel cell / turbine · 23 t vs 142 t batteries', color: '#10b981', phaseMin: 2 },
    { pos: new THREE.Vector3(-7.6, -0.2, 27.6), text: 'Buried Starship V4 Habitat', sub: '70 m × 9 m · Full hull pressurized · Press C cutaway', color: '#fde68a', phaseMin: 3, phaseMax: 3 },
    { pos: new THREE.Vector3(-7.4, -0.2, 33.8), text: 'Twin Buried Starship V4 Habitats', sub: '2× 70 m × 9 m · Tunnel-linked · Press C cutaway', color: '#fde68a', phaseMin: 4 },
    { pos: new THREE.Vector3(1.5, 4.2, 0), text: 'Plume Blast Berm', sub: 'Protects depot from landing ejecta', color: '#cbd5e1', phaseMin: 2 },

    // Landed vehicles per phase & mass-driver mode
    { pos: new THREE.Vector3(14.5, 13.8, 10.5), text: 'V4 Cargo Starship (Pad 2)', sub: 'Direct LEO ↔ Pole · Refuels ISRU LOX', color: '#f59e0b', phaseMin: 2, phaseMax: 2 },
    { pos: new THREE.Vector3(14.5, 13.8, -7.5), text: 'V4 LOX Export Shuttle (Pad 1)', sub: '6 Vacuum engines · Lifts ~1,050 t LOX to EML1', color: '#38bdf8', phaseMin: 3, massDriver: false },
    { pos: new THREE.Vector3(14.5, 13.8, -7.5), text: 'V4 Crew / Utility Shuttle (Pad 1)', sub: '6 Vacuum engines · Mass driver handles LOX', color: '#38bdf8', phaseMin: 3, massDriver: true },
    { pos: new THREE.Vector3(14.5, 13.8, 10.5), text: 'V4 Cargo / Crew Shuttle (Pad 2)', sub: 'EML1 ↔ Pole · 200 t · Heat shields stay in orbit', color: '#22c55e', phaseMin: 3, phaseMax: 3 },
    { pos: new THREE.Vector3(21.5, 4.2, 13.5), text: '600 t Saddlebag Lander (Pad 2)', sub: '2 sorties / batch · Low-CG pods · Roll-off cargo', color: '#22c55e', phaseMin: 4 },
    { pos: new THREE.Vector3(0, 10.8, -30), text: 'Electromagnetic Mass Driver', sub: '2.8–5.6 km · 2.35 km/s · 1.5 kWh/kg', color: '#7dd3fc', phaseMin: 3, massDriver: true },
  ];

  stage.userData = {
    labels,
    setCutaway: (on) => {
      mound.material = on ? moundMatGhost : moundMatOpaque;
      mound.castShadow = !on;
      tankCutawayMeshes.forEach((m) => (m.material = on ? mats.steelCutaway : mats.steel));
      tankLiquids.forEach((l) => (l.visible = on));
      starshipHab.userData.setCutaway(on);
      starshipHab2.userData.setCutaway(on);
    },
    setPhase: (phase, massDriverOn = false) => {
      const isP1 = phase === 1;
      const hasDepot = phase >= 2;
      const hasEml1 = phase >= 3;
      const isP4 = phase >= 4;
      const hasMD = hasEml1 && !!massDriverOn;

      p1OutpostGroup.visible = isP1;
      depotGroup.visible = hasDepot;
      isru.visible = hasDepot;
      isruExpand.visible = hasEml1;
      starshipHab.visible = hasEml1;
      starshipHab2.visible = isP4;
      habLinkTunnel.visible = isP4;
      astroP1.visible = isP1;
      astroP2.visible = hasDepot;
      astroP3.visible = hasEml1;
      astroP4.visible = isP4;
      powerHub.visible = hasDepot;
      berm.visible = hasDepot;
      pad2Group.visible = hasDepot;
      pad1Group.visible = hasEml1;
      pipesP2.visible = hasDepot;
      pipesP3.visible = hasEml1;
      rover.visible = hasDepot;

      // Vehicles: black-tiled Earth Starship V4 (P1–P2); tile-less V4 shuttles (P3); 600 t Saddlebag Lander on Pad 2 (P4)
      directShip.visible = phase <= 2;
      directShip.position.y = isP1 ? 0.76 : 1.00;
      lunarShuttle.visible = hasEml1;
      cargoShuttle.visible = phase === 3;
      saddlebagPadGroup.visible = isP4;
      massDriver.visible = hasMD;
    },
    update: (dt, t) => {
      // Rover cruising smoothly back and forth between depot apron and Pad 2 (Phases 2–4)
      if (rover.visible) {
        const s = 0.5 + 0.5 * Math.sin(t * 0.25);
        rover.position.x = -5.5 + s * 14.5;
        rover.position.z = 16.2 - Math.sin(s * Math.PI) * 1.1;
      }
      // Mass-driver canister pulses accelerating down track and soaring into sky (Phase 4)
      if (massDriver.visible) {
        mdCanisters.forEach((can) => {
          const u = (can.userData.offset + t * 0.42) % 1;
          const dist = Math.pow(u, 1.9) * 180;
          can.position.set(0, 1.2, -dist);
          const sc = u > 0.85 ? (1 - u) / 0.15 : 1;
          can.scale.setScalar(Math.max(0.01, sc));
        });
      }
    },
  };
  return stage;
}
