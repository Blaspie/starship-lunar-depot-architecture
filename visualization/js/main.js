import * as THREE from '../vendor/three.module.min.js';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { EffectComposer } from '../vendor/postprocessing/EffectComposer.js';
import { RenderPass } from '../vendor/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '../vendor/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '../vendor/postprocessing/OutputPass.js';
import { VIEWS, getPhaseInfo, getRouteInfo, getActiveRouteKeys, getViewForPhase, getRouteCadence, isMassDriverActive } from './data.js?v=12';
import {
  loadPlanetTextures,
  createStainlessTextures,
  createHeatShieldTextures,
  createSolarPanelTexture,
  createRadiatorTexture,
  createWhippleTexture,
  createLandingPadTexture,
  createRegolithTexture,
  createMLITexture,
} from './textures.js?v=12';
import {
  createEarthMaterial,
  createCloudMaterial,
  createMoonMaterial,
  createAtmosphereMaterial,
  createFlowArcMaterial,
  createGravityPotentialMaterial,
} from './shaders.js?v=12';
import {
  createMaterialLibrary,
  createStarshipVehicle,
  createBatchFreightTug,
  createSaddlebagLander,
  createMiniLEONode,
  createMiniEML1Node,
  createMiniFTONode,
  createHeroLEOStage,
  createHeroEML1Stage,
  createHeroSurfaceStage,
} from './models.js?v=12';
import { createHeroStarbaseLAStage } from './starbase_la.js?v=12';

// =========================================================================
// INITIALIZATION & RENDERER
// =========================================================================
const canvas = document.getElementById('scene-canvas');
const labelsLayer = document.getElementById('labels-layer');
const routeTooltip = document.getElementById('route-tooltip');
const veil = document.getElementById('transition-veil');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x02040a);

const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 2200);
camera.position.set(0, 26, 68);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.rotateSpeed = 0.65;
controls.zoomSpeed = 0.9;
controls.minDistance = 4;
controls.maxDistance = 360;

// Rich orbital reflection environment (gives brushed 304L Starship V4 steel dramatic Earthshine & solar glints!)
function buildSpaceEnvMap() {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x050912);

  // Intense solar key bounce + warm corona fill
  const sunPanel = new THREE.Mesh(
    new THREE.CircleGeometry(18, 24),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.28, 2.05), side: THREE.DoubleSide })
  );
  sunPanel.position.set(54, 38, 42);
  sunPanel.lookAt(0, 0, 0);
  envScene.add(sunPanel);

  // Bright orbital cloud-deck & azure ocean Earth albedo bounce below
  const earthOcean = new THREE.Mesh(
    new THREE.CircleGeometry(72, 36),
    new THREE.MeshBasicMaterial({ color: 0x2665a8, side: THREE.DoubleSide })
  );
  earthOcean.position.set(0, -34, 0);
  earthOcean.rotation.x = -Math.PI / 2;
  envScene.add(earthOcean);

  const cloudBand = new THREE.Mesh(
    new THREE.PlaneGeometry(88, 28),
    new THREE.MeshBasicMaterial({ color: 0xbdd8f2, side: THREE.DoubleSide })
  );
  cloudBand.position.set(8, -28, 18);
  cloudBand.rotation.x = -Math.PI / 2 + 0.18;
  envScene.add(cloudBand);

  // Crisp cyan-blue atmospheric horizon limb band wrapping lower equator (key to real orbital chrome look!)
  const horizonRing = new THREE.Mesh(
    new THREE.CylinderGeometry(64, 64, 14, 36, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x67b8ff, side: THREE.BackSide })
  );
  horizonRing.position.y = -12;
  envScene.add(horizonRing);

  // Soft cool lunar/starlight rim card on dark flank so shadows retain crisp metallic form
  const rimPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(52, 28),
    new THREE.MeshBasicMaterial({ color: 0x4b6a8f, side: THREE.DoubleSide })
  );
  rimPanel.position.set(-52, 16, -34);
  rimPanel.lookAt(0, 0, 0);
  envScene.add(rimPanel);

  const rt = pmrem.fromScene(envScene, 0.032);
  pmrem.dispose();
  return rt.texture;
}
scene.environment = buildSpaceEnvMap();

// Lighting
const sunDir = new THREE.Vector3(0.68, 0.36, 0.64).normalize();
const sunLight = new THREE.DirectionalLight(0xfff7ea, 3.0);
sunLight.position.copy(sunDir).multiplyScalar(140);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 20;
sunLight.shadow.camera.far = 260;
const sd = 48;
sunLight.shadow.camera.left = -sd;
sunLight.shadow.camera.right = sd;
sunLight.shadow.camera.top = sd;
sunLight.shadow.camera.bottom = -sd;
sunLight.shadow.bias = -0.0004;
scene.add(sunLight);

const earthFillLight = new THREE.HemisphereLight(0x406899, 0x16243a, 0.48);
scene.add(earthFillLight);
const rimLight = new THREE.DirectionalLight(0x6da6e8, 0.45);
rimLight.position.set(-70, -25, -60);
scene.add(rimLight);

// =========================================================================
// DEEP-SPACE SPECTRAL STARFIELD + DISTANT SUN CORONA
// =========================================================================
function createStarfield(glowSunTex) {
  const count = 4600;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color(0xcad8ff),
    new THREE.Color(0xf8f9ff),
    new THREE.Color(0xfff4e0),
    new THREE.Color(0xffd7a8),
    new THREE.Color(0x9bb8ff),
  ];
  for (let i = 0; i < count; i++) {
    const r = 650 + Math.random() * 600;
    const isBand = i < count * 0.36;
    const theta = Math.random() * Math.PI * 2;
    const phi = isBand
      ? Math.PI * 0.5 + (Math.random() - 0.5) * 0.34 + (Math.random() - 0.5) * 0.22
      : Math.acos(2 * Math.random() - 1);
    let x = r * Math.sin(phi) * Math.cos(theta);
    let y = r * Math.cos(phi);
    let z = r * Math.sin(phi) * Math.sin(theta);
    if (isBand) {
      const ca = Math.cos(0.49), sa = Math.sin(0.49);
      const ny = y * ca - z * sa;
      const nz = y * sa + z * ca;
      y = ny; z = nz;
    }
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    const c = palette[Math.floor(Math.random() * palette.length)];
    const bright = isBand ? 0.3 + Math.random() * 0.48 : 0.45 + Math.random() * 0.55;
    colors[i * 3] = c.r * bright;
    colors[i * 3 + 1] = c.g * bright;
    colors[i * 3 + 2] = c.b * bright;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const group = new THREE.Group();
  group.add(
    new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        size: 1.5,
        vertexColors: true,
        transparent: true,
        opacity: 0.92,
        sizeAttenuation: true,
        depthWrite: false,
      })
    )
  );

  const sunSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowSunTex,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    })
  );
  sunSprite.position.copy(sunDir).multiplyScalar(780);
  sunSprite.scale.setScalar(135);
  group.add(sunSprite);
  scene.add(group);
  return group;
}

