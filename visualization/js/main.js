import * as THREE from '../vendor/three.module.min.js';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { PHASES, VIEWS } from './data.js';
import {
  createEarthTextures,
  createMoonTextures,
  createStainlessTextures,
  createSolarPanelTexture,
  createRadiatorTexture,
  createWhippleTexture,
  createLandingPadTexture,
  createRegolithTexture,
  createMLITexture,
} from './textures.js';
import {
  createEarthMaterial,
  createAtmosphereMaterial,
  createRadiationBeltMaterial,
  createFlowArcMaterial,
} from './shaders.js';
import {
  createMaterialLibrary,
  createStarshipVehicle,
  createHeroLEOStage,
  createHeroEML1Stage,
  createHeroSurfaceStage,
} from './models.js';

// =========================================================================
// INITIALIZATION & RENDERER
// =========================================================================
const canvas = document.getElementById('scene-canvas');
const labelsLayer = document.getElementById('labels-layer');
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
camera.position.set(0, 26, 62);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.rotateSpeed = 0.65;
controls.zoomSpeed = 0.9;
controls.minDistance = 4;
controls.maxDistance = 320;

// Procedural metallic reflection environment (gives brushed 304L Starship steel crisp specular glint!)
function buildSpaceEnvMap() {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x060b14);
  // Bright solar highlight panel
  const sunPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(32, 32),
    new THREE.MeshBasicMaterial({ color: 0xfff8e7, side: THREE.DoubleSide })
  );
  sunPanel.position.set(50, 35, 38);
  sunPanel.lookAt(0, 0, 0);
  envScene.add(sunPanel);
  // Subtle cool Earthshine bounce from below
  const earthBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(75, 75),
    new THREE.MeshBasicMaterial({ color: 0x1d4e89, side: THREE.DoubleSide })
  );
  earthBounce.position.set(0, -42, 0);
  earthBounce.rotation.x = -Math.PI / 2;
  envScene.add(earthBounce);
  // Soft cool rim panel
  const rimPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 24),
    new THREE.MeshBasicMaterial({ color: 0x334e70, side: THREE.DoubleSide })
  );
  rimPanel.position.set(-48, 12, -32);
  rimPanel.lookAt(0, 0, 0);
  envScene.add(rimPanel);
  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}
scene.environment = buildSpaceEnvMap();

// Lighting
const sunDir = new THREE.Vector3(0.68, 0.42, 0.60).normalize();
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
// TEXTURES & MATERIALS
// =========================================================================
const tex = {
  earth: createEarthTextures(),
  moon: createMoonTextures(),
  steel: createStainlessTextures(),
  solar: createSolarPanelTexture(),
  radiator: createRadiatorTexture(),
  whipple: createWhippleTexture(),
  landingPad: createLandingPadTexture(),
  regolith: createRegolithTexture(),
  mliGold: createMLITexture('#cfa044'),
  mliSilver: createMLITexture('#cfd8e3'),
};
const mats = createMaterialLibrary(tex);

// =========================================================================
// DEEP-SPACE SPECTRAL STARFIELD + DISTANT SUN CORONA
// =========================================================================
function createStarfield() {
  const count = 4200;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color(0xcad8ff), // B/A blue-white
    new THREE.Color(0xf8f9ff), // F white
    new THREE.Color(0xfff4e0), // G warm white
    new THREE.Color(0xffd7a8), // K pale amber
    new THREE.Color(0x9bb8ff), // O blue
  ];
  for (let i = 0; i < count; i++) {
    const r = 650 + Math.random() * 600;
    const isBand = i < count * 0.35;
    let theta = Math.random() * Math.PI * 2;
    let phi;
    if (isBand) {
      // Subtle galactic Milky Way tilt
      const spread = (Math.random() - 0.5) * 0.34 + (Math.random() - 0.5) * 0.22;
      phi = Math.PI * 0.5 + spread;
    } else {
      phi = Math.acos(2 * Math.random() - 1);
    }
    let x = r * Math.sin(phi) * Math.cos(theta);
    let y = r * Math.cos(phi);
    let z = r * Math.sin(phi) * Math.sin(theta);
    // Tilt galactic plane 28 deg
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
    const bright = isBand ? 0.32 + Math.random() * 0.48 : 0.45 + Math.random() * 0.55;
    colors[i * 3] = c.r * bright;
    colors[i * 3 + 1] = c.g * bright;
    colors[i * 3 + 2] = c.b * bright;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 1.55,
    vertexColors: true,
    transparent: true,
    opacity: 0.92,
    sizeAttenuation: true,
    depthWrite: false,
  });
  const pts = new THREE.Points(geo, mat);
  scene.add(pts);

  // Subtle sun corona in background along sunDir
  const sunSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: mats.glowSun,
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
createStarfield();

