import * as THREE from '../vendor/three.module.min.js';
import { createMethanePlumeMaterial } from './shaders.js?v=11';

// Deterministic PRNG for procedural Vermilion Parish marsh, bayou & cloud layouts
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(x, y, seed = 17) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function valueNoise(x, y, seed) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, seed);
  const b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed);
  const d = hash2(xi + 1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x, y, octaves = 4, seed = 17) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise(x * freq, y * freq, seed + i * 97) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.02;
  }
  return sum / norm;
}

// Organic Gulf shoreline z-coordinate (south = +Z, north = -Z, east = +X Freshwater Bayou)
function gulfShoreZ(wx) {
  return (
    24.5 +
    Math.sin(wx * 0.026 + 0.4) * 2.8 +
    Math.cos(wx * 0.068 - 0.8) * 1.15 -
    Math.max(0, (wx - 50) * 0.08)
  );
}

// Distant northern White Lake southern shore edge
function whiteLakeShoreZ(wx) {
  return (
    -52.0 +
    Math.sin(wx * 0.022 - 0.5) * 6.5 +
    Math.cos(wx * 0.055 + 1.1) * 2.8 +
    Math.max(0, Math.abs(wx + 8) - 72) * 0.35
  );
}

// Procedural Vermilion Parish / Pecan Island chenier-plain coastal terrain + roughness texture
function createLouisianaTerrainTextures(worldSize) {
  const size = 1024;
  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = size;
  diffCanvas.height = size;
  const dctx = diffCanvas.getContext('2d');
  const dImg = dctx.createImageData(size, size);
  const dd = dImg.data;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext('2d');
  const rImg = rctx.createImageData(size, size);
  const rd = rImg.data;

  const clamp255 = (v) => (v < 0 ? 0 : v > 255 ? 255 : v | 0);
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  for (let py = 0; py < size; py++) {
    const wz = (py / (size - 1) - 0.5) * worldSize;
    for (let px = 0; px < size; px++) {
      const wx = (px / (size - 1) - 0.5) * worldSize;
      const idx = (py * size + px) * 4;

      const nLarge = fbm(wx * 0.018 + 12, wz * 0.018 + 7, 4, 31);
      const nMed = fbm(wx * 0.065 + 4, wz * 0.065 + 19, 3, 103);
      const nFine = fbm(wx * 0.22, wz * 0.22, 2, 241);

      const shoreZ = gulfShoreZ(wx) + (nMed - 0.5) * 2.2;
      const lakeZ = whiteLakeShoreZ(wx) + (nMed - 0.5) * 4.2;
      const dGulf = wz - shoreZ; // >0 = offshore Gulf water
      const dLake = lakeZ - wz;  // >0 = White Lake water

      // Dredged straight Freshwater Bayou Canal along east edge (x ~ +47, curving gently north)
      const canalCenter = 47.0 + Math.max(0, -wz - 45) * 0.14;
      const dCanal = Math.abs(wx - canalCenter);
      const canalMask = 1.0 - smooth(3.1, 4.1, dCanal);

      // Base coastal marsh palette (olive sedge, cordgrass green, muted ochre flats)
      let r = mix(64, 96, nLarge) + (nMed - 0.5) * 28 + (nFine - 0.5) * 14;
      let g = mix(84, 112, nLarge) + (nMed - 0.5) * 26 + (nFine - 0.5) * 14;
      let b = mix(51, 66, nLarge) + (nMed - 0.5) * 16 + (nFine - 0.5) * 9;
      let rough = 236;

      // Subtle slightly drier elevated Pecan Island chenier ridge running east-west near LA-82 (z ~ -37)
      const chenier = 1.0 - smooth(2.2, 6.2, Math.abs(wz + 37.5 + Math.sin(wx * 0.035) * 1.8));
      r = mix(r, 98 + nFine * 14, chenier * 0.65);
      g = mix(g, 118 + nFine * 14, chenier * 0.65);
      b = mix(b, 69 + nFine * 10, chenier * 0.65);

      // Brackish winding marsh ponds & tidal lagoons (avoiding main developed fill zone)
      const inDevZone = wx > -41 && wx < 42 && wz > -36 && wz < 22;
      const pondNoise = fbm(wx * 0.048 + 31, wz * 0.056 + 9, 4, 409);
      const tidalCreek = Math.abs(fbm(wx * 0.025 + 5, wz * 0.025 + 17, 3, 701) - 0.5);
      const isPond = dGulf < -1.8 && dLake < -1.5 && (pondNoise < (inDevZone ? 0.34 : 0.44) || tidalCreek < (inDevZone ? 0.012 : 0.026));
      if (isPond) {
        const pw = pondNoise < 0.44 ? smooth(0.45, 0.38, pondNoise) : 0.85;
        r = mix(r, 30 + nFine * 8, pw * 0.9);
        g = mix(g, 66 + nFine * 12, pw * 0.9);
        b = mix(b, 74 + nFine * 12, pw * 0.9);
        rough = mix(rough, 52, pw);
      }

      // Sandy spoil banks bordering Freshwater Bayou Canal
      const bankMask = (1.0 - smooth(3.6, 5.8, dCanal)) * (1.0 - canalMask) * (dGulf < 1.0 ? 1 : 0);
      r = mix(r, 148 + nFine * 18, bankMask * 0.55);
      g = mix(g, 139 + nFine * 16, bankMask * 0.55);
      b = mix(b, 114 + nFine * 14, bankMask * 0.55);

      // Warm pale sandy Gulf barrier beach strip along chenier coastline
      if (dGulf > -2.6 && dGulf < 1.4) {
        const beach = (1.0 - smooth(0.0, 2.5, Math.abs(dGulf + 0.55))) * (1.0 - canalMask);
        r = mix(r, 188 + nFine * 22, beach * 0.88);
        g = mix(g, 174 + nFine * 20, beach * 0.88);
        b = mix(b, 142 + nFine * 18, beach * 0.88);
        rough = mix(rough, 224, beach);
      }

      // Gulf of Mexico shallow olive-teal shoals -> deep rich cerulean offshore water
      if (dGulf > 0.0) {
        const wBlend = smooth(0.0, 1.3, dGulf);
        const depthT = smooth(0.8, 34.0, dGulf + (nLarge - 0.5) * 9.0);
        const wr = mix(42, 13, depthT) + (nMed - 0.5) * 9;
        const wg = mix(102, 56, depthT) + (nMed - 0.5) * 12;
        const wb = mix(108, 92, depthT) + (nMed - 0.5) * 14;
        r = mix(r, wr, wBlend);
        g = mix(g, wg, wBlend);
        b = mix(b, wb, wBlend);
        rough = mix(rough, 40, wBlend);

        // Soft curling shoreline surf foam bands
        const foam = Math.exp(-Math.pow((dGulf - 1.1) * 1.65, 2)) * (0.55 + 0.45 * nMed);
        const foam2 = Math.exp(-Math.pow((dGulf - 3.2 - nMed * 0.7) * 2.2, 2)) * 0.30;
        const ft = Math.min(1, foam + foam2) * (1.0 - canalMask);
        r = mix(r, 226, ft);
        g = mix(g, 238, ft);
        b = mix(b, 244, ft);
        rough = mix(rough, 145, ft);
      }

      // Distant White Lake calm brackish teal-blue water to the north
      if (dLake > 0.0) {
        const lt = smooth(0.0, 2.2, dLake);
        const dIn = smooth(1.0, 38.0, dLake);
        r = mix(r, mix(36, 26, dIn), lt);
        g = mix(g, mix(78, 74, dIn), lt);
        b = mix(b, mix(92, 102, dIn), lt);
        rough = mix(rough, 42, lt);
      }

      // Freshwater Bayou deep-water dredged barge canal
      if (canalMask > 0.01 && dGulf < 20.0) {
        const fadeOut = 1.0 - smooth(6.0, 20.0, dGulf);
        const cm = canalMask * fadeOut;
        r = mix(r, 20, cm);
        g = mix(g, 62, cm);
        b = mix(b, 86, cm);
        rough = mix(rough, 38, cm);
      }

      dd[idx] = clamp255(r);
      dd[idx + 1] = clamp255(g);
      dd[idx + 2] = clamp255(b);
      dd[idx + 3] = 255;

      const rv = clamp255(rough);
      rd[idx] = rv;
      rd[idx + 1] = rv;
      rd[idx + 2] = rv;
      rd[idx + 3] = 255;
    }
  }
  dctx.putImageData(dImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);

  const map = new THREE.CanvasTexture(diffCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = 4;
  return { map, roughnessMap };
}

// High-detail asphalt runway texture with threshold piano keys, edge borders & dashed centerline
function createRunwayTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2b313a';
  ctx.fillRect(0, 0, 1024, 128);
  // Subtle rubber touchdown wear streaks
  const gradL = ctx.createRadialGradient(210, 64, 6, 210, 64, 95);
  gradL.addColorStop(0, 'rgba(15,18,22,0.52)');
  gradL.addColorStop(1, 'rgba(15,18,22,0)');
  ctx.fillStyle = gradL;
  ctx.fillRect(100, 16, 220, 96);
  const gradR = ctx.createRadialGradient(814, 64, 6, 814, 64, 95);
  gradR.addColorStop(0, 'rgba(15,18,22,0.52)');
  gradR.addColorStop(1, 'rgba(15,18,22,0)');
  ctx.fillStyle = gradR;
  ctx.fillRect(700, 16, 220, 96);

  ctx.fillStyle = 'rgba(241,245,249,0.88)';
  // Edge lines
  ctx.fillRect(10, 10, 1004, 4);
  ctx.fillRect(10, 114, 1004, 4);
  // Threshold piano keys
  [22, 958].forEach((tx) => {
    for (let i = 0; i < 6; i++) {
      const y = 20 + i * 15;
      ctx.fillRect(tx, y, 44, 8);
    }
  });
  // Aiming-point marker blocks
  [168, 804].forEach((ax) => {
    ctx.fillRect(ax, 28, 52, 12);
    ctx.fillRect(ax, 88, 52, 12);
  });
  // Dashed centerline
  for (let x = 96; x < 910; x += 52) {
    ctx.fillRect(x, 61, 28, 6);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// Smooth sunlit Gulf Coast atmospheric sky dome
function createGulfSkyDome(sunDir) {
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uSunDir: { value: sunDir.clone().normalize() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uSunDir;
      varying vec3 vWorldDir;
      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y, -0.05, 1.0);
        vec3 horizon = vec3(0.56, 0.77, 0.93);
        vec3 midSky  = vec3(0.16, 0.45, 0.78);
        vec3 zenith  = vec3(0.06, 0.21, 0.48);
        vec3 below   = vec3(0.08, 0.24, 0.38);
        vec3 col = mix(horizon, midSky, pow(max(0.0, h), 0.42));
        col = mix(col, zenith, pow(max(0.0, h), 1.15));
        if (h < 0.0) col = mix(horizon, below, clamp(-h * 20.0, 0.0, 1.0));
        float mu = max(0.0, dot(d, uSunDir));
        col += vec3(0.95, 0.88, 0.72) * pow(mu, 8.0) * 0.22;
        col += vec3(1.00, 0.96, 0.86) * pow(mu, 140.0) * 0.72;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  return new THREE.Mesh(new THREE.SphereGeometry(760, 40, 24), mat);
}

// Soft procedural cloud puff billboard texture (used for wispy sunlit Gulf sky & deluge steam clouds)
function createSoftPuffTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
  g.addColorStop(0.0, 'rgba(248, 251, 255, 0.92)');
  g.addColorStop(0.42, 'rgba(232, 240, 248, 0.58)');
  g.addColorStop(0.76, 'rgba(210, 224, 238, 0.16)');
  g.addColorStop(1.0, 'rgba(200, 216, 232, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Reusable sleek ~150 m Super Heavy + Starship V4 stack (or standalone booster) — clean hat-free nose tip!
function createStarbaseStack(mats, { includeShip = true, scale = 1.0, soot = false, withPlume = false } = {}) {
  const g = new THREE.Group();
  const r = 0.255;
  const bH = 4.35; // ~80 m Super Heavy V4 booster
  const sBodyH = 2.85;
  const sNoseH = 0.98; // ~70 m Starship V4 upper stage (total ~8.18 u -> ~150 m class!)

  const boosterMat = soot ? mats.steelDark : mats.steel;
  const booster = new THREE.Mesh(new THREE.CylinderGeometry(r, r, bH, 18), boosterMat);
  booster.position.y = bH * 0.5;
  booster.castShadow = true;
  g.add(booster);

  // Dark aft 33-engine skirt collar & upper vented hot-staging ring
  const aftRing = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.02, r * 1.03, 0.42, 16), mats.tpsFlat);
  aftRing.position.y = 0.21;
  const hotStage = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.015, r * 1.015, 0.26, 16), mats.steelDark);
  hotStage.position.y = bH - 0.10;
  g.add(aftRing, hotStage);

  // 4 waffle grid fins beneath hot-stage ring
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.26), mats.steelDark);
    fin.position.set(Math.sin(a) * (r + 0.12), bH - 0.36, Math.cos(a) * (r + 0.12));
    fin.rotation.y = a;
    g.add(fin);
  }

  if (includeShip) {
    const sy0 = bH + 0.03;
    const shipBody = new THREE.Mesh(new THREE.CylinderGeometry(r, r, sBodyH, 18), mats.steel);
    shipBody.position.y = sy0 + sBodyH * 0.5;
    shipBody.castShadow = true;
    g.add(shipBody);

    // Smooth tangent-ogive Starship nosecone (zero nose docking hat/collar!)
    const pts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const rad = Math.max(0.003, r * Math.pow(Math.max(0, Math.cos(t * Math.PI * 0.5)), 0.7));
      pts.push(new THREE.Vector2(rad, t * sNoseH));
    }
    const nose = new THREE.Mesh(new THREE.LatheGeometry(pts, 18), mats.steel);
    nose.position.y = sy0 + sBodyH;
    nose.castShadow = true;
    g.add(nose);

    // Windward (+Z) black heat-shield hemisphere
    const tpsB = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 1.018, r * 1.018, sBodyH, 16, 1, true, -Math.PI * 0.5, Math.PI),
      mats.tpsFlat
    );
    tpsB.position.y = sy0 + sBodyH * 0.5;
    const tpsN = new THREE.Mesh(new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p.x * 1.018, p.y)), 16, -Math.PI * 0.5, Math.PI), mats.tpsFlat);
    tpsN.position.y = sy0 + sBodyH;
    g.add(tpsB, tpsN);

    // Aft & leeward-shifted forward aero flaps
    [-1, 1].forEach((side) => {
      const af = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.88, 0.045), mats.tpsFlat);
      af.position.set(side * (r + 0.12), sy0 + 0.48, -0.02);
      const ff = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.48, 0.036), mats.tpsFlat);
      ff.position.set(side * (r * 0.78 + 0.08), sy0 + sBodyH + 0.30, -0.09);
      ff.rotation.z = side * 0.28;
      g.add(af, ff);
    });
  }

  let plume = null;
  if (withPlume) {
    const pPts = [];
    const pLen = includeShip ? 6.2 : 3.2;
    const pRad = includeShip ? 0.56 : 0.30;
    for (let i = 14; i >= 0; i--) {
      const a = i / 14;
      const rad = Math.max(0.02, pRad * (0.48 + 0.92 * Math.sin(Math.pow(a, 0.55) * Math.PI)) * Math.pow(1 - a, 0.45));
      pPts.push(new THREE.Vector2(rad, -a * pLen));
    }
    const pMat = createMethanePlumeMaterial({ isCore: true, seed: includeShip ? 1.1 : 4.7 });
    const pMesh = new THREE.Mesh(new THREE.LatheGeometry(pPts, 14), pMat);
    pMesh.position.y = -0.04;
    // Warm amber-white atmospheric sea-level mach-diamond outer flame sleeve
    const flameMat = new THREE.MeshBasicMaterial({
      color: includeShip ? 0xffedd5 : 0xfde68a,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const flameCone = new THREE.Mesh(new THREE.ConeGeometry(pRad * 0.85, pLen * 0.82, 12), flameMat);
    flameCone.rotation.x = Math.PI;
    flameCone.position.y = -pLen * 0.40;
    const pGrp = new THREE.Group();
    pGrp.add(pMesh, flameCone);
    g.add(pGrp);
    plume = { group: pGrp, mat: pMat, flameMat };
  }

  g.scale.setScalar(scale);
  g.userData.plume = plume;
  return g;
}

// Lattice Mechazilla Orbital Launch & Catch Tower (~146 m class)
function createCatchTower(mats, { towerMat, strobeMat, armHeight = 5.4, armsClosed = true } = {}) {
  const g = new THREE.Group();
  const h = 8.9;
  const half = 0.48;

  // 4 corner heavy steel box columns
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.11, h, 0.11), towerMat);
    col.position.set(sx * half, h * 0.5, sz * half);
    col.castShadow = true;
    g.add(col);
  });
  // Horizontal segment deck rings (9 Mechazilla tower modules)
  const tiers = 9;
  const diagLen = Math.hypot(half * 2, h / tiers);
  const diagAng = Math.atan2(half * 2, h / tiers);
  for (let i = 1; i <= tiers; i++) {
    const y = (i / tiers) * h;
    const midY = y - (h / tiers) * 0.5;
    const ring = new THREE.Mesh(new THREE.BoxGeometry(half * 2 + 0.10, 0.08, half * 2 + 0.10), towerMat);
    ring.position.y = y;
    g.add(ring);
    // Crisp cross-braces on front/back faces
    [-half, half].forEach((fz) => {
      const br = new THREE.Mesh(new THREE.BoxGeometry(0.055, diagLen, 0.05), towerMat);
      br.position.set(0, midY, fz);
      br.rotation.z = (i % 2 === 0 ? 1 : -1) * diagAng;
      g.add(br);
    });
  }
  // White internal elevator core & rear drawworks fairing
  const elev = new THREE.Mesh(new THREE.BoxGeometry(0.38, h * 0.94, 0.34), mats.hlsWhite);
  elev.position.set(0, h * 0.47, -0.18);
  g.add(elev);

  // Lightning arrestor spire & blinking red FAA aviation strobe
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.04, 1.35, 6), mats.steelChrome);
  spire.position.y = h + 0.67;
  const strobe = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), strobeMat);
  strobe.position.y = h + 1.35;
  g.add(spire, strobe);

  // Articulated Chopstick Catch Arms Carriage (facing +Z toward launch mount)
  const carriage = new THREE.Group();
  carriage.position.y = armHeight;
  const sled = new THREE.Mesh(new THREE.BoxGeometry(half * 2.45, 0.48, 0.36), mats.steelDark);
  sled.position.z = half + 0.14;
  carriage.add(sled);

  const armL = new THREE.Group();
  armL.position.set(-half * 0.86, 0, half + 0.24);
  const beamL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.24, 1.78), mats.steelDark);
  beamL.position.z = 0.89;
  const railL = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.08, 1.72), mats.steelChrome);
  railL.position.set(0.03, 0.12, 0.89);
  armL.add(beamL, railL);

  const armR = new THREE.Group();
  armR.position.set(half * 0.86, 0, half + 0.24);
  const beamR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.24, 1.78), mats.steelDark);
  beamR.position.z = 0.89;
  const railR = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.08, 1.72), mats.steelChrome);
  railR.position.set(-0.03, 0.12, 0.89);
  armR.add(beamR, railR);

  const openAng = armsClosed ? 0.04 : 0.38;
  armL.rotation.y = -openAng;
  armR.rotation.y = openAng;
  carriage.add(armL, armR);
  g.add(carriage);

  // Quick-disconnect refueling swing arm (mid-height)
  const qdArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 1.32), mats.steelChrome);
  qdArm.position.set(0.18, 4.95, half + 0.66);
  g.add(qdArm);

  g.userData = { carriage, armL, armR, strobe };
  return g;
}