// =========================================================================
// STAGE 0: CISLUNAR ORBITAL OVERVIEW (Schematic & True Distance)
// =========================================================================
function buildCislunarStage(tex, mats) {
  const stage = new THREE.Group();
  const clickTargets = [];

  const dynamicGroup = new THREE.Group();
  stage.add(dynamicGroup);

  // High-detail 4K NASA Earth + 2K satellite clouds + dual Rayleigh atmospheric halo
  const earthGroup = new THREE.Group();
  const earthMat = createEarthMaterial(
    tex.earth.dayTex,
    tex.earth.nightTex,
    tex.earth.specTex,
    tex.earth.normalTex,
    tex.earth.cloudTex,
    sunDir
  );
  const earthMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), earthMat);
  earthMesh.rotation.y = -1.65;
  earthMesh.userData.clickView = 'leo';

  const earthClouds = new THREE.Mesh(
    new THREE.SphereGeometry(1.013, 84, 56),
    createCloudMaterial(tex.earth.cloudTex, sunDir, 0.84)
  );
  earthClouds.rotation.y = earthMesh.rotation.y;

  const earthAtmoInner = new THREE.Mesh(
    new THREE.SphereGeometry(1.048, 64, 48),
    createAtmosphereMaterial(sunDir, new THREE.Color(0x52a8ff), 1.32)
  );
  const earthAtmoOuter = new THREE.Mesh(
    new THREE.SphereGeometry(1.095, 56, 40),
    createAtmosphereMaterial(sunDir, new THREE.Color(0x2563eb), 0.62)
  );
  earthGroup.add(earthMesh, earthClouds, earthAtmoInner, earthAtmoOuter);
  earthGroup.rotation.z = THREE.MathUtils.degToRad(23.4 * 0.35);
  stage.add(earthGroup);
  clickTargets.push(earthMesh);

  // High-detail 2K LRO Moon + laser-altimetry relief + Lommel-Seeliger photometry + Earthshine
  const moonGroup = new THREE.Group();
  const moonMat = createMoonMaterial(tex.moon.diffTex, tex.moon.bumpTex, sunDir, {
    earthshine: 0.095,
    bumpStrength: 4.5,
  });
  const moonMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), moonMat);
  moonMesh.rotation.y = -Math.PI * 0.52; // nearside maria facing Earth
  moonMesh.userData.clickView = 'surface';
  moonGroup.add(moonMesh);
  stage.add(moonGroup);
  clickTargets.push(moonMesh);

  // Prominent clickable Dual LEO Depot Node — low-poly Starship V4 stretched depot silhouettes!
  const leoMini = createMiniLEONode(mats);
  const leoNode = leoMini.group;
  const leoMarkerA = leoMini.depotA;
  const leoMarkerB = leoMini.depotB;
  const leoRingHalo = leoMini.ringHalo;
  const leoHit = leoMini.hitMesh;
  leoNode.traverse((o) => {
    if (o.isMesh && o !== leoRingHalo) {
      o.userData.clickView = 'leo';
      clickTargets.push(o);
    }
  });
  stage.add(leoNode);

  // Subtle glowing launchpad beacon on Earth's surface (click to open Starbase, Louisiana!)
  const earthPadBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0x67e8f9 })
  );
  earthPadBeacon.userData.clickView = 'starbase_la';
  const earthPadHit = new THREE.Mesh(
    new THREE.SphereGeometry(0.72, 10, 10),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  earthPadHit.userData.clickView = 'starbase_la';
  earthPadBeacon.add(earthPadHit);
  clickTargets.push(earthPadBeacon, earthPadHit);
  stage.add(earthPadBeacon);

  const leoGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: mats.glowCyan,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    })
  );
  leoGlow.scale.setScalar(3.9);
  stage.add(leoGlow);

  // Paired Three-Axis-Stabilized V4 EML1 Depot miniature (non-rotating twin hulls + fixed axial hub + Phase 4 catcher)
  const eml1Mini = createMiniEML1Node(mats);
  const eml1Marker = eml1Mini.group;
  eml1Marker.traverse((o) => {
    if (o.isMesh) {
      o.userData.clickView = 'eml1';
      clickTargets.push(o);
    }
  });
  stage.add(eml1Marker);

  const surfBeacon = new THREE.Group();
  const surfRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.048, 8, 22),
    new THREE.MeshBasicMaterial({ color: 0x10b981 })
  );
  surfRing.rotation.x = Math.PI / 2;
  surfRing.userData.clickView = 'surface';
  const surfDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  surfDot.userData.clickView = 'surface';
  surfBeacon.add(surfRing, surfDot);
  stage.add(surfBeacon);
  clickTargets.push(surfRing, surfDot);

  // Phase 1 ONLY: Temporary mission-specific Final Tanking Orbit mobile V4 depot miniature (~281 x 34,500 km)
  const ftoMini = createMiniFTONode(mats);
  const p1FtoNode = ftoMini.group;
  const ftoRingHalo = ftoMini.ringHalo;
  p1FtoNode.traverse((o) => { if (o.isMesh) o.userData.routeKey = 'p1_fto_orbit'; });
  stage.add(p1FtoNode);

  const p1FtoGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: mats.glowCyan,
      color: 0xc084fc,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    })
  );
  p1FtoGlow.scale.setScalar(3.2);
  stage.add(p1FtoGlow);

  // Pooled multi-ship departure scheduler: exact relative flight frequencies per 1 lunar cargo cycle (T_CYCLE = 10 s)!
  // By Little's Law, simultaneous ships on a curve = rate * transitDur / T_CYCLE.
  const T_CYCLE = 10.0;
  const tagShip = (ship, routeKey) => {
    ship.traverse((o) => {
      if (o.isMesh && !o.userData.isPlume) o.userData.routeKey = routeKey;
    });
    return ship;
  };
  const fleetShips = [];
  let poolCounter = 0;
  const createRoutePool = (routeKey, role, baseScale, poolSize, transitDur, phaseOff, opts = {}) => {
    const pIdx = poolCounter++;
    const plumeLength = opts.plumeLength ?? 1.15;
    const ships = [];
    for (let i = 0; i < poolSize; i++) {
      const commonOpts = {
        scale: baseScale,
        detail: 'low',
        hasPlume: true,
        plumeSeed: pIdx * 3.17 + i * 1.93,
        plumeLength,
      };
      let rawShip;
      if (role === 'batch_tug_loaded' || role === 'batch_tug_empty') {
        rawShip = createBatchFreightTug(mats, { ...commonOpts, loaded: role === 'batch_tug_loaded' });
      } else if (role === 'batch_lander_loaded' || role === 'batch_lander_empty') {
        rawShip = createSaddlebagLander(mats, { ...commonOpts, loaded: role === 'batch_lander_loaded', legsDeployed: false });
      } else {
        rawShip = createStarshipVehicle(mats, { role, ...commonOpts });
      }
      const sh = tagShip(rawShip, routeKey);
      sh.visible = false;
      stage.add(sh);
      fleetShips.push(sh);
      ships.push(sh);
    }
    return { routeKey, baseScale, transitDur, phaseOff, ships, enabled: false, rate: 0, ...opts };
  };

  const routePools = {
    earth_tanker_up:      createRoutePool('earth_tanker_up',      'tanker',        0.068, 6, 2.4, 0.15,  { plumeLength: 0.62 }),
    earth_tanker_ret:     createRoutePool('earth_tanker_ret',     'tanker',        0.064, 6, 2.4, 0.55,  { plumeLength: 0.54 }),
    earth_cargo_up:       createRoutePool('earth_cargo_up',       'crew',          0.076, 2, 2.4, 0.09,  { plumeLength: 0.68 }),
    p1_leo_fto:           createRoutePool('p1_leo_fto',           'tanker',        0.098, 2, 4.2, 0.22,  { plumeLength: 0.86 }),
    p1_fto_pole:          createRoutePool('p1_fto_pole',          'crew',          0.118, 2, 8.2, 0.26,  { plumeLength: 1.24 }),
    p1_pole_earth_ret:    createRoutePool('p1_pole_earth_ret',    'crew',          0.110, 2, 8.2, 0.62,  { plumeLength: 1.05 }),
    p2_ch4_direct:        createRoutePool('p2_ch4_direct',        'tanker',        0.112, 1, 8.2, 0.03,  { plumeLength: 1.20 }),
    direct_mode_a:        createRoutePool('direct_mode_a',        'crew',          0.118, 2, 8.2, 0.24,  { plumeLength: 1.24 }),
    cargo_return:         createRoutePool('cargo_return',         'crew',          0.112, 2, 8.2, 0.60,  { plumeLength: 1.05 }),
    ch4_direct:           createRoutePool('ch4_direct',           'aerocapture',   0.116, 1, 9.4, 0.08,  { hasLunarFlyby: true, plumeLength: 1.22 }),
    aero_return:          createRoutePool('aero_return',          'aerocapture',   0.114, 1, 9.4, 0.14,  { isAero: true, hasLunarFlyby: true, plumeLength: 1.05 }),
    cargo_leo_eml1:       createRoutePool('cargo_leo_eml1',       'crew',                0.118, 2, 9.4, 0.28,  { hasLunarFlyby: true, plumeLength: 1.24 }),
    cargo_eml1_pole:      createRoutePool('cargo_eml1_pole',      'lunar_shuttle',       0.108, 2, 4.6, 0.18,  { plumeLength: 0.82 }),
    cargo_pole_eml1_ret:  createRoutePool('cargo_pole_eml1_ret',  'lunar_shuttle',       0.104, 2, 4.6, 0.52,  { plumeLength: 0.78 }),
    cargo_eml1_earth_ret: createRoutePool('cargo_eml1_earth_ret', 'crew',                0.110, 2, 9.4, 0.54,  { hasLunarFlyby: true, plumeLength: 1.05 }),
    batch_tug_out:        createRoutePool('cargo_leo_eml1',       'batch_tug_loaded',    0.132, 1, 9.4, 0.055, { hasLunarFlyby: true, plumeLength: 1.38 }),
    batch_tug_ret:        createRoutePool('cargo_eml1_leo_ret',   'batch_tug_empty',     0.124, 1, 9.4, 0.095, { hasLunarFlyby: true, plumeLength: 1.18 }),
    batch_lander_dn:      createRoutePool('cargo_eml1_pole',      'batch_lander_loaded', 0.128, 1, 4.6, 0.065, { plumeLength: 0.94 }),
    batch_lander_up:      createRoutePool('cargo_pole_eml1_ret',  'batch_lander_empty',  0.120, 1, 4.6, 0.105, { plumeLength: 0.82 }),
    lox_up:               createRoutePool('lox_up',               'lunar_shuttle',       0.108, 1, 4.6, 0.06,  { plumeLength: 0.84 }),
    ch4_down:             createRoutePool('ch4_down',             'lunar_shuttle', 0.106, 1, 4.6, 0.012, { plumeLength: 0.80 }),
    mars_direct:          createRoutePool('mars_direct',          'crew',          0.118, 1, 7.2, 0.10,  { isEscape: true, plumeLength: 1.42 }),
  };

  // Phase 4 mass-driver stream canisters (~62 × 5 t LOX canisters per 200 t cargo mission!)
  const mdStream = [];
  for (let i = 0; i < 16; i++) {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xbae6fd })
    );
    m.userData.off = i / 16;
    stage.add(m);
    mdStream.push(m);
  }

  const eml1Glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: mats.glowCyan,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    })
  );
  eml1Glow.scale.setScalar(3.6);
  stage.add(eml1Glow);

  let geomState = {};
  let hoverHitTargets = [];
  const routeVisualMats = new Map();
  let hoveredRouteKey = null;

  const hitMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    colorWrite: false,
  });

  function addTube(parent, curve, radius, colorHex, baseAlpha = 0.48, segs = 96, routeKey = null, hitRadius = null) {
    const mat = createFlowArcMaterial(colorHex, baseAlpha);
    mat.userData.defaultAlpha = baseAlpha;
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, segs, radius, 8, false), mat);
    parent.add(mesh);
    if (routeKey) {
      // Invisible hit tube tuned per route so hovering feels effortless without stealing adjacent lanes
      const hr = hitRadius !== null ? hitRadius : Math.max(radius * 3.8, 0.36);
      const hitMesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, Math.min(segs, 64), hr, 6, false),
        hitMat
      );
      hitMesh.userData.routeKey = routeKey;
      mesh.add(hitMesh);
      hoverHitTargets.push(hitMesh);
      routeVisualMats.set(routeKey, mat);
    }
    return mesh;
  }

  function rebuildGeometry(isTrueScale) {
    while (dynamicGroup.children.length > 0) {
      const ch = dynamicGroup.children.pop();
      ch.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material && o.material !== hitMat && o.material.dispose) o.material.dispose();
      });
    }
    hoverHitTargets = [];
    routeVisualMats.clear();
    hoveredRouteKey = null;

    // Exact 60.27 R_earth spacing (384,400 / 6,378.1 km) and 84.9% EML1 fraction (326,400 km)
    const eX = isTrueScale ? -60.0 : -24.5;
    const mX = isTrueScale ? 60.54 : 24.5;
    const eR = isTrueScale ? 2.0 : 5.7;
    const mR = isTrueScale ? 0.545 : 2.3;
    const span = mX - eX;
    const eml1X = eX + span * 0.849;
    // True scale: exact 385 km LEO circular orbit (6,378.1 + 385) / 6,378.1 = 1.0604 R_earth!
    // Schematic: expanded LEO ring so individual Earth <-> LEO routes read clearly.
    const leoR = isTrueScale ? eR * 1.0604 : eR * 1.62;
    const tubeR = isTrueScale ? 0.070 : 0.074;

    earthGroup.position.set(eX, 0, 0);
    earthGroup.scale.setScalar(eR);
    moonGroup.position.set(mX, 0, 0);
    moonGroup.scale.setScalar(mR);

    // Station the LEO Depot Node on the sunlit Moon-facing side of the 28.5° LEO ring
    // In true scale, sit strictly on the 1.0604 R_earth ring and orient hulls tangentially so nothing clips Earth
    const leoAng = 0.0;
    const leoInc = THREE.MathUtils.degToRad(28.5);
    const leoNodePt = new THREE.Vector3(
      eX + Math.cos(leoAng) * leoR,
      Math.sin(leoAng) * leoR * Math.sin(leoInc),
      Math.sin(leoAng) * leoR * Math.cos(leoInc)
    );
    leoNode.position.copy(leoNodePt);
    const leoScale = isTrueScale ? 0.20 : 1.05;
    leoNode.scale.setScalar(leoScale);
    leoMarkerA.rotation.y = isTrueScale ? Math.PI / 2 : 0;
    leoMarkerB.rotation.y = isTrueScale ? Math.PI / 2 : 0;
    leoRingHalo.scale.setScalar(isTrueScale ? 0.56 : 1.0);
    leoHit.scale.setScalar(isTrueScale ? 1.5 : 1.0);
    leoGlow.position.copy(leoNodePt);
    leoGlow.scale.setScalar(isTrueScale ? 1.05 : 3.9);
    leoGlow.material.opacity = isTrueScale ? 0.22 : 0.42;

    // Earth launch/landing site point (~24.5°N on sunlit Moon-facing limb in exact z = 0 vertical plane)
    const earthPadPt = new THREE.Vector3(eX + eR * 0.91, eR * 0.415, 0.0);
    earthPadBeacon.position.copy(earthPadPt);
    earthPadBeacon.scale.setScalar(isTrueScale ? 0.25 : 1.0);
    earthPadBeacon.visible = !isTrueScale;

    eml1Marker.position.set(eml1X, 0, 0);
    eml1Marker.scale.setScalar(isTrueScale ? 1.15 : 0.88);
    eml1Glow.position.set(eml1X, 0, 0);

    // Lunar South Pole sunlit rim (~89°S on nearside edge in exact z = 0 Earth–Moon meridian plane)
    const surfPos = new THREE.Vector3(mX - mR * 0.14, -mR * 1.0, 0.0);
    surfBeacon.position.copy(surfPos);
    surfBeacon.rotation.set(0, 0, -0.12);
    surfBeacon.scale.setScalar(isTrueScale ? 1.15 : 1.0);

    // Subtle Earth-Moon axis hairline
    dynamicGroup.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(eX, 0, 0), new THREE.Vector3(mX, 0, 0)]),
        new THREE.LineBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.35 })
      )
    );

    // Subtle Moon orbital arc reference
    const moonOrbCurve = new THREE.EllipseCurve(eX, 0, span, span, -0.45, 0.45, false, 0);
    const moonOrbPts = moonOrbCurve.getPoints(64).map((p) => new THREE.Vector3(p.x, 0, p.y));
    dynamicGroup.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(moonOrbPts),
        new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.25 })
      )
    );

    // LEO circular orbit ring (28.5 deg inclination) + optional Dual-RAAN plane
    const leoRingGroup = new THREE.Group();
    leoRingGroup.position.set(eX, 0, 0);
    const ringPts = [];
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      ringPts.push(new THREE.Vector3(Math.cos(a) * leoR, 0, Math.sin(a) * leoR));
    }
    const leoRingA = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(ringPts),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: isTrueScale ? 0.94 : 0.78 })
    );
    leoRingA.rotation.x = THREE.MathUtils.degToRad(28.5);
    leoRingGroup.add(leoRingA);

    const leoRingB = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(ringPts),
      new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: isTrueScale ? 0.88 : 0.72 })
    );
    leoRingB.rotation.order = 'YXZ';
    leoRingB.rotation.y = THREE.MathUtils.degToRad(68);
    leoRingB.rotation.x = THREE.MathUtils.degToRad(28.5);
    leoRingGroup.add(leoRingB);
    dynamicGroup.add(leoRingGroup);

    // Phase 1 ONLY: Temporary elliptical Final Tanking Orbit (~281 x 34,500 km, 28.5° inclination)
    // True scale: perigee 1.044 R_earth (281 km), apogee 6.409 R_earth (34,500 km), Earth at exact focus!
    const deg = THREE.MathUtils.degToRad;
    const p1FtoGroup = new THREE.Group();
    const ftoRp = isTrueScale ? eR * 1.044 : leoR;
    const ftoRa = isTrueScale ? eR * 6.409 : eR * 3.15;
    const ftoSemiA = 0.5 * (ftoRp + ftoRa);
    const ftoSemiC = 0.5 * (ftoRa - ftoRp);
    const ftoSemiB = Math.sqrt(ftoRp * ftoRa);
    const ftoEuler = new THREE.Euler(deg(28.5), deg(-10), 0, 'YXZ');
    const ftoOrbitPts = [];
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      const pt = new THREE.Vector3(ftoSemiC + Math.cos(a) * ftoSemiA, 0, Math.sin(a) * ftoSemiB)
        .applyEuler(ftoEuler)
        .add(new THREE.Vector3(eX, 0, 0));
      ftoOrbitPts.push(pt);
    }
    const ftoLineMat = new THREE.LineDashedMaterial({
      color: 0xc084fc,
      dashSize: isTrueScale ? 0.55 : 0.65,
      gapSize: isTrueScale ? 0.35 : 0.42,
      transparent: true,
      opacity: 0.78,
    });
    const ftoOrbitLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(ftoOrbitPts), ftoLineMat);
    ftoOrbitLine.computeLineDistances();
    p1FtoGroup.add(ftoOrbitLine);
    const ftoOrbitHit = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ftoOrbitPts.slice(0, -1), true), 72, isTrueScale ? 0.48 : 0.42, 6, true),
      hitMat
    );
    ftoOrbitHit.userData.routeKey = 'p1_fto_orbit';
    p1FtoGroup.add(ftoOrbitHit);
    hoverHitTargets.push(ftoOrbitHit);
    dynamicGroup.add(p1FtoGroup);

    // Position the temporary mobile depot on the elevated Moon-facing upper half of the ellipse near apogee
    const ftoEccAng = isTrueScale ? -0.35 : -0.45;
    const ftoNodePt = new THREE.Vector3(
      ftoSemiC + Math.cos(ftoEccAng) * ftoSemiA,
      0,
      Math.sin(ftoEccAng) * ftoSemiB
    ).applyEuler(ftoEuler).add(new THREE.Vector3(eX, 0, 0));
    p1FtoNode.position.copy(ftoNodePt);
    p1FtoNode.scale.setScalar(isTrueScale ? 1.08 : 0.96);
    // Align mobile V4 depot silhouette slightly along elliptical orbit tangent near apogee
    const ftoTanPt = new THREE.Vector3(
      ftoSemiC + Math.cos(ftoEccAng + 0.08) * ftoSemiA,
      0,
      Math.sin(ftoEccAng + 0.08) * ftoSemiB
    ).applyEuler(ftoEuler).add(new THREE.Vector3(eX, 0, 0));
    ftoMini.hullGroup.quaternion.setFromUnitVectors(
      new THREE.Vector3(1, 0, 0),
      ftoTanPt.sub(ftoNodePt).normalize()
    );
    p1FtoGlow.position.copy(ftoNodePt);
    p1FtoGlow.scale.setScalar(isTrueScale ? 3.4 : 3.0);
    const ftoNodeHit = new THREE.Mesh(
      new THREE.SphereGeometry(isTrueScale ? 1.35 : 1.05, 10, 10),
      hitMat
    );
    ftoNodeHit.position.copy(ftoNodePt);
    ftoNodeHit.userData.routeKey = 'p1_fto_orbit';
    p1FtoGroup.add(ftoNodeHit);
    hoverHitTargets.push(ftoNodeHit);

    // EML1 3D Halo orbit loop (with hover hit tube!)
    const haloGroup = new THREE.Group();
    const hPts = [];
    const hRx = isTrueScale ? 1.8 : 1.5;
    const hRy = isTrueScale ? 3.8 : 3.0;
    const hRz = isTrueScale ? 4.4 : 3.5;
    for (let i = 0; i <= 80; i++) {
      const a = (i / 80) * Math.PI * 2;
      hPts.push(new THREE.Vector3(eml1X + Math.cos(a) * hRx * 0.5, Math.sin(a) * hRy, Math.cos(a) * hRz));
    }
    const haloLineMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5 });
    haloGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(hPts), haloLineMat));
    const haloHit = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hPts, true), 48, 0.45, 6, true),
      hitMat
    );
    haloHit.userData.routeKey = 'eml1_halo';
    haloGroup.add(haloHit);
    hoverHitTargets.push(haloHit);
    dynamicGroup.add(haloGroup);

    // ---- FLOW ARCS GROUP ----
    const flowsGroup = new THREE.Group();
    dynamicGroup.add(flowsGroup);

    const leoDepPt = leoNodePt.clone();
    const eml1Pt = new THREE.Vector3(eml1X, 0, 0);
    const gapEM = mX - eml1X;
    const gapLE = eml1X - leoDepPt.x;
    const gapEL = leoNodePt.x - earthPadPt.x;
    // Direct Earth atmospheric entry point on Moon-facing lower (-Y) limb inside the z = 0 vertical plane
    const earthEntryPt = new THREE.Vector3(eX + eR * 0.72, -eR * 0.694, 0.0);
    // Coplanar vertical Earth–Moon centerline plane (z = 0, exact CR3BP mirror symmetry y -> -y):
    //   +Y (upper half) = Outbound toward Moon (inner = cargo, outer = liquid methane tanker)
    //   -Y (lower half) = Inbound toward Earth (inner = empty cargo return, outer = aerocapture tanker return)
    // All 4 powered lunar flyby routes wrap smoothly CLOCKWISE (+Y -> farside +X -> -Y) with zero inclination twist!
    const yLeIn  = span * (isTrueScale ? 0.046 : 0.072);
    const yLeOut = span * (isTrueScale ? 0.076 : 0.114);
    const retNearEarthY = -Math.max(eR * 1.08, Math.min(yLeIn * 0.48, eR * 1.55));
    const flyHitR = isTrueScale ? 0.24 : 0.18;
    const shuttleHitR = isTrueScale ? 0.20 : 0.14;

    // 0a. Earth Surface -> LEO Depot: Methalox (LOX + Methane) Tanker launches (PURPLE, z = 0 vertical plane!)
    const curveEarthTankerUp = new THREE.CatmullRomCurve3([
      earthPadPt.clone(),
      new THREE.Vector3(earthPadPt.x + gapEL * 0.48, earthPadPt.y + eR * 0.34, 0.0),
      leoDepPt.clone(),
    ]);
    const arcEarthTankerUp = addTube(flowsGroup, curveEarthTankerUp, tubeR * 1.0, 0xa855f7, 0.56, 48, 'earth_tanker_up', 0.24);

    // 0b. Earth Surface -> LEO Depot: Cargo Starship launch (GREEN, inner +Y arc in z = 0 vertical plane!)
    const curveEarthCargoUp = new THREE.CatmullRomCurve3([
      new THREE.Vector3(eX + eR * 0.96, eR * 0.28, 0.0),
      new THREE.Vector3(earthPadPt.x + gapEL * 0.48, eR * 0.22, 0.0),
      leoDepPt.clone(),
    ]);
    const arcEarthCargoUp = addTube(flowsGroup, curveEarthCargoUp, tubeR * 0.96, 0x22c55e, 0.50, 48, 'earth_cargo_up', 0.22);

    // 0c. LEO Depot -> Earth Surface: Empty Tanker reentry return (GREY, lower -Y arc in z = 0 vertical plane!)
    const curveEarthTankerRet = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(earthPadPt.x + gapEL * 0.50, -eR * 0.30, 0.0),
      new THREE.Vector3(eX + eR * 0.94, -eR * 0.341, 0.0),
    ]);
    const arcEarthTankerRet = addTube(flowsGroup, curveEarthTankerRet, tubeR * 0.88, 0xe2e8f0, 0.72, 48, 'earth_tanker_ret', 0.24);

    // 0d. TRUE SCALE ONLY: Single short purple Earth <-> LEO line (since 385 km = 0.0604 R_earth!)
    const trueLinkStart = new THREE.Vector3(eX + eR * 0.992, 0, 0);
    const trueLinkEnd = leoDepPt.clone();
    const trueLinkLen = Math.max(0.05, trueLinkEnd.distanceTo(trueLinkStart));
    const arcEarthLeoTrueMat = new THREE.MeshBasicMaterial({ color: 0xa855f7, toneMapped: false });
    const arcEarthLeoTrue = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, trueLinkLen, 12),
      arcEarthLeoTrueMat
    );
    arcEarthLeoTrue.rotation.z = Math.PI / 2;
    arcEarthLeoTrue.position.copy(trueLinkStart).lerp(trueLinkEnd, 0.5);
    const trueLinkAura = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.095, trueLinkLen * 0.98, 12),
      new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    arcEarthLeoTrue.add(trueLinkAura);
    const trueLinkHit = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, trueLinkLen + 0.3, 8),
      hitMat
    );
    trueLinkHit.userData.routeKey = 'earth_leo_combined';
    arcEarthLeoTrue.add(trueLinkHit);
    hoverHitTargets.push(trueLinkHit);
    flowsGroup.add(arcEarthLeoTrue);

    // 0e. PHASE 1 ONLY: NASA Artemis Pre-ISRU (LEO -> Temp. Final Tanking Orbit -> South Pole -> Earth)
    const curveP1LeoFto = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(
        leoDepPt.x + (ftoNodePt.x - leoDepPt.x) * 0.42,
        ftoNodePt.y * 0.65 + (isTrueScale ? 1.15 : 1.65),
        ftoNodePt.z * 0.5 + (isTrueScale ? -1.4 : -1.8)
      ),
      ftoNodePt.clone(),
    ]);
    const arcP1LeoFto = addTube(flowsGroup, curveP1LeoFto, tubeR * 1.04, 0xa855f7, 0.52, 64, 'p1_leo_fto');

    const curveP1FtoPole = new THREE.CatmullRomCurve3([
      ftoNodePt.clone(),
      new THREE.Vector3(ftoNodePt.x + (eml1X - ftoNodePt.x) * 0.38, yLeIn * 1.04, 0.0),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.78, yLeIn * 0.68, 0.0),
      new THREE.Vector3(eml1X + gapEM * 0.16, -mR * (isTrueScale ? 0.20 : 0.12), 0.0),
      new THREE.Vector3(eml1X + gapEM * 0.56, -mR * (isTrueScale ? 1.22 : 1.24), 0.0),
      surfPos.clone(),
    ], false, 'centripetal');
    const arcP1FtoPole = addTube(flowsGroup, curveP1FtoPole, tubeR * 1.08, 0x22c55e, 0.48, 108, 'p1_fto_pole');

    const curveP1PoleEarthRet = new THREE.CatmullRomCurve3([
      surfPos.clone(),
      new THREE.Vector3(eml1X + gapEM * 0.60, -mR * (isTrueScale ? 1.55 : 1.38), 0.0),
      new THREE.Vector3(eml1X + gapEM * 0.14, -yLeIn * 0.58, 0.0),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.72, -yLeIn * 0.96, 0.0),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.34, -yLeIn, 0.0),
      new THREE.Vector3(leoDepPt.x, retNearEarthY, 0.0),
      earthEntryPt.clone(),
    ], false, 'centripetal');
    const arcP1PoleEarthRet = addTube(flowsGroup, curveP1PoleEarthRet, tubeR * 0.96, 0xe2e8f0, 0.72, 112, 'p1_pole_earth_ret');

    // 1. LEO Depot B -> Powered Lunar Flyby -> EML1 Liquid Methane (AMBER — 8–12 d, ~3.50 km/s, outer +Y vertical lane)
    // Four concentric, strictly planar (z = 0) clockwise lunar flyby rings around Moon's farside (zero inclination twist!).
    // By the CR3BP mirror theorem (x, y, t) -> (x, -y, -t), the reverse y-reflection of a clockwise outbound loop is ALSO clockwise!
    const rFlyCargoRet = mR * (isTrueScale ? 2.80 : 1.54);
    const rFlyCargoOut = mR * (isTrueScale ? 3.60 : 1.70);
    const rFlyAeroRet  = mR * (isTrueScale ? 4.15 : 1.86);
    const rFlyCh4Out   = mR * (isTrueScale ? 4.70 : 2.02);

    const buildFlybyArcOut = (yLane, rF) => {
      const appX = eml1X + gapEM * (isTrueScale ? 0.38 : 0.22);
      const appY = Math.max(rF * 1.08, yLane * (isTrueScale ? 0.62 : 0.88));
      const exitX = eml1X + gapEM * (isTrueScale ? 0.48 : 0.36);
      const exitY = -rF * (isTrueScale ? 0.74 : 0.78);
      return [
        new THREE.Vector3(appX, appY, 0.0),
        new THREE.Vector3(mX + Math.cos(deg(112))  * rF * 1.04, Math.sin(deg(112))  * rF * 1.04, 0.0),
        new THREE.Vector3(mX + Math.cos(deg(68))   * rF,        Math.sin(deg(68))   * rF,        0.0),
        new THREE.Vector3(mX + Math.cos(deg(22))   * rF,        Math.sin(deg(22))   * rF,        0.0), // perilune Oberth zone
        new THREE.Vector3(mX + Math.cos(deg(-22))  * rF,        Math.sin(deg(-22))  * rF,        0.0),
        new THREE.Vector3(mX + Math.cos(deg(-68))  * rF,        Math.sin(deg(-68))  * rF,        0.0),
        new THREE.Vector3(mX + Math.cos(deg(-112)) * rF * 1.04, Math.sin(deg(-112)) * rF * 1.04, 0.0),
        new THREE.Vector3(exitX, exitY, 0.0),
      ];
    };
    const mirrorFlybyIn = (pts) => pts.slice().reverse().map((p) => new THREE.Vector3(p.x, -p.y, 0.0));

    const curveCh4Direct = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.34, yLeOut, 0.0),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.72, yLeOut, 0.0),
      ...buildFlybyArcOut(yLeOut, rFlyCh4Out),
      eml1Pt.clone(),
    ], false, 'centripetal');
    const arcCh4Direct = addTube(flowsGroup, curveCh4Direct, tubeR * 1.06, 0xf59e0b, 0.46, 176, 'ch4_direct', flyHitR);

    // 2. EML1 -> Powered Lunar Flyby -> LEO Depot B Skip-Pass Aerocapture return (GREY — CR3BP -Y mirror in z = 0!)
    // Wraps clockwise around Moon's farside, returns along -Y, and grazes Earth's left (-X) upper atmosphere back into LEO!
    const rSkip = eR * (isTrueScale ? 1.14 : 1.12);
    const aeroPts = [
      eml1Pt.clone(),
      ...mirrorFlybyIn(buildFlybyArcOut(yLeOut, rFlyAeroRet)),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.72, -yLeOut, 0.0),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.34, -yLeOut, 0.0),
      new THREE.Vector3(eX + eR * (isTrueScale ? 2.4 : 1.55), -Math.min(yLeOut * 0.96, eR * (isTrueScale ? 3.2 : 1.65)), 0.0),
      new THREE.Vector3(eX + Math.cos(deg(-108)) * rSkip * 1.18, Math.sin(deg(-108)) * rSkip * 1.18, 0.0),
      new THREE.Vector3(eX + Math.cos(deg(-146)) * rSkip,        Math.sin(deg(-146)) * rSkip,        0.0),
      new THREE.Vector3(eX + Math.cos(deg(180))  * rSkip,        0.0,                                0.0),
      new THREE.Vector3(eX + Math.cos(deg(146))  * rSkip,        Math.sin(deg(146))  * rSkip,        0.0),
      new THREE.Vector3(eX + Math.cos(deg(106))  * rSkip * (isTrueScale ? 1.12 : 1.18), Math.sin(deg(106)) * rSkip * (isTrueScale ? 1.12 : 1.18), 0.0),
      new THREE.Vector3(eX + Math.cos(deg(58))   * leoR  * (isTrueScale ? 1.10 : 1.03), Math.sin(deg(58))  * leoR  * (isTrueScale ? 1.10 : 1.03), 0.0),
      new THREE.Vector3(eX + Math.cos(deg(26))   * leoR  * (isTrueScale ? 1.05 : 1.01), Math.sin(deg(26))  * leoR  * (isTrueScale ? 1.05 : 1.01), 0.0),
      leoDepPt.clone(),
    ];
    const curveAeroRet = new THREE.CatmullRomCurve3(aeroPts, false, 'centripetal');
    const arcAeroRet = addTube(flowsGroup, curveAeroRet, tubeR * (isTrueScale ? 0.74 : 0.94), 0xe2e8f0, 0.74, 224, 'aero_return', flyHitR);

    // 2b. Phase 3/4 EML1-Staged Cargo Leg 1: LEO Depot A -> Powered Lunar Flyby -> EML1 (GREEN — inner +Y vertical lane)
    const curveCargoLeoEml1 = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.34, yLeIn, 0.0),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.72, yLeIn, 0.0),
      ...buildFlybyArcOut(yLeIn, rFlyCargoOut),
      eml1Pt.clone(),
    ], false, 'centripetal');
    const arcCargoLeoEml1 = addTube(flowsGroup, curveCargoLeoEml1, tubeR * 1.12, 0x22c55e, 0.50, 176, 'cargo_leo_eml1', flyHitR);

    // Vertical fan helper for the 4 active EML1 <-> Lunar South Pole lanes inside z = 0
    // Ordered top-to-bottom: 1) LOX export (P3 shuttle / P4 mass driver), 2) Methane supply, 3) Cargo descent, 4) Empty cargo return
    const shX1 = eml1X + gapEM * 0.34;
    const shX2 = eml1X + gapEM * 0.64;
    const shY = isTrueScale
      ? { lox: [-0.18, -0.55], md: [-0.18, -0.55], ch4: [-0.50, -0.88], cOut: [-0.82, -1.21], cRet: [-1.14, -1.55] }
      : { lox: [-0.22, -0.76], md: [-0.22, -0.76], ch4: [-0.39, -0.93], cOut: [-0.56, -1.10], cRet: [-0.73, -1.27] };

    // 2c. Phase 3/4 EML1-Staged Cargo Leg 2: EML1 -> Lunar South Pole (GREEN — #3 lane in z = 0 fan)
    const curveCargoEml1Pole = new THREE.CatmullRomCurve3([
      eml1Pt.clone(),
      new THREE.Vector3(shX1, shY.cOut[0] * mR, 0.0),
      new THREE.Vector3(shX2, shY.cOut[1] * mR, 0.0),
      surfPos.clone(),
    ], false, 'centripetal');
    const arcCargoEml1Pole = addTube(flowsGroup, curveCargoEml1Pole, tubeR * 1.12, 0x22c55e, 0.52, 64, 'cargo_eml1_pole', shuttleHitR);

    // 2d. Phase 3/4 Empty Cargo Return Leg 1: South Pole -> EML1 (GREY — #4 bottom lane in z = 0 fan)
    const curveCargoPoleEml1Ret = new THREE.CatmullRomCurve3([
      surfPos.clone(),
      new THREE.Vector3(shX2, shY.cRet[1] * mR, 0.0),
      new THREE.Vector3(shX1, shY.cRet[0] * mR, 0.0),
      eml1Pt.clone(),
    ], false, 'centripetal');
    const arcCargoPoleEml1Ret = addTube(flowsGroup, curveCargoPoleEml1Ret, tubeR * 0.96, 0xe2e8f0, 0.76, 64, 'cargo_pole_eml1_ret', shuttleHitR);

    // 2e. Phase 3 Empty Cargo Return Leg 2: EML1 -> Powered Lunar Flyby -> Earth direct entry (GREY — inner -Y mirror)
    const curveCargoEml1Earth = new THREE.CatmullRomCurve3([
      eml1Pt.clone(),
      ...mirrorFlybyIn(buildFlybyArcOut(yLeIn, rFlyCargoRet)),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.72, -yLeIn, 0.0),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.34, -yLeIn, 0.0),
      new THREE.Vector3(leoDepPt.x, retNearEarthY, 0.0),
      earthEntryPt.clone(),
    ], false, 'centripetal');
    const arcCargoEml1Earth = addTube(flowsGroup, curveCargoEml1Earth, tubeR * 0.96, 0xe2e8f0, 0.76, 184, 'cargo_eml1_earth_ret', flyHitR);

    // 2e-b. Phase 4 Empty Heavy Freight Tug Return: EML1 -> Powered Lunar Flyby -> LEO Depot A (all-propulsive, GREY — inner -Y mirror)
    const curveCargoEml1Leo = new THREE.CatmullRomCurve3([
      eml1Pt.clone(),
      ...mirrorFlybyIn(buildFlybyArcOut(yLeIn, rFlyCargoRet)),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.72, -yLeIn, 0.0),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.34, -yLeIn, 0.0),
      leoDepPt.clone(),
    ], false, 'centripetal');
    const arcCargoEml1Leo = addTube(flowsGroup, curveCargoEml1Leo, tubeR * 0.96, 0xe2e8f0, 0.74, 176, 'cargo_eml1_leo_ret', flyHitR);

    // 2f. ALL PHASES: Direct LEO Depot A -> Mars Hyperbolic Escape (TERRACOTTA-RED — Earth Oberth burn!)
    const marsTipPt = new THREE.Vector3(
      eX + leoR + (isTrueScale ? span * 0.44 : span * 0.34),
      span * 0.34,
      -span * 0.36
    );
    const curveMarsDep = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(
        eX + leoR + (isTrueScale ? span * 0.09 : eR * 0.65),
        isTrueScale ? span * 0.045 : eR * 0.72,
        -(isTrueScale ? span * 0.05 : eR * 0.85)
      ),
      new THREE.Vector3(eX + leoR + (isTrueScale ? span * 0.21 : span * 0.15), span * 0.13, -span * 0.14),
      new THREE.Vector3(eX + leoR + (isTrueScale ? span * 0.33 : span * 0.25), span * 0.23, -span * 0.25),
      marsTipPt.clone(),
    ], false, 'centripetal');
    const arcMarsDep = addTube(flowsGroup, curveMarsDep, tubeR * 1.02, 0xef4444, 0.54, 84, 'mars_direct');
    // Crisp hyperbolic asymptote direction cone + soft warm glow beacon at outer tip
    const marsArrow = new THREE.Mesh(
      new THREE.ConeGeometry(isTrueScale ? 0.62 : 0.36, isTrueScale ? 1.85 : 1.08, 12),
      new THREE.MeshBasicMaterial({ color: 0xf87171, toneMapped: false })
    );
    marsArrow.position.copy(marsTipPt);
    marsArrow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), curveMarsDep.getTangentAt(1).normalize());
    marsArrow.userData.routeKey = 'mars_direct';
    arcMarsDep.add(marsArrow);
    hoverHitTargets.push(marsArrow);

    // 3. Lunar South Pole -> EML1 LOX Export Shuttle (CYAN UP — #1 top lane in z = 0 fan, Phase 3 only)
    const curveLoxUp = new THREE.CatmullRomCurve3([
      surfPos.clone(),
      new THREE.Vector3(shX2, shY.lox[1] * mR, 0.0),
      new THREE.Vector3(shX1, shY.lox[0] * mR, 0.0),
      eml1Pt.clone(),
    ], false, 'centripetal');
    const arcLoxUp = addTube(flowsGroup, curveLoxUp, tubeR * 1.20, 0x38bdf8, 0.52, 64, 'lox_up', shuttleHitR);

    // 4. EML1 -> Lunar South Pole Liquid Methane Replenishment (AMBER DOWN — #2 lane in z = 0 fan)
    const curveCh4Dn = new THREE.CatmullRomCurve3([
      eml1Pt.clone(),
      new THREE.Vector3(shX1, shY.ch4[0] * mR, 0.0),
      new THREE.Vector3(shX2, shY.ch4[1] * mR, 0.0),
      surfPos.clone(),
    ], false, 'centripetal');
    const arcCh4Dn = addTube(flowsGroup, curveCh4Dn, tubeR * 1.08, 0xf59e0b, 0.46, 64, 'ch4_down', shuttleHitR);

    // 5. Phase 2 ONLY: Direct LEO -> Lunar South Pole Heavy Cargo (GREEN — inner +Y vertical lane)
    const curveDirect = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.34, yLeIn, 0.0),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.78, yLeIn * 0.68, 0.0),
      new THREE.Vector3(eml1X + gapEM * 0.16, -mR * (isTrueScale ? 0.20 : 0.12), 0.0),
      new THREE.Vector3(eml1X + gapEM * 0.56, -mR * (isTrueScale ? 1.22 : 1.24), 0.0),
      surfPos.clone(),
    ], false, 'centripetal');
    const arcDirect = addTube(flowsGroup, curveDirect, tubeR * 1.04, 0x22c55e, 0.48, 108, 'direct_mode_a');

    // 5b. Phase 2 ONLY: Lunar South Pole -> Earth Direct Cargo Return (GREY — symmetric -Y vertical lane)
    const curveCargoRet = new THREE.CatmullRomCurve3([
      surfPos.clone(),
      new THREE.Vector3(eml1X + gapEM * 0.60, -mR * (isTrueScale ? 1.55 : 1.38), 0.0),
      new THREE.Vector3(eml1X + gapEM * 0.14, -yLeIn * 0.58, 0.0),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.72, -yLeIn * 0.96, 0.0),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.34, -yLeIn, 0.0),
      new THREE.Vector3(leoDepPt.x, retNearEarthY, 0.0),
      earthEntryPt.clone(),
    ], false, 'centripetal');
    const arcCargoRet = addTube(flowsGroup, curveCargoRet, tubeR * 0.96, 0xe2e8f0, 0.74, 112, 'cargo_return');

    // 6. Phase 2 temporary direct LEO -> Lunar South Pole Liquid Methane tanker (AMBER — outer +Y vertical lane)
    const curveP2Ch4 = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.34, yLeOut, 0.0),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.78, yLeOut * 0.72, 0.0),
      new THREE.Vector3(eml1X + gapEM * 0.10, -mR * (isTrueScale ? 0.45 : 0.28), 0.0),
      new THREE.Vector3(eml1X + gapEM * 0.52, -mR * (isTrueScale ? 1.58 : 1.48), 0.0),
      surfPos.clone(),
    ], false, 'centripetal');
    const arcP2Ch4 = addTube(flowsGroup, curveP2Ch4, tubeR * 0.98, 0xf59e0b, 0.42, 108, 'p2_ch4_direct');

    // 7. Phase 4 Mass-Driver Ballistic LOX Trajectory (South Pole -> EML1 — #1 top LOX export lane in z = 0 fan!)
    const curveMD = new THREE.CatmullRomCurve3([
      surfPos.clone(),
      new THREE.Vector3(shX2, shY.md[1] * mR, 0.0),
      new THREE.Vector3(shX1, shY.md[0] * mR, 0.0),
      eml1Pt.clone(),
    ], false, 'centripetal');
    const mdMat = new THREE.LineBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.65 });
    const arcMD = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curveMD.getPoints(48)), mdMat);
    const mdHit = new THREE.Mesh(new THREE.TubeGeometry(curveMD, 36, isTrueScale ? 0.24 : 0.16, 6, false), hitMat);
    mdHit.userData.routeKey = 'mass_driver';
    arcMD.add(mdHit);
    hoverHitTargets.push(mdHit);
    flowsGroup.add(arcMD);

    // 8. 3D Earth–Moon Rotating-Frame Gravity-Potential (Jacobi / Roche) Contour Mesh
    const gravityGroup = new THREE.Group();
    const mu = 0.0121506; // exact Earth–Moon mass ratio (L1 at 84.91% of Earth–Moon span!)
    const gwCenterX = (eX + mX) * 0.5;
    const gwW = span * 2.15;
    const gwD = span * 1.65;
    const gwSegX = 160;
    const gwSegZ = 120;
    const gwGeo = new THREE.PlaneGeometry(gwW, gwD, gwSegX, gwSegZ);
    gwGeo.rotateX(-Math.PI / 2);
    const gPos = gwGeo.attributes.position;
    const potArr = new Float32Array(gPos.count);

    const eps1 = isTrueScale ? 0.032 : 0.095;
    const eps2 = isTrueScale ? 0.015 : 0.036;
    const evalOmega = (wx, wz) => {
      const xi = (wx - eX) / span - mu;
      const zeta = wz / span;
      const r1 = Math.sqrt((xi + mu) * (xi + mu) + zeta * zeta + eps1 * eps1);
      const r2 = Math.sqrt((xi - (1 - mu)) * (xi - (1 - mu)) + zeta * zeta + eps2 * eps2);
      return (1 - mu) / r1 + mu / r2 + 0.5 * (xi * xi + zeta * zeta);
    };

    const saddlePot = evalOmega(eml1X, 0);
    // Keep depth visually dramatic yet cleanly beneath Earth, Moon & South Pole trajectories
    const potMin = 1.46;
    const potMax = isTrueScale ? 7.5 : 5.8;
    const baseY = isTrueScale ? -9.6 : -8.2;
    const wellScale = isTrueScale ? 6.0 : 4.2;

    const potToY = (omega) => {
      // Smoothly log-compress extreme singularity inside Earth core while preserving crisp EML1 saddle
      const d = Math.max(0, omega - potMin);
      const shaped = Math.log1p(d * 1.45) * wellScale;
      return baseY - shaped;
    };

    for (let i = 0; i < gPos.count; i++) {
      const wx = gPos.getX(i) + gwCenterX;
      const wz = gPos.getZ(i);
      const om = evalOmega(wx, wz);
      potArr[i] = om;
      gPos.setX(i, wx);
      gPos.setY(i, potToY(om));
    }
    gwGeo.setAttribute('aPotential', new THREE.BufferAttribute(potArr, 1));
    gwGeo.computeVertexNormals();

    const gravityMat = createGravityPotentialMaterial(saddlePot, potMin, potMax, gwW * 0.48, gwCenterX);
    const gravityMesh = new THREE.Mesh(gwGeo, gravityMat);
    gravityGroup.add(gravityMesh);

    // Vertical tether pin + luminous ring marking the exact EML1 saddle crest directly beneath the hub
    const saddleY = potToY(saddlePot);
    const saddlePin = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(eml1X, saddleY, 0),
        new THREE.Vector3(eml1X, 0, 0),
      ]),
      new THREE.LineDashedMaterial({ color: 0x67e8f9, dashSize: 0.45, gapSize: 0.3, transparent: true, opacity: 0.62 })
    );
    saddlePin.computeLineDistances();
    const saddleRing = new THREE.Mesh(
      new THREE.RingGeometry(isTrueScale ? 0.55 : 0.42, isTrueScale ? 0.9 : 0.72, 32),
      new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.78, side: THREE.DoubleSide })
    );
    saddleRing.rotation.x = -Math.PI / 2;
    saddleRing.position.set(eml1X, saddleY + 0.08, 0);
    gravityGroup.add(saddlePin, saddleRing);

    // Matching dashed vertical pin from the Dual LEO Depot node down into Earth's deep gravity well!
    const leoWellY = potToY(evalOmega(leoNodePt.x, leoNodePt.z));
    const leoPin = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(leoNodePt.x, leoWellY, leoNodePt.z),
        leoNodePt.clone(),
      ]),
      new THREE.LineDashedMaterial({ color: 0x38bdf8, dashSize: 0.45, gapSize: 0.3, transparent: true, opacity: 0.58 })
    );
    leoPin.computeLineDistances();
    const leoWellRing = new THREE.Mesh(
      new THREE.RingGeometry(isTrueScale ? 0.5 : 0.38, isTrueScale ? 0.82 : 0.64, 28),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.68, side: THREE.DoubleSide })
    );
    leoWellRing.rotation.x = -Math.PI / 2;
    leoWellRing.position.set(leoNodePt.x, leoWellY + 0.08, leoNodePt.z);
    gravityGroup.add(leoPin, leoWellRing);

    // Phase 1 ONLY dashed pin from the temporary Final Tanking Orbit depot down to Earth's gravity-well slope
    const ftoPinGroup = new THREE.Group();
    const ftoWellY = potToY(evalOmega(ftoNodePt.x, ftoNodePt.z));
    const ftoPin = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(ftoNodePt.x, ftoWellY, ftoNodePt.z),
        ftoNodePt.clone(),
      ]),
      new THREE.LineDashedMaterial({ color: 0xc084fc, dashSize: 0.45, gapSize: 0.3, transparent: true, opacity: 0.55 })
    );
    ftoPin.computeLineDistances();
    const ftoWellRing = new THREE.Mesh(
      new THREE.RingGeometry(isTrueScale ? 0.46 : 0.35, isTrueScale ? 0.78 : 0.58, 28),
      new THREE.MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.65, side: THREE.DoubleSide })
    );
    ftoWellRing.rotation.x = -Math.PI / 2;
    ftoWellRing.position.set(ftoNodePt.x, ftoWellY + 0.08, ftoNodePt.z);
    ftoPinGroup.add(ftoPin, ftoWellRing);
    gravityGroup.add(ftoPinGroup);
    dynamicGroup.add(gravityGroup);

    const leoLabelY = isTrueScale ? -6.2 : -eR * 1.32;
    const labels = [
      { pos: new THREE.Vector3(leoNodePt.x - (isTrueScale ? 0 : 1.0), leoLabelY, leoNodePt.z), text: 'LEO Depot', sub: '~3,000 t V4 · 350–420 km · Click to inspect', color: '#38bdf8', clickView: 'leo', phaseMax: 1 },
      { pos: new THREE.Vector3(leoNodePt.x + (isTrueScale ? 0 : 0.4), leoLabelY, leoNodePt.z), text: 'Dual LEO Depots', sub: '~5,250 t V4 (~7,220 m³) · 350–420 km · Click to inspect', color: '#38bdf8', clickView: 'leo', phaseMin: 2 },
      { pos: new THREE.Vector3(ftoNodePt.x, ftoNodePt.y + (isTrueScale ? 5.8 : 4.2), ftoNodePt.z), text: 'Temp. Final Tanking Orbit', sub: '~281 × 34,500 km · Phase 1 only', color: '#c084fc', phaseMax: 1 },
      { pos: new THREE.Vector3(eml1X - (isTrueScale ? 2.4 : 2.8), yLeOut + (isTrueScale ? 3.2 : 2.1), 0), text: 'EML1 Methalox Depot', sub: '~58,000 km lunar center · Click to inspect', color: '#38bdf8', clickView: 'eml1', phaseMin: 3 },
      { pos: new THREE.Vector3(mX + mR * (isTrueScale ? 5.4 : 2.15), mR * (isTrueScale ? 5.8 : 2.75), 0), text: 'Powered Lunar Flyby', sub: isTrueScale ? '~150–200 km perilune · Arcs enlarged' : '~150–200 km perilune Oberth · −0.30 km/s', color: '#f59e0b', phaseMin: 3 },
      { pos: new THREE.Vector3(mX, -mR * (isTrueScale ? 7.8 : 3.45), 0), text: 'Lunar South Pole', sub: 'Artemis landing site · No ISRU yet', color: '#22c55e', clickView: 'surface', phaseMax: 1 },
      { pos: new THREE.Vector3(mX, -mR * (isTrueScale ? 7.8 : 3.45), 0), text: 'Lunar South Pole Depot', sub: '~89°S sunlit rim · Click to inspect', color: '#10b981', clickView: 'surface', phaseMin: 2 },
      { pos: new THREE.Vector3(marsTipPt.x, marsTipPt.y + (isTrueScale ? 3.2 : 1.8), marsTipPt.z), text: 'To Mars (Direct from LEO) ↗', sub: '~853–941 t V4 prop · Earth Oberth burn', color: '#ef4444' },
    ];

    geomState = {
      eX, mX, eR, mR, eml1X, leoR, leoScale, leoInc, isTrueScale,
      leoRingGroup, leoRingB, p1FtoGroup, ftoLineMat, ftoPinGroup, haloGroup, haloLineMat, flowsGroup, gravityGroup, gravityMat,
      arcEarthTankerUp, arcEarthCargoUp, arcEarthTankerRet, arcEarthLeoTrue, arcEarthLeoTrueMat,
      arcP1LeoFto, arcP1FtoPole, arcP1PoleEarthRet,
      arcCh4Direct, arcAeroRet, arcMarsDep,
      arcCargoLeoEml1, arcCargoEml1Pole, arcCargoPoleEml1Ret, arcCargoEml1Earth, arcCargoEml1Leo,
      arcLoxUp, arcCh4Dn, arcDirect, arcCargoRet, arcP2Ch4, arcMD, mdMat,
      curveEarthTankerUp, curveEarthCargoUp, curveEarthTankerRet,
      curveP1LeoFto, curveP1FtoPole, curveP1PoleEarthRet,
      curveCh4Direct, curveAeroRet, curveMarsDep,
      curveCargoLeoEml1, curveCargoEml1Pole, curveCargoPoleEml1Ret, curveCargoEml1Earth, curveCargoEml1Leo,
      curveLoxUp, curveCh4Dn, curveDirect, curveCargoRet, curveP2Ch4, curveMD,
      labels,
    };
  }

  function setHoveredRoute(key) {
    if (hoveredRouteKey === key) return;
    hoveredRouteKey = key;
    for (const [k, mat] of routeVisualMats.entries()) {
      const isHit = k === key;
      mat.uniforms.uBaseAlpha.value = isHit ? Math.min(0.98, mat.userData.defaultAlpha + 0.36) : mat.userData.defaultAlpha;
      mat.uniforms.uHover.value = isHit ? 1.0 : 0.0;
    }
    if (geomState.haloLineMat) geomState.haloLineMat.opacity = key === 'eml1_halo' ? 0.95 : 0.5;
    if (geomState.ftoLineMat) geomState.ftoLineMat.opacity = key === 'p1_fto_orbit' ? 1.0 : 0.78;
    if (geomState.arcEarthLeoTrueMat) {
      geomState.arcEarthLeoTrueMat.color.setHex(key === 'earth_leo_combined' ? 0xd8b4fe : 0xa855f7);
    }
    if (geomState.mdMat) geomState.mdMat.opacity = key === 'mass_driver' ? 1.0 : 0.65;
  }

  rebuildGeometry(false);

  const upVec = new THREE.Vector3(0, 1, 0);
  const tmpPos = new THREE.Vector3();
  const tmpTan = new THREE.Vector3();
  const wrap01 = (v) => ((v % 1) + 1) % 1;
  function placeOnCurve(ship, curve, u) {
    const cu = wrap01(u);
    curve.getPointAt(cu, tmpPos);
    curve.getTangentAt(cu, tmpTan);
    ship.position.copy(tmpPos);
    ship.quaternion.setFromUnitVectors(upVec, tmpTan.normalize());
  }

  function updatePool(pool, curve, clockT, t) {
    if (!pool.enabled || !curve || pool.rate <= 0) {
      for (const sh of pool.ships) sh.visible = false;
      return;
    }
    const period = T_CYCLE / pool.rate;
    const shifted = clockT + pool.phaseOff * period;
    const latestIdx = Math.floor(shifted / period);
    let slot = 0;
    for (let k = latestIdx; k >= latestIdx - pool.ships.length; k--) {
      const age = shifted - k * period;
      if (age < 0) continue;
      if (age > pool.transitDur) break;
      if (slot >= pool.ships.length) break;
      const u = age / pool.transitDur;
      const sh = pool.ships[slot++];
      sh.visible = true;
      placeOnCurve(sh, curve, u);

      // Gentle pop-in / dock fade (or smooth hyperbolic asymptote fade for Mars)
      let sc = 1.0;
      if (u < 0.05) sc = Math.max(0.08, u / 0.05);
      else if (pool.isEscape && u > 0.85) sc = Math.max(0.02, (1 - u) / 0.15);
      else if (u > 0.95) sc = Math.max(0.08, (1 - u) / 0.05);
      sh.scale.setScalar(pool.baseScale * sc);

      let plasmaSq = 0;
      if (pool.isAero && sh.userData.plasmaMat) {
        const distEarth = Math.hypot(
          sh.position.x - geomState.eX,
          sh.position.y,
          sh.position.z
        ) / geomState.eR;
        const pInt = Math.max(0, Math.min(1, (1.30 - distEarth) / 0.18));
        plasmaSq = pInt * pInt;
        sh.userData.plasmaMat.uniforms.uTime.value = t;
        sh.userData.plasmaMat.uniforms.uIntensity.value = plasmaSq;
      }

      const pl = sh.userData.plume;
      if (pl) {
        // Keep thruster plumes a clean, constant size across the entire route (no flyby flare or flicker bloat)
        const plInt = Math.min(1.0, sc) * (1.0 - plasmaSq * 0.85);
        const lenBoost = geomState.isTrueScale ? 1.85 : 1.0;
        const widBoost = geomState.isTrueScale ? 1.65 : 1.0;
        pl.group.scale.set(widBoost, pl.baseLength * lenBoost, widBoost);
        pl.outerMat.uniforms.uTime.value = t;
        pl.outerMat.uniforms.uIntensity.value = plInt;
        pl.innerMat.uniforms.uTime.value = t;
        pl.innerMat.uniforms.uIntensity.value = plInt;
        pl.sprite.material.opacity = Math.min(1.0, 0.94 * plInt);
        pl.sprite.scale.setScalar(pl.baseSpriteScale * (geomState.isTrueScale ? 1.95 : 1.0));
      }
    }
    for (let i = slot; i < pool.ships.length; i++) {
      pool.ships[i].visible = false;
    }
  }

  function setFlowAlpha(routeKey, alpha) {
    const mat = routeVisualMats.get(routeKey);
    if (!mat) return;
    mat.userData.defaultAlpha = alpha;
    if (hoveredRouteKey !== routeKey) mat.uniforms.uBaseAlpha.value = alpha;
  }

  let routeClock = 0;

  stage.userData = {
    clickTargets,
    getHoverTargets: () => hoverHitTargets,
    fleetShips,
    setHoveredRoute,
    rebuildGeometry,
    getIsTrueScale: () => !!geomState.isTrueScale,
    resetRouteClock: () => { routeClock = 0; },
    getLabels: () => geomState.labels || [],
    syncVisibility: (st) => {
      const p = st.phase;
      const md = isMassDriverActive(p, st.massDriver);
      const isBatch = p >= 4;
      const showFlows = st.showFlows;
      const isTrue = !!geomState.isTrueScale;
      const isDualLeo = p >= 2;
      leoMarkerB.visible = isDualLeo;
      if (isTrue) {
        // Place both LEO miniatures strictly on the exact 1.0604 R_earth (~385.2 km) inclined circular ring
        const dAng = isDualLeo ? 0.088 : 0.0;
        const placeOnLeoRing = (marker, a) => {
          const lx = ((Math.cos(a) - 1) * geomState.leoR) / geomState.leoScale;
          const ly = (Math.sin(a) * geomState.leoR * Math.sin(geomState.leoInc)) / geomState.leoScale;
          const lz = (Math.sin(a) * geomState.leoR * Math.cos(geomState.leoInc)) / geomState.leoScale;
          marker.position.set(lx, ly, lz);
          marker.rotation.set(0, Math.PI / 2 - a, 0);
        };
        placeOnLeoRing(leoMarkerA, dAng);
        placeOnLeoRing(leoMarkerB, -dAng);
      } else {
        leoMarkerA.position.set(0, isDualLeo ? 0.06 : 0, isDualLeo ? 0.44 : 0);
        leoMarkerB.position.set(0, -0.06, -0.44);
        leoMarkerA.rotation.set(0, 0, 0);
        leoMarkerB.rotation.set(0, 0, 0);
      }
      eml1Marker.visible = p >= 3;
      eml1Mini.catcherGroup.visible = md;
      eml1Glow.visible = p >= 3;
      geomState.haloGroup.visible = p >= 3;
      surfBeacon.visible = p >= 1;
      surfRing.material.color.setHex(p === 1 ? 0x22c55e : 0x10b981);

      // Phase 1 ONLY: Temporary Final Tanking Orbit depot & dashed ellipse
      p1FtoNode.visible = p === 1;
      p1FtoGlow.visible = p === 1;
      geomState.p1FtoGroup.visible = p === 1;
      geomState.ftoPinGroup.visible = p === 1;

      geomState.flowsGroup.visible = showFlows;
      geomState.leoRingB.visible = st.showDualRaan && p >= 2;
      geomState.gravityGroup.visible = st.showGravity;

      // In true scale (LEO at exact 1.0604 R_earth), collapse the 3 Earth<->LEO arcs into one short purple line
      geomState.arcEarthTankerUp.visible = !isTrue;
      geomState.arcEarthTankerRet.visible = !isTrue;
      geomState.arcEarthCargoUp.visible = !isTrue && p >= 1;
      geomState.arcEarthLeoTrue.visible = isTrue;

      // Phase 1 only: NASA Artemis LEO -> Temp. Final Tanking Orbit -> South Pole -> Earth (no ISRU yet)
      geomState.arcP1LeoFto.visible = p === 1;
      geomState.arcP1FtoPole.visible = p === 1;
      geomState.arcP1PoleEarthRet.visible = p === 1;

      // Phase 2 only: direct LEO <-> South Pole flights before EML1 is built
      geomState.arcP2Ch4.visible = p === 2;
      geomState.arcDirect.visible = p === 2;
      geomState.arcCargoRet.visible = p === 2;

      // Phases 3 & 4: EML1-staged cargo & propellant network; Mass Driver toggle switches top LOX export lane!
      geomState.arcCh4Direct.visible = p >= 3;
      geomState.arcAeroRet.visible = p >= 3;
      geomState.arcCargoLeoEml1.visible = p >= 3;
      geomState.arcCargoEml1Pole.visible = p >= 3;
      geomState.arcCargoPoleEml1Ret.visible = p >= 3;
      geomState.arcCargoEml1Earth.visible = p === 3;
      geomState.arcCargoEml1Leo.visible = isBatch;
      geomState.arcLoxUp.visible = p >= 3 && !md;
      geomState.arcCh4Dn.visible = p >= 3 && !(isBatch && md);
      geomState.arcMD.visible = md;
      geomState.arcMarsDep.visible = true;

      // Configure exact per-phase flight rates & steady curve-opacity hierarchy!
      const cfg = (poolKey, active, cadKey = poolKey) => {
        const pool = routePools[poolKey];
        const cad = getRouteCadence(cadKey, p, md);
        pool.enabled = showFlows && active && !!cad;
        pool.rate = cad ? cad.rate : 0;
        if (!pool.enabled) pool.ships.forEach((sh) => (sh.visible = false));
      };
      cfg('earth_tanker_up',      !isTrue);
      cfg('earth_tanker_ret',     !isTrue);
      cfg('earth_cargo_up',       !isTrue && p >= 1);
      cfg('p1_leo_fto',           p === 1);
      cfg('p1_fto_pole',          p === 1);
      cfg('p1_pole_earth_ret',    p === 1);
      cfg('p2_ch4_direct',        p === 2);
      cfg('direct_mode_a',        p === 2);
      cfg('cargo_return',         p === 2);
      cfg('ch4_direct',           p >= 3);
      cfg('aero_return',          p >= 3);
      cfg('cargo_leo_eml1',       p === 3);
      cfg('cargo_eml1_pole',      p === 3);
      cfg('cargo_pole_eml1_ret',  p === 3);
      cfg('cargo_eml1_earth_ret', p === 3);
      cfg('batch_tug_out',        isBatch, 'cargo_leo_eml1');
      cfg('batch_tug_ret',        isBatch, 'cargo_eml1_leo_ret');
      cfg('batch_lander_dn',      isBatch, 'cargo_eml1_pole');
      cfg('batch_lander_up',      isBatch, 'cargo_pole_eml1_ret');
      cfg('lox_up',               p >= 3 && !md);
      cfg('ch4_down',             p >= 3 && !(isBatch && md));
      cfg('mars_direct',          true);

      // Subtle steady line-opacity hierarchy reflecting per-phase traffic (zero moving curve pulses)
      const tkRate = routePools.earth_tanker_up.rate || 6.1;
      setFlowAlpha('earth_tanker_up',  0.38 + Math.min(0.20, tkRate * 0.014));
      setFlowAlpha('earth_tanker_ret', 0.60 + Math.min(0.16, tkRate * 0.011));
      setFlowAlpha('earth_cargo_up',   0.48);
      setFlowAlpha('p1_leo_fto',       0.52);
      setFlowAlpha('p2_ch4_direct',    0.40);
      setFlowAlpha('ch4_direct',       md ? 0.36 : 0.46);
      setFlowAlpha('aero_return',      md ? 0.64 : 0.74);
      setFlowAlpha('lox_up',           0.52);
      setFlowAlpha('ch4_down',         md ? 0.34 : 0.46);
      setFlowAlpha('cargo_eml1_leo_ret', 0.74);
      setFlowAlpha('mars_direct',      0.52);

      mdStream.forEach((m) => (m.visible = showFlows && md));
    },
    update: (dt, t, st) => {
      routeClock += dt;
      earthMesh.rotation.y += dt * 0.065;
      earthClouds.rotation.y += dt * 0.082;
      // Map Earth UV into the rotating cloud sphere's local frame (u_cloud = u_earth + (rotE - rotC) / 2pi)
      earthMat.uniforms.uCloudOffset.value = wrap01((earthMesh.rotation.y - earthClouds.rotation.y) / (Math.PI * 2));

      // Gentle station shimmer on the LEO & Temp. Orbit markers (EML1 paired depot stays three-axis stabilized / non-rotating)
      leoRingHalo.rotation.z -= dt * 0.45;
      ftoRingHalo.rotation.x += dt * 0.42;

      if (geomState.gravityMat) geomState.gravityMat.uniforms.uTime.value = t;

      updatePool(routePools.earth_tanker_up,      geomState.curveEarthTankerUp,    routeClock, t);
      updatePool(routePools.earth_tanker_ret,     geomState.curveEarthTankerRet,   routeClock, t);
      updatePool(routePools.earth_cargo_up,       geomState.curveEarthCargoUp,     routeClock, t);
      updatePool(routePools.p1_leo_fto,           geomState.curveP1LeoFto,         routeClock, t);
      updatePool(routePools.p1_fto_pole,          geomState.curveP1FtoPole,        routeClock, t);
      updatePool(routePools.p1_pole_earth_ret,    geomState.curveP1PoleEarthRet,   routeClock, t);
      updatePool(routePools.p2_ch4_direct,        geomState.curveP2Ch4,            routeClock, t);
      updatePool(routePools.direct_mode_a,        geomState.curveDirect,           routeClock, t);
      updatePool(routePools.cargo_return,         geomState.curveCargoRet,         routeClock, t);
      updatePool(routePools.ch4_direct,           geomState.curveCh4Direct,        routeClock, t);
      updatePool(routePools.aero_return,          geomState.curveAeroRet,          routeClock, t);
      updatePool(routePools.cargo_leo_eml1,       geomState.curveCargoLeoEml1,     routeClock, t);
      updatePool(routePools.cargo_eml1_pole,      geomState.curveCargoEml1Pole,    routeClock, t);
      updatePool(routePools.cargo_pole_eml1_ret,  geomState.curveCargoPoleEml1Ret, routeClock, t);
      updatePool(routePools.cargo_eml1_earth_ret, geomState.curveCargoEml1Earth,   routeClock, t);
      updatePool(routePools.batch_tug_out,        geomState.curveCargoLeoEml1,     routeClock, t);
      updatePool(routePools.batch_tug_ret,        geomState.curveCargoEml1Leo,     routeClock, t);
      updatePool(routePools.batch_lander_dn,      geomState.curveCargoEml1Pole,    routeClock, t);
      updatePool(routePools.batch_lander_up,      geomState.curveCargoPoleEml1Ret, routeClock, t);
      updatePool(routePools.lox_up,               geomState.curveLoxUp,            routeClock, t);
      updatePool(routePools.ch4_down,             geomState.curveCh4Dn,            routeClock, t);
      updatePool(routePools.mars_direct,          geomState.curveMarsDep,          routeClock, t);

      if (isMassDriverActive(st.phase, st.massDriver) && st.showFlows) {
        const mdCad = getRouteCadence('mass_driver', st.phase, true);
        const mdSpeed = mdCad ? mdCad.rate / (mdStream.length * T_CYCLE) : 0;
        mdStream.forEach((m) => {
          const u = wrap01(m.userData.off + routeClock * mdSpeed);
          geomState.curveMD.getPointAt(u, m.position);
        });
      }
    },
  };
  return stage;
}