// =========================================================================
// STAGE 0: CISLUNAR ORBITAL OVERVIEW (supports Schematic & True Distance!)
// =========================================================================
function buildCislunarStage() {
  const stage = new THREE.Group();
  const flowMats = [];
  const clickTargets = [];

  // Layout parameters rebuilt cleanly when toggling Schematic vs True Distance
  const dynamicGroup = new THREE.Group();
  stage.add(dynamicGroup);

  // Persistent meshes (resized/repositioned per scale)
  const earthGroup = new THREE.Group();
  const earthMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1, 72, 48),
    createEarthMaterial(tex.earth.dayTex, tex.earth.nightTex, tex.earth.roughTex, sunDir)
  );
  earthMesh.userData.clickView = 'leo';
  const earthClouds = new THREE.Mesh(
    new THREE.SphereGeometry(1.012, 56, 36),
    new THREE.MeshStandardMaterial({
      map: tex.earth.cloudTex,
      transparent: true,
      opacity: 0.65,
      roughness: 0.92,
      depthWrite: false,
    })
  );
  const earthAtmo = new THREE.Mesh(
    new THREE.SphereGeometry(1.075, 48, 32),
    createAtmosphereMaterial(sunDir, new THREE.Color(0x3b8bff), 1.2)
  );
  earthGroup.add(earthMesh, earthClouds, earthAtmo);
  earthGroup.rotation.z = THREE.MathUtils.degToRad(23.4 * 0.35);
  stage.add(earthGroup);
  clickTargets.push(earthMesh);

  const moonGroup = new THREE.Group();
  const moonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1, 56, 40),
    new THREE.MeshStandardMaterial({
      map: tex.moon.diffTex,
      bumpMap: tex.moon.bumpTex,
      bumpScale: 0.04,
      emissiveMap: tex.moon.diffTex,
      emissive: new THREE.Color(0x3a4250),
      emissiveIntensity: 0.28,
      roughness: 0.92,
      metalness: 0.0,
    })
  );
  moonMesh.rotation.y = -Math.PI * 0.55; // nearside maria facing Earth!
  moonMesh.userData.clickView = 'surface';
  moonGroup.add(moonMesh);
  stage.add(moonGroup);
  clickTargets.push(moonMesh);

  // Miniature clickable 3D depot markers
  const leoPivot = new THREE.Group();
  const leoMarkerA = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.72, 6, 12), mats.loxBand);
  leoMarkerA.rotation.z = Math.PI / 2;
  leoMarkerA.userData.clickView = 'leo';
  const leoMarkerB = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.72, 6, 12), mats.ch4Band);
  leoMarkerB.rotation.z = Math.PI / 2;
  leoMarkerB.userData.clickView = 'leo';
  leoPivot.add(leoMarkerA, leoMarkerB);
  stage.add(leoPivot);
  clickTargets.push(leoMarkerA, leoMarkerB);

  // Miniature spinning EML1 paired depot marker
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

  // Miniature lunar surface base beacon ring on Moon
  const surfBeacon = new THREE.Mesh(
    new THREE.TorusGeometry(0.26, 0.045, 8, 20),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  surfBeacon.userData.clickView = 'surface';
  stage.add(surfBeacon);
  clickTargets.push(surfBeacon);

  // Moving 3D fleet vehicles along curves
  const shipLeoEml1 = createStarshipVehicle(mats, { role: 'aerocapture', scale: 0.14 });
  const shipAeroRet = createStarshipVehicle(mats, { role: 'aerocapture', scale: 0.14 });
  const shipLunarUp = createStarshipVehicle(mats, { role: 'lunar_shuttle', scale: 0.13 });
  const shipLunarDn = createStarshipVehicle(mats, { role: 'lunar_shuttle', scale: 0.13 });
  const shipDirect = createStarshipVehicle(mats, { role: 'crew', scale: 0.14 });
  const shipMars = createStarshipVehicle(mats, { role: 'crew', scale: 0.15 });
  const shipDeep = createStarshipVehicle(mats, { role: 'crew', scale: 0.13 });
  const shipP2Ch4 = createStarshipVehicle(mats, { role: 'tanker', scale: 0.13 });
  stage.add(shipLeoEml1, shipAeroRet, shipLunarUp, shipLunarDn, shipDirect, shipMars, shipDeep, shipP2Ch4);

  // Phase 4 mass-driver stream canisters
  const mdStream = [];
  for (let i = 0; i < 10; i++) {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xbae6fd })
    );
    m.userData.off = i / 10;
    stage.add(m);
    mdStream.push(m);
  }

  // Subtle EML1 reference reticle sprite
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

  // State refs populated by rebuildGeometry(trueScale)
  let geomState = {};
  let radBeltMats = [];

  function addTube(parent, curve, radius, colorHex, speed = 0.25, repeats = 3.0, baseAlpha = 0.24, segs = 96) {
    const mat = createFlowArcMaterial(colorHex, speed, repeats, baseAlpha);
    flowMats.push(mat);
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, segs, radius, 8, false), mat);
    parent.add(mesh);
    return mesh;
  }

  function rebuildGeometry(isTrueScale) {
    // Clear previous dynamic curves/rings/belts
    while (dynamicGroup.children.length > 0) {
      const ch = dynamicGroup.children.pop();
      ch.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material && o.material.dispose) o.material.dispose();
      });
    }
    flowMats.length = 0;
    radBeltMats.length = 0;

    // Exact 84.9% EML1 fraction (326,400 / 384,400 km)
    const eX = isTrueScale ? -60.0 : -24.0;
    const mX = isTrueScale ? 60.4 : 24.0;
    const eR = isTrueScale ? 2.0 : 5.4;
    const mR = isTrueScale ? 0.545 : 1.9;
    const span = mX - eX;
    const eml1X = eX + span * 0.849;
    const leoR = isTrueScale ? eR * 1.18 : eR * 1.24;
    const tubeR = isTrueScale ? 0.085 : 0.095;

    earthGroup.position.set(eX, 0, 0);
    earthGroup.scale.setScalar(eR);
    moonGroup.position.set(mX, 0, 0);
    moonGroup.scale.setScalar(mR);

    leoPivot.position.set(eX, 0, 0);
    leoMarkerA.position.set(leoR, 0, 0);
    leoMarkerB.position.set(leoR * Math.cos(0.45), 0, leoR * Math.sin(0.45));
    const mScale = isTrueScale ? 1.15 : 1.0;
    leoMarkerA.scale.setScalar(mScale);
    leoMarkerB.scale.setScalar(mScale);

    eml1Marker.position.set(eml1X, 0, 0);
    eml1Marker.scale.setScalar(isTrueScale ? 1.35 : 1.05);
    eml1Glow.position.set(eml1X, 0, 0);

    const surfPos = new THREE.Vector3(mX - mR * 0.92, -mR * 0.42, 0.15);
    surfBeacon.position.copy(surfPos);
    surfBeacon.lookAt(eX, 0, 0);
    surfBeacon.scale.setScalar(isTrueScale ? 1.1 : 1.0);

    // Subtle Earth-Moon barycenter axis hairline
    const axisPts = [new THREE.Vector3(eX, 0, 0), new THREE.Vector3(mX, 0, 0)];
    const axisLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(axisPts),
      new THREE.LineBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.35 })
    );
    dynamicGroup.add(axisLine);

    // Earth-Moon orbital plane grid hint (subtle concentric rings around Earth)
    const moonOrbCurve = new THREE.EllipseCurve(eX, 0, span, span, -0.45, 0.45, false, 0);
    const moonOrbPts = moonOrbCurve.getPoints(64).map((p) => new THREE.Vector3(p.x, 0, p.y));
    dynamicGroup.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(moonOrbPts),
        new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.25 })
      )
    );

    // LEO circular orbit ring (28.5 deg inclination, precessing under J2 when FTO ghost shown!)
    const leoRingGroup = new THREE.Group();
    leoRingGroup.position.set(eX, 0, 0);
    const ringPts = [];
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      ringPts.push(new THREE.Vector3(Math.cos(a) * leoR, 0, Math.sin(a) * leoR));
    }
    const leoRingA = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(ringPts),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78 })
    );
    leoRingA.rotation.x = THREE.MathUtils.degToRad(28.5);
    leoRingGroup.add(leoRingA);

    // Optional Dual-RAAN second orbital plane ring (shifted 65 deg in RAAN)
    const leoRingB = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(ringPts),
      new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.72 })
    );
    leoRingB.rotation.order = 'YXZ';
    leoRingB.rotation.y = THREE.MathUtils.degToRad(68);
    leoRingB.rotation.x = THREE.MathUtils.degToRad(28.5);
    leoRingGroup.add(leoRingB);
    dynamicGroup.add(leoRingGroup);

    // EML1 3D Halo orbit loop
    const haloGroup = new THREE.Group();
    const hPts = [];
    const hRx = isTrueScale ? 1.8 : 1.5;
    const hRy = isTrueScale ? 3.8 : 2.9;
    const hRz = isTrueScale ? 4.4 : 3.4;
    for (let i = 0; i <= 80; i++) {
      const a = (i / 80) * Math.PI * 2;
      hPts.push(new THREE.Vector3(eml1X + Math.cos(a) * hRx * 0.5, Math.sin(a) * hRy, Math.cos(a) * hRz));
    }
    const haloLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(hPts),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.48 })
    );
    haloGroup.add(haloLine);
    dynamicGroup.add(haloGroup);

    // ---- FLOW ARCS GROUP ----
    const flowsGroup = new THREE.Group();
    dynamicGroup.add(flowsGroup);

    const leoDepPt = new THREE.Vector3(eX + leoR * 0.9, leoR * 0.32, leoR * 0.28);
    const eml1Pt = new THREE.Vector3(eml1X, 0, 0);

    // 1. LEO Depot B -> EML1 LCH4 (Direct 4-5d, 3.80 km/s)
    const curveCh4Direct = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(eX + span * 0.34, span * 0.11, span * 0.14),
      new THREE.Vector3(eX + span * 0.64, span * 0.07, span * 0.09),
      eml1Pt.clone(),
    ]);
    const arcCh4Direct = addTube(flowsGroup, curveCh4Direct, tubeR * 1.05, 0xf59e0b, 0.24, 3.0, 0.3);

    // 1b. LEO Depot B -> EML1 LCH4 (Low-Energy BLT 90-110d, 3.45 km/s)
    const curveCh4BLT = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(eX + span * 0.18, span * 0.24, span * 0.38),
      new THREE.Vector3(eX + span * 0.62, span * 0.3, span * 0.44),
      new THREE.Vector3(eX + span * 0.94, span * 0.12, span * 0.22),
      eml1Pt.clone(),
    ]);
    const arcCh4BLT = addTube(flowsGroup, curveCh4BLT, tubeR * 1.05, 0xfbbf24, 0.14, 4.0, 0.28, 128);

    // 2. EML1 -> Earth Skip-Pass Aerocapture return (grazes Earth's upper atmosphere at perigee!)
    const aeroPerigee = new THREE.Vector3(eX - eR * 1.05, -eR * 0.18, -eR * 0.12);
    const curveAeroRet = new THREE.CatmullRomCurve3([
      eml1Pt.clone(),
      new THREE.Vector3(eX + span * 0.46, -span * 0.08, -span * 0.17),
      new THREE.Vector3(eX + span * 0.08, -eR * 0.65, -eR * 1.35),
      aeroPerigee.clone(),
      new THREE.Vector3(eX + eR * 0.45, eR * 0.18, leoR * 1.02),
      leoDepPt.clone(),
    ]);
    const arcAeroRet = addTube(flowsGroup, curveAeroRet, tubeR * 0.85, 0xfb923c, 0.22, 2.0, 0.22, 128);

    // 3. Surface -> EML1 LOX Export Shuttle (Cyan UP!)
    const curveLoxUp = new THREE.CatmullRomCurve3([
      surfPos.clone(),
      new THREE.Vector3(eml1X + (mX - eml1X) * 0.52, span * 0.06, -span * 0.05),
      eml1Pt.clone(),
    ]);
    const arcLoxUp = addTube(flowsGroup, curveLoxUp, tubeR * 1.25, 0x38bdf8, 0.42, 2.0, 0.38, 64);

    // 4. EML1 -> Surface LCH4 Replenishment (Amber DOWN, -45% launches!)
    const curveCh4Dn = new THREE.CatmullRomCurve3([
      eml1Pt.clone(),
      new THREE.Vector3(eml1X + (mX - eml1X) * 0.48, -span * 0.07, span * 0.055),
      surfPos.clone(),
    ]);
    const arcCh4Dn = addTube(flowsGroup, curveCh4Dn, tubeR * 1.1, 0xf59e0b, 0.38, 2.0, 0.34, 64);

    // 5. Mode A: Direct LEO -> Lunar Surface Heavy Cargo (6.00 km/s)
    const curveDirect = new THREE.CatmullRomCurve3([
      new THREE.Vector3(eX + leoR * 0.8, -leoR * 0.4, -leoR * 0.4),
      new THREE.Vector3(eX + span * 0.42, -span * 0.14, -span * 0.22),
      new THREE.Vector3(eX + span * 0.82, -span * 0.1, -span * 0.14),
      surfPos.clone(),
    ]);
    const arcDirect = addTube(flowsGroup, curveDirect, tubeR * 0.9, 0x7dd3fc, 0.2, 3.0, 0.22);

    // 6. Phase 2 temporary direct LEO -> Surface LCH4 tanker (9.1 t/t, retired once EML1 activates!)
    const curveP2Ch4 = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(eX + span * 0.48, span * 0.16, span * 0.16),
      surfPos.clone(),
    ]);
    const arcP2Ch4 = addTube(flowsGroup, curveP2Ch4, tubeR * 0.95, 0xf59e0b, 0.22, 3.0, 0.28);

    // 7. Phase 1 ephemeral mission-specific elliptical staging arc (NOT permanent!)
    const p1Pts = [];
    const p1A = isTrueScale ? eR * 3.8 : eR * 2.2;
    const p1B = isTrueScale ? eR * 2.1 : eR * 1.45;
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      p1Pts.push(new THREE.Vector3(eX + (p1A - leoR) + Math.cos(a) * p1A, Math.sin(a) * p1B * 0.35, Math.sin(a) * p1B));
    }
    const arcP1Ephemeral = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(p1Pts),
      new THREE.LineDashedMaterial({ color: 0x94a3b8, dashSize: 0.6, gapSize: 0.4, transparent: true, opacity: 0.65 })
    );
    arcP1Ephemeral.computeLineDistances();
    flowsGroup.add(arcP1Ephemeral);

    // 8. Phase 4 Mass-Driver Ballistic LOX Trajectory (straight laser-crisp arc Surface -> EML1)
    const curveMD = new THREE.CatmullRomCurve3([
      surfPos.clone(),
      new THREE.Vector3(eml1X + (mX - eml1X) * 0.5, span * 0.012, 0),
      eml1Pt.clone(),
    ]);
    const arcMD = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(curveMD.getPoints(48)),
      new THREE.LineBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.58 })
    );
    flowsGroup.add(arcMD);

    // 9. Mars & Deep-Space Departure Arcs
    const marsGroup = new THREE.Group();
    const curveMarsDirect = new THREE.CatmullRomCurve3([
      new THREE.Vector3(eX, leoR * 0.35, -leoR * 0.92),
      new THREE.Vector3(eX - span * 0.16, span * 0.08, -span * 0.26),
      new THREE.Vector3(eX - span * 0.38, span * 0.18, -span * 0.45),
    ]);
    const arcMarsDirect = addTube(marsGroup, curveMarsDirect, tubeR * 1.25, 0xf97316, 0.35, 2.0, 0.35, 64);

    // EML1 High-C3 Deep-Space Earth Oberth Flyby
    const curveDeepOberth = new THREE.CatmullRomCurve3([
      eml1Pt.clone(),
      new THREE.Vector3(eX + span * 0.4, span * 0.16, -span * 0.2),
      new THREE.Vector3(eX + eR * 0.25, eR * 1.35, -eR * 0.45),
      new THREE.Vector3(eX - span * 0.18, span * 0.3, -span * 0.18),
      new THREE.Vector3(eX - span * 0.42, span * 0.46, -span * 0.05),
    ]);
    const arcDeepOberth = addTube(marsGroup, curveDeepOberth, tubeR * 0.95, 0xa78bfa, 0.25, 3.0, 0.28, 96);
    dynamicGroup.add(marsGroup);

    // 10. EML1 Optical/RF Comms & Lunar PNT Beams
    const commsGroup = new THREE.Group();
    const makeLine = (a, b, col, op) =>
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([a, b]),
        new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: op })
      );
    commsGroup.add(makeLine(eml1Pt, new THREE.Vector3(eX, 0, 0), 0xa78bfa, 0.36));
    commsGroup.add(makeLine(eml1Pt, surfPos, 0xa78bfa, 0.45));
    commsGroup.add(makeLine(eml1Pt, new THREE.Vector3(mX - mR * 0.9, mR * 0.45, 0), 0x818cf8, 0.24));
    dynamicGroup.add(commsGroup);

    // 11. RETIRED FTO DEPOT (281 x 34,500 km) & VAN ALLEN BELTS GHOST OVERLAY
    const ftoGroup = new THREE.Group();
    ftoGroup.position.set(eX, 0, 0);
    // True FTO apogee = 5.41 R_E above surface (6.41 R_E from center)!
    const ftoAp = isTrueScale ? eR * 6.41 : eR * 3.15;
    const ftoPe = leoR;
    const ftoA = 0.5 * (ftoAp + ftoPe);
    const ftoC = ftoA - ftoPe;
    const ftoB = Math.sqrt(Math.max(0.1, ftoA * ftoA - ftoC * ftoC));
    const ftoPts = [];
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      ftoPts.push(new THREE.Vector3(ftoC + Math.cos(a) * ftoA, 0, Math.sin(a) * ftoB));
    }
    const ftoOrbit = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(ftoPts),
      new THREE.LineDashedMaterial({ color: 0xf43f5e, dashSize: 0.75, gapSize: 0.45, transparent: true, opacity: 0.9 })
    );
    ftoOrbit.computeLineDistances();
    ftoOrbit.rotation.x = THREE.MathUtils.degToRad(28.5);
    ftoGroup.add(ftoOrbit);

    // Inner proton belt (~1.5–2.2 R_E) & Outer electron belt (~3.2–5.8 R_E)
    const innerBeltMat = createRadiationBeltMaterial(0xf43f5e, 0.24);
    const outerBeltMat = createRadiationBeltMaterial(0xe11d48, 0.16);
    radBeltMats.push(innerBeltMat, outerBeltMat);
    const innerBelt = new THREE.Mesh(
      new THREE.TorusGeometry(isTrueScale ? eR * 1.85 : eR * 1.65, isTrueScale ? eR * 0.42 : eR * 0.34, 24, 64),
      innerBeltMat
    );
    innerBelt.rotation.x = Math.PI / 2;
    const outerBelt = new THREE.Mesh(
      new THREE.TorusGeometry(isTrueScale ? eR * 4.35 : eR * 2.55, isTrueScale ? eR * 1.05 : eR * 0.55, 24, 72),
      outerBeltMat
    );
    outerBelt.rotation.x = Math.PI / 2;
    ftoGroup.add(innerBelt, outerBelt);
    dynamicGroup.add(ftoGroup);

    const labels = [
      { pos: new THREE.Vector3(eX, eR + 2.2, 0), text: 'Dual LEO Depots', sub: '2× 2,300 t · 350–420 km · Click to inspect', color: '#38bdf8', clickView: 'leo' },
      { pos: new THREE.Vector3(eml1X, hRy + 1.2, 0), text: 'EML1 Spin-Settled Depot', sub: '~58,000 km lunar alt. · Click to inspect', color: '#38bdf8', clickView: 'eml1', phaseMin: 3 },
      { pos: new THREE.Vector3(mX, mR + 2.0, 0), text: 'Lunar Surface Depot', sub: 'Regolith-shielded · Click to inspect', color: '#10b981', clickView: 'surface', phaseMin: 2 },
      { pos: new THREE.Vector3(eX - span * 0.31, span * 0.18, -span * 0.38), text: 'Mars Direct (LEO)', sub: '~620 t cargo / ~796 t crew', color: '#f97316', marsOnly: true },
      { pos: new THREE.Vector3(eX - span * 0.3, span * 0.42, -span * 0.1), text: 'EML1 High-C3 Oberth', sub: 'Non-aerobraking / deep space', color: '#a78bfa', marsOnly: true, phaseMin: 3 },
      { pos: new THREE.Vector3(eX + ftoAp * 0.85, 1.8, ftoB * 0.45), text: 'Retired FTO (281×34,500 km)', sub: '50-day J2 RAAN lock · Van Allen hazard', color: '#f43f5e', ftoOnly: true },
    ];

    geomState = {
      eX, mX, eR, mR, eml1X, leoR, isTrueScale,
      leoRingGroup, leoRingB, haloGroup, flowsGroup, marsGroup, commsGroup, ftoGroup,
      arcCh4Direct, arcCh4BLT, arcAeroRet, arcLoxUp, arcCh4Dn, arcDirect, arcP2Ch4, arcP1Ephemeral, arcMD,
      curveCh4Direct, curveCh4BLT, curveAeroRet, curveLoxUp, curveCh4Dn, curveDirect, curveP2Ch4, curveMD,
      curveMarsDirect, curveDeepOberth,
      labels,
    };
  }

  rebuildGeometry(false);

  const upVec = new THREE.Vector3(0, 1, 0);
  const tmpPos = new THREE.Vector3();
  const tmpTan = new THREE.Vector3();
  function wrap01(v) {
    return ((v % 1) + 1) % 1;
  }
  function placeOnCurve(ship, curve, u) {
    const cu = wrap01(u);
    curve.getPointAt(cu, tmpPos);
    curve.getTangentAt(cu, tmpTan);
    ship.position.copy(tmpPos);
    ship.quaternion.setFromUnitVectors(upVec, tmpTan.normalize());
  }

  stage.userData = {
    clickTargets,
    rebuildGeometry,
    getLabels: () => geomState.labels || [],
    syncVisibility: (st) => {
      const p = st.phase;
      const showFlows = st.showFlows;
      const isMars = st.view === 'mars';
      leoMarkerB.visible = p >= 2;
      eml1Marker.visible = p >= 3;
      eml1Glow.visible = p >= 3;
      geomState.haloGroup.visible = p >= 3;
      surfBeacon.visible = p >= 2;

      geomState.flowsGroup.visible = showFlows;
      geomState.leoRingB.visible = st.showDualRaan && p >= 2;
      geomState.ftoGroup.visible = st.showFto;
      geomState.commsGroup.visible = st.showComms && p >= 3;
      geomState.marsGroup.visible = isMars || showFlows;

      geomState.arcP1Ephemeral.visible = p === 1;
      geomState.arcP2Ch4.visible = p === 2;
      geomState.arcDirect.visible = p >= 2;
      geomState.arcCh4Direct.visible = p >= 3 && !st.useBLT;
      geomState.arcCh4BLT.visible = p >= 3 && st.useBLT;
      geomState.arcAeroRet.visible = p >= 3 && st.useAero;
      geomState.arcLoxUp.visible = p >= 3;
      geomState.arcCh4Dn.visible = p >= 3;
      geomState.arcMD.visible = p >= 4;

      shipP2Ch4.visible = showFlows && p === 2;
      shipDirect.visible = showFlows && p >= 2;
      shipLeoEml1.visible = showFlows && p >= 3;
      shipAeroRet.visible = showFlows && p >= 3 && st.useAero;
      shipLunarUp.visible = showFlows && p >= 3;
      shipLunarDn.visible = showFlows && p >= 3;
      shipMars.visible = geomState.marsGroup.visible;
      shipDeep.visible = geomState.marsGroup.visible && p >= 3;
      mdStream.forEach((m) => (m.visible = showFlows && p >= 4));
    },
    update: (dt, t, st) => {
      earthMesh.rotation.y += dt * 0.08;
      earthClouds.rotation.y += dt * 0.105;
      // Rotate miniature LEO depots along 28.5° inclined orbit
      leoPivot.rotation.order = 'YXZ';
      leoPivot.rotation.x = THREE.MathUtils.degToRad(28.5);
      // Demonstrate rapid LEO J2 RAAN regression (-7.5°/day) vs slow FTO (-0.38°/day) when Retired FTO is active!
      if (st.showFto) {
        geomState.leoRingGroup.rotation.y -= dt * 0.28;
        geomState.ftoGroup.rotation.y -= dt * 0.015;
        leoPivot.rotation.y = geomState.leoRingGroup.rotation.y + t * 0.55;
      } else {
        geomState.leoRingGroup.rotation.y = 0;
        leoPivot.rotation.y = t * 0.55;
      }

      // Spin miniature EML1 depot continuously
      eml1Marker.rotation.z += dt * 0.7;

      // Update animated shaders
      flowMats.forEach((m) => (m.uniforms.uTime.value = t));
      radBeltMats.forEach((m) => (m.uniforms.uTime.value = t));

      // Move fleet Starships along curves
      if (shipLeoEml1.visible) {
        const c = st.useBLT ? geomState.curveCh4BLT : geomState.curveCh4Direct;
        placeOnCurve(shipLeoEml1, c, (t * (st.useBLT ? 0.065 : 0.11)) % 1);
      }
      if (shipAeroRet.visible) {
        const u = (t * 0.11 + 0.5) % 1;
        placeOnCurve(shipAeroRet, geomState.curveAeroRet, u);
        // Flash bright orange-white plasma bow-shock during Earth skip-pass aerocapture near u ~ 0.62!
        const dPer = Math.abs(u - 0.61);
        const pInt = Math.max(0, 1 - dPer / 0.11);
        if (shipAeroRet.userData.plasmaMat) {
          shipAeroRet.userData.plasmaMat.uniforms.uTime.value = t;
          shipAeroRet.userData.plasmaMat.uniforms.uIntensity.value = pInt * pInt;
        }
      }
      if (shipLunarUp.visible) placeOnCurve(shipLunarUp, geomState.curveLoxUp, (t * 0.22) % 1);
      if (shipLunarDn.visible) placeOnCurve(shipLunarDn, geomState.curveCh4Dn, (t * 0.22 + 0.5) % 1);
      if (shipDirect.visible) placeOnCurve(shipDirect, geomState.curveDirect, (t * 0.095 + 0.2) % 1);
      if (shipP2Ch4.visible) placeOnCurve(shipP2Ch4, geomState.curveP2Ch4, (t * 0.12) % 1);
      if (shipMars.visible) placeOnCurve(shipMars, geomState.curveMarsDirect, (t * 0.16) % 1);
      if (shipDeep.visible) placeOnCurve(shipDeep, geomState.curveDeepOberth, (t * 0.1 + 0.3) % 1);

      if (st.phase >= 4 && st.showFlows) {
        mdStream.forEach((m) => {
          const u = wrap01(m.userData.off + t * 0.45);
          geomState.curveMD.getPointAt(u, m.position);
        });
      }
    },
  };
  return stage;
}

