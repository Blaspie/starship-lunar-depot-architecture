import * as THREE from '../vendor/three.module.min.js';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { PHASES, VIEWS } from './data.js';
import {
  loadPlanetTextures,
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
  createCloudMaterial,
  createMoonMaterial,
  createAtmosphereMaterial,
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
camera.position.set(0, 26, 68);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.rotateSpeed = 0.65;
controls.zoomSpeed = 0.9;
controls.minDistance = 4;
controls.maxDistance = 360;

// Procedural metallic reflection environment (gives brushed 304L Starship steel crisp specular glint)
function buildSpaceEnvMap() {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x060b14);
  const sunPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(32, 32),
    new THREE.MeshBasicMaterial({ color: 0xfff8e7, side: THREE.DoubleSide })
  );
  sunPanel.position.set(50, 35, 38);
  sunPanel.lookAt(0, 0, 0);
  envScene.add(sunPanel);
  const earthBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(75, 75),
    new THREE.MeshBasicMaterial({ color: 0x1d4e89, side: THREE.DoubleSide })
  );
  earthBounce.position.set(0, -42, 0);
  earthBounce.rotation.x = -Math.PI / 2;
  envScene.add(earthBounce);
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
  const flowMats = [];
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

  // Clickable miniature 3D depot markers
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

  const surfBeacon = new THREE.Mesh(
    new THREE.TorusGeometry(0.26, 0.045, 8, 20),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  surfBeacon.userData.clickView = 'surface';
  stage.add(surfBeacon);
  clickTargets.push(surfBeacon);

  // Moving 3D lunar fleet vehicles
  const shipLeoEml1 = createStarshipVehicle(mats, { role: 'aerocapture', scale: 0.14 });
  const shipAeroRet = createStarshipVehicle(mats, { role: 'aerocapture', scale: 0.14 });
  const shipLunarUp = createStarshipVehicle(mats, { role: 'lunar_shuttle', scale: 0.13 });
  const shipLunarDn = createStarshipVehicle(mats, { role: 'lunar_shuttle', scale: 0.13 });
  const shipDirect = createStarshipVehicle(mats, { role: 'crew', scale: 0.14 });
  const shipP2Ch4 = createStarshipVehicle(mats, { role: 'tanker', scale: 0.13 });
  stage.add(shipLeoEml1, shipAeroRet, shipLunarUp, shipLunarDn, shipDirect, shipP2Ch4);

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

  function addTube(parent, curve, radius, colorHex, speed = 0.25, repeats = 3.0, baseAlpha = 0.24, segs = 96) {
    const mat = createFlowArcMaterial(colorHex, speed, repeats, baseAlpha);
    flowMats.push(mat);
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, segs, radius, 8, false), mat);
    parent.add(mesh);
    return mesh;
  }

  function rebuildGeometry(isTrueScale) {
    while (dynamicGroup.children.length > 0) {
      const ch = dynamicGroup.children.pop();
      ch.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material && o.material.dispose) o.material.dispose();
      });
    }
    flowMats.length = 0;

    // Exact 84.9% EML1 fraction (326,400 / 384,400 km)
    const eX = isTrueScale ? -60.0 : -22.5;
    const mX = isTrueScale ? 60.4 : 23.5;
    const eR = isTrueScale ? 2.0 : 6.1;
    const mR = isTrueScale ? 0.545 : 2.35;
    const span = mX - eX;
    const eml1X = eX + span * 0.849;
    const leoR = isTrueScale ? eR * 1.18 : eR * 1.22;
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

    const surfPos = new THREE.Vector3(mX - mR * 0.92, -mR * 0.4, 0.15);
    surfBeacon.position.copy(surfPos);
    surfBeacon.lookAt(eX, 0, 0);
    surfBeacon.scale.setScalar(isTrueScale ? 1.1 : 1.0);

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
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78 })
    );
    leoRingA.rotation.x = THREE.MathUtils.degToRad(28.5);
    leoRingGroup.add(leoRingA);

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
    const hRy = isTrueScale ? 3.8 : 3.0;
    const hRz = isTrueScale ? 4.4 : 3.5;
    for (let i = 0; i <= 80; i++) {
      const a = (i / 80) * Math.PI * 2;
      hPts.push(new THREE.Vector3(eml1X + Math.cos(a) * hRx * 0.5, Math.sin(a) * hRy, Math.cos(a) * hRz));
    }
    haloGroup.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(hPts),
        new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5 })
      )
    );
    dynamicGroup.add(haloGroup);

    // ---- FLOW ARCS GROUP ----
    const flowsGroup = new THREE.Group();
    dynamicGroup.add(flowsGroup);

    const leoDepPt = new THREE.Vector3(eX + leoR * 0.9, leoR * 0.32, leoR * 0.28);
    const eml1Pt = new THREE.Vector3(eml1X, 0, 0);

    // 1. LEO Depot B -> EML1 LCH4 (Direct 4–5 d, 3.80 km/s)
    const curveCh4Direct = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(eX + span * 0.35, span * 0.11, span * 0.14),
      new THREE.Vector3(eX + span * 0.65, span * 0.07, span * 0.09),
      eml1Pt.clone(),
    ]);
    const arcCh4Direct = addTube(flowsGroup, curveCh4Direct, tubeR * 1.05, 0xf59e0b, 0.24, 3.0, 0.3);

    // 1b. LEO Depot B -> EML1 LCH4 (Low-Energy BLT 90–110 d, 3.45 km/s)
    const curveCh4BLT = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(eX + span * 0.18, span * 0.24, span * 0.38),
      new THREE.Vector3(eX + span * 0.62, span * 0.3, span * 0.44),
      new THREE.Vector3(eX + span * 0.94, span * 0.12, span * 0.22),
      eml1Pt.clone(),
    ]);
    const arcCh4BLT = addTube(flowsGroup, curveCh4BLT, tubeR * 1.05, 0xfbbf24, 0.14, 4.0, 0.28, 128);

    // 2. EML1 -> Earth Skip-Pass Aerocapture return (~10.8 km/s)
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

    // 3. Surface -> EML1 LOX Export Shuttle (Cyan UP)
    const curveLoxUp = new THREE.CatmullRomCurve3([
      surfPos.clone(),
      new THREE.Vector3(eml1X + (mX - eml1X) * 0.52, span * 0.065, -span * 0.055),
      eml1Pt.clone(),
    ]);
    const arcLoxUp = addTube(flowsGroup, curveLoxUp, tubeR * 1.25, 0x38bdf8, 0.42, 2.0, 0.38, 64);

    // 4. EML1 -> Surface LCH4 Replenishment (Amber DOWN, −45% Earth launches)
    const curveCh4Dn = new THREE.CatmullRomCurve3([
      eml1Pt.clone(),
      new THREE.Vector3(eml1X + (mX - eml1X) * 0.48, -span * 0.075, span * 0.055),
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

    // 6. Phase 2 temporary direct LEO -> Surface LCH4 tanker (9.1 t/t)
    const curveP2Ch4 = new THREE.CatmullRomCurve3([
      leoDepPt.clone(),
      new THREE.Vector3(eX + span * 0.48, span * 0.16, span * 0.16),
      surfPos.clone(),
    ]);
    const arcP2Ch4 = addTube(flowsGroup, curveP2Ch4, tubeR * 0.95, 0xf59e0b, 0.22, 3.0, 0.28);

    // 7. Phase 4 Mass-Driver Ballistic LOX Trajectory (Surface -> EML1)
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

    // 8. EML1 Optical/RF Comms & Lunar PNT Beams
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

    const labels = [
      { pos: new THREE.Vector3(eX, eR + 2.2, 0), text: 'Dual LEO Depots', sub: '2× 2,300 t · 350–420 km · Click to inspect', color: '#38bdf8', clickView: 'leo' },
      { pos: new THREE.Vector3(eml1X, hRy + 1.2, 0), text: 'EML1 Spin-Settled Depot', sub: '~58,000 km lunar alt. · Click to inspect', color: '#38bdf8', clickView: 'eml1', phaseMin: 3 },
      { pos: new THREE.Vector3(mX, mR + 2.1, 0), text: 'Lunar Surface Depot', sub: 'Regolith-shielded · Click to inspect', color: '#10b981', clickView: 'surface', phaseMin: 2 },
    ];

    geomState = {
      eX, mX, eR, mR, eml1X, leoR, isTrueScale,
      leoRingGroup, leoRingB, haloGroup, flowsGroup, commsGroup,
      arcCh4Direct, arcCh4BLT, arcAeroRet, arcLoxUp, arcCh4Dn, arcDirect, arcP2Ch4, arcMD,
      curveCh4Direct, curveCh4BLT, curveAeroRet, curveLoxUp, curveCh4Dn, curveDirect, curveP2Ch4, curveMD,
      labels,
    };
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

  stage.userData = {
    clickTargets,
    rebuildGeometry,
    getLabels: () => geomState.labels || [],
    syncVisibility: (st) => {
      const p = st.phase;
      const showFlows = st.showFlows;
      leoMarkerB.visible = p >= 2;
      eml1Marker.visible = p >= 3;
      eml1Glow.visible = p >= 3;
      geomState.haloGroup.visible = p >= 3;
      surfBeacon.visible = p >= 2;

      geomState.flowsGroup.visible = showFlows;
      geomState.leoRingB.visible = st.showDualRaan && p >= 2;
      geomState.commsGroup.visible = st.showComms && p >= 3;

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
      mdStream.forEach((m) => (m.visible = showFlows && p >= 4));
    },
    update: (dt, t, st) => {
      earthMesh.rotation.y += dt * 0.065;
      earthClouds.rotation.y += dt * 0.082;
      // Keep projected cloud shadow softly drifting in sync with the differential cloud speed
      earthMat.uniforms.uCloudOffset.value = wrap01((earthClouds.rotation.y - earthMesh.rotation.y) / (Math.PI * 2));

      leoPivot.rotation.order = 'YXZ';
      leoPivot.rotation.x = THREE.MathUtils.degToRad(28.5);
      leoPivot.rotation.y = t * 0.55;

      eml1Marker.rotation.z += dt * 0.7;

      flowMats.forEach((m) => (m.uniforms.uTime.value = t));

      if (shipLeoEml1.visible) {
        const c = st.useBLT ? geomState.curveCh4BLT : geomState.curveCh4Direct;
        placeOnCurve(shipLeoEml1, c, t * (st.useBLT ? 0.065 : 0.11));
      }
      if (shipAeroRet.visible) {
        const u = wrap01(t * 0.11 + 0.5);
        placeOnCurve(shipAeroRet, geomState.curveAeroRet, u);
        const dPer = Math.abs(u - 0.61);
        const pInt = Math.max(0, 1 - dPer / 0.11);
        if (shipAeroRet.userData.plasmaMat) {
          shipAeroRet.userData.plasmaMat.uniforms.uTime.value = t;
          shipAeroRet.userData.plasmaMat.uniforms.uIntensity.value = pInt * pInt;
        }
      }
      if (shipLunarUp.visible) placeOnCurve(shipLunarUp, geomState.curveLoxUp, t * 0.22);
      if (shipLunarDn.visible) placeOnCurve(shipLunarDn, geomState.curveCh4Dn, t * 0.22 + 0.5);
      if (shipDirect.visible) placeOnCurve(shipDirect, geomState.curveDirect, t * 0.095 + 0.2);
      if (shipP2Ch4.visible) placeOnCurve(shipP2Ch4, geomState.curveP2Ch4, t * 0.12);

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
// BOOTSTRAP (async load local high-res 4K Earth & 2K LRO Moon textures)
// =========================================================================
async function bootstrap() {
  const planetTex = await loadPlanetTextures(renderer.capabilities.getMaxAnisotropy());
  const tex = {
    earth: planetTex.earth,
    moon: planetTex.moon,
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
    showComms: true,
    useBLT: false,
    useAero: true,
    showLabels: true,
    showDualRaan: false,
    playing: true,
    speed: 1.0,
  };

  const CAMERA_PRESETS = {
    cislunar:  { pos: [0, 26, 68],     target: [0, 0, 0],        minD: 10, maxD: 240 },
    truescale: { pos: [0, 52, 168],    target: [0, 0, 0],        minD: 16, maxD: 420 },
    leo:       { pos: [14, 10.5, 29],  target: [2.2, 0.5, -0.5], minD: 5,  maxD: 75  },
    eml1:      { pos: [0, 9.5, 38],    target: [0.5, 0, 0.5],    minD: 6,  maxD: 110 },
    surface:   { pos: [16, 22, 46],    target: [0.5, 2.5, -2.0], minD: 8,  maxD: 130 },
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
    const v = VIEWS[state.view];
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
    else if (k === 'c') { state.cutaway = !state.cutaway; syncAll(); updateHUD(); }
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

  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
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

    renderer.render(scene, camera);
    updateLabels();

    if (firstFrame) {
      firstFrame = false;
      document.getElementById('loader').classList.add('done');
    }
  }
  requestAnimationFrame(animate);
}

bootstrap();