// =========================================================================
// BOOTSTRAP (async load local high-res 4K Earth & 2K LRO Moon textures)
// =========================================================================
async function bootstrap() {
  const planetTex = await loadPlanetTextures(renderer.capabilities.getMaxAnisotropy());
  const tex = {
    earth: planetTex.earth,
    moon: planetTex.moon,
    steel: createStainlessTextures(),
    tps: createHeatShieldTextures(),
    solar: createSolarPanelTexture(),
    radiator: createRadiatorTexture(),
    whipple: createWhippleTexture(),
    landingPad: createLandingPadTexture(),
    regolith: createRegolithTexture(),
    mliGold: createMLITexture('#cfa044'),
    mliSilver: createMLITexture('#cfd8e3'),
  };
  const mats = createMaterialLibrary(tex);
  const starfieldGroup = createStarfield(mats.glowSun);

  const stages = {
    cislunar: buildCislunarStage(tex, mats),
    starbase_la: createHeroStarbaseLAStage(tex, mats),
    leo: createHeroLEOStage(tex, mats, sunDir),
    eml1: createHeroEML1Stage(tex, mats, sunDir),
    surface: createHeroSurfaceStage(tex, mats, sunDir),
  };
  Object.values(stages).forEach((s) => {
    s.visible = false;
    scene.add(s);
  });
  stages.cislunar.visible = true;

  const state = {
    view: 'cislunar',
    activeStage: 'cislunar',
    phase: 3,
    massDriver: false,
    cutaway: false,
    showFlows: true,
    showLabels: true,
    showDualRaan: false,
    showGravity: true,
    useBloom: true,
    playing: true,
    speed: 1.0,
  };

  // Selective HDR Bloom composer (HalfFloat HDR target so only bright emissives > 0.88 glow!)
  let composer = null;
  let bloomPass = null;
  try {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rt = new THREE.WebGLRenderTarget(
      Math.max(1, Math.floor(window.innerWidth * dpr)),
      Math.max(1, Math.floor(window.innerHeight * dpr)),
      { type: THREE.HalfFloatType, samples: 2 }
    );
    composer = new EffectComposer(renderer, rt);
    composer.setPixelRatio(dpr);
    composer.setSize(window.innerWidth, window.innerHeight);
    composer.addPass(new RenderPass(scene, camera));
    bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.40, // strength — crisp selective glow, never washed out
      0.46, // radius
      0.88  // threshold — leaves sunlit planets & stainless steel sharp
    );
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());
  } catch (err) {
    console.warn('HDR Bloom unavailable, falling back to direct render:', err);
    composer = null;
  }

  const CAMERA_PRESETS = {
    cislunar:    { pos: [0, 19, 70],       target: [0, 0, 0],         minD: 2.8, maxD: 280, fitHalfW: 37.5, fitHalfH: 18.5 },
    starbase_la: { pos: [-16, 46, 102],    target: [-8, 0.5, -6],     minD: 5.0, maxD: 240 },
    truescale:   { pos: [0, 52, 168],      target: [0, 0, 0],         minD: 2.0, maxD: 520, fitHalfW: 68.5, fitHalfH: 22.5 },
    leo:         { pos: [10, 15.5, 31],    target: [-0.8, 0.9, 0.6],  minD: 5,   maxD: 120 },
    eml1:        { pos: [-6.5, 8.2, 31.0], target: [0.0, 0.4, 0.6],   minD: 6,   maxD: 150 },
    surface:     { pos: [12, 29, 67],      target: [-4.0, 2.5, 4.0],  minD: 3.0, maxD: 180 },
  };

  const topBarEl = document.getElementById('top-bar');
  const phaseCardEl = document.getElementById('phase-card');
  const legendBarEl = document.getElementById('legend-bar');
  const viewDockEl = document.getElementById('view-dock');
  const inspectorEl = document.getElementById('inspector');
  const hudToggleBtn = document.getElementById('btn-hud-toggle');

  let userEditedCamera = false;
  let userToggledInspector = false;
  let hudLayout = { topClear: 74, bottomClear: 72, rightReserve: 0, obstacles: [] };

  function isElementVisible(el) {
    if (!el || el.hidden || el.classList.contains('collapsed')) return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  }

  function updateHudLayout() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const rootStyle = document.documentElement.style;

    // 1. Place phase card & inspector cleanly below measured top header (handles wrapped mobile/tablet bars)
    let topClear = 74;
    if (topBarEl) {
      const tb = topBarEl.getBoundingClientRect();
      if (tb.height > 0) {
        topClear = Math.ceil(tb.bottom + 8);
        rootStyle.setProperty('--hud-top', `${topClear}px`);
      }
    }

    // 2. Stack legend cleanly above camera dock whenever their horizontal bounds would intersect
    let dockTop = h - 68;
    if (viewDockEl && isElementVisible(viewDockEl)) {
      const dr = viewDockEl.getBoundingClientRect();
      dockTop = dr.top;
      if (legendBarEl && isElementVisible(legendBarEl)) {
        const lr = legendBarEl.getBoundingClientRect();
        const naturalRight = 16 + lr.width + 12;
        if (naturalRight > dr.left) {
          const stackBottom = Math.ceil(h - dr.top + 8);
          rootStyle.setProperty('--legend-bottom', `${stackBottom}px`);
        } else {
          rootStyle.setProperty('--legend-bottom', '18px');
        }
      }
    } else {
      rootStyle.setProperty('--legend-bottom', '18px');
    }

    // 3. Cache obstacle rectangles for 3D label placement & camera framing
    const obstacles = [];
    if (phaseCardEl && isElementVisible(phaseCardEl)) {
      const pr = phaseCardEl.getBoundingClientRect();
      obstacles.push({ left: pr.left, top: pr.top, right: pr.right, bottom: pr.bottom });
    }
    if (legendBarEl && isElementVisible(legendBarEl)) {
      const lr = legendBarEl.getBoundingClientRect();
      obstacles.push({ left: lr.left, top: lr.top, right: lr.right, bottom: lr.bottom });
    }
    const rightReserve = getInspectorReservePx();
    hudLayout = {
      topClear: topClear + 4,
      bottomClear: Math.max(66, Math.ceil(h - dockTop + 10)),
      rightReserve,
      obstacles,
    };
  }

  function syncInspectorAccessibility() {
    if (!inspectorEl) return;
    const collapsed = inspectorEl.classList.contains('collapsed');
    inspectorEl.inert = collapsed;
    inspectorEl.setAttribute('aria-hidden', String(collapsed));
    if (hudToggleBtn) hudToggleBtn.setAttribute('aria-expanded', String(!collapsed));
    if (collapsed && inspectorEl.contains(document.activeElement) && hudToggleBtn) {
      hudToggleBtn.focus();
    }
  }

  function setInspectorCollapsed(collapsed, fromUser = true) {
    if (!inspectorEl) return;
    if (fromUser) userToggledInspector = true;
    const changed = inspectorEl.classList.contains('collapsed') !== collapsed;
    inspectorEl.classList.toggle('collapsed', collapsed);
    syncInspectorAccessibility();
    updateHudLayout();
    applyCameraViewOffset();
    if (changed && !userEditedCamera) {
      setCamera(state.view, !fromUser);
    }
  }

  function getInspectorReservePx() {
    if (!inspectorEl || inspectorEl.classList.contains('collapsed')) return 0;
    return inspectorEl.getBoundingClientRect().width + 20;
  }

  function applyCameraViewOffset() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const reserve = getInspectorReservePx();
    camera.aspect = w / h;
    if (reserve > 0 && w > reserve + 320) {
      camera.setViewOffset(w, h, reserve * 0.48, 0, w, h);
    } else {
      camera.clearViewOffset();
    }
    camera.updateProjectionMatrix();
  }

  let camAnim = null;
  controls.addEventListener('start', () => {
    camAnim = null;
    userEditedCamera = true;
  });

  function setCamera(presetKey, instant = false) {
    const pr = CAMERA_PRESETS[presetKey];
    controls.minDistance = pr.minD;
    const reserve = getInspectorReservePx();
    const w = window.innerWidth;
    const h = window.innerHeight;
    const availW = Math.max(240, w - reserve);
    const availH = Math.max(240, h - hudLayout.topClear - hudLayout.bottomClear);
    const effAspect = availW / Math.max(240, h);
    const toTarget = new THREE.Vector3(...pr.target);
    const baseVec = new THREE.Vector3(...pr.pos).sub(toTarget);
    const baseDist = baseVec.length();
    let zoomOut = Math.max(1.0, Math.min(2.8, 1.48 / effAspect));
    if (pr.fitHalfW && pr.fitHalfH) {
      const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
      const tanH = tanV * (availW / Math.max(240, h));
      const vertFrac = Math.max(0.42, availH / Math.max(240, h));
      const reqDistW = (pr.fitHalfW / Math.max(0.11, tanH)) * 1.08;
      const reqDistH = (pr.fitHalfH / Math.max(0.11, tanV * vertFrac)) * 1.12;
      zoomOut = Math.max(1.0, Math.max(reqDistW, reqDistH) / baseDist);
    }
    controls.maxDistance = Math.max(pr.maxD, baseDist * zoomOut * 1.75);
    const toPos = toTarget.clone().add(baseVec.multiplyScalar(zoomOut));
    userEditedCamera = false;
    if (instant) {
      camera.position.copy(toPos);
      controls.target.copy(toTarget);
      controls.update();
      camAnim = null;
    } else {
      camAnim = {
        fromPos: camera.position.clone(),
        toPos,
        fromTarget: controls.target.clone(),
        toTarget,
        t: 0,
        dur: 0.75,
      };
    }
  }

  function isViewAvailable(viewId, phase = state.phase) {
    if (viewId === 'eml1' && phase < 3) return false;
    return !!VIEWS[viewId];
  }

  let viewSwapTimer = null;
  let veilClearTimer = null;
  let transitionSeq = 0;

  function cancelPendingViewTransition() {
    transitionSeq += 1;
    if (viewSwapTimer !== null) {
      clearTimeout(viewSwapTimer);
      viewSwapTimer = null;
    }
    if (veilClearTimer !== null) {
      clearTimeout(veilClearTimer);
      veilClearTimer = null;
    }
    veil.classList.remove('active');
  }

  function switchView(viewId) {
    if (!isViewAvailable(viewId)) return;
    const def = VIEWS[viewId];
    if (!def) return;
    cancelPendingViewTransition();
    const seq = ++transitionSeq;
    const prevStage = state.activeStage;
    const nextTrue = viewId === 'truescale';
    const scaleNeedsRebuild =
      def.stage === 'cislunar' && nextTrue !== stages.cislunar.userData.getIsTrueScale();
    const stageChanged = prevStage !== def.stage;
    const needsVeil = stageChanged || scaleNeedsRebuild;
    state.view = viewId;

    const applyStage = () => {
      if (seq !== transitionSeq || state.view !== viewId || !isViewAvailable(viewId, state.phase)) {
        return;
      }
      Object.entries(stages).forEach(([k, g]) => (g.visible = k === def.stage));
      state.activeStage = def.stage;
      if (def.stage === 'cislunar' && nextTrue !== stages.cislunar.userData.getIsTrueScale()) {
        stages.cislunar.userData.rebuildGeometry(nextTrue);
      }
      const isLA = def.stage === 'starbase_la';
      starfieldGroup.visible = !isLA;
      controls.maxPolarAngle = isLA ? Math.PI * 0.482 : Math.PI;
      const shBound = isLA ? 72 : 48;
      if (sunLight.shadow.camera.right !== shBound) {
        sunLight.shadow.camera.left = -shBound;
        sunLight.shadow.camera.right = shBound;
        sunLight.shadow.camera.top = shBound;
        sunLight.shadow.camera.bottom = -shBound;
        sunLight.shadow.camera.updateProjectionMatrix();
      }
      if (isLA) {
        // Warm bright Gulf Coast daylight sky & soft humid horizon haze
        scene.background.setHex(0x78aad6);
        scene.fog = new THREE.FogExp2(0x8fbce0, 0.00115);
        sunLight.position.copy(stages.starbase_la.userData.daySunDir).multiplyScalar(150);
        sunLight.intensity = 2.6;
        earthFillLight.color.setHex(0x9ed0ff);
        earthFillLight.groundColor.setHex(0x4c5d3d);
        earthFillLight.intensity = 0.82;
        rimLight.intensity = 0.26;
        if (bloomPass) { bloomPass.strength = 0.14; bloomPass.threshold = 1.06; }
      } else if (def.stage === 'surface') {
        // Low-angle grazing sunlight (~11° elevation) authentic to the Lunar South Pole!
        scene.background.setHex(0x02040a);
        scene.fog = null;
        sunLight.position.set(78, 15, 28);
        sunLight.intensity = 3.6;
        earthFillLight.color.setHex(0x406899);
        earthFillLight.groundColor.setHex(0x16243a);
        earthFillLight.intensity = 0.2;
        rimLight.intensity = 0.45;
        if (bloomPass) { bloomPass.strength = 0.40; bloomPass.threshold = 0.88; }
      } else {
        scene.background.setHex(0x02040a);
        scene.fog = null;
        sunLight.position.copy(sunDir).multiplyScalar(140);
        sunLight.intensity = 3.0;
        earthFillLight.color.setHex(0x406899);
        earthFillLight.groundColor.setHex(0x16243a);
        earthFillLight.intensity = 0.48;
        rimLight.intensity = 0.45;
        if (bloomPass) { bloomPass.strength = 0.40; bloomPass.threshold = 0.88; }
      }
      hideRouteTooltip();
      syncAll();
      setCamera(viewId, needsVeil);
      rebuildLabelDOM();
      updateHUD();
    };

    if (needsVeil) {
      veil.classList.add('active');
      viewSwapTimer = setTimeout(() => {
        viewSwapTimer = null;
        if (seq !== transitionSeq) return;
        applyStage();
        veilClearTimer = setTimeout(() => {
          veilClearTimer = null;
          if (seq === transitionSeq) veil.classList.remove('active');
        }, 40);
      }, 180);
    } else {
      applyStage();
    }
  }

  function syncAll() {
    const md = isMassDriverActive(state.phase, state.massDriver);
    stages.cislunar.userData.syncVisibility(state);
    stages.starbase_la.userData.setCutaway(state.cutaway);
    stages.starbase_la.userData.setPhase(state.phase, md);
    stages.leo.userData.setCutaway(state.cutaway);
    stages.leo.userData.setPhase(state.phase, md);
    stages.eml1.userData.setCutaway(state.cutaway);
    stages.eml1.userData.setPhase(state.phase, md);
    stages.surface.userData.setCutaway(state.cutaway);
    stages.surface.userData.setPhase(state.phase, md);
  }

  // Projected 3D Callout Labels
  let activeLabelItems = [];
  function invalidateLabelSizes() {
    for (const entry of activeLabelItems) {
      entry.lw = 0;
      entry.lh = 0;
    }
  }
  function rebuildLabelDOM() {
    labelsLayer.innerHTML = '';
    activeLabelItems = [];
    const list =
      state.activeStage === 'cislunar'
        ? stages.cislunar.userData.getLabels()
        : stages[state.activeStage].userData.labels || [];

    list.forEach((item) => {
      const el = document.createElement('div');
      el.className = 'pin-label';
      el.style.borderLeftColor = item.color || '#38bdf8';
      el.innerHTML = `<div class="pin-title">${item.text}</div><div class="pin-sub">${item.sub}</div>`;
      if (item.clickView) {
        el.setAttribute('role', 'button');
        el.setAttribute('tabindex', '0');
        el.addEventListener('click', () => switchView(item.clickView));
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            switchView(item.clickView);
          }
        });
      } else {
        el.style.pointerEvents = 'none';
      }
      labelsLayer.appendChild(el);
      activeLabelItems.push({ item, el, lw: 0, lh: 0 });
    });
  }

  const projVec = new THREE.Vector3();
  function overlapsRect(sx, sy, lw, lh, r, pad = 8) {
    const l = sx - lw * 0.5;
    const t = sy - lh;
    return l < r.right + pad && sx + lw * 0.5 > r.left - pad && t < r.bottom + pad && sy > r.top - pad;
  }
  function updateLabels() {
    if (!state.showLabels) {
      labelsLayer.style.display = 'none';
      return;
    }
    labelsLayer.style.display = 'block';
    const w = window.innerWidth;
    const h = window.innerHeight;
    const minX = 12;
    const maxX = Math.max(220, w - hudLayout.rightReserve - 10);
    const minY = hudLayout.topClear;
    const maxY = Math.max(minY + 48, h - hudLayout.bottomClear);
    const obstacles = hudLayout.obstacles;

    const mdNow = isMassDriverActive(state.phase, state.massDriver);
    const placed = [];
    for (const entry of activeLabelItems) {
      const { item, el } = entry;
      const visible =
        (!item.phaseMin || state.phase >= item.phaseMin) &&
        (!item.phaseMax || state.phase <= item.phaseMax) &&
        (item.massDriver === undefined || item.massDriver === mdNow) &&
        (!item.cutawayOnly || state.cutaway);
      if (!visible) {
        el.style.display = 'none';
        continue;
      }
      projVec.copy(item.pos).project(camera);
      if (projVec.z > 1 || projVec.z < -1) {
        el.style.display = 'none';
        continue;
      }
      el.style.display = 'block';
      if (!entry.lw || !entry.lh) {
        entry.lw = el.offsetWidth || 130;
        entry.lh = el.offsetHeight || 34;
      }
      const lw = entry.lw;
      const lh = entry.lh;
      let sx = (projVec.x * 0.5 + 0.5) * w;
      let sy = (-projVec.y * 0.5 + 0.5) * h;
      if (sx < -60 || sx > w + 60 || sy < 20 || sy > h + 20) {
        el.style.display = 'none';
        continue;
      }
      const clampX = (x) => Math.max(minX + lw * 0.5, Math.min(maxX - lw * 0.5, x));
      const clampY = (y) => Math.max(minY + lh, Math.min(maxY, y));
      sx = clampX(sx);
      sy = clampY(sy);

      // Push labels clear of visible HUD cards (phase card, legend bar)
      for (let pass = 0; pass < 2; pass++) {
        for (const ob of obstacles) {
          if (!overlapsRect(sx, sy, lw, lh, ob, 6)) continue;
          const candidates = [];
          const belowY = ob.bottom + lh + 10;
          if (belowY <= maxY) candidates.push({ x: sx, y: belowY, cost: Math.abs(belowY - sy) });
          const rightX = ob.right + lw * 0.5 + 10;
          if (rightX <= maxX - lw * 0.5) candidates.push({ x: rightX, y: sy, cost: Math.abs(rightX - sx) });
          const aboveY = ob.top - 10;
          if (aboveY >= minY + lh) candidates.push({ x: sx, y: aboveY, cost: Math.abs(aboveY - sy) });
          const leftX = ob.left - lw * 0.5 - 10;
          if (leftX >= minX + lw * 0.5) candidates.push({ x: leftX, y: sy, cost: Math.abs(leftX - sx) });
          if (candidates.length > 0) {
            candidates.sort((a, b) => a.cost - b.cost);
            sx = clampX(candidates[0].x);
            sy = clampY(candidates[0].y);
          }
        }
      }

      for (let iter = 0; iter < 5; iter++) {
        let collided = false;
        for (const p of placed) {
          if (Math.abs(sx - p.sx) < (lw + p.lw) * 0.5 + 6 && Math.abs(sy - p.sy) < Math.max(lh, p.lh) + 6) {
            const upY = p.sy - lh - 8;
            const dnY = p.sy + p.lh + 8;
            const upBlocked = upY < minY + lh || obstacles.some((ob) => overlapsRect(sx, upY, lw, lh, ob, 6));
            sy = (!upBlocked || dnY > maxY) ? clampY(upY) : clampY(dnY);
            collided = true;
          }
        }
        if (!collided) break;
      }
      sy = clampY(sy);
      placed.push({ sx, sy, lw, lh });
      el.style.left = `${sx}px`;
      el.style.top = `${sy}px`;
    }
  }

  // HUD Updates & Bindings
  function updateHUD() {
    const mdAvail = state.phase >= 3;
    const mdActive = isMassDriverActive(state.phase, state.massDriver);
    const v = getViewForPhase(state.view, state.phase, mdActive) || VIEWS[state.view];
    document.getElementById('view-badge').textContent = v.badge;
    document.getElementById('view-title').textContent = v.title;
    document.getElementById('view-subtitle').textContent = v.subtitle;
    document.getElementById('view-desc').textContent = v.description;

    const marsNoteEl = document.getElementById('view-mars-note');
    if (v.marsNote) {
      marsNoteEl.textContent = v.marsNote;
      marsNoteEl.classList.add('visible');
    } else {
      marsNoteEl.classList.remove('visible');
    }

    document.getElementById('view-specs').innerHTML = v.specs
      .map((s) => `<div class="spec-row"><span class="spec-k">${s.k}</span><span class="spec-v">${s.v}</span></div>`)
      .join('');
    document.getElementById('view-highlights').innerHTML = v.highlights
      .map((h) => `<li class="${h.color}">${h.text}</li>`)
      .join('');

    // Keyboard- & touch-accessible Active Routes list on Cislunar / True Distance views
    const routesSection = document.getElementById('routes-section');
    const routesListEl = document.getElementById('routes-list');
    if (routesSection && routesListEl) {
      const showRouteList = state.activeStage === 'cislunar';
      routesSection.hidden = !showRouteList;
      if (showRouteList) {
        const rKeys = getActiveRouteKeys(state.phase, mdActive, state.view === 'truescale');
        routesListEl.innerHTML = '';
        rKeys.forEach((rk) => {
          const info = getRouteInfo(rk, state.phase, mdActive);
          if (!info) return;
          const cad = getRouteCadence(rk, state.phase, mdActive);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'route-item';
          btn.dataset.routeKey = rk;
          btn.setAttribute('aria-pressed', String(pinnedRouteKey === rk));
          if (pinnedRouteKey === rk) btn.classList.add('active');
          const cadShort = cad ? cad.label.split(' ')[0] : 'Orbit';
          btn.innerHTML =
            `<span class="route-item-left"><span class="route-dot" style="background:${info.color}"></span>` +
            `<span class="route-name">${info.title}</span></span>` +
            `<span class="route-cad">${cadShort}</span>`;
          btn.addEventListener('click', () => {
            if (pinnedRouteKey === rk) {
              hideRouteTooltip();
              return;
            }
            pinnedRouteKey = rk;
            stages.cislunar.userData.setHoveredRoute(rk);
            const rect = btn.getBoundingClientRect();
            const anchorX = Math.max(16, (inspectorEl ? inspectorEl.getBoundingClientRect().left : rect.left) - 310);
            const anchorY = Math.max(hudLayout.topClear, Math.min(window.innerHeight - 180, rect.top - 10));
            showRouteTooltip(rk, anchorX, anchorY);
            syncRouteListActiveState();
          });
          routesListEl.appendChild(btn);
        });
      }
    }

    const legendScaleNote = document.getElementById('legend-scale-note');
    if (legendScaleNote) legendScaleNote.hidden = state.view !== 'truescale';

    const eml1Avail = state.phase >= 3;
    document.querySelectorAll('.dock-btn').forEach((b) => {
      const vid = b.dataset.view;
      const isCur = vid === state.view;
      b.classList.toggle('active', isCur);
      if (isCur) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
      if (vid === 'eml1') {
        b.disabled = !eml1Avail;
        b.classList.toggle('disabled', !eml1Avail);
        b.setAttribute('aria-disabled', String(!eml1Avail));
        b.innerHTML = eml1Avail
          ? '<kbd>4</kbd>EML1 Hub'
          : '<kbd>4</kbd>EML1 Hub <span class="dock-lock">P3+</span>';
        b.title = eml1Avail
          ? 'Inspect paired non-rotating EML1 depot (Key: 4)'
          : 'EML1 depot does not exist yet — available in Phases 3 and 4';
      } else if (vid === 'starbase_la') {
        b.innerHTML = '<kbd>2</kbd>Starbase, LA';
        b.title = 'Inspect planned Starbase, Louisiana Gulf spaceport (Key: 2)';
      } else if (vid === 'leo') {
        b.innerHTML = `<kbd>3</kbd>${state.phase === 1 ? 'LEO Depot' : 'LEO Dual Depots'}`;
      } else if (vid === 'surface') {
        b.innerHTML = `<kbd>5</kbd>${state.phase === 1 ? 'South Pole Site' : 'South Pole Base'}`;
      } else if (vid === 'truescale') {
        b.innerHTML = '<kbd>6</kbd>True Distance';
      }
    });
    document.querySelectorAll('.phase-btn').forEach((b) => {
      const active = Number(b.dataset.phase) === state.phase;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });

    const mdBtn = document.getElementById('btn-mass-driver');
    const mdStateEl = document.getElementById('md-state');
    if (mdBtn) {
      mdBtn.disabled = !mdAvail;
      mdBtn.classList.toggle('disabled', !mdAvail);
      mdBtn.classList.toggle('active', mdActive);
      mdBtn.setAttribute('aria-pressed', String(mdActive));
      mdBtn.title = mdAvail
        ? 'Toggle Lunar Electromagnetic Mass Driver (Shortcut: M)'
        : 'Mass Driver delivers LOX to EML1 — available in Phases 3 and 4';
    }
    if (mdStateEl) mdStateEl.textContent = mdAvail ? (mdActive ? 'ON' : 'OFF') : 'P3+';

    const ph = getPhaseInfo(state.phase, mdActive);
    document.getElementById('phase-title').textContent = ph.title;
    document.getElementById('phase-summary').textContent = ph.summary;
    document.getElementById('phase-metrics').innerHTML = ph.metrics
      .map((m) => `<div class="pm-box"><div class="pm-k">${m.label}</div><div class="pm-v">${m.value}</div></div>`)
      .join('');
    document.getElementById('phase-eff-val').textContent = `${ph.launchesPer100t} launches`;
    const deltaEl = document.getElementById('phase-eff-delta');
    deltaEl.textContent = ph.launchesDelta;
    deltaEl.classList.toggle('is-base', state.phase === 1);
    const effNoteEl = document.getElementById('phase-eff-note');
    if (effNoteEl && ph.effNote) effNoteEl.textContent = ph.effNote;

    const cutBtn = document.getElementById('tog-cutaway');
    const noSurfTanks = state.view === 'surface' && state.phase === 1;
    const cutOn = state.cutaway && !noSurfTanks;
    cutBtn.disabled = noSurfTanks;
    cutBtn.classList.toggle('disabled', noSurfTanks);
    cutBtn.classList.toggle('active', cutOn);
    cutBtn.setAttribute('aria-pressed', String(cutOn));
    cutBtn.title = noSurfTanks ? 'Surface depot tanks activate in Phase 2' : 'Shortcut: C';

    const setTog = (id, on) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.toggle('active', on);
      el.setAttribute('aria-pressed', String(on));
    };
    setTog('tog-flows', state.showFlows);
    setTog('tog-labels', state.showLabels);
    setTog('tog-raan', state.showDualRaan);
    setTog('tog-gravity', state.showGravity);
    setTog('tog-bloom', state.useBloom && !!composer);

    const playBtn = document.getElementById('btn-play');
    playBtn.textContent = state.playing ? '❚❚ Pause' : '▶ Play';
    playBtn.setAttribute('aria-pressed', String(!state.playing));

    syncInspectorAccessibility();
    updateHudLayout();
  }

  document.querySelectorAll('.dock-btn').forEach((btn) =>
    btn.addEventListener('click', () => switchView(btn.dataset.view))
  );
  document.querySelectorAll('.phase-btn').forEach((btn) =>
    btn.addEventListener('click', () => {
      cancelPendingViewTransition();
      state.phase = Number(btn.dataset.phase);
      stages.cislunar.userData.resetRouteClock();
      hideRouteTooltip();
      // If user drops to Phase 1 or 2 while viewing (or transitioning to) EML1, return cleanly to Cislunar Overview
      if (!isViewAvailable(state.view, state.phase)) {
        switchView('cislunar');
        return;
      }
      // If a pending transition to another valid stage was cancelled, synchronize the visible stage immediately
      const expectedDef = VIEWS[state.view];
      const staleScale =
        expectedDef && expectedDef.stage === 'cislunar' &&
        (state.view === 'truescale') !== stages.cislunar.userData.getIsTrueScale();
      if (expectedDef && (state.activeStage !== expectedDef.stage || staleScale)) {
        switchView(state.view);
        return;
      }
      syncAll();
      updateHUD();
    })
  );

  function toggleMassDriver() {
    if (state.phase < 3) return;
    state.massDriver = !state.massDriver;
    hideRouteTooltip();
    syncAll();
    updateHUD();
  }
  const mdToggleBtn = document.getElementById('btn-mass-driver');
  if (mdToggleBtn) mdToggleBtn.addEventListener('click', toggleMassDriver);

  function bindToggle(id, key) {
    document.getElementById(id).addEventListener('click', () => {
      state[key] = !state[key];
      syncAll();
      updateHUD();
    });
  }
  bindToggle('tog-cutaway', 'cutaway');
  bindToggle('tog-flows', 'showFlows');
  bindToggle('tog-labels', 'showLabels');
  bindToggle('tog-raan', 'showDualRaan');
  bindToggle('tog-gravity', 'showGravity');
  bindToggle('tog-bloom', 'useBloom');

  document.getElementById('btn-play').addEventListener('click', () => {
    state.playing = !state.playing;
    updateHUD();
  });

  const speedSlider = document.getElementById('speed-slider');
  const speedVal = document.getElementById('speed-val');
  speedSlider.addEventListener('input', () => {
    state.speed = parseFloat(speedSlider.value);
    speedVal.textContent = `${state.speed.toFixed(1)}×`;
  });

  document.getElementById('btn-hud-toggle').addEventListener('click', () => {
    setInspectorCollapsed(!inspectorEl.classList.contains('collapsed'), true);
  });

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const k = e.key.toLowerCase();
    if (k === 'escape') {
      if (pinnedRouteKey || activeTooltipKey) hideRouteTooltip();
      return;
    }
    if (k === ' ') {
      if (e.target && e.target.closest && e.target.closest('button, a, [role="button"]')) return;
      e.preventDefault();
      state.playing = !state.playing;
      updateHUD();
      return;
    }
    if (k === '1') switchView('cislunar');
    else if (k === '2') switchView('starbase_la');
    else if (k === '3') switchView('leo');
    else if (k === '4') switchView('eml1');
    else if (k === '5') switchView('surface');
    else if (k === '6') switchView('truescale');
    else if (k === 'c') {
      if (state.view === 'surface' && state.phase === 1) return;
      state.cutaway = !state.cutaway;
      syncAll();
      updateHUD();
    }
    else if (k === 'm') toggleMassDriver();
    else if (k === 'g') { state.showGravity = !state.showGravity; syncAll(); updateHUD(); }
    else if (k === 'b') { state.useBloom = !state.useBloom; updateHUD(); }
    else if (k === 'l') { state.showLabels = !state.showLabels; updateHUD(); }
    else if (k === 'h') { setInspectorCollapsed(!inspectorEl.classList.contains('collapsed'), true); }
  });

  // Helper to check full ancestor visibility before matching a raycast hit
  function isEffectivelyVisible(obj) {
    let cur = obj;
    while (cur) {
      if (!cur.visible) return false;
      cur = cur.parent;
    }
    return true;
  }

  let activeTooltipKey = null;
  let pinnedRouteKey = null;

  function syncRouteListActiveState() {
    document.querySelectorAll('#routes-list .route-item').forEach((btn) => {
      const on = btn.dataset.routeKey === pinnedRouteKey;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
  }

  function showRouteTooltip(key, clientX, clientY) {
    const mdActive = isMassDriverActive(state.phase, state.massDriver);
    const info = getRouteInfo(key, state.phase, mdActive);
    if (!info) { hideRouteTooltip(); return; }
    const cacheKey = `${key}:p${state.phase}:md${mdActive ? 1 : 0}`;
    if (activeTooltipKey !== cacheKey) {
      activeTooltipKey = cacheKey;
      const cad = getRouteCadence(key, state.phase, mdActive);
      const cadHtml = cad ? `<span class="rt-pill rt-cadence">Cadence: ${cad.label}</span>` : '';
      routeTooltip.style.borderLeftColor = info.color;
      routeTooltip.innerHTML =
        `<div class="rt-tag" style="color:${info.color}">${info.tag}</div>` +
        `<div class="rt-title">${info.title}</div>` +
        `<div class="rt-pills">${info.pills.map((p) => `<span class="rt-pill">${p}</span>`).join('')}${cadHtml}</div>` +
        `<div class="rt-desc">${info.desc}</div>`;
    }
    routeTooltip.classList.add('visible');
    routeTooltip.setAttribute('aria-hidden', 'false');
    const tw = routeTooltip.offsetWidth || 280;
    const th = routeTooltip.offsetHeight || 110;
    const pad = 16;
    const rightLimit = window.innerWidth - getInspectorReservePx() - pad;
    let x = clientX + 16;
    let y = clientY + 16;
    if (x + tw > rightLimit) x = Math.max(pad, clientX - tw - 16);
    if (y + th > window.innerHeight - hudLayout.bottomClear) {
      y = Math.max(hudLayout.topClear, clientY - th - 16);
    }
    routeTooltip.style.left = `${x}px`;
    routeTooltip.style.top = `${y}px`;
  }

  function hideRouteTooltip() {
    activeTooltipKey = null;
    pinnedRouteKey = null;
    routeTooltip.classList.remove('visible');
    routeTooltip.setAttribute('aria-hidden', 'true');
    stages.cislunar.userData.setHoveredRoute(null);
    syncRouteListActiveState();
  }

  // 3D Click/Tap picking + Route / Spacecraft hover tooltips on Cislunar overview
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downXY = [0, 0];
  let isDragging = false;

  function pickRouteAtClientXY(clientX, clientY) {
    pointer.x = (clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const shipHits = raycaster.intersectObjects(stages.cislunar.userData.fleetShips, true)
      .filter((h) => h.object.userData.routeKey && isEffectivelyVisible(h.object));
    if (shipHits.length > 0) return shipHits[0].object.userData.routeKey;

    const routeHits = raycaster.intersectObjects(stages.cislunar.userData.getHoverTargets(), false)
      .filter((h) => h.object.userData.routeKey && isEffectivelyVisible(h.object));
    if (routeHits.length > 0) return routeHits[0].object.userData.routeKey;
    return null;
  }

  canvas.addEventListener('pointerdown', (e) => {
    downXY = [e.clientX, e.clientY];
    isDragging = true;
    if (e.pointerType === 'mouse') hideRouteTooltip();
  });
  canvas.addEventListener('pointerleave', () => {
    isDragging = false;
    if (!pinnedRouteKey) hideRouteTooltip();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') {
      if (isDragging && Math.hypot(e.clientX - downXY[0], e.clientY - downXY[1]) > 8) {
        hideRouteTooltip();
      }
      return;
    }
    if (state.activeStage !== 'cislunar' || isDragging) {
      if (isDragging) canvas.style.cursor = 'grabbing';
      else canvas.style.cursor = 'grab';
      hideRouteTooltip();
      return;
    }
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const nodeHits = raycaster.intersectObjects(stages.cislunar.userData.clickTargets, false)
      .filter((h) => isEffectivelyVisible(h.object));
    if (nodeHits.length > 0) {
      canvas.style.cursor = 'pointer';
      if (!pinnedRouteKey) hideRouteTooltip();
      return;
    }

    const rk = pickRouteAtClientXY(e.clientX, e.clientY);
    if (rk) {
      pinnedRouteKey = null;
      syncRouteListActiveState();
      canvas.style.cursor = 'help';
      stages.cislunar.userData.setHoveredRoute(rk);
      showRouteTooltip(rk, e.clientX, e.clientY);
      return;
    }

    canvas.style.cursor = 'grab';
    if (!pinnedRouteKey) hideRouteTooltip();
  });
  canvas.addEventListener('pointerup', (e) => {
    isDragging = false;
    if (state.activeStage !== 'cislunar') return;
    if (Math.hypot(e.clientX - downXY[0], e.clientY - downXY[1]) > 8) return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(stages.cislunar.userData.clickTargets, false)
      .filter((h) => isEffectivelyVisible(h.object));
    if (hits.length > 0 && hits[0].object.userData.clickView) {
      hideRouteTooltip();
      switchView(hits[0].object.userData.clickView);
      return;
    }

    const rk = pickRouteAtClientXY(e.clientX, e.clientY);
    if (rk) {
      if (pinnedRouteKey === rk) {
        hideRouteTooltip();
      } else {
        pinnedRouteKey = rk;
        stages.cislunar.userData.setHoveredRoute(rk);
        showRouteTooltip(rk, e.clientX, e.clientY);
        syncRouteListActiveState();
      }
    } else if (pinnedRouteKey) {
      hideRouteTooltip();
    }
  });

  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h);
    if (composer) {
      composer.setSize(w, h);
      if (bloomPass) bloomPass.resolution.set(w, h);
    }
    if (!userToggledInspector && inspectorEl) {
      inspectorEl.classList.toggle('collapsed', w < 900);
      syncInspectorAccessibility();
    }
    invalidateLabelSizes();
    updateHudLayout();
    applyCameraViewOffset();
    if (!userEditedCamera) {
      setCamera(state.view, true);
    }
  });

  // Auto-collapse right inspector drawer on narrow phones/tablets so the 3D scene opens unobstructed
  if (inspectorEl && window.innerWidth < 900) {
    inspectorEl.classList.add('collapsed');
  }
  syncInspectorAccessibility();

  // Start rendering
  syncAll();
  updateHUD();
  rebuildLabelDOM();
  updateHudLayout();
  applyCameraViewOffset();
  setCamera('cislunar', true);

  let simTime = 0;
  let lastNow = performance.now();
  let firstFrame = true;

  function animate(now) {
    requestAnimationFrame(animate);
    const realDt = Math.max(0, Math.min(0.05, (now - lastNow) / 1000));
    lastNow = now;
    const dt = state.playing ? realDt * state.speed : 0;
    simTime = Math.max(0, simTime + dt);

    if (camAnim) {
      camAnim.t += realDt / camAnim.dur;
      const u = Math.min(1, camAnim.t);
      const e = 1 - Math.pow(1 - u, 3);
      camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, e);
      controls.target.lerpVectors(camAnim.fromTarget, camAnim.toTarget, e);
      if (u >= 1) camAnim = null;
    }

    controls.update();

    if (state.activeStage === 'cislunar') stages.cislunar.userData.update(dt, simTime, state);
    else if (state.activeStage === 'starbase_la') stages.starbase_la.userData.update(dt);
    else if (state.activeStage === 'leo') stages.leo.userData.update(dt, simTime);
    else if (state.activeStage === 'eml1') stages.eml1.userData.update(dt, simTime);
    else if (state.activeStage === 'surface') stages.surface.userData.update(dt, simTime);

    if (composer) {
      if (bloomPass) bloomPass.enabled = state.useBloom;
      composer.render();
    } else {
      renderer.render(scene, camera);
    }
    updateLabels();

    if (firstFrame) {
      firstFrame = false;
      document.getElementById('loader').classList.add('done');
    }
  }
  requestAnimationFrame(animate);
}

bootstrap().catch((err) => {
  console.error('3D visualization startup failed:', err);
  if (typeof window.__showBootError === 'function') {
    window.__showBootError('Visualization initialization failed', err?.message || String(err));
  }
});