// =========================================================================
// BUILD ALL 4 STAGES
// =========================================================================
const stages = {
  cislunar: buildCislunarStage(),
  leo: createHeroLEOStage(tex, mats, sunDir),
  eml1: createHeroEML1Stage(tex, mats, sunDir),
  surface: createHeroSurfaceStage(tex, mats, sunDir),
};
Object.values(stages).forEach((s) => {
  s.visible = false;
  scene.add(s);
});
stages.cislunar.visible = true;

// =========================================================================
// APP STATE & CAMERA PRESETS
// =========================================================================
const state = {
  view: 'cislunar',
  activeStage: 'cislunar',
  phase: 3,
  cutaway: false,
  showFlows: true,
  showFto: false,
  showComms: true,
  useBLT: false,
  useAero: true,
  showLabels: true,
  showDualRaan: false,
  playing: true,
  speed: 1.0,
};

const CAMERA_PRESETS = {
  cislunar:  { pos: [0, 31, 78],    target: [0, 0, 0],     minD: 12, maxD: 240 },
  mars:      { pos: [-26, 36, 62],  target: [-16, 4, -8],  minD: 12, maxD: 220 },
  truescale: { pos: [0, 56, 172],   target: [0, 0, 0],     minD: 16, maxD: 420 },
  leo:       { pos: [14, 10.5, 29], target: [2.2, 0.5, -0.5], minD: 5, maxD: 75 },
  eml1:      { pos: [4, 10, 36],    target: [1.5, 0, 0.5], minD: 6, maxD: 110 },
  surface:   { pos: [16, 22, 46],   target: [0.5, 2.5, -2.0], minD: 8, maxD: 130 },
};