// Miniature yellow lattice crawler crane marking future expansion pads in Phases 1–3
function createConstructionCrane(mats) {
  const g = new THREE.Group();
  const yellow = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.45, metalness: 0.25, side: THREE.DoubleSide });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.38, 0.95), yellow);
  body.position.y = 0.24;
  const boom = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.8, 0.16), yellow);
  boom.position.set(0, 1.95, 0.65);
  boom.rotation.x = 0.32;
  const cab = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.32), mats.steelDark);
  cab.position.set(0.28, 0.42, 0.25);
  g.add(body, boom, cab);
  return g;
}

// =========================================================================
// HERO STAGE 4: SPACEX STARBASE, LOUISIANA (Vermilion Parish / Pecan Island)
// Based on August 2026 disclosures (~125,000 acres, 5 dual-pad complexes =
// 10 initial pads, Freshwater Bayou wharf, LNG/ASU propellant plant, power,
// airport, housing & coastal breakwaters) + community master-plan synthesis.
// =========================================================================
export function createHeroStarbaseLAStage(tex, mats) {
  const stage = new THREE.Group();
  const daySunDir = new THREE.Vector3(0.56, 0.54, 0.63).normalize();

  // Sunlit Gulf Coast sky dome
  stage.add(createGulfSkyDome(daySunDir));

  // Soft sunlit procedural coastal clouds drifting high above the horizon
  const puffTex = createSoftPuffTexture();
  const cloudGroup = new THREE.Group();
  const cloudMat = new THREE.SpriteMaterial({
    map: puffTex,
    color: 0xffffff,
    transparent: true,
    opacity: 0.56,
    depthWrite: false,
    fog: true,
  });
  const rand = mulberry32(20260825);
  const clouds = [];
  for (let i = 0; i < 34; i++) {
    const sp = new THREE.Sprite(cloudMat);
    const x = (rand() - 0.5) * 420;
    const z = -95 - rand() * 190;
    const y = 52 + rand() * 28;
    const w = 36 + rand() * 58;
    sp.position.set(x, y, z);
    sp.scale.set(w, w * (0.28 + rand() * 0.14), 1);
    sp.userData.speed = 0.25 + rand() * 0.35;
    cloudGroup.add(sp);
    clouds.push(sp);
  }
  stage.add(cloudGroup);

  // Broad Vermilion Parish coastal terrain mesh (340 x 340 units)
  const worldSize = 340;
  const laTex = createLouisianaTerrainTextures(worldSize);
  const groundMat = new THREE.MeshStandardMaterial({
    map: laTex.map,
    roughnessMap: laTex.roughnessMap,
    roughness: 0.92,
    metalness: 0.08,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(worldSize, worldSize, 1, 1), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  stage.add(ground);

  // Subtle shimmering coastal Gulf surface highlight plane (south offshore)
  const waterGlintMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f4c75,
    roughness: 0.14,
    metalness: 0.45,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  const gulfPlane = new THREE.Mesh(new THREE.PlaneGeometry(worldSize, 145), waterGlintMat);
  gulfPlane.rotation.x = -Math.PI / 2;
  gulfPlane.position.set(0, 0.03, 100);
  stage.add(gulfPlane);

  // Shared architectural & civil-engineering materials (DoubleSide on open/thin meshes!)
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0xb7bec6, roughness: 0.88, metalness: 0.04, side: THREE.DoubleSide });
  const padSlabMat = new THREE.MeshStandardMaterial({ color: 0x9aa3ad, roughness: 0.84, metalness: 0.06, side: THREE.DoubleSide });
  const fillPadMat = new THREE.MeshStandardMaterial({ color: 0xc2b290, roughness: 0.95, metalness: 0.0, side: THREE.DoubleSide });
  const leveeMat = new THREE.MeshStandardMaterial({ color: 0x6f7d58, roughness: 0.96, metalness: 0.0, side: THREE.DoubleSide });
  const riprapMat = new THREE.MeshStandardMaterial({ color: 0x7b8085, roughness: 0.95, metalness: 0.05, side: THREE.DoubleSide });
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x3b424c, roughness: 0.88, metalness: 0.04 });
  const towerMat = new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.48, metalness: 0.78, side: THREE.DoubleSide });
  const factoryWallMat = new THREE.MeshStandardMaterial({ color: 0xe6ecf2, roughness: 0.46, metalness: 0.18, side: THREE.DoubleSide });
  const factoryRoofMat = new THREE.MeshStandardMaterial({ color: 0xcdd6e0, roughness: 0.62, metalness: 0.22, side: THREE.DoubleSide });
  const glassFacadeMat = new THREE.MeshPhysicalMaterial({
    color: 0x162b44,
    roughness: 0.10,
    metalness: 0.78,
    clearcoat: 1.0,
    side: THREE.DoubleSide,
  });
  const strobeMat = new THREE.MeshBasicMaterial({ color: 0xff3b30, toneMapped: false });
  const craneCyanMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.45, metalness: 0.45, side: THREE.DoubleSide });
  const housingMat = new THREE.MeshStandardMaterial({ color: 0xe8e2d5, roughness: 0.68, metalness: 0.06 });
  const roofDarkMat = new THREE.MeshStandardMaterial({ color: 0x3f4a58, roughness: 0.62, metalness: 0.25 });
  const waterPoolMat = new THREE.MeshStandardMaterial({ color: 0x1e607a, roughness: 0.22, metalness: 0.35 });
  const pipeLoxMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, roughness: 0.35, metalness: 0.55 });
  const pipeCh4Mat = new THREE.MeshStandardMaterial({ color: 0xfcd34d, roughness: 0.35, metalness: 0.55 });

  // Cutaway cryo tank registries (toggled cleanly by global 'C' Cutaway button!)
  const cryoShells = [];
  const cryoLiquids = [];
  const addCryoTank = (parent, x, baseY, z, rad, bodyH, type = 'lox', fill = 0.82) => {
    const isLox = type === 'lox';
    const isLn2 = type === 'ln2';
    const shellGeo = new THREE.CylinderGeometry(rad, rad, bodyH, 20);
    const shell = new THREE.Mesh(shellGeo, isLn2 ? mats.whitePaint : mats.hlsWhite);
    shell.position.set(x, baseY + bodyH * 0.5, z);
    shell.castShadow = true;
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(rad, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
      mats.hlsWhite
    );
    dome.scale.set(1, 0.46, 1);
    dome.position.set(x, baseY + bodyH, z);
    parent.add(shell, dome);

    const bandMat = isLox ? mats.loxBand : isLn2 ? mats.truss : mats.ch4Band;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(rad * 1.03, rad * 1.03, Math.max(0.11, bodyH * 0.14), 20, 1, true), bandMat);
    band.position.set(x, baseY + bodyH * 0.72, z);
    parent.add(band);

    if (!isLn2) {
      cryoShells.push(shell, dome);
      const lh = bodyH * 0.88 * fill;
      const liq = new THREE.Mesh(
        new THREE.CylinderGeometry(rad * 0.84, rad * 0.84, lh, 16),
        isLox ? mats.loxLiquid : mats.ch4Liquid
      );
      liq.position.set(x, baseY + 0.06 + lh * 0.5, z);
      liq.visible = false;
      parent.add(liq);
      cryoLiquids.push(liq);
    }
  };

  // Helper: elevated graded fill pad ringed by uniform-slope axis-aligned hurricane surge-protection levee
  const addLeveedIsland = (parent, x, z, w, d, h = 0.42, mat = concreteMat, apron = 1.15) => {
    const lh = h + 0.10;
    const geo = new THREE.BoxGeometry(w, lh, d);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      if (pos.getY(i) < 0) {
        pos.setX(i, pos.getX(i) + Math.sign(pos.getX(i)) * apron);
        pos.setZ(i, pos.getZ(i) + Math.sign(pos.getZ(i)) * apron);
      } else {
        pos.setX(i, pos.getX(i) + Math.sign(pos.getX(i)) * (apron * 0.28));
        pos.setZ(i, pos.getZ(i) + Math.sign(pos.getZ(i)) * (apron * 0.28));
      }
    }
    geo.computeVertexNormals();
    const levee = new THREE.Mesh(geo, leveeMat);
    levee.position.set(x, lh * 0.5, z);
    levee.receiveShadow = true;
    const slab = new THREE.Mesh(new THREE.BoxGeometry(w, h + 0.03, d), mat);
    slab.position.set(x, h * 0.5 + 0.11, z);
    slab.receiveShadow = true;
    parent.add(levee, slab);
  };

  // ---- 1. OFFSHORE ROCK SHORELINE-PROTECTION BREAKWATERS & MARSH RESTORATION CELLS ----
  for (let i = 0; i < 11; i++) {
    const bx = -44 + i * 8.4;
    const bz = gulfShoreZ(bx) + 4.4 + (i % 2) * 0.7;
    const bw = 5.4;
    const rock = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.82, 0.52, 8), riprapMat);
    rock.scale.set(bw * 0.62, 1, 1.0);
    rock.position.set(bx, 0.20, bz);
    rock.rotation.y = Math.sin(bx * 0.03) * 0.15;
    rock.castShadow = true;
    rock.receiveShadow = true;
    stage.add(rock);
    // Thin white wave-break foam accent along seaward edge
    const surf = new THREE.Mesh(
      new THREE.PlaneGeometry(bw * 1.08, 0.65),
      new THREE.MeshBasicMaterial({ color: 0xe6f2fa, transparent: true, opacity: 0.42, depthWrite: false })
    );
    surf.rotation.x = -Math.PI / 2;
    surf.position.set(bx, 0.05, bz + 0.85);
    stage.add(surf);
  }
  // Dual armored stone entrance jetties protecting mouth of Freshwater Bayou Canal
  [43.4, 50.6].forEach((jx) => {
    const jetty = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.56, 15.5), riprapMat);
    jetty.position.set(jx, 0.24, 30.5);
    jetty.castShadow = true;
    jetty.receiveShadow = true;
    stage.add(jetty);
  });
  // Dredged-material wetland restoration marsh cells (west buffer near Rockefeller edge)
  [[-49, 2, 11, 7], [-51, -8, 12, 8], [-48, -19, 10, 7]].forEach(([mx, mz, mw, md]) => {
    const rim = new THREE.Mesh(new THREE.BoxGeometry(mw, 0.28, md), leveeMat);
    rim.position.set(mx, 0.14, mz);
    const innerWater = new THREE.Mesh(
      new THREE.PlaneGeometry(mw - 1.4, md - 1.4),
      new THREE.MeshStandardMaterial({ color: 0x3b6e56, roughness: 0.62, metalness: 0.15 })
    );
    innerWater.rotation.x = -Math.PI / 2;
    innerWater.position.set(mx, 0.29, mz);
    stage.add(rim, innerWater);
  });

  // ---- 2. RAISED HEAVY-HAUL ROAD CORRIDOR (~16-mi connector) & LA-82 CHENIER HIGHWAY ----
  // Main east-west SpaceX heavy-haul causeway linking Freshwater Bayou Wharf to all 5 launch complexes
  addLeveedIsland(stage, 3.0, -2.2, 81.0, 2.3, 0.26, roadMat);
  // Parallel insulated elevated cryogenic trunk pipeline (LOX cyan + liquid methane amber) feeding LC-1..LC-5
  const trunkLox = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 70.5, 10), pipeLoxMat);
  trunkLox.rotation.z = Math.PI / 2;
  trunkLox.position.set(0, 0.68, -0.45);
  const trunkCh4 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 70.5, 10), pipeCh4Mat);
  trunkCh4.rotation.z = Math.PI / 2;
  trunkCh4.position.set(0, 0.68, -0.02);
  stage.add(trunkLox, trunkCh4);
  for (let px = -34; px <= 34; px += 4.25) {
    const bent = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.66, 0.85), mats.steelDark);
    bent.position.set(px, 0.33, -0.24);
    stage.add(bent);
  }
  // Northern regional Louisiana Highway 82 running east-west along the Pecan Island chenier ridge
  const la82 = new THREE.Mesh(new THREE.BoxGeometry(190, 0.18, 1.65), roadMat);
  la82.position.set(-14, 0.10, -39.2);
  stage.add(la82);
  for (let rx = -98; rx <= 72; rx += 4.2) {
    const dash = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.14), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    dash.rotation.x = -Math.PI / 2;
    dash.position.set(rx, 0.20, -39.2);
    stage.add(dash);
  }
  // North-south campus access road tying LA-82 -> airport/housing -> heavy-haul corridor
  const accessRd = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.24, 37.5), roadMat);
  accessRd.position.set(-19.2, 0.14, -20.8);
  stage.add(accessRd);
  const eastRd = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.26, 21.0), roadMat);
  eastRd.position.set(34.5, 0.15, -12.5);
  stage.add(eastRd);

  // ---- 3. FIVE DUAL-PAD STARSHIP LAUNCH COMPLEXES (LC-1 .. LC-5 = 10 INITIAL PADS!) ----
  // Activated east-to-west from Freshwater Bayou wharf as phases mature (P1: 2 -> P2: 3 -> P3: 4 -> P4: all 5!)
  const complexSpecs = [
    { id: 'LC-1', x: 17.5,  z: 14.0, minPhase: 1, stackA: 'catch',  stackB: 'full' },
    { id: 'LC-2', x: 0.0,   z: 15.2, minPhase: 1, stackA: 'full',   stackB: 'launch' },
    { id: 'LC-3', x: -17.5, z: 14.2, minPhase: 2, stackA: 'full',   stackB: 'booster' },
    { id: 'LC-4', x: 34.5,  z: 12.2, minPhase: 3, stackA: 'full',   stackB: 'full' },
    { id: 'LC-5', x: -34.5, z: 12.4, minPhase: 4, stackA: 'booster', stackB: 'full' },
  ];

  const complexGroups = [];
  let launchStack = null;
  let launchOrigin = new THREE.Vector3();
  let catchBooster = null;
  let catchOrigin = new THREE.Vector3();
  let catchTowerRef = null;
  const steamPuffs = [];

  complexSpecs.forEach((sp, cIdx) => {
    // Connecting heavy-haul spur causeway & trunk pipe taps from main corridor (z = -2.2) south to launch island
    const spurLen = sp.z - 4.8 - (-2.2);
    addLeveedIsland(stage, sp.x, -2.2 + spurLen * 0.5, 2.2, spurLen + 1.0, 0.28, roadMat);
    const tapL = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, spurLen + 2.0, 8), pipeLoxMat);
    tapL.rotation.x = Math.PI / 2;
    tapL.position.set(sp.x - 1.35, 0.62, -0.45 + spurLen * 0.5);
    const tapC = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, spurLen + 2.0, 8), pipeCh4Mat);
    tapC.rotation.x = Math.PI / 2;
    tapC.position.set(sp.x - 1.05, 0.62, -0.02 + spurLen * 0.5);
    stage.add(tapL, tapC);

    // Always-visible coastal fill footprint + levee ring
    const baseY = 0.50;
    addLeveedIsland(stage, sp.x, sp.z, 13.6, 9.6, 0.42, padSlabMat);

    // Active built-out dual-pad complex group
    const activeGrp = new THREE.Group();
    activeGrp.position.set(sp.x, baseY, sp.z);
    stage.add(activeGrp);

    // Future under-construction graded fill overlay (shown before complex activates in Phases 1–3)
    const buildGrp = new THREE.Group();
    buildGrp.position.set(sp.x, baseY, sp.z);
    const sandCover = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.08, 9.2), fillPadMat);
    sandCover.position.y = 0.04;
    const crane1 = createConstructionCrane(mats);
    crane1.position.set(-3.2, 0.08, 0.6);
    crane1.rotation.y = 0.6 + cIdx;
    const crane2 = createConstructionCrane(mats);
    crane2.position.set(3.4, 0.08, -0.8);
    crane2.rotation.y = -0.9 - cIdx * 0.4;
    buildGrp.add(sandCover, crane1, crane2);
    [-3.6, 3.6].forEach((ox) => {
      const fdn = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.35, 16), concreteMat);
      fdn.rotation.x = -Math.PI / 2;
      fdn.position.set(ox, 0.10, 1.8);
      buildGrp.add(fdn);
    });
    stage.add(buildGrp);

    // Two Orbital Launch & Catch Pads (Pad A left, Pad B right)
    [[-3.6, sp.stackA], [3.6, sp.stackB]].forEach(([px, mode]) => {
      // Raised reinforced-concrete flame trench mount (dual exhaust bays pointing toward Gulf & inland berm)
      const deck = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.92, 2.9), concreteMat);
      deck.position.set(px, 0.46, 1.85);
      deck.castShadow = true;
      deck.receiveShadow = true;
      const trenchHole = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.72, 3.02), mats.raptorCavity);
      trenchHole.position.set(px, 0.36, 1.85);
      const olmRing = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.72, 0.34, 18), mats.steelDark);
      olmRing.position.set(px, 1.04, 1.85);
      const chuteS = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.18, 1.9), mats.steelDark);
      chuteS.position.set(px, 0.10, 3.9);
      activeGrp.add(deck, trenchHole, olmRing, chuteS);

      // Mechazilla launch & catch tower directly behind flame trench mount (arms reach +Z over mount!)
      const tower = createCatchTower(mats, {
        towerMat,
        strobeMat,
        armHeight: mode === 'catch' ? 6.0 : 5.45,
        armsClosed: mode !== 'catch' && mode !== 'launch',
      });
      tower.position.set(px, 0, 0.25);
      activeGrp.add(tower);

      const mountTopY = baseY + 1.20;
      if (mode === 'full' || mode === 'booster') {
        const st = createStarbaseStack(mats, { includeShip: mode === 'full', scale: 0.92, soot: mode === 'booster' });
        st.position.set(px, 1.20, 1.85);
        activeGrp.add(st);
      } else if (mode === 'launch') {
        launchStack = createStarbaseStack(mats, { includeShip: true, scale: 0.92, withPlume: true });
        launchOrigin.set(sp.x + px, mountTopY, sp.z + 1.85);
        launchStack.position.copy(launchOrigin);
        stage.add(launchStack);
        // Water-deluge horizontal billowing steam plume sprites at flame-trench mouth
        for (let s = 0; s < 14; s++) {
          const sm = new THREE.SpriteMaterial({
            map: puffTex,
            color: s < 4 ? 0xfff3dc : 0xf4f8fc,
            transparent: true,
            opacity: 0,
            depthWrite: false,
          });
          const p = new THREE.Sprite(sm);
          const dirX = (s % 2 === 0 ? 1 : -1) * (0.4 + (s % 5) * 0.42);
          const dirZ = 0.85 + (s % 3) * 0.48;
          p.userData = { seed: s / 14, dirX, dirZ };
          stage.add(p);
          steamPuffs.push(p);
        }
      } else if (mode === 'catch') {
        catchBooster = createStarbaseStack(mats, { includeShip: false, scale: 0.92, soot: true, withPlume: true });
        catchOrigin.set(sp.x + px, mountTopY + 1.65, sp.z + 1.85);
        catchBooster.position.copy(catchOrigin);
        catchTowerRef = tower;
        stage.add(catchBooster);
      }
    });

    // Reinforced central blast divider wall shielding adjacent twin pads during rapid launches
    const divWall = new THREE.Mesh(new THREE.BoxGeometry(0.55, 2.25, 5.8), concreteMat);
    divWall.position.set(0, 1.12, 1.45);
    divWall.castShadow = true;
    divWall.receiveShadow = true;
    activeGrp.add(divWall);

    // Local pad cryogenic tank farm behind the two towers (4 LOX + 3 liquid methane + 2 LN2 + deluge water pond)
    [-5.0, -4.05, -3.1, -2.15].forEach((tx, idx) => addCryoTank(activeGrp, tx, 0, -2.85, 0.36, 1.75, 'lox', 0.72 + (idx % 2) * 0.16));
    [2.15, 3.1, 4.05].forEach((tx, idx) => addCryoTank(activeGrp, tx, 0, -2.85, 0.36, 1.75, 'ch4', 0.76 + (idx % 2) * 0.12));
    [-1.0, -0.25].forEach((tx) => addCryoTank(activeGrp, tx, 0, -3.2, 0.24, 1.45, 'ln2'));
    const delugeBasin = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.38, 18), waterPoolMat);
    delugeBasin.position.set(5.35, 0.19, -2.95);
    const basinRim = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.08, 6, 18), concreteMat);
    basinRim.rotation.x = Math.PI / 2;
    basinRim.position.set(5.35, 0.38, -2.95);
    activeGrp.add(delugeBasin, basinRim);

    complexGroups.push({ spec: sp, activeGrp, buildGrp });
  });

  // ---- 4. STARFACTORY & TOWERING GIGABAYS (Center-East inland, x = +16, z = -15.5) ----
  const prodGroup = new THREE.Group();
  prodGroup.position.set(16.0, 0, -15.5);
  stage.add(prodGroup);
  addLeveedIsland(prodGroup, 0, 0, 29.5, 15.8, 0.38, concreteMat);

  // Main Starfactory manufacturing hall (clean white industrial bays + rooftop solar + dark perimeter glass)
  const sfBase = new THREE.Mesh(new THREE.BoxGeometry(16.5, 1.95, 10.6), factoryWallMat);
  sfBase.position.set(-4.8, 0.46 + 0.975, -0.8);
  sfBase.castShadow = true;
  sfBase.receiveShadow = true;
  const sfRoof = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.14, 10.9), factoryRoofMat);
  sfRoof.position.set(-4.8, 0.46 + 1.98, -0.8);
  const sfSolar = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.06, 8.2), mats.solar);
  sfSolar.position.set(-4.8, 0.46 + 2.08, -0.8);
  const sfGlass = new THREE.Mesh(new THREE.BoxGeometry(16.56, 0.56, 10.66), glassFacadeMat);
  sfGlass.position.set(-4.8, 0.46 + 1.48, -0.8);
  prodGroup.add(sfBase, sfRoof, sfSolar, sfGlass);

  // Phase 2+ Starfactory wing expansion
  const sfWing = new THREE.Group();
  const wHall = new THREE.Mesh(new THREE.BoxGeometry(8.8, 1.95, 6.2), factoryWallMat);
  wHall.position.set(-8.6, 0.46 + 0.975, -5.6);
  wHall.castShadow = true;
  const wSolar = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.06, 4.8), mats.solar);
  wSolar.position.set(-8.6, 0.46 + 2.02, -5.6);
  sfWing.add(wHall, wSolar);
  prodGroup.add(sfWing);

  // Towering glass-cornered Gigabay integration towers (1 in P1 -> 2 in P2 -> 3 in P3 -> 4 in P4!)
  const gigabays = [];
  const gbPositions = [
    [6.6,  2.8], // Gigabay 1 (Phase 1+)
    [11.4, 2.8], // Gigabay 2 (Phase 2+)
    [6.6, -3.2], // Gigabay 3 (Phase 3+)
    [11.4, -3.2],// Gigabay 4 (Phase 4)
  ];
  gbPositions.forEach(([gx, gz]) => {
    const gb = new THREE.Group();
    gb.position.set(gx, 0.46, gz);
    const gh = 5.95; // ~115 m tall vertical Starship/Booster integration Gigabay!
    const core = new THREE.Mesh(new THREE.BoxGeometry(3.75, gh, 3.75), factoryWallMat);
    core.position.y = gh * 0.5;
    core.castShadow = true;
    core.receiveShadow = true;
    const crown = new THREE.Mesh(new THREE.BoxGeometry(3.92, 0.62, 3.92), glassFacadeMat);
    crown.position.y = gh - 0.36;
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.45, gh * 0.80, 0.08), mats.steelDark);
    door.position.set(0, gh * 0.40, 1.88);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(3.96, 0.14, 3.96), roofDarkMat);
    roof.position.y = gh + 0.04;
    // Vertical glass glazing strips on corners
    [[-1.78, 1.78], [1.78, 1.78], [-1.78, -1.78], [1.78, -1.78]].forEach(([cx, cz]) => {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.32, gh * 0.92, 0.32), glassFacadeMat);
      strip.position.set(cx, gh * 0.46, cz);
      gb.add(strip);
    });
    gb.add(core, crown, door, roof);
    prodGroup.add(gb);
    gigabays.push(gb);
  });

  // ---- 5. CENTRAL PROPELLANT PRODUCTION PLANT (LNG Methane Liquefaction + Air Separation Units) ----
  const propGroup = new THREE.Group();
  propGroup.position.set(-9.2, 0, -14.8);
  stage.add(propGroup);
  addLeveedIsland(propGroup, 0, 0, 16.4, 15.2, 0.38, concreteMat);

  // Incoming Louisiana regional natural gas feed pipeline from the north
  const gasFeed = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 34, 10), pipeCh4Mat);
  gasFeed.rotation.x = Math.PI / 2;
  gasFeed.position.set(-1.5, 0.62, -24.5);
  propGroup.add(gasFeed);

  // Air Separation Unit (ASU) distillation cold-boxes (producing subcooled LOX from ambient air)
  [-5.8, -3.7, -1.6].forEach((ax, idx) => {
    const h = 4.2 + (idx === 1 ? 1.0 : 0);
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.45, h, 1.45), mats.hlsWhite);
    box.position.set(ax, 0.46 + h * 0.5, -4.0);
    box.castShadow = true;
    const band = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.34, 1.52), mats.loxBand);
    band.position.set(ax, 0.46 + h - 0.65, -4.0);
    propGroup.add(box, band);
  });

  // Natural gas LNG / liquid methane liquefaction trains + slender industrial flare stack
  [1.6, 4.0, 6.2].forEach((lx) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.54, 4.5, 16), mats.steelChrome);
    col.position.set(lx, 0.46 + 2.25, -4.2);
    col.castShadow = true;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.50, 0.32, 16), mats.ch4Band);
    band.position.set(lx, 0.46 + 3.45, -4.2);
    const finFan = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.85, 2.2), mats.steelDark);
    finFan.position.set(lx, 0.46 + 0.45, -1.7);
    propGroup.add(col, band, finFan);
  });
  const flarePole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.11, 6.4, 8), mats.steelDark);
  flarePole.position.set(7.1, 0.46 + 3.2, -6.2);
  const flareTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xfb923c, toneMapped: false })
  );
  flareTip.position.set(7.1, 0.46 + 6.52, -6.2);
  propGroup.add(flarePole, flareTip);

  // Mega full-containment domed cryogenic LOX (4x cyan) & liquid methane (2x amber) storage tanks (cutaway-enabled!)
  [-5.6, -3.2, -0.8, 1.6].forEach((tx, idx) => addCryoTank(propGroup, tx, 0.46, 3.2, 1.04, 2.55, 'lox', 0.80 + (idx % 2) * 0.08));
  [4.1, 6.4].forEach((tx, idx) => addCryoTank(propGroup, tx, 0.46, 3.2, 1.00, 2.55, 'ch4', 0.86 - idx * 0.08));

  // Connect propellant mega-farm directly south into main cryogenic trunk line
  const feedOutL = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 11.2, 10), pipeLoxMat);
  feedOutL.rotation.x = Math.PI / 2;
  feedOutL.position.set(-1.4, 0.68, 9.2);
  const feedOutC = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 11.4, 10), pipeCh4Mat);
  feedOutC.rotation.x = Math.PI / 2;
  feedOutC.position.set(4.6, 0.68, 9.4);
  propGroup.add(feedOutL, feedOutC);

  // ---- 6. ON-SITE POWER GENERATION PLANT & SOLAR MICROGRID (West inland, x = -29.5, z = -14.8) ----
  const pwrGroup = new THREE.Group();
  pwrGroup.position.set(-29.5, 0, -14.8);
  stage.add(pwrGroup);
  addLeveedIsland(pwrGroup, 0, 0, 16.5, 14.2, 0.36, concreteMat);
  // Combined-cycle natural gas turbine powerhouse hall + exhaust stacks
  const turbHall = new THREE.Mesh(new THREE.BoxGeometry(10.8, 1.8, 4.6), factoryWallMat);
  turbHall.position.set(-1.8, 0.44 + 0.9, -3.4);
  turbHall.castShadow = true;
  pwrGroup.add(turbHall);
  for (let i = 0; i < 4; i++) {
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 4.3, 12), mats.steelChrome);
    stack.position.set(-5.6 + i * 2.5, 0.44 + 2.15, -0.4);
    stack.castShadow = true;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 0.22, 12), mats.steelDark);
    cap.position.set(-5.6 + i * 2.5, 0.44 + 4.25, -0.4);
    pwrGroup.add(stack, cap);
  }
  const coolBank = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.35, 5.4), mats.steelDark);
  coolBank.position.set(5.4, 0.44 + 0.68, -3.2);
  pwrGroup.add(coolBank);
  // Adjacent rows of tilted utility solar array panels
  for (let row = 0; row < 3; row++) {
    const arr = new THREE.Mesh(new THREE.BoxGeometry(14.0, 0.08, 1.15), mats.solar);
    arr.position.set(0, 0.95, 2.3 + row * 1.8);
    arr.rotation.x = 0.28;
    pwrGroup.add(arr);
  }

  // ---- 7. ON-SITE SPACEPORT AIRPORT & RUNWAY (North-Center, x = +3.5, z = -31.8) ----
  const airGroup = new THREE.Group();
  airGroup.position.set(3.5, 0, -31.8);
  stage.add(airGroup);
  addLeveedIsland(airGroup, 0, 0, 41.5, 7.2, 0.32, leveeMat);
  const rwyTex = createRunwayTexture();
  const rwy = new THREE.Mesh(
    new THREE.PlaneGeometry(39.0, 2.75),
    new THREE.MeshStandardMaterial({ map: rwyTex, roughness: 0.85, metalness: 0.04 })
  );
  rwy.rotation.x = -Math.PI / 2;
  rwy.position.set(0, 0.42, -1.45);
  rwy.receiveShadow = true;
  const taxi = new THREE.Mesh(new THREE.PlaneGeometry(31.0, 0.92), roadMat);
  taxi.rotation.x = -Math.PI / 2;
  taxi.position.set(0, 0.41, 1.25);
  const apron = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 2.2), concreteMat);
  apron.rotation.x = -Math.PI / 2;
  apron.position.set(-8.5, 0.41, 2.15);
  airGroup.add(rwy, taxi, apron);
  // Runway connector exits
  [-14.5, -5.0, 5.0, 14.5].forEach((ex) => {
    const conn = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 2.2), roadMat);
    conn.rotation.x = -Math.PI / 2;
    conn.position.set(ex, 0.405, -0.05);
    airGroup.add(conn);
  });
  // Twin curved-roof hangars + ATC tower
  [-11.2, -7.8].forEach((hx) => {
    const hg = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.95, 1.65), factoryWallMat);
    hg.position.set(hx, 0.88, 2.55);
    hg.castShadow = true;
    const rf = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.12, 1.75), roofDarkMat);
    rf.position.set(hx, 1.38, 2.55);
    airGroup.add(hg, rf);
  });
  const atcStem = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 2.4, 8), factoryWallMat);
  atcStem.position.set(-4.5, 1.6, 2.55);
  const atcCab = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.36, 0.48, 8), glassFacadeMat);
  atcCab.position.set(-4.5, 2.95, 2.55);
  const atcRoof = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.08, 8), roofDarkMat);
  atcRoof.position.set(-4.5, 3.22, 2.55);
  airGroup.add(atcStem, atcCab, atcRoof);
  // Tiny parked white transport jet on ramp
  const jet = new THREE.Group();
  const jBody = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.35, 8), mats.hlsWhite);
  jBody.rotation.z = Math.PI / 2;
  const jWing = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.03, 1.25), mats.hlsWhite);
  const jTail = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.04), mats.loxBand);
  jTail.position.set(-0.56, 0.16, 0);
  jet.add(jBody, jWing, jTail);
  jet.position.set(-9.6, 0.56, 1.38);
  jet.rotation.y = 0.22;
  airGroup.add(jet);

  // ---- 8. EMPLOYEE HOUSING / STARBASE VILLAGE (Northwest chenier edge, x = -30.5, z = -30.5) ----
  const village = new THREE.Group();
  village.position.set(-30.5, 0, -30.5);
  stage.add(village);
  addLeveedIsland(village, 0, 0, 17.8, 10.6, 0.34, new THREE.MeshStandardMaterial({ color: 0x5c7749, roughness: 0.92 }));
  // Elevated modern coastal apartment blocks & employee townhome rows
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 5; col++) {
      const isApt = row === 0 && col < 3;
      const bw = isApt ? 2.6 : 1.75;
      const bd = isApt ? 1.65 : 1.15;
      const bh = isApt ? 1.55 : 0.78;
      const bx = -6.2 + col * 3.1;
      const bz = -2.9 + row * 2.95;
      const bldg = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), housingMat);
      bldg.position.set(bx, 0.42 + bh * 0.5, bz);
      bldg.castShadow = true;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.14, 0.12, bd + 0.14), roofDarkMat);
      roof.position.set(bx, 0.42 + bh + 0.06, bz);
      village.add(bldg, roof);
    }
  }

  // ---- 9. FRESHWATER BAYOU DEEP-WATER BARGE WHARF & ANIMATED HARDWARE BARGE (East, x = +40.5) ----
  const portGrp = new THREE.Group();
  portGrp.position.set(40.2, 0, -6.5);
  stage.add(portGrp);
  addLeveedIsland(portGrp, -1.6, 0, 8.2, 16.5, 0.44, concreteMat);
  const quay = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.95, 16.5), padSlabMat);
  quay.position.set(2.8, 0.32, 0);
  quay.receiveShadow = true;
  portGrp.add(quay);
  // Dual tall maritime heavy-lift gantry cranes overhanging Freshwater Bayou Canal
  [-4.2, 3.6].forEach((cz) => {
    const cg = new THREE.Group();
    cg.position.set(2.4, 0.52, cz);
    [[-0.5, -0.7], [0.5, -0.7], [-0.5, 0.7], [0.5, 0.7]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.6, 0.14), craneCyanMat);
      leg.position.set(lx, 1.8, lz);
      leg.castShadow = true;
      cg.add(leg);
    });
    const boom = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.24, 0.52), craneCyanMat);
    boom.position.set(1.2, 3.55, 0);
    boom.castShadow = true;
    const apex = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.95, 1.1), factoryWallMat);
    apex.position.set(0, 4.05, 0);
    cg.add(boom, apex);
    portGrp.add(cg);
  });
  // Staged gleaming Starship barrel ring sections in wharf laydown yard
  for (let i = 0; i < 4; i++) {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.95, 16), mats.steel);
    ring.position.set(-2.4 + (i % 2) * 1.15, 0.98, -2.5 + Math.floor(i / 2) * 1.35);
    ring.castShadow = true;
    portGrp.add(ring);
  }

  // Animated heavy coastal ocean transport barge gliding along Freshwater Bayou carrying Starship sections!
  const barge = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.42, 6.2), mats.steelDark);
  hull.position.y = 0.20;
  hull.castShadow = true;
  const deck = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 5.9), padSlabMat);
  deck.position.y = 0.43;
  const cargo1 = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.40, 1.85, 16), mats.steel);
  cargo1.position.set(0, 1.38, -1.1);
  cargo1.castShadow = true;
  const cargo2 = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.40, 1.85, 16), mats.steel);
  cargo2.position.set(0, 1.38, 1.1);
  cargo2.castShadow = true;
  const tug = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.65, 1.45), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.55 }));
  tug.position.set(0, 0.34, 3.85);
  const tugCab = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.55, 0.78), mats.hlsWhite);
  tugCab.position.set(0, 0.88, 3.85);
  barge.add(hull, deck, cargo1, cargo2, tug, tugCab);
  barge.position.set(47.0, 0.02, 16.0);
  stage.add(barge);

  // ---- 10. PHASE-AWARE 3D CALLOUT LABELS ----
  const labels = [
    { pos: new THREE.Vector3(8.5, 11.4, 15.0), text: 'Launch Complexes (2 Active · 4 Pads)', sub: 'Phase 1 · LC-1 & LC-2 · 3 future pads in build', color: '#a855f7', phaseMax: 1 },
    { pos: new THREE.Vector3(0.0, 11.4, 15.2), text: 'Launch Complexes (3 Active · 6 Pads)', sub: 'Phase 2 · LC-1 to LC-3 online · 2 in build', color: '#a855f7', phaseMin: 2, phaseMax: 2 },
    { pos: new THREE.Vector3(0.0, 11.4, 15.2), text: 'Launch Complexes (4 Active · 8 Pads)', sub: 'Phase 3 · LC-1 to LC-4 online · Dual catch towers', color: '#a855f7', phaseMin: 3, phaseMax: 3 },
    { pos: new THREE.Vector3(0.0, 11.4, 15.2), text: '5 Dual-Pad Complexes (10 Pads)', sub: 'Full plan · Up to ~30 flights/day target · SE azimuth', color: '#a855f7', phaseMin: 4 },
    { pos: new THREE.Vector3(18.5, 9.2, -14.5), text: 'Starfactory & Gigabay', sub: '1 vertical integration bay · Scales to 4 bays', color: '#38bdf8', phaseMax: 1 },
    { pos: new THREE.Vector3(18.5, 9.2, -14.5), text: 'Starfactory & 2 Gigabays', sub: 'High-rate V4 ship & booster assembly', color: '#38bdf8', phaseMin: 2, phaseMax: 2 },
    { pos: new THREE.Vector3(18.5, 9.2, -14.5), text: 'Starfactory & 3 Gigabays', sub: 'High-rate V4 ship & booster assembly', color: '#38bdf8', phaseMin: 3, phaseMax: 3 },
    { pos: new THREE.Vector3(18.5, 9.2, -14.5), text: 'Starfactory & 4 Gigabays', sub: 'Full-scale V4 vertical integration complex', color: '#38bdf8', phaseMin: 4 },
    { pos: new THREE.Vector3(-4.5, 5.2, -9.8), text: 'Methane & Air Separation Plant', sub: 'Pipeline gas → methane & LOX · Press C cutaway', color: '#f59e0b' },
    { pos: new THREE.Vector3(-42.0, 0.8, 4.0), text: 'On-Site Power Plant', sub: 'Combined-cycle turbines & solar microgrid', color: '#10b981' },
    { pos: new THREE.Vector3(6.0, 5.4, -32.2), text: 'Spaceport Airport', sub: 'Dedicated runway & logistics hangars', color: '#e2e8f0' },
    { pos: new THREE.Vector3(-19.5, 4.8, -32.0), text: 'Starbase Village', sub: 'Employee housing · Near LA-82', color: '#fde68a' },
    { pos: new THREE.Vector3(41.0, 6.2, -4.5), text: 'Freshwater Bayou Wharf', sub: 'Deep-water barge port & heavy-haul road', color: '#7dd3fc' },
    { pos: new THREE.Vector3(-18.0, 1.4, 32.2), text: 'Coastal Breakwaters', sub: 'Shoreline protection & marsh restoration', color: '#94a3b8' },
  ];

  let animClock = 0;
  stage.userData = {
    labels,
    daySunDir,
    setCutaway: (on) => {
      cryoShells.forEach((m) => {
        m.material = on ? mats.steelCutaway : mats.hlsWhite;
      });
      cryoLiquids.forEach((l) => (l.visible = on));
    },
    setPhase: (phase) => {
      complexGroups.forEach(({ spec, activeGrp, buildGrp }) => {
        const active = phase >= spec.minPhase;
        activeGrp.visible = active;
        buildGrp.visible = !active;
      });
      sfWing.visible = phase >= 2;
      gigabays.forEach((gb, idx) => (gb.visible = phase >= idx + 1));
    },
    update: (dt) => {
      animClock += dt;

      // Aviation tower strobe heartbeat
      strobeMat.color.setHex(Math.sin(animClock * 4.2) > 0.35 ? 0xff3b30 : 0x450a0a);

      // Gentle cloud drift along the Gulf breeze
      for (const sp of clouds) {
        sp.position.x += sp.userData.speed * dt;
        if (sp.position.x > 215) sp.position.x = -215;
      }

      // Live launching 150 m Starship V4 full stack pitching SE (+X, +Z) over the Gulf of Mexico (14 s loop)
      if (launchStack) {
        const u = (animClock / 14.0) % 1.0;
        const pl = launchStack.userData.plume;
        if (u < 0.14) {
          // Hold-down ignition & pad-clear spool-up
          const ign = u / 0.14;
          launchStack.position.copy(launchOrigin);
          launchStack.position.x += (Math.sin(animClock * 90) * 0.025) * ign;
          launchStack.rotation.set(0, 0, 0);
          launchStack.visible = true;
          launchStack.scale.setScalar(0.92);
          pl.group.visible = ign > 0.18;
          pl.mat.uniforms.uTime.value = animClock;
          pl.mat.uniforms.uIntensity.value = ign * 1.1;
          pl.flameMat.opacity = ign * 0.85;
        } else if (u < 0.86) {
          const f = (u - 0.14) / 0.72;
          const rise = Math.pow(f, 2.05) * 62.0;
          const downrange = Math.pow(f, 2.65) * 32.0;
          launchStack.position.set(
            launchOrigin.x + downrange * 0.78,
            launchOrigin.y + rise,
            launchOrigin.z + downrange * 0.62
          );
          // Smooth gravity turn toward southeast open-Gulf corridor
          const pitch = Math.min(0.68, Math.pow(f, 1.45) * 0.78);
          launchStack.rotation.set(pitch * 0.52, 0, -pitch * 0.68);
          const fade = f > 0.84 ? Math.max(0.05, (1 - f) / 0.16) : 1.0;
          launchStack.scale.setScalar(0.92 * fade);
          launchStack.visible = true;
          pl.group.visible = true;
          pl.mat.uniforms.uTime.value = animClock;
          pl.mat.uniforms.uIntensity.value = 1.15 * fade;
          pl.flameMat.opacity = 0.85 * fade;
        } else {
          launchStack.visible = false;
        }

        // Flame-trench water-deluge billowing steam plume during ignition & liftoff
        const steamActive = u < 0.56 ? (u < 0.12 ? u / 0.12 : 1.0 - (u - 0.12) / 0.44) : 0;
        for (const p of steamPuffs) {
          if (steamActive <= 0.01) {
            p.visible = false;
            continue;
          }
          p.visible = true;
          const age = (u * 2.4 + p.userData.seed) % 1.0;
          const spread = 1.0 + age * 7.4;
          p.position.set(
            launchOrigin.x + p.userData.dirX * spread,
            0.95 + age * 2.8,
            launchOrigin.z + p.userData.dirZ * spread
          );
          const sc = 1.35 + age * 4.4;
          p.scale.set(sc * 1.25, sc * 0.82, 1);
          p.material.opacity = steamActive * (1.0 - age) * 0.62;
        }
      }

      // Live returning Super Heavy booster descending smoothly into LC-1 Pad A chopstick catch arms (16 s loop)
      if (catchBooster && catchTowerRef) {
        const u = ((animClock + 5.5) / 16.0) % 1.0;
        const pl = catchBooster.userData.plume;
        if (u < 0.58) {
          const f = 1.0 - u / 0.58; // 1 -> high approach, 0 -> seated between chopsticks
          const alt = Math.pow(f, 2.0) * 46.0;
          const lat = Math.pow(f, 2.2) * 10.5;
          catchBooster.position.set(catchOrigin.x + lat * 0.7, catchOrigin.y + alt, catchOrigin.z + lat * 0.5);
          const tilt = Math.pow(f, 1.5) * 0.24;
          catchBooster.rotation.set(tilt * 0.4, 0, -tilt * 0.55);
          const pop = f > 0.88 ? Math.max(0.08, (1.0 - f) / 0.12) : 1.0;
          catchBooster.scale.setScalar(0.92 * pop);
          catchBooster.visible = true;
          const burnOn = f < 0.65;
          pl.group.visible = burnOn;
          if (burnOn) {
            pl.mat.uniforms.uTime.value = animClock;
            pl.mat.uniforms.uIntensity.value = 0.92;
            pl.flameMat.opacity = 0.72;
          }
          const openAng = 0.06 + Math.min(1, f * 2.4) * 0.34;
          catchTowerRef.userData.armL.rotation.y = -openAng;
          catchTowerRef.userData.armR.rotation.y = openAng;
        } else {
          // Caught cleanly between closed chopstick arms awaiting rapid restack
          catchBooster.position.copy(catchOrigin);
          catchBooster.rotation.set(0, 0, 0);
          catchBooster.scale.setScalar(0.92);
          catchBooster.visible = true;
          pl.group.visible = false;
          catchTowerRef.userData.armL.rotation.y = -0.04;
          catchTowerRef.userData.armR.rotation.y = 0.04;
        }
      }

      // Coastal transport barge cruising steadily north along Freshwater Bayou toward the cargo wharf
      const bu = (animClock * 0.022) % 1.0;
      barge.position.z = 34.0 - bu * 42.0;
    },
  };

  return stage;
}
