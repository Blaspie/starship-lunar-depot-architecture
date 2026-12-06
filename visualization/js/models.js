import * as THREE from '../vendor/three.module.min.js';
import {
  createEarthMaterial,
  createCloudMaterial,
  createMoonMaterial,
  createAtmosphereMaterial,
  createPlasmaMaterial,
  createGlowTexture,
} from './shaders.js';

export function createMaterialLibrary(tex) {
  return {
    steel: new THREE.MeshStandardMaterial({
      map: tex.steel.map,
      bumpMap: tex.steel.bumpMap,
      bumpScale: 0.025,
      roughnessMap: tex.steel.roughnessMap,
      roughness: 0.34,
      metalness: 0.88,
    }),
    steelDark: new THREE.MeshStandardMaterial({
      color: 0x5c6673,
      roughness: 0.48,
      metalness: 0.82,
    }),
    steelCutaway: new THREE.MeshPhysicalMaterial({
      color: 0xb8c9dc,
      roughness: 0.22,
      metalness: 0.35,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    whipple: new THREE.MeshStandardMaterial({
      map: tex.whipple,
      roughness: 0.42,
      metalness: 0.72,
    }),
    tpsBlack: new THREE.MeshStandardMaterial({
      color: 0x16191f,
      roughness: 0.78,
      metalness: 0.18,
    }),
    solar: new THREE.MeshStandardMaterial({
      map: tex.solar,
      roughness: 0.22,
      metalness: 0.55,
      emissive: new THREE.Color(0x091d3f),
      emissiveIntensity: 0.4,
      side: THREE.DoubleSide,
    }),
    radiator: new THREE.MeshStandardMaterial({
      map: tex.radiator,
      roughness: 0.52,
      metalness: 0.15,
      side: THREE.DoubleSide,
    }),
    mliGold: new THREE.MeshStandardMaterial({
      map: tex.mliGold,
      bumpMap: tex.mliGold,
      bumpScale: 0.04,
      roughness: 0.32,
      metalness: 0.9,
      side: THREE.DoubleSide,
    }),
    mliSilver: new THREE.MeshStandardMaterial({
      map: tex.mliSilver,
      bumpMap: tex.mliSilver,
      bumpScale: 0.03,
      roughness: 0.25,
      metalness: 0.92,
      side: THREE.DoubleSide,
    }),
    raptorBell: new THREE.MeshStandardMaterial({
      color: 0x3b4048,
      roughness: 0.36,
      metalness: 0.92,
      side: THREE.DoubleSide,
    }),
    loxBand: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: new THREE.Color(0x0c4a6e),
      emissiveIntensity: 0.55,
      roughness: 0.35,
      metalness: 0.4,
    }),
    ch4Band: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: new THREE.Color(0x78350f),
      emissiveIntensity: 0.55,
      roughness: 0.35,
      metalness: 0.4,
    }),
    reserveBand: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: new THREE.Color(0x064e3b),
      emissiveIntensity: 0.65,
      roughness: 0.35,
      metalness: 0.35,
    }),
    loxLiquid: new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: new THREE.Color(0x0284c7),
      emissiveIntensity: 0.55,
      roughness: 0.15,
      metalness: 0.05,
      transparent: true,
      opacity: 0.72,
    }),
    ch4Liquid: new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      emissive: new THREE.Color(0xb45309),
      emissiveIntensity: 0.52,
      roughness: 0.15,
      metalness: 0.05,
      transparent: true,
      opacity: 0.72,
    }),
    bulkheadDome: new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      emissive: new THREE.Color(0x64748b),
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.85,
      side: THREE.DoubleSide,
    }),
    bulkheadGlow: new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.9,
    }),
    truss: new THREE.MeshStandardMaterial({
      color: 0x8b98a8,
      roughness: 0.42,
      metalness: 0.78,
    }),
    whitePaint: new THREE.MeshStandardMaterial({
      color: 0xe6ecf2,
      roughness: 0.46,
      metalness: 0.15,
    }),
    glowCyan: createGlowTexture('rgba(186,230,253,1)', 'rgba(56,189,248,0.45)'),
    glowAmber: createGlowTexture('rgba(254,243,199,1)', 'rgba(245,158,11,0.45)'),
    glowViolet: createGlowTexture('rgba(237,233,254,1)', 'rgba(167,139,250,0.45)'),
    glowSun: createGlowTexture('rgba(255,253,240,1)', 'rgba(255,220,160,0.35)'),
  };
}

