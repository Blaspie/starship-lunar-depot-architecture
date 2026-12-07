import * as THREE from '../vendor/three.module.min.js';
import {
  createEarthMaterial,
  createCloudMaterial,
  createMoonMaterial,
  createAtmosphereMaterial,
  createPlasmaMaterial,
  createMethanePlumeMaterial,
  createGlowTexture,
} from './shaders.js?v=3';

export function createMaterialLibrary(tex) {
  return {
    steel: new THREE.MeshStandardMaterial({
      map: tex.steel.map,
      bumpMap: tex.steel.bumpMap,
      bumpScale: 0.032,
      roughnessMap: tex.steel.roughnessMap,
      roughness: 0.24,
      metalness: 0.94,
      envMapIntensity: 1.35,
    }),
    steelChrome: new THREE.MeshStandardMaterial({
      color: 0xdce4ee,
      roughness: 0.16,
      metalness: 0.96,
      envMapIntensity: 1.45,
    }),
    steelDark: new THREE.MeshStandardMaterial({
      color: 0x4b5563,
      roughness: 0.42,
      metalness: 0.86,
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
      envMapIntensity: 1.05,
    }),
    tpsFlat: new THREE.MeshStandardMaterial({
      color: 0x1b1f27,
      roughness: 0.66,
      metalness: 0.22,
    }),
    hlsWhite: new THREE.MeshStandardMaterial({
      color: 0xedf2f7,
      roughness: 0.34,
      metalness: 0.08,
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
      emissiveIntensity: 0.38,
      roughness: 0.06,
      metalness: 0.85,
      clearcoat: 1.0,
    }),
    loxBand: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: new THREE.Color(0x0c4a6e),
      emissiveIntensity: 0.55,
      roughness: 0.32,
      metalness: 0.42,
    }),
    ch4Band: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: new THREE.Color(0x78350f),
      emissiveIntensity: 0.55,
      roughness: 0.32,
      metalness: 0.42,
    }),
    methBand: new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: new THREE.Color(0x581c87),
      emissiveIntensity: 0.52,
      roughness: 0.32,
      metalness: 0.42,
    }),
    reserveBand: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: new THREE.Color(0x064e3b),
      emissiveIntensity: 0.65,
      roughness: 0.32,
      metalness: 0.38,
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
    }),
    whitePaint: new THREE.MeshStandardMaterial({
      color: 0xe8eef5,
      roughness: 0.42,
      metalness: 0.14,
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

    // Standardized open forward cryogenic docking collar
    const collar = createDockingCollar(mats, 0.34, detail);
    collar.position.y = bodyH + noseH - 0.18;
    g.add(collar);
  }

  // Earth-returning role markings & hero details
  if (role === 'aerocapture' || role === 'tanker') {
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 1.007, r * 1.007, role === 'aerocapture' ? 1.05 : 0.45, segs, 1, true, Math.PI * 0.5, Math.PI),
      role === 'aerocapture' ? mats.ch4Band : mats.methBand
    );
    band.position.y = bodyH * 0.66;
    g.add(band);
    if (isHero) {
      // Forward tank nosecone docking collar ring (flush cap)
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 0.18, 16), mats.steelDark);
      cap.position.y = bodyH + noseH - 0.04;
      g.add(cap);
    }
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