function getInspectorReservePx() {
  const el = document.getElementById('inspector');
  if (!el || el.classList.contains('collapsed')) return 0;
  return el.getBoundingClientRect().width + 20;
}

function applyCameraViewOffset() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const reserve = getInspectorReservePx();
  camera.aspect = w / h;
  if (reserve > 0 && w > reserve + 320) {
    // Shift optical center cleanly left so the 3D subject centers in the open canvas area!
    camera.setViewOffset(w, h, reserve * 0.48, 0, w, h);
  } else {
    camera.clearViewOffset();
  }
  camera.updateProjectionMatrix();
}

// Smooth camera fly-to target (cancelled immediately if user drags)
let camAnim = null;
controls.addEventListener('start', () => {
  camAnim = null;
});

function setCamera(presetKey, instant = false) {
  const pr = CAMERA_PRESETS[presetKey];
  controls.minDistance = pr.minD;
  controls.maxDistance = pr.maxD;
  const reserve = getInspectorReservePx();
  const availW = Math.max(360, window.innerWidth - reserve);
  const effAspect = availW / Math.max(320, window.innerHeight);
  // Automatically pull back smoothly on narrower/squarer viewports so zero nodes clip!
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

// Switch active view (crossfades smoothly only when changing between orbital & hero stages!)
function switchView(viewId) {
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
    // Tailor sunlight angle for dramatic shadows on the Lunar Surface stage
    if (def.stage === 'surface') {
      sunLight.position.set(55, 22, 34);
      sunLight.intensity = 3.4;
      earthFillLight.intensity = 0.22;
    } else {
      sunLight.position.copy(sunDir).multiplyScalar(140);
      sunLight.intensity = 3.0;
      earthFillLight.intensity = 0.48;
    }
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
  stages.eml1.userData.setCommsVisible(state.showComms);
  stages.eml1.userData.setPhase(state.phase);
  stages.surface.userData.setCutaway(state.cutaway);
  stages.surface.userData.setPhase(state.phase);
}

// =========================================================================
// HTML PROJECTED 3D CALLOUT LABELS
// =========================================================================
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
      (!item.cutawayOnly || state.cutaway) &&
      (!item.ftoOnly || state.showFto) &&
      (!item.marsOnly || state.view === 'mars');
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

    // Hide only if far off-screen horizontally
    if (sx < -60 || sx > w + 60 || sy < 20 || sy > h + 20) {
      el.style.display = 'none';
      continue;
    }

    // Clamp cleanly inside open viewport margins (never clipped by edges or Inspector!)
    sx = Math.max(minX + lw * 0.5, Math.min(maxX - lw * 0.5, sx));
    sy = Math.max(minY + lh, Math.min(maxY, sy));

    // Simple vertical collision de-overlap against previously placed labels
    for (let iter = 0; iter < 5; iter++) {
      let collided = false;
      for (const p of placed) {
        const dx = Math.abs(sx - p.sx);
        const dy = Math.abs(sy - p.sy);
        if (dx < (lw + p.lw) * 0.5 + 6 && dy < Math.max(lh, p.lh) + 6) {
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

// =========================================================================
// HUD UPDATE & EVENT BINDINGS
// =========================================================================
function updateHUD() {
  const v = VIEWS[state.view];
  document.getElementById('view-badge').textContent = v.badge;
  document.getElementById('view-title').textContent = v.title;
  document.getElementById('view-subtitle').textContent = v.subtitle;
  document.getElementById('view-desc').textContent = v.description;

  const specsEl = document.getElementById('view-specs');
  specsEl.innerHTML = v.specs
    .map((s) => `<div class="spec-row"><span class="spec-k">${s.k}</span><span class="spec-v">${s.v}</span></div>`)
    .join('');

  const hiEl = document.getElementById('view-highlights');
  hiEl.innerHTML = v.highlights.map((h) => `<li class="${h.color}">${h.text}</li>`).join('');

  document.querySelectorAll('.dock-btn').forEach((b) => b.classList.toggle('active', b.dataset.view === state.view));
  document.querySelectorAll('.phase-btn').forEach((b) => b.classList.toggle('active', Number(b.dataset.phase) === state.phase));

  const ph = PHASES[state.phase];
  document.getElementById('phase-title').textContent = ph.title;
  document.getElementById('phase-summary').textContent = ph.summary;
  document.getElementById('phase-metrics').innerHTML = ph.metrics
    .map((m) => `<div class="pm-box"><div class="pm-k">${m.label}</div><div class="pm-v">${m.value}</div></div>`)
    .join('');

  document.getElementById('tog-cutaway').classList.toggle('active', state.cutaway);
  document.getElementById('tog-flows').classList.toggle('active', state.showFlows);
  document.getElementById('tog-fto').classList.toggle('active', state.showFto);
  document.getElementById('tog-comms').classList.toggle('active', state.showComms);
  document.getElementById('tog-blt').classList.toggle('active', state.useBLT);
  document.getElementById('tog-aero').classList.toggle('active', state.useAero);
  document.getElementById('tog-labels').classList.toggle('active', state.showLabels);
  document.getElementById('tog-raan').classList.toggle('active', state.showDualRaan);
  document.getElementById('btn-play').textContent = state.playing ? '❚❚ Pause' : '▶ Play';
}

document.querySelectorAll('.dock-btn').forEach((btn) =>
  btn.addEventListener('click', () => switchView(btn.dataset.view))
);
document.querySelectorAll('.phase-btn').forEach((btn) =>
  btn.addEventListener('click', () => {
    state.phase = Number(btn.dataset.phase);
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
bindToggle('tog-fto', 'showFto');
bindToggle('tog-comms', 'showComms');
bindToggle('tog-blt', 'useBLT');
bindToggle('tog-aero', 'useAero');
bindToggle('tog-labels', 'showLabels');
bindToggle('tog-raan', 'showDualRaan');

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

const inspectorEl = document.getElementById('inspector');
document.getElementById('btn-hud-toggle').addEventListener('click', () => {
  inspectorEl.classList.toggle('collapsed');
  applyCameraViewOffset();
  setCamera(state.view, false);
});

// Keyboard shortcuts
window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  const k = e.key.toLowerCase();
  if (k === '1') switchView('cislunar');
  else if (k === '2') switchView('leo');
  else if (k === '3') switchView('eml1');
  else if (k === '4') switchView('surface');
  else if (k === '5') switchView('mars');
  else if (k === '6') switchView('truescale');
  else if (k === 'c') { state.cutaway = !state.cutaway; syncAll(); updateHUD(); }
  else if (k === 'f') { state.showFto = !state.showFto; syncAll(); updateHUD(); }
  else if (k === 'l') { state.showLabels = !state.showLabels; updateHUD(); }
  else if (k === 'h') { inspectorEl.classList.toggle('collapsed'); applyCameraViewOffset(); setCamera(state.view, false); }
  else if (k === ' ') { e.preventDefault(); state.playing = !state.playing; updateHUD(); }
});

// 3D Click picking on Cislunar overview nodes
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downXY = [0, 0];
canvas.addEventListener('pointerdown', (e) => { downXY = [e.clientX, e.clientY]; });
canvas.addEventListener('pointermove', (e) => {
  if (state.activeStage !== 'cislunar') { canvas.style.cursor = 'grab'; return; }
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(stages.cislunar.userData.clickTargets, false);
  canvas.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
});
canvas.addEventListener('pointerup', (e) => {
  if (state.activeStage !== 'cislunar') return;
  if (Math.hypot(e.clientX - downXY[0], e.clientY - downXY[1]) > 5) return;
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(stages.cislunar.userData.clickTargets, false);
  if (hits.length > 0 && hits[0].object.userData.clickView) {
    switchView(hits[0].object.userData.clickView);
  }
});

// Resize
window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  applyCameraViewOffset();
});

// =========================================================================
// MAIN LOOP
// =========================================================================
syncAll();
updateHUD();
rebuildLabelDOM();
applyCameraViewOffset();
setCamera('cislunar', true);

// Dismiss loader smoothly after first frame renders
let simTime = 0;
let lastNow = performance.now();
let firstFrame = true;

function animate(now) {
  requestAnimationFrame(animate);
  const realDt = Math.max(0, Math.min(0.05, (now - lastNow) / 1000));
  lastNow = now;
  const dt = state.playing ? realDt * state.speed : 0;
  simTime = Math.max(0, simTime + dt);

  // Smooth camera preset lerp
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

  renderer.render(scene, camera);
  updateLabels();

  if (firstFrame) {
    firstFrame = false;
    document.getElementById('loader').classList.add('done');
  }
}
requestAnimationFrame(animate);