// Smooth Starship ogive nosecone LatheGeometry (radius r, height h)
function createOgiveGeometry(r, h, segs = 28) {
  const pts = [];
  const steps = 16;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = t * h;
    // Smooth tangent ogive curve
    const rad = r * Math.pow(Math.cos(t * Math.PI * 0.5), 0.72);
    pts.push(new THREE.Vector2(Math.max(0.002, rad), y));
  }
  return new THREE.LatheGeometry(pts, segs);
}

// Raptor bell cluster (3 RVacs for depots/lunar shuttle, or 3 SL + 3 RVac for Earth Starship)
function createRaptorCluster(mats, radius, includeSL = false) {
  const g = new THREE.Group();
  const bellPts = [
    new THREE.Vector2(radius * 0.11, 0.0),
    new THREE.Vector2(radius * 0.14, -radius * 0.18),
    new THREE.Vector2(radius * 0.24, -radius * 0.52),
    new THREE.Vector2(radius * 0.29, -radius * 0.78),
  ];
  const vacGeo = new THREE.LatheGeometry(bellPts, 18);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const bell = new THREE.Mesh(vacGeo, mats.raptorBell);
    bell.position.set(Math.cos(a) * radius * 0.49, 0, Math.sin(a) * radius * 0.49);
    g.add(bell);
  }
  if (includeSL) {
    const slGeo = new THREE.CylinderGeometry(radius * 0.09, radius * 0.16, radius * 0.42, 14, 1, true);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 3;
      const bell = new THREE.Mesh(slGeo, mats.raptorBell);
      bell.position.set(Math.cos(a) * radius * 0.19, -radius * 0.22, Math.sin(a) * radius * 0.19);
      g.add(bell);
    }
  }
  return g;
}

// Reusable Starship vehicle builder (role: 'tanker' | 'aerocapture' | 'crew' | 'lunar_shuttle')
// Oriented with nose pointing +Y, aft at y = 0, radius = r (default 0.9 = 4.5 m in 1:5 hero scale)
export function createStarshipVehicle(mats, { role = 'tanker', scale = 1.0, legsDeployed = false } = {}) {
  const g = new THREE.Group();
  const r = 0.9;
  const bodyH = role === 'aerocapture' ? 6.8 : 6.0;
  const noseH = 3.2;

  const hasTPS = role !== 'lunar_shuttle';

  // Main cylindrical hull
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, bodyH, 28), mats.steel);
  body.position.y = bodyH / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Ogive nosecone
  const nose = new THREE.Mesh(createOgiveGeometry(r, noseH, 28), mats.steel);
  nose.position.y = bodyH;
  nose.castShadow = true;
  g.add(nose);

  // Subtle role accent band
  if (role === 'aerocapture' || role === 'tanker') {
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 1.008, r * 1.008, role === 'aerocapture' ? 1.1 : 0.42, 28),
      mats.ch4Band
    );
    band.position.y = bodyH * 0.62;
    g.add(band);
  }
  if (role === 'lunar_shuttle') {
    // Expanded cyan LOX export stripe
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 1.008, r * 1.008, 0.55, 28),
      mats.loxBand
    );
    band.position.y = bodyH * 0.36;
    g.add(band);
    // High-mounted lunar landing thruster ring (HLS style, minimizes plume ejecta)
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const pod = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.42, 0.14), mats.steelDark);
      pod.position.set(Math.cos(a) * (r + 0.04), bodyH * 0.78, Math.sin(a) * (r + 0.04));
      pod.rotation.y = -a + Math.PI / 2;
      g.add(pod);
    }
    // Forward standardized QD docking collar
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.36, 18), mats.steelDark);
    collar.position.y = bodyH + noseH - 0.15;
    g.add(collar);
  }
  if (role === 'crew') {
    // Dark recessed forward viewport band
    const win = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 0.66, r * 0.78, 0.48, 20, 1, false, -0.9, 1.8),
      new THREE.MeshStandardMaterial({ color: 0x0b1526, roughness: 0.08, metalness: 0.9 })
    );
    win.position.y = bodyH + 1.05;
    g.add(win);
  }

  // Earth-entry heat shield belly (+Z half) & aero flaps
  if (hasTPS) {
    const tpsBody = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 1.012, r * 1.012, bodyH, 20, 1, true, -Math.PI * 0.5, Math.PI),
      mats.tpsBlack
    );
    tpsBody.position.y = bodyH / 2;
    g.add(tpsBody);

    // Aft aero flaps
    const aftShape = new THREE.Shape();
    aftShape.moveTo(0, 0);
    aftShape.lineTo(1.25, 0.25);
    aftShape.lineTo(0.85, 2.2);
    aftShape.lineTo(0, 2.65);
    aftShape.closePath();
    const aftGeo = new THREE.ExtrudeGeometry(aftShape, { depth: 0.1, bevelEnabled: false });
    const flapL = new THREE.Mesh(aftGeo, mats.tpsBlack);
    flapL.position.set(r * 0.92, 0.18, -0.05);
    flapL.castShadow = true;
    const flapR = flapL.clone();
    flapR.rotation.y = Math.PI;
    flapR.position.set(-r * 0.92, 0.18, 0.05);
    g.add(flapL, flapR);

    // Forward aero flaps
    const fwdShape = new THREE.Shape();
    fwdShape.moveTo(0, 0);
    fwdShape.lineTo(0.75, 0.2);
    fwdShape.lineTo(0.45, 1.35);
    fwdShape.lineTo(0, 1.55);
    fwdShape.closePath();
    const fwdGeo = new THREE.ExtrudeGeometry(fwdShape, { depth: 0.08, bevelEnabled: false });
    const fL = new THREE.Mesh(fwdGeo, mats.tpsBlack);
    fL.position.set(r * 0.65, bodyH + 0.65, -0.04);
    fL.rotation.z = 0.22;
    const fR = fL.clone();
    fR.rotation.y = Math.PI;
    fR.rotation.z = -0.22;
    fR.position.set(-r * 0.65, bodyH + 0.65, 0.04);
    g.add(fL, fR);
  }

  // Deployable lunar landing legs
  if (legsDeployed) {
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const legGroup = new THREE.Group();
      legGroup.rotation.y = a;
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 2.1, 8), mats.steelDark);
      strut.position.set(r + 0.42, 0.15, 0);
      strut.rotation.z = 0.44;
      strut.castShadow = true;
      const brace = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.3, 6), mats.truss);
      brace.position.set(r + 0.25, -0.2, 0);
      brace.rotation.z = -0.65;
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.12, 12), mats.steelDark);
      pad.position.set(r + 0.85, -0.78, 0);
      pad.castShadow = true;
      legGroup.add(strut, brace, pad);
      g.add(legGroup);
    }
  }

  // Aft skirt + Raptors
  const raptors = createRaptorCluster(mats, r, hasTPS);
  raptors.position.y = 0.15;
  g.add(raptors);

  // Optional aerocapture plasma bow-shock shell
  let plasmaMat = null;
  if (role === 'aerocapture') {
    plasmaMat = createPlasmaMaterial();
    const shock = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 1.48, r * 1.55, bodyH + noseH * 0.8, 22, 1, true, -Math.PI * 0.45, Math.PI * 0.9),
      plasmaMat
    );
    shock.position.y = (bodyH + noseH * 0.4) / 2;
    g.add(shock);
  }

  g.scale.setScalar(scale);
  g.userData.plasmaMat = plasmaMat;
  return g;
}