// Proposed Starship V4–Derived Stretched Two-Stage Depot Hull (~70 m × 9 m, ~3,000 t normal-boiling-point capacity!)
//   - Zero heat shield, zero aero flaps, 6 Raptor Vacuum engines (no sea-level engines)
//   - Stand-off Whipple micrometeoroid armor with visible mounting struts
//   - Live internal Tank Cutaway ('C'): anti-slosh ring baffles, twin manifolds, pressurization COPVs,
//     vacuum-jacketed double common bulkhead w/ radial aerogel stand-off spacers preventing 90.7 K methane freezing!
export function createStretchedDepotHull(mats, { variant = 'methalox', spinSettled = false, loxFill = 0.82, ch4Fill = 0.84 } = {}) {
  const g = new THREE.Group();
  const r = 0.95;
  const tankH = 12.2; // stretched ~61 m tankage barrel inside ~70 m V4 hull!
  const loxFrac = variant === 'lch4' ? 0.36 : 0.57; // Depot B expanded liquid methane volume!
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

  // Open standardized 12-petal cryogenic Quick-Disconnect (QD) docking collar (nose tip at y = 13.45!)
  const qdCollar = createDockingCollar(mats, 0.48, 'hero');
  qdCollar.position.y = tankH + r * 0.72;
  g.add(qdCollar);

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

// Add articulated truss-framed solar wings, manifold thermal radiators & active zero-boil-off cryocooler deck to V4 LEO depot
function attachZBOHardware(depot, mats, span = 5.4) {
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

  // Two white finned deployable thermal radiators (+Z / -Z, low-drag edge-on profile) w/ coolant headers
  const radGeo = new THREE.BoxGeometry(0.045, 5.2, 2.15);
  [-1, 1].forEach((dir) => {
    const radY = 7.6;
    const rad = new THREE.Mesh(radGeo, mats.radiator);
    rad.position.set(0, radY, dir * 2.38);
    // Top & bottom aluminum coolant manifold pipes
    [-2.62, 2.62].forEach((hy) => {
      const hdr = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.25, 8), mats.steelChrome);
      hdr.rotation.x = Math.PI / 2;
      hdr.position.set(0, radY + hy, dir * 2.38);
      depot.add(hdr);
    });
    // Twin scissor deployment support booms
    [-1.4, 1.4].forEach((ay) => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1.25, 6), mats.truss);
      arm.rotation.x = Math.PI / 2;
      arm.position.set(0, radY + ay, dir * 1.22);
      depot.add(arm);
    });
    depot.add(rad);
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
  const loxFrac = isLch4 ? 0.36 : 0.57;
  const bulkheadY = -halfH + tankH * loxFrac;

  // Main stretched 304L stainless steel barrel
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(r, r, tankH, 16), mats.steel);
  g.add(barrel);

  // Forward machined elliptical dome + standardized open cryogenic quick-disconnect collar
  const fwdDome = new THREE.Mesh(
    new THREE.SphereGeometry(r, 14, 7, 0, Math.PI * 2, 0, Math.PI * 0.5),
    mats.steel
  );
  fwdDome.scale.set(1, 0.72, 1);
  fwdDome.position.y = halfH;
  const qdBase = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.44, r * 0.54, r * 0.42, 12), mats.steelDark);
  qdBase.position.y = halfH + r * 0.74;
  const qdSeal = new THREE.Mesh(new THREE.TorusGeometry(r * 0.44, r * 0.055, 6, 14), mats.reserveBand);
  qdSeal.rotation.x = Math.PI / 2;
  qdSeal.position.y = halfH + r * 0.96;
  g.add(fwdDome, qdBase, qdSeal);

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

