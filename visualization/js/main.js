import * as THREE from '../vendor/three.module.min.js';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { EffectComposer } from '../vendor/postprocessing/EffectComposer.js';
import { RenderPass } from '../vendor/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '../vendor/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '../vendor/postprocessing/OutputPass.js';
import { PHASES, VIEWS, ROUTE_INFO, getViewForPhase, getRouteCadence } from './data.js?v=2';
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
} from './textures.js?v=2';
import {
  createEarthMaterial,
  createCloudMaterial,
  createMoonMaterial,
  createAtmosphereMaterial,
  createFlowArcMaterial,
  createGravityPotentialMaterial,
} from './shaders.js?v=2';
import {
  createMaterialLibrary,
  createStarshipVehicle,
  createHeroLEOStage,
  createHeroEML1Stage,
  createHeroSurfaceStage,
} from './models.js?v=2';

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
  scene.add(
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
  scene.add(sunSprite);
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

  // Prominent clickable Dual LEO Depot Node (mirrors EML1 node visibility!)
  const leoNode = new THREE.Group();
  const buildMiniDepot = (bandMat, zOff) => {
    const dg = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.78, 6, 12), mats.steel);
    hull.rotation.z = Math.PI / 2;
    hull.userData.clickView = 'leo';
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.172, 0.172, 0.24, 14), bandMat);
    band.rotation.z = Math.PI / 2;
    band.userData.clickView = 'leo';
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, 0.92), mats.solar);
    wing.position.x = 0.28;
    wing.userData.clickView = 'leo';
    const rad = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.56, 0.03), mats.radiator);
    rad.position.x = -0.15;
    rad.userData.clickView = 'leo';
    dg.add(hull, band, wing, rad);
    dg.position.z = zOff;
    clickTargets.push(hull, band, wing, rad);
    return dg;
  };
  const leoMarkerA = buildMiniDepot(mats.loxBand, 0.34);
  const leoMarkerB = buildMiniDepot(mats.ch4Band, -0.34);
  const leoRingHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.86, 0.035, 8, 28),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 })
  );
  leoRingHalo.rotation.y = Math.PI / 2;
  const leoHit = new THREE.Mesh(
    new THREE.SphereGeometry(1.3, 10, 10),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  leoHit.userData.clickView = 'leo';
  leoNode.add(leoMarkerA, leoMarkerB, leoRingHalo, leoHit);
  stage.add(leoNode);
  clickTargets.push(leoHit);

  // Subtle glowing launchpad beacon on Earth's surface (Starbase/KSC latitude)
  const earthPadBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0x67e8f9 })
  );
  stage.add(earthPadBeacon);

  const leoGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: mats.glowCyan,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.46,
      depthWrite: false,
    })
  );
  leoGlow.scale.setScalar(3.9);
  stage.add(leoGlow);

  const eml1Marker = new THREE.Group();
  const emArm1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.65, 6, 10), mats.steel);
  emArm1.rotation.z = Math.PI / 2;
  emArm1.position.x = 0.52;
  emArm1.userData.clickView = 'eml1';
  const emArm2 = emArm1.clone();
  emArm2.position.x = -0.52;
  emArm2.userData.clickView = 'eml1';
  const emHub = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), mats.reserveBand);
  emHub.userData.clickView = 'eml1';
  const emHit = new THREE.Mesh(
    new THREE.SphereGeometry(1.15, 10, 10),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  emHit.userData.clickView = 'eml1';
  eml1Marker.add(emArm1, emArm2, emHub, emHit);
  stage.add(eml1Marker);
  clickTargets.push(emArm1, emArm2, emHub, emHit);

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

  // Phase 1 ONLY: Temporary mission-specific Final Tanking Orbit mobile depot marker (~281 x 34,500 km)
  const p1FtoNode = new THREE.Group();
  const ftoBandMat = new THREE.MeshStandardMaterial({
    color: 0xc084fc,
    emissive: 0x7e22ce,
    emissiveIntensity: 0.7,
    roughness: 0.35,
    metalness: 0.4,
  });
  const ftoHull = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.68, 6, 12), mats.steel);
  ftoHull.rotation.z = Math.PI / 2;
  const ftoBand = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.24, 14), ftoBandMat);
  ftoBand.rotation.z = Math.PI / 2;
  const ftoSolar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.78), mats.solar);
  ftoSolar.position.x = 0.22;
  const ftoHaloPts = [];
  for (let i = 0; i <= 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    ftoHaloPts.push(new THREE.Vector3(0, Math.cos(a) * 0.68, Math.sin(a) * 0.68));
  }
  const ftoRingHalo = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(ftoHaloPts),
    new THREE.LineDashedMaterial({ color: 0xd8b4fe, dashSize: 0.24, gapSize: 0.16, transparent: true, opacity: 0.85 })
  );
  ftoRingHalo.computeLineDistances();
  p1FtoNode.add(ftoHull, ftoBand, ftoSolar, ftoRingHalo);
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
      const sh = tagShip(
        createStarshipVehicle(mats, {
          role,
          scale: baseScale,
          detail: 'low',
          hasPlume: true,
          plumeSeed: pIdx * 3.17 + i * 1.93,
          plumeLength,
        }),
        routeKey
      );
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
    ch4_direct:           createRoutePool('ch4_direct',           'aerocapture',   0.116, 1, 8.2, 0.08,  { plumeLength: 1.22 }),
    aero_return:          createRoutePool('aero_return',          'aerocapture',   0.114, 1, 8.2, 0.16,  { isAero: true, plumeLength: 1.05 }),
    cargo_leo_eml1:       createRoutePool('cargo_leo_eml1',       'crew',          0.118, 2, 8.2, 0.28,  { plumeLength: 1.24 }),
    cargo_eml1_pole:      createRoutePool('cargo_eml1_pole',      'lunar_shuttle', 0.108, 2, 4.6, 0.18,  { plumeLength: 0.82 }),
    cargo_pole_eml1_ret:  createRoutePool('cargo_pole_eml1_ret',  'lunar_shuttle', 0.104, 2, 4.6, 0.52,  { plumeLength: 0.78 }),
    cargo_eml1_earth_ret: createRoutePool('cargo_eml1_earth_ret', 'crew',          0.110, 2, 8.2, 0.56,  { plumeLength: 1.05 }),
    lox_up:               createRoutePool('lox_up',               'lunar_shuttle', 0.108, 1, 4.6, 0.06,  { plumeLength: 0.84 }),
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

  function addTube(parent, curve, radius, colorHex, baseAlpha = 0.48, segs = 96, routeKey = null) {
    const mat = createFlowArcMaterial(colorHex, baseAlpha);
    mat.userData.defaultAlpha = baseAlpha;
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, segs, radius, 8, false), mat);
    parent.add(mesh);
    if (routeKey) {
      // Wide invisible hit tube so hovering a route feels effortless without stealing adjacent arcs
      const hitMesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, Math.min(segs, 64), Math.max(radius * 3.8, 0.36), 6, false),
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
    const leoScale = isTrueScale ? 0.28 : 1.15;
    leoNode.scale.setScalar(leoScale);
    leoMarkerA.rotation.y = isTrueScale ? Math.PI / 2 : 0;
    leoMarkerB.rotation.y = isTrueScale ? Math.PI / 2 : 0;
    leoMarkerA.position.set(0, isTrueScale ? 0.14 : 0, isTrueScale ? 0 : 0.34);
    leoMarkerB.position.set(0, isTrueScale ? -0.14 : 0, isTrueScale ? 0 : -0.34);
    leoRingHalo.scale.setScalar(isTrueScale ? 0.58 : 1.0);
    leoHit.scale.setScalar(isTrueScale ? 1.1 : 1.0);
    leoGlow.position.copy(leoNodePt);
    leoGlow.scale.setScalar(isTrueScale ? 1.05 : 3.9);
    leoGlow.material.opacity = isTrueScale ? 0.22 : 0.46;

    // Earth launch/landing site point (Starbase/KSC ~27°N on sunlit eastern limb facing LEO node)
    const earthPadPt = new THREE.Vector3(eX + eR * 0.89, eR * 0.42, eR * 0.16);
    earthPadBeacon.position.copy(earthPadPt);
    earthPadBeacon.scale.setScalar(isTrueScale ? 0.25 : 1.0);
    earthPadBeacon.visible = !isTrueScale;

    eml1Marker.position.set(eml1X, 0, 0);
    eml1Marker.scale.setScalar(isTrueScale ? 1.35 : 1.08);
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
    p1FtoNode.scale.setScalar(isTrueScale ? 1.15 : 1.0);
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
    // Direct Earth atmospheric entry point on Moon-facing trailing (-Z) equatorial limb (symmetric with +Z outbound)
    const earthEntryPt = new THREE.Vector3(eX + eR * 0.72, 0.0, -eR * 0.694);
    // Symmetric twin-lane lateral offsets centered on Earth–Moon line (z = 0) & orbital plane (y = 0):
    //   +Z (near side)  = Outbound toward Moon (inner = cargo, outer = liquid methane tanker)
    //   -Z (far side)   = Inbound toward Earth/EML1 (inner = empty cargo return, outer = LOX / aerocapture return)
    const zLeIn  = span * 0.072;
    const zLeOut = span * 0.128;
    const zEmIn  = gapEM * (isTrueScale ? 0.068 : 0.110);
    const zEmOut = gapEM * (isTrueScale ? 0.136 : 0.205);
    const emY1 = -mR * (isTrueScale ? 0.56 : 0.62);
    const emY2 = -mR * (isTrueScale ? 1.12 : 1.24);
    const retNearEarthZ = -Math.max(eR * 1.08, Math.min(zLeIn * 0.48, eR * 1.55));
    const emApproachX = eml1X + gapEM * 0.68;

    // 0a. Earth Surface -> LEO Depot: Methalox (LOX + Methane) Tanker launches (PURPLE, all phases!)
    const curveEarthTankerUp = new THREE.CatmullRomCurve3([
      earthPadPt.clone(),
      new THREE.Vector3(earthPadPt.x + gapEL * 0.45, earthPadPt.y + eR * 0.30, -eR * 0.28),
      leoDepPt.clone(),
    ]);
    const arcEarthTankerUp = addTube(flowsGroup, curveEarthTankerUp, tubeR * 1.0, 0xa855f7, 0.56, 48, 'earth_tanker_up');

    // 0b. Earth Surface -> LEO Depot: Cargo Starship launch (GREEN, Phases 2–4!)
    const curveEarthCargoUp = new THREE.CatmullRomCurve3([
      new THREE.Vector3(eX + eR * 0.87, eR * 0.24, eR * 0.44),
      new THREE.Vector3(earthPadPt.x + gapEL * 0.48, eR * 0.16, eR * 0.56),
      leoDepPt.clone(),
    ]);
    const arcEarthCargoUp = addTube(flowsGroup, curveEarthCargoUp, tubeR * 0.96, 0x22c55e, 0.50, 48, 'earth_cargo_up');

    // 0c. LEO Depot -> Earth Surface: Empty Tanker reentry return (GREY, schematic only!)
    const curveEarthTankerRet = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(earthPadPt.x + gapEL * 0.5, -eR * 0.28, eR * 0.36),
      new THREE.Vector3(eX + eR * 0.92, -eR * 0.25, eR * 0.28),
    ]);
    const arcEarthTankerRet = addTube(flowsGroup, curveEarthTankerRet, tubeR * 0.78, 0x94a3b8, 0.38, 48, 'earth_tanker_ret');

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
      new THREE.Vector3(ftoNodePt.x + (mX - ftoNodePt.x) * 0.34, ftoNodePt.y * 0.35, zLeIn * 1.05),
      new THREE.Vector3(eml1X, 0.0, zLeIn * 0.62),
      new THREE.Vector3(emApproachX, emY2, zEmIn * 0.85),
      surfPos.clone(),
    ], false, 'centripetal');
    const arcP1FtoPole = addTube(flowsGroup, curveP1FtoPole, tubeR * 1.08, 0x22c55e, 0.48, 96, 'p1_fto_pole');

    const curveP1PoleEarthRet = new THREE.CatmullRomCurve3([
      surfPos.clone(),
      new THREE.Vector3(emApproachX, emY2, -zEmIn * 0.85),
      new THREE.Vector3(eml1X, 0.0, -zLeIn * 0.62),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.50, 0.0, -zLeIn * 1.05),
      new THREE.Vector3(leoDepPt.x, 0.0, retNearEarthZ),
      earthEntryPt.clone(),
    ], false, 'centripetal');
    const arcP1PoleEarthRet = addTube(flowsGroup, curveP1PoleEarthRet, tubeR * 0.86, 0x94a3b8, 0.36, 112, 'p1_pole_earth_ret');

    // 1. LEO Depot B -> EML1 Liquid Methane (AMBER — Direct 4–5 d, outer +Z symmetric lane in y = 0 plane)
    const curveCh4Direct = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.32, 0.0, zLeOut),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.68, 0.0, zLeOut),
      eml1Pt.clone(),
    ], false, 'centripetal');
    const arcCh4Direct = addTube(flowsGroup, curveCh4Direct, tubeR * 1.06, 0xf59e0b, 0.46, 96, 'ch4_direct');

    // 2. EML1 -> LEO Depot B Skip-Pass Aerocapture return (GREY — outer -Z mirror of ch4_direct, flat y = 0!)
    // Multi-point grazing arc around Earth's upper atmosphere shell (clears surface & 1.013 cloud layer in both scales!)
    const rSkip = eR * (isTrueScale ? 1.105 : 1.12);
    const aeroPts = [
      eml1Pt.clone(),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.68, 0.0, -zLeOut),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.32, 0.0, -zLeOut),
      new THREE.Vector3(eX + eR * (isTrueScale ? 2.1 : 1.7), 0.0, -eR * (isTrueScale ? 2.9 : 2.25)),
      new THREE.Vector3(eX + Math.cos(deg(-112)) * rSkip * 1.18, 0.0, Math.sin(deg(-112)) * rSkip * 1.18),
      new THREE.Vector3(eX + Math.cos(deg(-148)) * rSkip,        0.0, Math.sin(deg(-148)) * rSkip),
      new THREE.Vector3(eX + Math.cos(deg(180))  * rSkip,        0.0, 0.0),
      new THREE.Vector3(eX + Math.cos(deg(146))  * rSkip,        0.0, Math.sin(deg(146))  * rSkip),
      new THREE.Vector3(eX + Math.cos(deg(106))  * rSkip * (isTrueScale ? 1.10 : 1.18), 0.0, Math.sin(deg(106)) * rSkip * (isTrueScale ? 1.10 : 1.18)),
      new THREE.Vector3(eX + Math.cos(deg(56))   * leoR * (isTrueScale ? 1.08 : 1.02),  0.0, Math.sin(deg(56))  * leoR * (isTrueScale ? 1.08 : 1.02)),
      leoDepPt.clone(),
    ];
    const curveAeroRet = new THREE.CatmullRomCurve3(aeroPts, false, 'centripetal');
    const arcAeroRet = addTube(flowsGroup, curveAeroRet, tubeR * (isTrueScale ? 0.65 : 0.85), 0x94a3b8, 0.34, 170, 'aero_return');

    // 2b. Phase 3/4 EML1-Staged Cargo Leg 1: LEO Depot A -> EML1 (GREEN — inner +Z symmetric lane in y = 0 plane)
    const curveCargoLeoEml1 = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.32, 0.0, zLeIn),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.68, 0.0, zLeIn),
      eml1Pt.clone(),
    ], false, 'centripetal');
    const arcCargoLeoEml1 = addTube(flowsGroup, curveCargoLeoEml1, tubeR * 1.12, 0x22c55e, 0.50, 96, 'cargo_leo_eml1');

    // 2c. Phase 3/4 EML1-Staged Cargo Leg 2: EML1 -> Lunar South Pole (GREEN — inner +Z lane, continuous with Leg 1)
    const curveCargoEml1Pole = new THREE.CatmullRomCurve3([
      eml1Pt.clone(),
      new THREE.Vector3(eml1X + gapEM * 0.34, emY1, zEmIn),
      new THREE.Vector3(emApproachX,          emY2, zEmIn * 0.88),
      surfPos.clone(),
    ], false, 'centripetal');
    const arcCargoEml1Pole = addTube(flowsGroup, curveCargoEml1Pole, tubeR * 1.12, 0x22c55e, 0.52, 64, 'cargo_eml1_pole');

    // 2d. Phase 3/4 Empty Cargo Return Leg 1: South Pole -> EML1 (GREY — inner -Z mirror of cargo_eml1_pole)
    const curveCargoPoleEml1Ret = new THREE.CatmullRomCurve3([
      surfPos.clone(),
      new THREE.Vector3(emApproachX,          emY2, -zEmIn * 0.88),
      new THREE.Vector3(eml1X + gapEM * 0.34, emY1, -zEmIn),
      eml1Pt.clone(),
    ], false, 'centripetal');
    const arcCargoPoleEml1Ret = addTube(flowsGroup, curveCargoPoleEml1Ret, tubeR * 0.86, 0x94a3b8, 0.38, 64, 'cargo_pole_eml1_ret');

    // 2e. Phase 3/4 Empty Cargo Return Leg 2: EML1 -> Earth direct entry (GREY — inner -Z mirror of cargo_leo_eml1)
    const curveCargoEml1Earth = new THREE.CatmullRomCurve3([
      eml1Pt.clone(),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.68, 0.0, -zLeIn),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.32, 0.0, -zLeIn),
      new THREE.Vector3(leoDepPt.x, 0.0, retNearEarthZ),
      earthEntryPt.clone(),
    ], false, 'centripetal');
    const arcCargoEml1Earth = addTube(flowsGroup, curveCargoEml1Earth, tubeR * 0.86, 0x94a3b8, 0.36, 108, 'cargo_eml1_earth_ret');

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

    // 3. Lunar South Pole -> EML1 LOX Export Shuttle (CYAN UP — outer -Z mirror of ch4_down, Phase 3 only)
    const curveLoxUp = new THREE.CatmullRomCurve3([
      surfPos.clone(),
      new THREE.Vector3(emApproachX,          emY2, -zEmOut * 0.88),
      new THREE.Vector3(eml1X + gapEM * 0.34, emY1, -zEmOut),
      eml1Pt.clone(),
    ], false, 'centripetal');
    const arcLoxUp = addTube(flowsGroup, curveLoxUp, tubeR * 1.20, 0x38bdf8, 0.52, 64, 'lox_up');

    // 4. EML1 -> Lunar South Pole Liquid Methane Replenishment (AMBER DOWN — outer +Z lane, continuous with ch4_direct)
    const curveCh4Dn = new THREE.CatmullRomCurve3([
      eml1Pt.clone(),
      new THREE.Vector3(eml1X + gapEM * 0.34, emY1, zEmOut),
      new THREE.Vector3(emApproachX,          emY2, zEmOut * 0.88),
      surfPos.clone(),
    ], false, 'centripetal');
    const arcCh4Dn = addTube(flowsGroup, curveCh4Dn, tubeR * 1.08, 0xf59e0b, 0.46, 64, 'ch4_down');

    // 5. Phase 2 ONLY: Direct LEO -> Lunar South Pole Heavy Cargo (GREEN — inner +Z symmetric lane in y = 0 plane)
    const curveDirect = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.34, 0.0, zLeIn),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.74, 0.0, zLeIn * 0.90),
      new THREE.Vector3(eml1X + gapEM * 0.34, emY1 * 0.85, zEmIn),
      new THREE.Vector3(emApproachX,          emY2,        zEmIn * 0.82),
      surfPos.clone(),
    ], false, 'centripetal');
    const arcDirect = addTube(flowsGroup, curveDirect, tubeR * 1.04, 0x22c55e, 0.48, 96, 'direct_mode_a');

    // 5b. Phase 2 ONLY: Lunar South Pole -> Earth Direct Cargo Return (GREY — symmetric -Z mirror of direct_mode_a)
    const curveCargoRet = new THREE.CatmullRomCurve3([
      surfPos.clone(),
      new THREE.Vector3(emApproachX,          emY2,        -zEmIn * 0.82),
      new THREE.Vector3(eml1X + gapEM * 0.34, emY1 * 0.85, -zEmIn),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.74, 0.0,    -zLeIn * 0.90),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.34, 0.0,    -zLeIn),
      new THREE.Vector3(leoDepPt.x,                0.0,    retNearEarthZ),
      earthEntryPt.clone(),
    ], false, 'centripetal');
    const arcCargoRet = addTube(flowsGroup, curveCargoRet, tubeR * 0.86, 0x94a3b8, 0.36, 112, 'cargo_return');

    // 6. Phase 2 temporary direct LEO -> Lunar South Pole Liquid Methane tanker (AMBER — outer +Z symmetric lane)
    const curveP2Ch4 = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.34, 0.0, zLeOut),
      new THREE.Vector3(leoDepPt.x + gapLE * 0.74, 0.0, zLeOut * 0.90),
      new THREE.Vector3(eml1X + gapEM * 0.34, emY1 * 0.85, zEmOut),
      new THREE.Vector3(emApproachX,          emY2,        zEmOut * 0.82),
      surfPos.clone(),
    ], false, 'centripetal');
    const arcP2Ch4 = addTube(flowsGroup, curveP2Ch4, tubeR * 0.98, 0xf59e0b, 0.42, 96, 'p2_ch4_direct');

    // 7. Phase 4 Mass-Driver Ballistic LOX Trajectory (South Pole -> EML1 — exact z = 0 center meridian spine!)
    const curveMD = new THREE.CatmullRomCurve3([
      surfPos.clone(),
      new THREE.Vector3(emApproachX,          emY2 * 0.90, 0.0),
      new THREE.Vector3(eml1X + gapEM * 0.34, emY1 * 0.88, 0.0),
      eml1Pt.clone(),
    ], false, 'centripetal');
    const mdMat = new THREE.LineBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.65 });
    const arcMD = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curveMD.getPoints(48)), mdMat);
    const mdHit = new THREE.Mesh(new THREE.TubeGeometry(curveMD, 36, 0.55, 6, false), hitMat);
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
    const baseY = isTrueScale ? -4.2 : -6.4;
    const wellScale = isTrueScale ? 6.2 : 4.2;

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

    const leoLabelY = leoNodePt.y + (isTrueScale ? 4.0 : 2.3);
    const labels = [
      { pos: new THREE.Vector3(leoNodePt.x - (isTrueScale ? 0 : 2.6), leoLabelY, leoNodePt.z), text: 'LEO Depot', sub: '~3,000 t V4 · 350–420 km · Click to inspect', color: '#38bdf8', clickView: 'leo', phaseMax: 1 },
      { pos: new THREE.Vector3(leoNodePt.x, leoLabelY, leoNodePt.z), text: 'Dual LEO Depots', sub: '2× 3,000 t V4 · 350–420 km · Click to inspect', color: '#38bdf8', clickView: 'leo', phaseMin: 2 },
      { pos: new THREE.Vector3(ftoNodePt.x, ftoNodePt.y + (isTrueScale ? 4.8 : 3.1), ftoNodePt.z), text: 'Temp. Final Tanking Orbit', sub: '~281 × 34,500 km · Phase 1 only', color: '#c084fc', phaseMax: 1 },
      { pos: new THREE.Vector3(eml1X, hRy + 1.4, 0), text: 'EML1 Spin-Settled Depot', sub: '~58,000 km lunar alt. · Click to inspect', color: '#38bdf8', clickView: 'eml1', phaseMin: 3 },
      { pos: new THREE.Vector3(mX, -mR - (isTrueScale ? 4.4 : 3.9), 0), text: 'Lunar South Pole', sub: 'Artemis landing site · No ISRU yet', color: '#22c55e', clickView: 'surface', phaseMax: 1 },
      { pos: new THREE.Vector3(mX, -mR - (isTrueScale ? 4.4 : 3.9), 0), text: 'Lunar South Pole Depot', sub: '~89°S sunlit rim · Click to inspect', color: '#10b981', clickView: 'surface', phaseMin: 2 },
      { pos: new THREE.Vector3(marsTipPt.x, marsTipPt.y + (isTrueScale ? 3.2 : 1.8), marsTipPt.z), text: 'To Mars (Direct from LEO) ↗', sub: '~853–941 t V4 prop · Earth Oberth burn', color: '#ef4444' },
    ];

    geomState = {
      eX, mX, eR, mR, eml1X, leoR, isTrueScale,
      leoRingGroup, leoRingB, p1FtoGroup, ftoLineMat, ftoPinGroup, haloGroup, haloLineMat, flowsGroup, gravityGroup, gravityMat,
      arcEarthTankerUp, arcEarthCargoUp, arcEarthTankerRet, arcEarthLeoTrue, arcEarthLeoTrueMat,
      arcP1LeoFto, arcP1FtoPole, arcP1PoleEarthRet,
      arcCh4Direct, arcAeroRet, arcMarsDep,
      arcCargoLeoEml1, arcCargoEml1Pole, arcCargoPoleEml1Ret, arcCargoEml1Earth,
      arcLoxUp, arcCh4Dn, arcDirect, arcCargoRet, arcP2Ch4, arcMD, mdMat,
      curveEarthTankerUp, curveEarthCargoUp, curveEarthTankerRet,
      curveP1LeoFto, curveP1FtoPole, curveP1PoleEarthRet,
      curveCh4Direct, curveAeroRet, curveMarsDep,
      curveCargoLeoEml1, curveCargoEml1Pole, curveCargoPoleEml1Ret, curveCargoEml1Earth,
      curveLoxUp, curveCh4Dn, curveDirect, curveCargoRet, curveP2Ch4, curveMD,
      labels,
    };
  }

  function setHoveredRoute(key) {
    if (hoveredRouteKey === key) return;
    hoveredRouteKey = key;
    for (const [k, mat] of routeVisualMats.entries()) {
      const isHit = k === key;
      mat.uniforms.uBaseAlpha.value = isHit ? Math.min(0.92, mat.userData.defaultAlpha + 0.42) : mat.userData.defaultAlpha;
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
        // Throttle methane plume back slightly during Earth aerocapture plasma skip-pass & near dock endpoints
        const plInt = Math.min(1.0, sc) * (1.0 - plasmaSq * 0.85);
        const lenBoost = geomState.isTrueScale ? 1.85 : 1.0;
        const widBoost = geomState.isTrueScale ? 1.65 : 1.0;
        const flick = 0.94 + 0.06 * Math.sin(t * 39.0 + pl.seed * 4.3);
        pl.group.scale.set(widBoost, pl.baseLength * lenBoost * flick, widBoost);
        pl.outerMat.uniforms.uTime.value = t;
        pl.outerMat.uniforms.uIntensity.value = plInt;
        pl.innerMat.uniforms.uTime.value = t;
        pl.innerMat.uniforms.uIntensity.value = plInt;
        pl.sprite.material.opacity = 0.96 * plInt * flick;
        pl.sprite.scale.setScalar(pl.baseSpriteScale * (geomState.isTrueScale ? 1.95 : 1.0) * flick);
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
    resetRouteClock: () => { routeClock = 0; },
    getLabels: () => geomState.labels || [],
    syncVisibility: (st) => {
      const p = st.phase;
      const showFlows = st.showFlows;
      const isTrue = !!geomState.isTrueScale;
      leoMarkerB.visible = p >= 2;
      eml1Marker.visible = p >= 3;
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

      // Phase 3 & 4: mature EML1-staged cargo & propellant network (always uses aerocapture return)
      // In Phase 4, the Electromagnetic Mass Driver completely retires chemical LOX export ascents (arcLoxUp)!
      geomState.arcCh4Direct.visible = p >= 3;
      geomState.arcAeroRet.visible = p >= 3;
      geomState.arcCargoLeoEml1.visible = p >= 3;
      geomState.arcCargoEml1Pole.visible = p >= 3;
      geomState.arcCargoPoleEml1Ret.visible = p >= 3;
      geomState.arcCargoEml1Earth.visible = p >= 3;
      geomState.arcLoxUp.visible = p === 3;
      geomState.arcCh4Dn.visible = p >= 3;
      geomState.arcMD.visible = p >= 4;
      geomState.arcMarsDep.visible = true;

      // Configure exact per-phase flight rates & steady curve-opacity hierarchy!
      const cfg = (key, active) => {
        const pool = routePools[key];
        const cad = getRouteCadence(key, p);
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
      cfg('cargo_leo_eml1',       p >= 3);
      cfg('cargo_eml1_pole',      p >= 3);
      cfg('cargo_pole_eml1_ret',  p >= 3);
      cfg('cargo_eml1_earth_ret', p >= 3);
      cfg('lox_up',               p === 3);
      cfg('ch4_down',             p >= 3);
      cfg('mars_direct',          true);

      // Subtle steady line-opacity hierarchy reflecting per-phase traffic (zero moving curve pulses)
      const tkRate = routePools.earth_tanker_up.rate || 6.9;
      setFlowAlpha('earth_tanker_up',  0.40 + Math.min(0.18, tkRate * 0.013));
      setFlowAlpha('earth_tanker_ret', 0.28 + Math.min(0.12, tkRate * 0.009));
      setFlowAlpha('earth_cargo_up',   0.48);
      setFlowAlpha('p1_leo_fto',       0.52);
      setFlowAlpha('p2_ch4_direct',    0.40);
      setFlowAlpha('ch4_direct',       p >= 4 ? 0.38 : 0.46);
      setFlowAlpha('aero_return',      p >= 4 ? 0.28 : 0.34);
      setFlowAlpha('lox_up',           0.52);
      setFlowAlpha('ch4_down',         p >= 4 ? 0.36 : 0.46);
      setFlowAlpha('mars_direct',      0.52);

      mdStream.forEach((m) => (m.visible = showFlows && p >= 4));
    },
    update: (dt, t, st) => {
      routeClock += dt;
      earthMesh.rotation.y += dt * 0.065;
      earthClouds.rotation.y += dt * 0.082;
      earthMat.uniforms.uCloudOffset.value = wrap01((earthClouds.rotation.y - earthMesh.rotation.y) / (Math.PI * 2));

      // Gentle station shimmer on the LEO & Temp. Orbit markers + continuous spin on EML1 node
      leoRingHalo.rotation.z -= dt * 0.45;
      ftoRingHalo.rotation.x += dt * 0.42;
      eml1Marker.rotation.z += dt * 0.7;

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
      updatePool(routePools.lox_up,               geomState.curveLoxUp,            routeClock, t);
      updatePool(routePools.ch4_down,             geomState.curveCh4Dn,            routeClock, t);
      updatePool(routePools.mars_direct,          geomState.curveMarsDep,          routeClock, t);

      if (st.phase >= 4 && st.showFlows) {
        mdStream.forEach((m) => {
          const u = wrap01(m.userData.off + routeClock * 0.72);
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
  createStarfield(mats.glowSun);

  const stages = {
    cislunar: buildCislunarStage(tex, mats),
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
    cislunar:  { pos: [0, 26, 68],     target: [0, 0, 0],        minD: 10, maxD: 240 },
    truescale: { pos: [0, 52, 168],    target: [0, 0, 0],        minD: 5,  maxD: 420 },
    leo:       { pos: [19, 11.8, 39],  target: [4.2, 0.8, -0.4], minD: 5,  maxD: 95  },
    eml1:      { pos: [0, 11.5, 48],   target: [0.5, 0, 0.5],    minD: 6,  maxD: 130 },
    surface:   { pos: [19, 25, 53],    target: [0.5, 3.8, -1.5], minD: 8,  maxD: 140 },
  };

  const inspectorEl = document.getElementById('inspector');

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
  controls.addEventListener('start', () => { camAnim = null; });

  function setCamera(presetKey, instant = false) {
    const pr = CAMERA_PRESETS[presetKey];
    controls.minDistance = pr.minD;
    controls.maxDistance = pr.maxD;
    const reserve = getInspectorReservePx();
    const availW = Math.max(360, window.innerWidth - reserve);
    const effAspect = availW / Math.max(320, window.innerHeight);
    const zoomOut = Math.max(1.0, Math.min(1.85, 1.48 / effAspect));
    const toTarget = new THREE.Vector3(...pr.target);
    const baseOffset = new THREE.Vector3(...pr.pos).sub(toTarget).multiplyScalar(zoomOut);
    const toPos = toTarget.clone().add(baseOffset);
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

  function switchView(viewId) {
    if (!isViewAvailable(viewId)) return;
    const def = VIEWS[viewId];
    if (!def) return;
    const prevStage = state.activeStage;
    const prevTrue = state.view === 'truescale';
    const nextTrue = viewId === 'truescale';
    state.view = viewId;

    const applyStage = () => {
      Object.entries(stages).forEach(([k, g]) => (g.visible = k === def.stage));
      state.activeStage = def.stage;
      if (def.stage === 'cislunar' && prevTrue !== nextTrue) {
        stages.cislunar.userData.rebuildGeometry(nextTrue);
      }
      if (def.stage === 'surface') {
        // Low-angle grazing sunlight (~11° elevation) authentic to the Lunar South Pole!
        sunLight.position.set(78, 15, 28);
        sunLight.intensity = 3.6;
        earthFillLight.intensity = 0.2;
      } else {
        sunLight.position.copy(sunDir).multiplyScalar(140);
        sunLight.intensity = 3.0;
        earthFillLight.intensity = 0.48;
      }
      hideRouteTooltip();
      syncAll();
      setCamera(viewId, prevStage !== def.stage || prevTrue !== nextTrue);
    };

    if (prevStage !== def.stage || prevTrue !== nextTrue) {
      veil.classList.add('active');
      setTimeout(() => {
        applyStage();
        rebuildLabelDOM();
        setTimeout(() => veil.classList.remove('active'), 40);
      }, 180);
    } else {
      applyStage();
      rebuildLabelDOM();
    }
    updateHUD();
  }

  function syncAll() {
    stages.cislunar.userData.syncVisibility(state);
    stages.leo.userData.setCutaway(state.cutaway);
    stages.leo.userData.setPhase(state.phase);
    stages.eml1.userData.setCutaway(state.cutaway);
    stages.eml1.userData.setPhase(state.phase);
    stages.surface.userData.setCutaway(state.cutaway);
    stages.surface.userData.setPhase(state.phase);
  }

  // Projected 3D Callout Labels
  let activeLabelItems = [];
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
        el.addEventListener('click', () => switchView(item.clickView));
      } else {
        el.style.pointerEvents = 'none';
      }
      labelsLayer.appendChild(el);
      activeLabelItems.push({ item, el });
    });
  }

  const projVec = new THREE.Vector3();
  function updateLabels() {
    if (!state.showLabels) {
      labelsLayer.style.display = 'none';
      return;
    }
    labelsLayer.style.display = 'block';
    const w = window.innerWidth;
    const h = window.innerHeight;
    const reserveRight = getInspectorReservePx();
    const minX = 12;
    const maxX = Math.max(220, w - reserveRight - 10);
    const minY = 92;
    const maxY = h - 72;

    const placed = [];
    for (const { item, el } of activeLabelItems) {
      const visible =
        (!item.phaseMin || state.phase >= item.phaseMin) &&
        (!item.phaseMax || state.phase <= item.phaseMax) &&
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
      const lw = el.offsetWidth || 130;
      const lh = el.offsetHeight || 34;
      let sx = (projVec.x * 0.5 + 0.5) * w;
      let sy = (-projVec.y * 0.5 + 0.5) * h;
      if (sx < -60 || sx > w + 60 || sy < 20 || sy > h + 20) {
        el.style.display = 'none';
        continue;
      }
      sx = Math.max(minX + lw * 0.5, Math.min(maxX - lw * 0.5, sx));
      sy = Math.max(minY + lh, Math.min(maxY, sy));

      for (let iter = 0; iter < 5; iter++) {
        let collided = false;
        for (const p of placed) {
          if (Math.abs(sx - p.sx) < (lw + p.lw) * 0.5 + 6 && Math.abs(sy - p.sy) < Math.max(lh, p.lh) + 6) {
            sy = p.sy - lh - 8;
            if (sy < minY + lh) sy = p.sy + p.lh + 8;
            collided = true;
          }
        }
        if (!collided) break;
      }
      sy = Math.max(minY + lh, Math.min(maxY, sy));
      placed.push({ sx, sy, lw, lh });
      el.style.left = `${sx}px`;
      el.style.top = `${sy}px`;
    }
  }

  // HUD Updates & Bindings
  function updateHUD() {
    const v = getViewForPhase(state.view, state.phase) || VIEWS[state.view];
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

    const eml1Avail = state.phase >= 3;
    document.querySelectorAll('.dock-btn').forEach((b) => {
      const vid = b.dataset.view;
      b.classList.toggle('active', vid === state.view);
      if (vid === 'eml1') {
        b.disabled = !eml1Avail;
        b.classList.toggle('disabled', !eml1Avail);
        b.setAttribute('aria-disabled', String(!eml1Avail));
        b.innerHTML = eml1Avail
          ? '<kbd>3</kbd>EML1 Spin Hub'
          : '<kbd>3</kbd>EML1 Spin Hub <span class="dock-lock">P3+</span>';
        b.title = eml1Avail
          ? 'Inspect paired spin-settled EML1 depot (Key: 3)'
          : 'EML1 depot does not exist yet — available in Phases 3 and 4';
      } else if (vid === 'leo') {
        b.innerHTML = `<kbd>2</kbd>${state.phase === 1 ? 'LEO Depot' : 'LEO Dual Depots'}`;
      } else if (vid === 'surface') {
        b.innerHTML = `<kbd>4</kbd>${state.phase === 1 ? 'South Pole Site' : 'South Pole Base'}`;
      }
    });
    document.querySelectorAll('.phase-btn').forEach((b) => b.classList.toggle('active', Number(b.dataset.phase) === state.phase));

    const ph = PHASES[state.phase];
    document.getElementById('phase-title').textContent = ph.title;
    document.getElementById('phase-summary').textContent = ph.summary;
    document.getElementById('phase-metrics').innerHTML = ph.metrics
      .map((m) => `<div class="pm-box"><div class="pm-k">${m.label}</div><div class="pm-v">${m.value}</div></div>`)
      .join('');
    document.getElementById('phase-eff-val').textContent = `${ph.launchesPer100t} launches`;
    const deltaEl = document.getElementById('phase-eff-delta');
    deltaEl.textContent = ph.launchesDelta;
    deltaEl.classList.toggle('is-base', state.phase === 1);

    const cutBtn = document.getElementById('tog-cutaway');
    const noSurfTanks = state.view === 'surface' && state.phase === 1;
    cutBtn.disabled = noSurfTanks;
    cutBtn.classList.toggle('disabled', noSurfTanks);
    cutBtn.classList.toggle('active', state.cutaway && !noSurfTanks);
    cutBtn.title = noSurfTanks ? 'Surface depot tanks activate in Phase 2' : 'Shortcut: C';
    document.getElementById('tog-flows').classList.toggle('active', state.showFlows);
    document.getElementById('tog-labels').classList.toggle('active', state.showLabels);
    document.getElementById('tog-raan').classList.toggle('active', state.showDualRaan);
    document.getElementById('tog-gravity').classList.toggle('active', state.showGravity);
    document.getElementById('tog-bloom').classList.toggle('active', state.useBloom && !!composer);
    document.getElementById('btn-play').textContent = state.playing ? '❚❚ Pause' : '▶ Play';
  }

  document.querySelectorAll('.dock-btn').forEach((btn) =>
    btn.addEventListener('click', () => switchView(btn.dataset.view))
  );
  document.querySelectorAll('.phase-btn').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.phase = Number(btn.dataset.phase);
      stages.cislunar.userData.resetRouteClock();
      hideRouteTooltip();
      // If user drops to Phase 1 or 2 while viewing EML1 (not yet built), return cleanly to Cislunar Overview
      if (!isViewAvailable(state.view, state.phase)) {
        switchView('cislunar');
        return;
      }
      syncAll();
      updateHUD();
    })
  );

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
    inspectorEl.classList.toggle('collapsed');
    applyCameraViewOffset();
    setCamera(state.view, false);
  });

  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    const k = e.key.toLowerCase();
    if (k === '1') switchView('cislunar');
    else if (k === '2') switchView('leo');
    else if (k === '3') switchView('eml1');
    else if (k === '4') switchView('surface');
    else if (k === '5') switchView('truescale');
    else if (k === 'c') {
      if (state.view === 'surface' && state.phase === 1) return;
      state.cutaway = !state.cutaway;
      syncAll();
      updateHUD();
    }
    else if (k === 'g') { state.showGravity = !state.showGravity; syncAll(); updateHUD(); }
    else if (k === 'b') { state.useBloom = !state.useBloom; updateHUD(); }
    else if (k === 'l') { state.showLabels = !state.showLabels; updateHUD(); }
    else if (k === 'h') { inspectorEl.classList.toggle('collapsed'); applyCameraViewOffset(); setCamera(state.view, false); }
    else if (k === ' ') { e.preventDefault(); state.playing = !state.playing; updateHUD(); }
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
  function showRouteTooltip(key, clientX, clientY) {
    const info = ROUTE_INFO[key];
    if (!info) { hideRouteTooltip(); return; }
    const cacheKey = `${key}:p${state.phase}`;
    if (activeTooltipKey !== cacheKey) {
      activeTooltipKey = cacheKey;
      const cad = getRouteCadence(key, state.phase);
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
    if (y + th > window.innerHeight - 68) y = Math.max(68, clientY - th - 16);
    routeTooltip.style.left = `${x}px`;
    routeTooltip.style.top = `${y}px`;
  }

  function hideRouteTooltip() {
    activeTooltipKey = null;
    routeTooltip.classList.remove('visible');
    routeTooltip.setAttribute('aria-hidden', 'true');
    stages.cislunar.userData.setHoveredRoute(null);
  }

  // 3D Click picking + Route / Spacecraft hover tooltips on Cislunar overview
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downXY = [0, 0];
  let isDragging = false;

  canvas.addEventListener('pointerdown', (e) => {
    downXY = [e.clientX, e.clientY];
    isDragging = true;
    hideRouteTooltip();
  });
  canvas.addEventListener('pointerleave', () => {
    isDragging = false;
    hideRouteTooltip();
  });
  canvas.addEventListener('pointermove', (e) => {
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
      hideRouteTooltip();
      return;
    }

    // Check moving spacecraft first, then invisible wide trajectory hit-tubes
    const shipHits = raycaster.intersectObjects(stages.cislunar.userData.fleetShips, true)
      .filter((h) => h.object.userData.routeKey && isEffectivelyVisible(h.object));
    if (shipHits.length > 0) {
      const rk = shipHits[0].object.userData.routeKey;
      canvas.style.cursor = 'help';
      stages.cislunar.userData.setHoveredRoute(rk);
      showRouteTooltip(rk, e.clientX, e.clientY);
      return;
    }

    const routeHits = raycaster.intersectObjects(stages.cislunar.userData.getHoverTargets(), false)
      .filter((h) => h.object.userData.routeKey && isEffectivelyVisible(h.object));
    if (routeHits.length > 0) {
      const rk = routeHits[0].object.userData.routeKey;
      canvas.style.cursor = 'help';
      stages.cislunar.userData.setHoveredRoute(rk);
      showRouteTooltip(rk, e.clientX, e.clientY);
      return;
    }

    canvas.style.cursor = 'grab';
    hideRouteTooltip();
  });
  canvas.addEventListener('pointerup', (e) => {
    isDragging = false;
    if (state.activeStage !== 'cislunar') return;
    if (Math.hypot(e.clientX - downXY[0], e.clientY - downXY[1]) > 5) return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(stages.cislunar.userData.clickTargets, false)
      .filter((h) => isEffectivelyVisible(h.object));
    if (hits.length > 0 && hits[0].object.userData.clickView) {
      hideRouteTooltip();
      switchView(hits[0].object.userData.clickView);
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
    applyCameraViewOffset();
  });

  // Start rendering
  syncAll();
  updateHUD();
  rebuildLabelDOM();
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
    else if (state.activeStage === 'leo') stages.leo.userData.update(dt, simTime);
    else if (state.activeStage === 'eml1') stages.eml1.userData.update(dt, simTime);
    else if (state.activeStage === 'surface') stages.surface.userData.update(dt, simTime);

    if (state.useBloom && composer) {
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
  const loader = document.getElementById('loader');
  if (loader && !loader.classList.contains('done')) {
    const sub = loader.querySelector('.loader-sub');
    if (sub) {
      sub.style.color = '#fca5a5';
      sub.textContent = `Startup error: ${err?.message || err} — try a hard reload (Ctrl+Shift+R).`;
    }
  }
});