// Stretched 2-stage Starship Depot hull (~2,300 t, 3 RVacs, Whipple MMOD armor, internal cutaway w/ Vacuum-Jacketed Double Common Bulkhead!)
export function createStretchedDepotHull(mats, { variant = 'methalox', spinSettled = false, loxFill = 0.82, ch4Fill = 0.84 } = {}) {
  const g = new THREE.Group();
  const r = 0.95;
  const tankH = 9.4; // stretched ~47 m tank section
  const loxFrac = variant === 'lch4' ? 0.36 : 0.57; // Depot B expanded methane tank!
  const bulkheadY = tankH * loxFrac;

  // Exterior opaque shell (switches to translucent cutaway glass on toggle)
  const outerMeshes = [];
  const hullGeo = new THREE.CylinderGeometry(r, r, tankH, 32);
  const hull = new THREE.Mesh(hullGeo, mats.steel);
  hull.position.y = tankH / 2;
  hull.castShadow = true;
  hull.receiveShadow = true;
  g.add(hull);
  outerMeshes.push(hull);

  // Forward rounded dome + docking interface collar
  const fwdDome = new THREE.Mesh(
    new THREE.SphereGeometry(r, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.5),
    mats.steel
  );
  fwdDome.scale.set(1, 0.72, 1);
  fwdDome.position.y = tankH;
  g.add(fwdDome);
  outerMeshes.push(fwdDome);

  // Open standardized cryogenic QD docking collar (nose)
  const qdRing = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.45, 22), mats.steelDark);
  qdRing.position.y = tankH + r * 0.72;
  const qdSeal = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.045, 10, 24), mats.reserveBand);
  qdSeal.rotation.x = Math.PI / 2;
  qdSeal.position.y = tankH + r * 0.72 + 0.22;
  g.add(qdRing, qdSeal);

  // Aft engine skirt + 3 RVacs only (zero SL Raptors, zero heat shield, zero flaps!)
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.01, 1.05, 28, 1, true), mats.steelDark);
  skirt.position.y = -0.52;
  g.add(skirt);
  const raptors = createRaptorCluster(mats, r, false);
  raptors.position.y = -0.35;
  g.add(raptors);

  // Whipple MMOD bumper shield stand-off arcs along barrel
  const whippleGroup = new THREE.Group();
  for (let s = 0; s < 4; s++) {
    const startA = (s / 4) * Math.PI * 2 + 0.14;
    const panel = new THREE.Mesh(
      new THREE.CylinderGeometry(r + 0.11, r + 0.11, tankH * 0.78, 12, 1, true, startA, Math.PI * 0.36),
      mats.whipple
    );
    panel.position.y = tankH * 0.5;
    whippleGroup.add(panel);
  }
  g.add(whippleGroup);

  // External accent bands identifying LOX (cyan) vs LCH4 (amber) sections
  const loxStripe = new THREE.Mesh(
    new THREE.CylinderGeometry(r + 0.125, r + 0.125, 0.22, 32),
    mats.loxBand
  );
  loxStripe.position.y = bulkheadY * 0.45;
  const ch4Stripe = new THREE.Mesh(
    new THREE.CylinderGeometry(r + 0.125, r + 0.125, variant === 'lch4' ? 0.5 : 0.22, 32),
    mats.ch4Band
  );
  ch4Stripe.position.y = bulkheadY + (tankH - bulkheadY) * 0.55;
  // Bulkhead exterior weld/vacuum marker ring
  const vacExtRing = new THREE.Mesh(
    new THREE.TorusGeometry(r + 0.12, 0.03, 8, 32),
    mats.bulkheadGlow
  );
  vacExtRing.rotation.x = Math.PI / 2;
  vacExtRing.position.y = bulkheadY;
  g.add(loxStripe, ch4Stripe, vacExtRing);

  // ---- INTERNAL CUTAWAY GROUP (hidden until Cutaway toggled ON) ----
  const internal = new THREE.Group();
  internal.visible = false;
  const ir = r * 0.87;

  // LOX liquid column (90.2 K, settled toward aft y=0)
  const loxMaxH = bulkheadY - 0.55;
  const loxH = loxMaxH * loxFill;
  const loxMesh = new THREE.Mesh(new THREE.CylinderGeometry(ir, ir, loxH, 24), mats.loxLiquid);
  loxMesh.position.y = 0.25 + loxH / 2;
  internal.add(loxMesh);

  // Aft LOX lower dome
  const aftDome = new THREE.Mesh(
    new THREE.SphereGeometry(ir, 22, 12, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
    mats.bulkheadDome
  );
  aftDome.scale.set(1, 0.42, 1);
  aftDome.position.y = 0.25;
  internal.add(aftDome);

  // VACUUM-JACKETED DOUBLE COMMON BULKHEAD (two distinct domes + glowing vacuum/aerogel gap!)
  const domeGeo = new THREE.SphereGeometry(ir * 1.02, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const lowerBulkhead = new THREE.Mesh(domeGeo, mats.bulkheadDome);
  lowerBulkhead.scale.set(1, 0.42, 1);
  lowerBulkhead.position.y = bulkheadY - 0.26;
  const upperBulkhead = new THREE.Mesh(domeGeo, mats.bulkheadDome);
  upperBulkhead.scale.set(1, 0.42, 1);
  upperBulkhead.position.y = bulkheadY + 0.08;
  const vacGapRing = new THREE.Mesh(
    new THREE.CylinderGeometry(ir * 1.03, ir * 1.03, 0.28, 28, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
  );
  vacGapRing.position.y = bulkheadY - 0.08;
  internal.add(lowerBulkhead, upperBulkhead, vacGapRing);

  // LCH4 liquid column (111 K, settled against upper common bulkhead)
  const ch4StartY = bulkheadY + 0.36;
  const ch4MaxH = tankH - ch4StartY - 0.25;
  const ch4H = ch4MaxH * ch4Fill;
  const ch4Mesh = new THREE.Mesh(new THREE.CylinderGeometry(ir, ir, ch4H, 24), mats.ch4Liquid);
  ch4Mesh.position.y = ch4StartY + ch4H / 2;
  internal.add(ch4Mesh);

  // Central stainless downcomer transfer pipe
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, tankH - 0.3, 12), mats.truss);
  pipe.position.y = tankH / 2;
  internal.add(pipe);

  // Spin-settling outward micro-g indicator arrows (pointing toward aft y=0, away from spin hub!)
  if (spinSettled) {
    const arrowMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.3, 6), arrowMat);
      shaft.position.set(Math.cos(a) * (r + 0.48), tankH * 0.45, Math.sin(a) * (r + 0.48));
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 8), arrowMat);
      cone.rotation.x = Math.PI; // point toward -Y (aft = outward!)
      cone.position.set(Math.cos(a) * (r + 0.48), tankH * 0.45 - 0.78, Math.sin(a) * (r + 0.48));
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