// Low-poly Paired Spin-Settled V4 EML1 Depot miniature (stationary axial hub + spinning twin hulls + P4 catcher)
export function createMiniEML1Node(mats) {
  const group = new THREE.Group();
  const spinner = new THREE.Group();
  group.add(spinner);

  // Central octagonal truss bridge + gold-MLI rotary core pipe + LOX/methane manifolds
  const corePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.54, 10), mats.mliGold);
  corePipe.rotation.z = Math.PI / 2;
  const loxPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.52, 6), mats.loxBand);
  loxPipe.rotation.z = Math.PI / 2;
  loxPipe.position.set(0, 0.068, 0.04);
  const ch4Pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.52, 6), mats.ch4Band);
  ch4Pipe.rotation.z = Math.PI / 2;
  ch4Pipe.position.set(0, -0.068, 0.04);
  spinner.add(corePipe, loxPipe, ch4Pipe);

  const trussR = 0.135;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.54, 5), mats.truss);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, Math.cos(a) * trussR, Math.sin(a) * trussR);
    spinner.add(bar);
  }
  [-0.24, 0, 0.24].forEach((rx) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(trussR, 0.012, 6, 14), mats.steelDark);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = rx;
    spinner.add(ring);
  });

  // Paired opposite stretched V4 depots: noses inward at hub, 6-RVac aft skirts outward (±X) for spin-settling!
  const armScale = 0.66;
  const armOffset = 0.80;
  const mod1 = createMiniV4DepotHull(mats, { variant: 'methalox', withZBO: false, hullScale: armScale });
  mod1.rotation.z = Math.PI / 2; // nose (-X) inward, aft (+X) outward
  mod1.position.x = armOffset;
  const mod2 = createMiniV4DepotHull(mats, { variant: 'methalox', withZBO: false, hullScale: armScale });
  mod2.rotation.z = -Math.PI / 2; // nose (+X) inward, aft (-X) outward
  mod2.position.x = -armOffset;
  spinner.add(mod1, mod2);

  // Flanking compact radiator (+Y) & solar (-Y) paddles matching hero EML1 stage
  [-0.36, 0.36].forEach((xp) => {
    const rad = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.32, 0.012), mats.radiator);
    rad.position.set(xp, 0.28, 0);
    const sol = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.012), mats.solar);
    sol.position.set(xp, -0.29, 0);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.86, 5), mats.steelChrome);
    mast.position.set(xp, -0.005, 0);
    spinner.add(rad, sol, mast);
  });

  // Lightweight octagonal silver/gold multilayer sunshade umbrella behind hub (-Z)
  const shadeF = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.012, 8), mats.mliSilver);
  shadeF.rotation.x = Math.PI / 2;
  shadeF.position.z = -0.36;
  const shadeB = new THREE.Mesh(new THREE.CylinderGeometry(0.425, 0.425, 0.008, 8), mats.mliGold);
  shadeB.rotation.x = Math.PI / 2;
  shadeB.position.z = -0.372;
  const shadeBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.28, 6), mats.truss);
  shadeBoom.rotation.x = Math.PI / 2;
  shadeBoom.position.z = -0.22;
  spinner.add(shadeF, shadeB, shadeBoom);

  // Isolated Multi-Mission Crew Return Reserve tank cradled above hub (emerald stripe!)
  const resTank = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.17, 6, 12), mats.whitePaint);
  resTank.rotation.z = Math.PI / 2;
  resTank.position.y = 0.27;
  const resStripe = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.076, 0.055, 12), mats.reserveBand);
  resStripe.rotation.z = Math.PI / 2;
  resStripe.position.y = 0.27;
  spinner.add(resTank, resStripe);

  // Non-spinning central rotary docking hub & axial quick-disconnect collar (+Z)
  const hubBody = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.22, 14), mats.steelDark);
  hubBody.rotation.x = Math.PI / 2;
  hubBody.position.z = 0.12;
  const hubSeal = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.022, 6, 16), mats.reserveBand);
  hubSeal.position.z = 0.24;
  group.add(hubBody, hubSeal);

  // Subtle circular spin-tip indicator ring
  const spinRing = new THREE.Mesh(
    new THREE.RingGeometry(1.38, 1.42, 48),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.24, side: THREE.DoubleSide })
  );
  group.add(spinRing);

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

  return { group, spinner, catcherGroup, spinRing, hitMesh };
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

  // Depot A — V4 Stretched Standard 3.55:1 Methalox (~3,000 t normal boiling point, ~70 m × 9 m)
  const depotA = createStretchedDepotHull(mats, { variant: 'methalox', loxFill: 0.84, ch4Fill: 0.8 });
  attachZBOHardware(depotA, mats, 5.2);
  depotA.rotation.z = -Math.PI / 2; // nose flying along +X velocity vector (low drag!)
  depotA.position.set(-7.2, 1.9, 4.2);
  stage.add(depotA);

  // Depot B — V4 Stretched Methane-Rich Staging (~3,000 t normal boiling point, ~70 m × 9 m)
  const depotB = createStretchedDepotHull(mats, { variant: 'lch4', loxFill: 0.72, ch4Fill: 0.9 });
  attachZBOHardware(depotB, mats, 5.2);
  depotB.rotation.z = -Math.PI / 2;
  depotB.position.set(-7.6, 0.1, -5.0);
  stage.add(depotB);

  // Phase 1 ONLY: Visiting V4 Earth Methalox Tanker docked nose-to-nose at Depot A (roll around local +Y keeps nose on exact -X axis!)
  const tankerA = createStarshipVehicle(mats, { role: 'tanker', scale: 0.90 });
  tankerA.rotation.order = 'ZYX';
  tankerA.rotation.z = Math.PI / 2;  // tips local +Y nose straight along -X toward Depot A collar
  tankerA.rotation.y = -1.15;        // rolls around ship's own axis: sunlit 304L steel upper half + hex TPS lower-front half!
  tankerA.position.set(18.85, 1.9, 4.2);
  stage.add(tankerA);

  const xferGlowA = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 0.95, 14),
    new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.92, toneMapped: false })
  );
  xferGlowA.rotation.z = Math.PI / 2;
  xferGlowA.position.set(6.25, 1.9, 4.2);
  stage.add(xferGlowA);

  // Phases 2–4: Visiting V4 Earth Tanker docked nose-to-nose at Depot B mid-transfer (amber methane transfer!)
  const tanker = createStarshipVehicle(mats, { role: 'aerocapture', scale: 0.88 });
  tanker.rotation.order = 'ZYX';
  tanker.rotation.z = Math.PI / 2;   // tips local +Y nose straight along -X toward Depot B collar
  tanker.rotation.y = -1.15;         // shows gleaming two-tone steel + hex ceramic tiles cleanly!
  tanker.position.set(18.92, 0.1, -5.0);
  stage.add(tanker);

  // Transfer glowing umbilical ring pulse between Depot B & Tanker
  const xferGlow = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 0.95, 14),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.88, toneMapped: false })
  );
  xferGlow.rotation.z = Math.PI / 2;
  xferGlow.position.set(5.90, 0.1, -5.0);
  stage.add(xferGlow);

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
  buildTrack(4.2, 1.9);
  const trackB = buildTrack(-5.0, 0.1);

  // Phase-aware labels anchored in world coords
  const labels = [
    { pos: new THREE.Vector3(-1.0, 4.1, 4.2), text: 'V4 LEO Depot A · Methalox (~3,000 t)', sub: 'Phase 1 · 70 m × 9 m · 6 Raptor Vacuum', color: '#38bdf8', phaseMax: 1 },
    { pos: new THREE.Vector3(-1.0, 4.1, 4.2), text: 'V4 Depot A · Methalox (~3,000 t)', sub: '3.55:1 · Direct South Pole & Mars', color: '#38bdf8', phaseMin: 2, phaseMax: 2 },
    { pos: new THREE.Vector3(-1.0, 4.1, 4.2), text: 'V4 Depot A · Methalox (~3,000 t)', sub: '3.55:1 · EML1 cargo & Mars', color: '#38bdf8', phaseMin: 3 },
    { pos: new THREE.Vector3(12.6, 3.8, 4.2), text: 'V4 Earth Tanker (Docked)', sub: '9 engines (6 Vacuum + 3 sea-level) · ~200 t lift', color: '#c084fc', phaseMax: 1 },
    { pos: new THREE.Vector3(-1.4, 2.3, -5.0), text: 'V4 Depot B · Methane-Heavy (~3,000 t)', sub: 'Stages direct South Pole methane', color: '#f59e0b', phaseMin: 2, phaseMax: 2 },
    { pos: new THREE.Vector3(-1.4, 2.3, -5.0), text: 'V4 Depot B · Methane-Heavy (~3,000 t)', sub: 'Stages bulk methane for EML1', color: '#f59e0b', phaseMin: 3 },
    { pos: new THREE.Vector3(12.4, 2.1, -5.0), text: 'V4 Methane Tanker (Docked)', sub: 'Stretched 9-engine hull · Transfer active', color: '#e2e8f0', phaseMin: 2 },
    { pos: new THREE.Vector3(-0.3, -0.3, 4.2), text: 'Double Common Bulkhead', sub: 'Vacuum-jacketed · 90.2 K / 111 K · No freeze', color: '#e0f2fe', cutawayOnly: true },
  ];

  stage.userData = {
    earth,
    clouds,
    xferGlow,
    depotA,
    depotB,
    labels,
    setCutaway: (on) => {
      depotA.userData.setCutaway(on);
      depotB.userData.setCutaway(on);
    },
    setPhase: (phase) => {
      const isP1 = phase === 1;
      tankerA.visible = isP1;
      xferGlowA.visible = isP1;
      depotB.visible = phase >= 2;
      trackB.visible = phase >= 2;
      tanker.visible = phase >= 2;
      xferGlow.visible = phase >= 2;
    },
    update: (dt, t) => {
      earth.rotation.x += dt * 0.008;
      clouds.rotation.x += dt * 0.0105;
      const pulse = 0.45 + 0.45 * Math.sin(t * 5.0);
      xferGlow.material.opacity = pulse;
      xferGlowA.material.opacity = pulse;
    },
  };
  return stage;
}

// =========================================================================
// HERO STAGE 2: PAIRED SPIN-SETTLED EML1 METHALOX DEPOT
// =========================================================================
export function createHeroEML1Stage(tex, mats, sunDir) {
  const stage = new THREE.Group();

  // Distant 4K Earth (upper-left) & 2K LRO Moon (mid-right) framed cleanly on opposite flanks
  const bgEarth = new THREE.Mesh(
    new THREE.SphereGeometry(10.5, 64, 48),
    createEarthMaterial(
      tex.earth.dayTex,
      tex.earth.nightTex,
      tex.earth.specTex,
      tex.earth.normalTex,
      tex.earth.cloudTex,
      sunDir
    )
  );
  bgEarth.position.set(-46, 17, -112);
  bgEarth.rotation.y = -1.75;
  stage.add(bgEarth);
  const bgClouds = new THREE.Mesh(
    new THREE.SphereGeometry(10.65, 56, 40),
    createCloudMaterial(tex.earth.cloudTex, sunDir, 0.78)
  );
  bgClouds.position.copy(bgEarth.position);
  bgClouds.rotation.copy(bgEarth.rotation);
  stage.add(bgClouds);
  const bgAtmo = new THREE.Mesh(
    new THREE.SphereGeometry(11.15, 40, 28),
    createAtmosphereMaterial(sunDir, new THREE.Color(0x3b8bff), 1.25)
  );
  bgAtmo.position.copy(bgEarth.position);
  stage.add(bgAtmo);

  const bgMoon = new THREE.Mesh(
    new THREE.SphereGeometry(9.6, 84, 60),
    createMoonMaterial(tex.moon.diffTex, tex.moon.bumpTex, sunDir, { earthshine: 0.11, bumpStrength: 4.8 })
  );
  bgMoon.position.set(40, -10, -106);
  bgMoon.rotation.y = -1.55;
  stage.add(bgMoon);

  // Rotating Paired Depot Assembly (spins around Z axis so tanks sit along ±X -> aft domes point outward!)
  const spinner = new THREE.Group();
  stage.add(spinner);

  // Open octagonal spaceframe lattice truss + central cryogenic rotary transfer tunnel
  const corePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 4.9, 18), mats.mliGold);
  corePipe.rotation.z = Math.PI / 2;
  spinner.add(corePipe);
  const loxBridge = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 4.8, 10), mats.loxBand);
  loxBridge.rotation.z = Math.PI / 2;
  loxBridge.position.set(0, 0.62, 0.35);
  const ch4Bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 4.8, 10), mats.ch4Band);
  ch4Bridge.rotation.z = Math.PI / 2;
  ch4Bridge.position.set(0, -0.62, 0.35);
  spinner.add(loxBridge, ch4Bridge);

  const trussR = 1.28;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const longeron = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 4.9, 6), mats.truss);
    longeron.rotation.z = Math.PI / 2;
    longeron.position.set(0, Math.cos(a) * trussR, Math.sin(a) * trussR);
    spinner.add(longeron);
  }
  for (let i = -2; i <= 2; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(trussR, 0.058, 8, 24), mats.steelDark);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = i * 1.18;
    spinner.add(ring);
  }

  // Module 1 (+X arm, ~70 m V4 stretched depot, nose at x=+2.4, aft 6-RVac ring outward at +X!)
  const mod1 = createStretchedDepotHull(mats, { variant: 'methalox', spinSettled: true, loxFill: 0.85, ch4Fill: 0.78 });
  mod1.rotation.z = Math.PI / 2; // nose (-X) toward hub, aft (+X) outward!
  mod1.position.set(15.85, 0, 0);
  spinner.add(mod1);

  // Module 2 (-X arm, ~70 m V4 stretched depot, nose at x=-2.4, aft 6-RVac ring outward at -X!)
  const mod2 = createStretchedDepotHull(mats, { variant: 'methalox', spinSettled: true, loxFill: 0.8, ch4Fill: 0.86 });
  mod2.rotation.z = -Math.PI / 2; // nose (+X) toward hub, aft (-X) outward!
  mod2.position.set(-15.85, 0, 0);
  spinner.add(mod2);

  // Compact radiators & small solar paddles mounted on truss arms (benign <0.1% planetary sky view!)
  [-3.8, 3.8].forEach((xPos) => {
    const rad = new THREE.Mesh(new THREE.BoxGeometry(1.9, 3.5, 0.05), mats.radiator);
    rad.position.set(xPos, 2.75, 0);
    const sol = new THREE.Mesh(new THREE.BoxGeometry(1.9, 3.8, 0.05), mats.solar);
    sol.position.set(xPos, -2.9, 0);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 9.2, 6), mats.steelChrome);
    mast.position.set(xPos, -0.05, 0);
    spinner.add(rad, sol, mast);
  });

  // Lightweight ribbed multilayer sunshade umbrella behind hub (silver/gold MLI octagonal screen)
  const shadeGroup = new THREE.Group();
  const shadeDisc = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.4, 0.04, 8), mats.mliSilver);
  shadeDisc.rotation.x = Math.PI / 2;
  shadeDisc.position.set(0, 0, -3.7);
  const shadeBack = new THREE.Mesh(new THREE.CylinderGeometry(4.42, 4.42, 0.02, 8), mats.mliGold);
  shadeBack.rotation.x = Math.PI / 2;
  shadeBack.position.set(0, 0, -3.75);
  const shadeBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.9, 8), mats.truss);
  shadeBoom.rotation.x = Math.PI / 2;
  shadeBoom.position.set(0, 0, -2.25);
  for (let rIdx = 0; rIdx < 8; rIdx++) {
    const ra = (rIdx / 8) * Math.PI * 2 + Math.PI / 8;
    const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 4.35, 6), mats.steelChrome);
    rib.position.set(Math.cos(ra) * 2.15, Math.sin(ra) * 2.15, -3.66);
    rib.rotation.z = ra - Math.PI / 2;
    shadeGroup.add(rib);
  }
  shadeGroup.add(shadeDisc, shadeBack, shadeBoom);
  spinner.add(shadeGroup);

  // Physically Isolated Multi-Mission Crew Return Reserve Tank (emerald-striped independent cradle!)
  const resGroup = new THREE.Group();
  resGroup.position.set(0, 2.85, 0);
  const resTank = new THREE.Mesh(new THREE.CapsuleGeometry(0.76, 1.85, 12, 24), mats.whitePaint);
  resTank.rotation.z = Math.PI / 2;
  const resStripe = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.42, 24), mats.reserveBand);
  resStripe.rotation.z = Math.PI / 2;
  [-0.65, 0.65].forEach((sx) => {
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.55, 8), mats.steelDark);
    strut.position.set(sx, -1.0, 0);
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.79, 0.03, 6, 20), mats.steelChrome);
    hoop.rotation.y = Math.PI / 2;
    hoop.position.x = sx;
    resGroup.add(strut, hoop);
  });
  resGroup.add(resTank, resStripe);
  spinner.add(resGroup);

  // Non-rotating Central Axial Hub (rotary union + standardized 12-petal quick-disconnect port)
  const hub = new THREE.Group();
  const axialPort = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.96, 1.6, 24), mats.steelDark);
  axialPort.rotation.x = Math.PI / 2;
  axialPort.position.z = 1.65;
  const axialCollar = createDockingCollar(mats, 0.72, 'hero');
  axialCollar.rotation.x = Math.PI / 2;
  axialCollar.position.z = 2.32;
  hub.add(axialPort, axialCollar);
  stage.add(hub);

  // Visiting V4 Tile-Less Lunar-Only Shuttle approaching axial quick-disconnect port (+Z)
  const shuttle = createStarshipVehicle(mats, { role: 'lunar_shuttle', scale: 0.78, legsDeployed: false });
  shuttle.rotation.x = -Math.PI / 2; // nose pointed -Z toward open axial docking port
  shuttle.position.set(0, 0, 16.8);
  stage.add(shuttle);

  // Subtle circular spin-rotation indicator ring around outer tips
  const spinRing = new THREE.Mesh(
    new THREE.RingGeometry(17.1, 17.26, 96),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
  );
  stage.add(spinRing);

  // Far-Term Phase 4: Electromagnetic Mass-Driver LOX Catcher Frame + incoming canisters!
  const catcherGroup = new THREE.Group();
  catcherGroup.position.set(24.5, 5.2, -10.5);
  catcherGroup.lookAt(bgMoon.position);
  for (let i = 0; i < 6; i++) {
    const rad = 2.9 - i * 0.28;
    const coil = new THREE.Mesh(
      new THREE.TorusGeometry(rad, 0.11, 10, 28),
      i % 2 === 0 ? mats.truss : mats.loxBand
    );
    coil.position.z = -i * 1.25;
    catcherGroup.add(coil);
  }
  for (let s = 0; s < 4; s++) {
    const a = (s / 4) * Math.PI * 2;
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 6.8, 6), mats.truss);
    rail.rotation.x = Math.PI / 2;
    rail.position.set(Math.cos(a) * 2.1, Math.sin(a) * 2.1, -3.2);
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
    { pos: new THREE.Vector3(9.8, 2.5, 0), text: 'Paired V4 Depot Modules (~6,000 t)', sub: '2× 70 m · ~0.5–1 rpm spin-settling (~0.008 g)', color: '#38bdf8' },
    { pos: new THREE.Vector3(0, 4.7, 0), text: 'Isolated Crew Return Reserve', sub: 'Independent multi-mission tank', color: '#10b981' },
    { pos: new THREE.Vector3(0, 2.2, 12.2), text: 'V4 Lunar-Only Shuttle', sub: '6 Vacuum engines · Exports LOX & returns methane', color: '#e2e8f0', phaseMin: 3, phaseMax: 3 },
    { pos: new THREE.Vector3(0, 2.2, 12.2), text: 'V4 Lunar-Only Shuttle', sub: '6 Vacuum engines · Cargo & methane transport', color: '#e2e8f0', phaseMin: 4 },
    { pos: new THREE.Vector3(24.5, 8.6, -10.5), text: 'Mass-Driver LOX Catcher', sub: 'Phase 4 · ~4.5× EML1 leverage', color: '#7dd3fc', phaseMin: 4 },
  ];

  stage.userData = {
    labels,
    setCutaway: (on) => {
      mod1.userData.setCutaway(on);
      mod2.userData.setCutaway(on);
    },
    setPhase: (phase) => {
      const p4 = phase >= 4;
      catcherGroup.visible = p4;
      canisters.forEach((c) => (c.visible = p4));
    },
    update: (dt, t) => {
      // Exaggerated smooth visual rotation so user sees the spin-settling clearly
      spinner.rotation.z += dt * 0.22;
      shuttle.position.z = 16.5 + Math.sin(t * 0.8) * 0.5;
      // Incoming mass-driver LOX canisters from Moon -> catcher
      if (catcherGroup.visible) {
        canisters.forEach((can) => {
          const u = (can.userData.phase + t * 0.18) % 1;
          can.position.lerpVectors(bgMoon.position, catcherGroup.position, Math.pow(u, 0.85));
          can.lookAt(catcherGroup.position);
          can.rotateX(Math.PI / 2);
        });
      }
    },
  };
  return stage;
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
    // Keep central industrial plateau (~r < 28) flat & graded for depot + landing pads
    const flatMask = Math.min(1, Math.max(0, (r - 24) / 22));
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
    const rad = 28 + (i % 7) * 8.5;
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

  // Sculpted regolith overburden mound (~0.5–1.0 m shielding covering tanks!)
  const moundMatOpaque = new THREE.MeshStandardMaterial({
    map: tex.regolith,
    color: 0x9c9d9f,
    roughness: 0.98,
    metalness: 0.0,
  });
  const moundMatGhost = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.9,
    transparent: true,
    opacity: 0.16,
    wireframe: false,
    depthWrite: false,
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
  // Phase 3+ Pad 1 LOX export line around north side of berm
  addPipe(pipesP3, [new THREE.Vector3(-5.5, 0.7, -2.0), new THREE.Vector3(-1.5, 0.7, -14.2), new THREE.Vector3(6.5, 0.7, -14.2), new THREE.Vector3(10.5, 0.7, -10.5)], pipeMatLOX);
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
    { pos: new THREE.Vector3(-8.5, 5.4, -12), text: 'Expanded ISRU Oxygen Plant', sub: '~434 t LOX / 100 t landed · Feeds EML1 export', color: '#e2e8f0', phaseMin: 3, phaseMax: 3 },
    { pos: new THREE.Vector3(-8.5, 5.4, -12), text: 'ISRU Oxygen Plant (Open Trade)', sub: '~187 t LOX / 100 t landed · Mass driver (−57%)', color: '#e2e8f0', phaseMin: 4 },
    { pos: new THREE.Vector3(-11.0, -0.6, 18.2), text: 'Lunar-Night Backup Power', sub: 'Fuel cell / turbine · 23 t vs 142 t batteries', color: '#10b981', phaseMin: 2 },
    { pos: new THREE.Vector3(1.5, 4.2, 0), text: 'Plume Blast Berm', sub: 'Protects depot from landing ejecta', color: '#cbd5e1', phaseMin: 2 },

    // Landed vehicles per phase
    { pos: new THREE.Vector3(14.5, 13.8, 10.5), text: 'V4 Cargo Starship (Pad 2)', sub: 'Direct LEO ↔ Pole · Refuels ISRU LOX', color: '#f59e0b', phaseMin: 2, phaseMax: 2 },
    { pos: new THREE.Vector3(14.5, 13.8, -7.5), text: 'V4 LOX Export Shuttle (Pad 1)', sub: '6 Vacuum engines · Lifts ~1,050 t LOX to EML1', color: '#38bdf8', phaseMin: 3, phaseMax: 3 },
    { pos: new THREE.Vector3(14.5, 13.8, -7.5), text: 'V4 Methane / Utility Shuttle (Pad 1)', sub: '6 Vacuum engines · Mass driver handles LOX', color: '#38bdf8', phaseMin: 4 },
    { pos: new THREE.Vector3(14.5, 13.8, 10.5), text: 'V4 Cargo / Crew Shuttle (Pad 2)', sub: 'EML1 ↔ Pole · Heat shields stay in orbit', color: '#22c55e', phaseMin: 3 },
    { pos: new THREE.Vector3(0, 10.8, -30), text: 'Electromagnetic Mass Driver', sub: 'Phase 4 · 2.35 km/s · 1.5 kWh/kg', color: '#7dd3fc', phaseMin: 4 },
  ];

  stage.userData = {
    labels,
    setCutaway: (on) => {
      mound.material = on ? moundMatGhost : moundMatOpaque;
      mound.castShadow = !on;
      tankCutawayMeshes.forEach((m) => (m.material = on ? mats.steelCutaway : mats.steel));
      tankLiquids.forEach((l) => (l.visible = on));
    },
    setPhase: (phase) => {
      const isP1 = phase === 1;
      const hasDepot = phase >= 2;
      const hasEml1 = phase >= 3;
      const hasMD = phase >= 4;

      p1OutpostGroup.visible = isP1;
      depotGroup.visible = hasDepot;
      isru.visible = hasDepot;
      isruExpand.visible = hasEml1;
      powerHub.visible = hasDepot;
      berm.visible = hasDepot;
      pad2Group.visible = hasDepot;
      pad1Group.visible = hasEml1;
      pipesP2.visible = hasDepot;
      pipesP3.visible = hasEml1;
      rover.visible = hasDepot;

      // Vehicles: black-tiled Earth Starship V4 on raw surface (P1) & Pad 2 (P2); tile-less V4 shuttles in P3–P4!
      directShip.visible = phase <= 2;
      directShip.position.y = isP1 ? 0.76 : 1.00;
      lunarShuttle.visible = hasEml1;
      cargoShuttle.visible = hasEml1;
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