// Add solar wings + thermal radiators + active ZBO cryocooler box onto a LEO depot
function attachZBOHardware(depot, mats, span = 4.6) {
  // Active ZBO cryocooler equipment collar near forward dome
  const deck = new THREE.Mesh(new THREE.CylinderGeometry(1.14, 1.14, 0.62, 16), mats.mliGold);
  deck.position.y = 8.95;
  depot.add(deck);

  // Two sun-tracking blue-silicon solar wings (+X / -X)
  const wingGeo = new THREE.BoxGeometry(span, 0.04, 1.45);
  [-1, 1].forEach((dir) => {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, span + 0.8, 8), mats.truss);
    mast.rotation.z = Math.PI / 2;
    mast.position.set(dir * (1.05 + span / 2), 9.0, 0);
    const wing = new THREE.Mesh(wingGeo, mats.solar);
    wing.position.set(dir * (1.35 + span / 2), 9.0, 0);
    wing.rotation.x = 0.35;
    depot.add(mast, wing);
  });

  // Two white finned thermal radiators (+Z / -Z, low-drag edge-on profile)
  const radGeo = new THREE.BoxGeometry(0.04, 3.8, 1.9);
  [-1, 1].forEach((dir) => {
    const rad = new THREE.Mesh(radGeo, mats.radiator);
    rad.position.set(0, 6.2, dir * 2.15);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.1, 6), mats.truss);
    arm.rotation.x = Math.PI / 2;
    arm.position.set(0, 6.2, dir * 1.15);
    depot.add(rad, arm);
  });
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

  // Depot A — Standard 3.55:1 Methalox (2,300 t)
  const depotA = createStretchedDepotHull(mats, { variant: 'methalox', loxFill: 0.84, ch4Fill: 0.8 });
  attachZBOHardware(depotA, mats, 4.4);
  depotA.rotation.z = -Math.PI / 2; // nose flying along +X velocity vector (low drag!)
  depotA.position.set(-4.5, 1.8, 3.8);
  stage.add(depotA);

  // Depot B — Methane-Rich Staging for EML1 (2,300 t)
  const depotB = createStretchedDepotHull(mats, { variant: 'lch4', loxFill: 0.72, ch4Fill: 0.9 });
  attachZBOHardware(depotB, mats, 4.4);
  depotB.rotation.z = -Math.PI / 2;
  depotB.position.set(-4.8, 0.2, -4.6);
  stage.add(depotB);

  // Visiting Earth Tanker docked belly-to-QD at Depot B mid-transfer!
  const tanker = createStarshipVehicle(mats, { role: 'tanker', scale: 0.92 });
  tanker.rotation.z = Math.PI / 2; // nose-to-nose against Depot B QD port
  tanker.position.set(14.5, 0.2, -4.6);
  stage.add(tanker);

  // Transfer glowing umbilical ring pulse between Depot B & Tanker
  const xferGlow = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 1.2, 12),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.75 })
  );
  xferGlow.rotation.z = Math.PI / 2;
  xferGlow.position.set(5.9, 0.2, -4.6);
  stage.add(xferGlow);

  // Subtle orbital velocity track lines
  const trackMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.24 });
  [3.8, -4.6].forEach((zOff) => {
    const pts = [];
    for (let i = -30; i <= 30; i++) {
      const ang = i * 0.012;
      pts.push(new THREE.Vector3(Math.sin(ang) * 145, -144.5 + Math.cos(ang) * 145 + (zOff > 0 ? 1.8 : 0.2), zOff));
    }
    stage.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), trackMat));
  });

  // Labels anchor positions in world coords
  const labels = [
    { pos: new THREE.Vector3(0.2, 3.6, 3.8), text: 'Depot A · Methalox (2,300 t)', sub: '3.55:1 O/F · Standard Methalox', color: '#38bdf8' },
    { pos: new THREE.Vector3(0.0, 2.0, -4.6), text: 'Depot B · LCH4-Heavy (2,300 t)', sub: 'Stages bulk CH4 for EML1', color: '#f59e0b' },
    { pos: new THREE.Vector3(10.2, 1.8, -4.6), text: 'Earth Tanker (Docked)', sub: 'NBP cryo transfer active', color: '#e2e8f0' },
    { pos: new THREE.Vector3(0.8, 0.4, 3.8), text: 'Double Common Bulkhead', sub: 'Vacuum-jacketed · 90.2 K / 111 K', color: '#e0f2fe', cutawayOnly: true },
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
      depotB.visible = phase >= 2;
      tanker.visible = phase >= 2;
      xferGlow.visible = phase >= 2;
    },
    update: (dt, t) => {
      earth.rotation.x += dt * 0.008;
      clouds.rotation.x += dt * 0.0105;
      xferGlow.material.opacity = 0.45 + 0.45 * Math.sin(t * 5.0);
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

  // Central structural truss + fluid transfer bridge
  const trussBox = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 4.2, 8, 1, false), mats.truss);
  trussBox.rotation.z = Math.PI / 2;
  spinner.add(trussBox);
  for (let i = -2; i <= 2; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.06, 8, 24), mats.steelDark);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = i * 0.9;
    spinner.add(ring);
  }

  // Module 1 (+X arm, nose toward central hub at x=2.1, aft dome pointing OUTWARD at +X!)
  const mod1 = createStretchedDepotHull(mats, { variant: 'methalox', spinSettled: true, loxFill: 0.85, ch4Fill: 0.78 });
  mod1.rotation.z = Math.PI / 2; // nose (-X) toward hub, aft (+X) outward!
  mod1.position.set(12.2, 0, 0);
  spinner.add(mod1);

  // Module 2 (-X arm, nose toward central hub at x=-2.1, aft dome pointing OUTWARD at -X!)
  const mod2 = createStretchedDepotHull(mats, { variant: 'methalox', spinSettled: true, loxFill: 0.8, ch4Fill: 0.86 });
  mod2.rotation.z = -Math.PI / 2; // nose (+X) toward hub, aft (-X) outward!
  mod2.position.set(-12.2, 0, 0);
  spinner.add(mod2);

  // Compact radiators & small solar paddles mounted on truss arms (benign thermal!)
  [-3.4, 3.4].forEach((xPos) => {
    const rad = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.1, 0.05), mats.radiator);
    rad.position.set(xPos, 2.4, 0);
    const sol = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.4, 0.05), mats.solar);
    sol.position.set(xPos, -2.55, 0);
    spinner.add(rad, sol);
  });

  // Lightweight multilayer sunshade shield behind hub (silver/gold MLI octagonal screen)
  const shadeGroup = new THREE.Group();
  const shadeDisc = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.8, 0.04, 8), mats.mliSilver);
  shadeDisc.rotation.x = Math.PI / 2;
  shadeDisc.position.set(0, 0, -3.4);
  const shadeBack = new THREE.Mesh(new THREE.CylinderGeometry(3.82, 3.82, 0.02, 8), mats.mliGold);
  shadeBack.rotation.x = Math.PI / 2;
  shadeBack.position.set(0, 0, -3.45);
  const shadeBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.6, 8), mats.truss);
  shadeBoom.rotation.x = Math.PI / 2;
  shadeBoom.position.set(0, 0, -2.1);
  shadeGroup.add(shadeDisc, shadeBack, shadeBoom);
  spinner.add(shadeGroup);

  // Physically Isolated Multi-Mission Crew Return Reserve Tank (emerald-striped independent module!)
  const resGroup = new THREE.Group();
  resGroup.position.set(0, 2.55, 0);
  const resTank = new THREE.Mesh(new THREE.CapsuleGeometry(0.68, 1.45, 10, 20), mats.whitePaint);
  resTank.rotation.z = Math.PI / 2;
  const resStripe = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.36, 22), mats.reserveBand);
  resStripe.rotation.z = Math.PI / 2;
  const resStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.3, 8), mats.steelDark);
  resStrut.position.y = -0.9;
  resGroup.add(resTank, resStripe, resStrut);
  spinner.add(resGroup);

  // Non-rotating Central Axial Hub (De-spun open QD docking port + Comms Relay / PNT Beacon!)
  const hub = new THREE.Group();
  const axialPort = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 1.6, 24), mats.steelDark);
  axialPort.rotation.x = Math.PI / 2;
  axialPort.position.z = 1.65;
  const axialSeal = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.06, 10, 24), mats.reserveBand);
  axialSeal.position.z = 2.45;
  hub.add(axialPort, axialSeal);

  // Optical/RF Communications Relay dish + Lunar PNT Navigation Beacon mast
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.2, 8), mats.truss);
  mast.position.set(0, -3.2, 1.2);
  const dish = new THREE.Mesh(
    new THREE.SphereGeometry(0.95, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.38),
    mats.whitePaint
  );
  dish.rotation.x = -Math.PI * 0.55;
  dish.rotation.z = 0.75;
  dish.position.set(0, -4.5, 1.2);
  const pntOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xa78bfa })
  );
  pntOrb.position.set(0, -4.95, 1.2);
  hub.add(mast, dish, pntOrb);
  stage.add(hub);

  // Optical/RF comms & PNT link beams to Earth and Moon
  const commsGroup = new THREE.Group();
  const makeBeam = (targetPos, color) => {
    const start = new THREE.Vector3(0, -4.8, 1.2);
    const dir = targetPos.clone().sub(start);
    const len = dir.length();
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.28, len, 8, 1, true),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    beam.position.copy(start).addScaledVector(dir, 0.5);
    beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return beam;
  };
  commsGroup.add(makeBeam(bgEarth.position, 0xa78bfa));
  commsGroup.add(makeBeam(bgMoon.position, 0x38bdf8));
  stage.add(commsGroup);

  // Visiting Lunar-Only Shuttle approaching axial QD port (+Z)
  const shuttle = createStarshipVehicle(mats, { role: 'lunar_shuttle', scale: 0.85, legsDeployed: false });
  shuttle.rotation.x = -Math.PI / 2; // nose pointed -Z toward open axial QD docking port
  shuttle.position.set(0, 0, 15.2);
  stage.add(shuttle);

  // Subtle circular spin-rotation indicator ring around outer tips
  const spinRing = new THREE.Mesh(
    new THREE.RingGeometry(13.1, 13.22, 72),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
  );
  stage.add(spinRing);

  // Far-Term Phase 4: Electromagnetic Mass-Driver LOX Catcher Frame + incoming canisters!
  const catcherGroup = new THREE.Group();
  catcherGroup.position.set(20.5, 4.5, -9.0);
  catcherGroup.lookAt(bgMoon.position);
  for (let i = 0; i < 6; i++) {
    const rad = 2.6 - i * 0.26;
    const coil = new THREE.Mesh(
      new THREE.TorusGeometry(rad, 0.1, 10, 28),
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
    { pos: new THREE.Vector3(7.5, 2.2, 0), text: 'Paired Depot Modules', sub: '~0.5–1 rpm spin-settling (~0.008 g)', color: '#38bdf8' },
    { pos: new THREE.Vector3(0, 4.1, 0), text: 'Isolated Crew Return Reserve', sub: 'Independent multi-mission tank', color: '#10b981' },
    { pos: new THREE.Vector3(0, -5.6, 1.2), text: 'Optical/RF Relay & Lunar PNT', sub: 'Unobstructed Earth + Moon link', color: '#a78bfa' },
    { pos: new THREE.Vector3(0, 1.9, 11.2), text: 'Lunar-Only Shuttle', sub: '~80–95 t dry · No TPS or flaps', color: '#e2e8f0' },
    { pos: new THREE.Vector3(20.5, 7.6, -9.0), text: 'Mass-Driver LOX Catcher', sub: 'Phase 4 · ~4.5× EML1 leverage', color: '#7dd3fc', phaseMin: 4 },
  ];

  stage.userData = {
    labels,
    setCutaway: (on) => {
      mod1.userData.setCutaway(on);
      mod2.userData.setCutaway(on);
    },
    setCommsVisible: (on) => {
      commsGroup.visible = on;
    },
    setPhase: (phase) => {
      const p4 = phase >= 4;
      catcherGroup.visible = p4;
      canisters.forEach((c) => (c.visible = p4));
    },
    update: (dt, t) => {
      // Exaggerated smooth visual rotation (~0.18 rad/s so user sees the spin clearly!)
      spinner.rotation.z += dt * 0.22;
      shuttle.position.z = 14.8 + Math.sin(t * 0.8) * 0.45;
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

  // Blue 4K Earth hanging overhead in the stark black lunar sky (Earthrise!)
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
  skyEarth.position.set(-42, 52, -148);
  skyEarth.rotation.set(0.25, -1.9, 0.15);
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

  // ---- TWO SINTERED HEX-TILE LANDING PADS ----
  const padMat = new THREE.MeshStandardMaterial({
    map: tex.landingPad,
    roughness: 0.85,
    metalness: 0.08,
  });
  const pad1 = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.6, 0.26, 36), padMat);
  pad1.position.set(14.5, 0.13, -7.5);
  pad1.receiveShadow = true;
  const pad2 = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.6, 0.26, 36), padMat);
  pad2.position.set(14.5, 0.13, 10.5);
  pad2.receiveShadow = true;
  stage.add(pad1, pad2);

  // Perimeter pad warning lights
  [pad1.position, pad2.position].forEach((pp) => {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b })
      );
      bulb.position.set(pp.x + Math.cos(a) * 6.9, 0.35, pp.z + Math.sin(a) * 6.9);
      stage.add(bulb);
    }
  });

  // ---- ELEVATED INSULATED CRYOGENIC TRANSFER PIPELINES ----
  const pipeMatLOX = new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.35, metalness: 0.65 });
  const pipeMatCH4 = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.35, metalness: 0.65 });
  const addPipe = (pts, mat) => {
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.14, 8, false), mat);
    tube.castShadow = true;
    stage.add(tube);
  };
  // ISRU -> Depot LOX line
  addPipe([new THREE.Vector3(-10, 0.9, -9), new THREE.Vector3(-10, 0.9, -4.5), new THREE.Vector3(-7.2, 0.9, -2.2)], pipeMatLOX);
  // Depot -> Pad 1 around north side of berm
  addPipe([new THREE.Vector3(-5.5, 0.7, -2.0), new THREE.Vector3(-1.5, 0.7, -14.2), new THREE.Vector3(6.5, 0.7, -14.2), new THREE.Vector3(10.5, 0.7, -10.5)], pipeMatLOX);
  addPipe([new THREE.Vector3(-5.5, 0.7, 5.2), new THREE.Vector3(-1.0, 0.7, 14.2), new THREE.Vector3(6.5, 0.7, 14.2), new THREE.Vector3(10.5, 0.7, 11.5)], pipeMatCH4);
  // Depot -> Backup power hub
  addPipe([new THREE.Vector3(-8.5, 0.7, 6.2), new THREE.Vector3(-10.5, 0.7, 11.8)], pipeMatCH4);

  // ---- LANDED VEHICLES ----
  // Pad 1: Lightweight Lunar-Only Shuttle (NO TPS, NO flaps, gleaming stainless steel!)
  const lunarShuttle = createStarshipVehicle(mats, { role: 'lunar_shuttle', scale: 1.05, legsDeployed: true });
  lunarShuttle.position.set(14.5, 1.08, -7.5);
  stage.add(lunarShuttle);

  // Pad 2: Direct Earth-Return Cargo/Crew Starship (with black TPS tiles & flaps)
  const directShip = createStarshipVehicle(mats, { role: 'crew', scale: 1.05, legsDeployed: true });
  directShip.position.set(14.5, 1.08, 10.5);
  directShip.rotation.y = -0.8;
  stage.add(directShip);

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
    { pos: new THREE.Vector3(-10, 4.4, 1.5), text: 'Regolith-Shielded Tank Farm', sub: '0.5–1.0 m overburden · NBP LOX & LCH4', color: '#38bdf8' },
    { pos: new THREE.Vector3(-9.5, 2.9, 8.8), text: 'Crew Return Reserve', sub: 'Isolated multi-mission safety tank', color: '#10b981' },
    { pos: new THREE.Vector3(-12, 5.4, -12), text: 'ISRU O₂ Plant (Process Open)', sub: 'Regolith vs. Ice · Feedstock-agnostic', color: '#e2e8f0' },
    { pos: new THREE.Vector3(-11, 4.0, 13.5), text: 'Lunar-Night Backup Power', sub: 'SOFC/Turbine · 23 t vs 142 t batteries', color: '#10b981' },
    { pos: new THREE.Vector3(1.5, 4.2, 0), text: 'Plume Blast Berm', sub: 'Protects depot from Raptor ejecta', color: '#cbd5e1' },
    { pos: new THREE.Vector3(14.5, 11.4, -7.5), text: 'Lunar-Only Shuttle (Pad 1)', sub: 'No TPS/flaps · Exports 600–900 t LOX', color: '#38bdf8' },
    { pos: new THREE.Vector3(14.5, 11.4, 10.5), text: 'Direct Earth Starship (Pad 2)', sub: 'Mode A · Refuels 179 t for return', color: '#f59e0b' },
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
      massDriver.visible = phase >= 4;
      lunarShuttle.visible = phase >= 3;
    },
    update: (dt, t) => {
      // Rover cruising smoothly back and forth between depot apron and Pad 2
      const s = 0.5 + 0.5 * Math.sin(t * 0.25);
      rover.position.x = -5.5 + s * 14.5;
      rover.position.z = 16.2 - Math.sin(s * Math.PI) * 1.1;
      // Mass-driver canister pulses accelerating down track and soaring into sky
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
