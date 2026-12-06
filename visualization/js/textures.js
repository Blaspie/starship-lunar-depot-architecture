import * as THREE from '../vendor/three.module.min.js';

// Fast deterministic PRNG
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

function hash2(x, y, seed = 1337) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function valueNoise2(x, y, periodX = 256, seed = 1337) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const x0 = ((xi % periodX) + periodX) % periodX;
  const x1 = (x0 + 1) % periodX;
  const a = hash2(x0, yi, seed);
  const b = hash2(x1, yi, seed);
  const c = hash2(x0, yi + 1, seed);
  const d = hash2(x1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbmWrap(u, v, baseFreq = 6, octaves = 4, seed = 1337) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let f = baseFreq;
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise2(u * f, v * f, f, seed + i * 97);
    norm += amp;
    amp *= 0.5;
    f *= 2;
  }
  return sum / norm;
}

// Convert (lonDeg [-180..180], latDeg [-90..90]) -> canvas (x, y)
function lonLatToXY(lon, lat, w, h) {
  return [((lon + 180) / 360) * w, ((90 - lat) / 180) * h];
}

function fillPoly(ctx, pts, w, h) {
  ctx.beginPath();
  pts.forEach(([lon, lat], i) => {
    const [x, y] = lonLatToXY(lon, lat, w, h);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fill();
}

export function createEarthTextures() {
  const w = 1024;
  const h = 512;

  // Build crisp continent mask canvas (with blur for coastal erosion + shelf)
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = w;
  maskCanvas.height = h;
  const mctx = maskCanvas.getContext('2d');
  mctx.fillStyle = '#000';
  mctx.fillRect(0, 0, w, h);
  mctx.fillStyle = '#fff';

  // Simplified realistic world continent silhouettes
  const continents = [
    // North America
    [[-166,60],[-160,70],[-138,69],[-122,68],[-96,70],[-80,63],[-64,58],[-55,52],[-66,44],[-75,36],[-81,25],[-84,30],[-97,26],[-96,19],[-87,21],[-83,10],[-78,8],[-84,11],[-93,15],[-105,20],[-112,30],[-117,33],[-124,41],[-125,49],[-136,57],[-150,60]],
    // Greenland
    [[-52,60],[-42,61],[-22,70],[-18,81],[-44,83],[-68,77],[-57,68]],
    // South America
    [[-79,9],[-70,12],[-60,8],[-50,1],[-35,-6],[-38,-15],[-42,-23],[-53,-33],[-65,-42],[-68,-54],[-74,-52],[-73,-40],[-71,-30],[-71,-18],[-81,-5],[-78,2]],
    // Africa
    [[-17,15],[-13,28],[-6,35],[10,37],[16,32],[25,31],[33,31],[40,18],[44,12],[51,11],[43,1],[39,-8],[40,-16],[34,-24],[28,-33],[18,-34],[14,-22],[12,-6],[9,4],[1,6],[-8,5],[-15,11]],
    // Madagascar
    [[44,-25],[47,-25],[50,-13],[47,-15]],
    // Europe
    [[-9,37],[-9,43],[-2,44],[-4,48],[2,51],[8,54],[10,58],[5,61],[14,68],[28,71],[42,68],[60,68],[58,52],[42,46],[30,46],[24,40],[18,40],[12,44],[5,43],[0,39],[-5,36]],
    // UK / Ireland
    [[-6,50],[2,51],[0,58],[-6,58]],
    // Asia
    [[27,40],[36,36],[35,31],[44,13],[58,22],[56,26],[49,30],[60,25],[67,24],[73,20],[77,8],[82,16],[89,22],[98,16],[102,2],[105,10],[109,13],[108,21],[118,24],[122,31],[120,38],[129,36],[129,42],[140,48],[142,56],[162,60],[176,66],[160,70],[128,72],[102,75],[78,72],[58,68],[56,50],[45,42],[37,42]],
    // Japan
    [[130,31],[136,34],[141,38],[145,44],[140,42],[133,35]],
    // Indonesia / SE Asia islands
    [[96,5],[105,-6],[115,-8],[119,-5],[116,4],[109,1]],
    [[120,18],[125,12],[123,7],[120,13]],
    // Australia
    [[114,-22],[122,-17],[131,-12],[137,-15],[142,-11],[149,-20],[153,-28],[150,-37],[140,-38],[132,-32],[122,-34],[115,-34],[113,-26]],
    // New Zealand
    [[167,-46],[172,-43],[178,-37],[174,-36],[170,-42]],
    // Antarctica
    [[-180,-72],[-130,-74],[-85,-72],[-62,-64],[-45,-75],[0,-70],[55,-68],[115,-67],[165,-72],[180,-72],[180,-90],[-180,-90]],
  ];

  mctx.filter = 'blur(5px)';
  continents.forEach((poly) => fillPoly(mctx, poly, w, h));
  mctx.filter = 'none';
  const maskData = mctx.getImageData(0, 0, w, h).data;

  const dayCanvas = document.createElement('canvas');
  const nightCanvas = document.createElement('canvas');
  const roughCanvas = document.createElement('canvas');
  const cloudCanvas = document.createElement('canvas');
  dayCanvas.width = nightCanvas.width = roughCanvas.width = cloudCanvas.width = w;
  dayCanvas.height = nightCanvas.height = roughCanvas.height = cloudCanvas.height = h;

  const dctx = dayCanvas.getContext('2d');
  const nctx = nightCanvas.getContext('2d');
  const rctx = roughCanvas.getContext('2d');
  const cctx = cloudCanvas.getContext('2d');

  const dayImg = dctx.createImageData(w, h);
  const nightImg = nctx.createImageData(w, h);
  const roughImg = rctx.createImageData(w, h);
  const cloudImg = cctx.createImageData(w, h);

  const dd = dayImg.data;
  const nd = nightImg.data;
  const rd = roughImg.data;
  const cd = cloudImg.data;

  for (let y = 0; y < h; y++) {
    const v = y / h;
    const lat = 90 - v * 180;
    const absLat = Math.abs(lat);
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const lon = u * 360 - 180;
      const idx = (y * w + x) * 4;

      const baseMask = maskData[idx] / 255;
      const detail = fbmWrap(u, v, 10, 4, 101);
      const fine = valueNoise2(u * 48, v * 48, 48, 307);
      const elev = baseMask + (detail - 0.5) * 0.42 + (fine - 0.5) * 0.08;

      const isPolarIce = absLat > 73 + (detail - 0.5) * 10 || (lat < -65 && baseMask > 0.3);

      let r, g, b, rough;
      let city = 0;

      if (elev > 0.48 || isPolarIce) {
        rough = 225;
        if (isPolarIce) {
          const ice = 222 + (fine - 0.5) * 20;
          r = ice - 4;
          g = ice;
          b = Math.min(255, ice + 8);
        } else {
          // Biome blending (Sahara/Arabia/Central Asia/Outback/SW US deserts)
          const desertBelt = Math.exp(-Math.pow((absLat - 25) / 11, 2));
          const isSaharaArabia = lon > -16 && lon < 62 && lat > 14 && lat < 34 ? 1.0 : 0.0;
          const isOutback = lon > 116 && lon < 144 && lat < -19 && lat > -32 ? 0.9 : 0.0;
          const isGobi = lon > 74 && lon < 112 && lat > 35 && lat < 46 ? 0.75 : 0.0;
          const aridity = Math.min(1, desertBelt * (0.45 + detail * 0.7) + isSaharaArabia * 0.65 + isOutback * 0.55 + isGobi * 0.45);
          const forest = Math.max(0, 1 - aridity) * (1 - Math.max(0, (absLat - 55) / 22));
          const mountain = Math.max(0, (elev - 0.88) * 3.8);

          // Forest green -> savanna/steppe -> desert ochre -> alpine gray/snow
          r = 34 * forest + 178 * aridity + 78 * (1 - forest - aridity) + fine * 18;
          g = 76 * forest + 152 * aridity + 86 * (1 - forest - aridity) + fine * 16;
          b = 36 * forest + 106 * aridity + 66 * (1 - forest - aridity) + fine * 10;

          if (absLat > 55) {
            const tundra = Math.min(1, (absLat - 55) / 18);
            r = r * (1 - tundra) + (115 + fine * 22) * tundra;
            g = g * (1 - tundra) + (120 + fine * 20) * tundra;
            b = b * (1 - tundra) + (108 + fine * 18) * tundra;
          }
          if (mountain > 0) {
            const m = Math.min(1, mountain);
            r = r * (1 - m) + 195 * m;
            g = g * (1 - m) + 194 * m;
            b = b * (1 - m) + 198 * m;
          }

          // Coastal & temperate city light clusters
          const coastal = Math.exp(-Math.pow((elev - 0.56) * 7.5, 2));
          const popLat = Math.exp(-Math.pow((absLat - 34) / 18, 2));
          const regionBoost =
            (lon > -100 && lon < -68 && lat > 25 && lat < 46) ||
            (lon > -8 && lon < 38 && lat > 37 && lat < 58) ||
            (lon > 70 && lon < 142 && lat > 18 && lat < 43)
              ? 1.0
              : 0.35;
          const sparkle = valueNoise2(u * 128, v * 128, 128, 777);
          if (sparkle > 0.62 && aridity < 0.72 && absLat < 60) {
            city = Math.min(1, (sparkle - 0.62) * 3.4 * (0.45 + 0.85 * coastal) * popLat * regionBoost);
          }
        }
      } else {
        // Bathymetric ocean (deep navy -> rich turquoise coastal shelf)
        const shelf = Math.max(0, (elev - 0.25) / 0.23);
        const s2 = shelf * shelf;
        r = 7 + s2 * 22 + fine * 4;
        g = 24 + s2 * 64 + fine * 6;
        b = 58 + s2 * 76 + fine * 8;
        rough = 32;
      }

      dd[idx] = Math.max(0, Math.min(255, r));
      dd[idx + 1] = Math.max(0, Math.min(255, g));
      dd[idx + 2] = Math.max(0, Math.min(255, b));
      dd[idx + 3] = 255;

      const cv = Math.floor(city * 255);
      nd[idx] = cv;
      nd[idx + 1] = Math.floor(cv * 0.85);
      nd[idx + 2] = Math.floor(cv * 0.55);
      nd[idx + 3] = 255;

      rd[idx] = rd[idx + 1] = rd[idx + 2] = rough;
      rd[idx + 3] = 255;

      // Swirling planetary cloud bands
      const swirl = fbmWrap(u + Math.sin(v * Math.PI * 4) * 0.035, v, 6, 4, 909);
      const streak = fbmWrap(u * 1.0, v * 1.4, 12, 3, 513);
      const cVal = swirl * 0.68 + streak * 0.32;
      const cAlpha = Math.max(0, Math.min(1, (cVal - 0.51) * 3.2)) * 235;
      cd[idx] = 242;
      cd[idx + 1] = 246;
      cd[idx + 2] = 252;
      cd[idx + 3] = cAlpha;
    }
  }

  dctx.putImageData(dayImg, 0, 0);
  nctx.putImageData(nightImg, 0, 0);
  rctx.putImageData(roughImg, 0, 0);
  cctx.putImageData(cloudImg, 0, 0);

  const dayTex = new THREE.CanvasTexture(dayCanvas);
  const nightTex = new THREE.CanvasTexture(nightCanvas);
  const roughTex = new THREE.CanvasTexture(roughCanvas);
  const cloudTex = new THREE.CanvasTexture(cloudCanvas);
  dayTex.colorSpace = THREE.SRGBColorSpace;
  nightTex.colorSpace = THREE.SRGBColorSpace;
  cloudTex.colorSpace = THREE.SRGBColorSpace;
  [dayTex, nightTex, roughTex, cloudTex].forEach((t) => {
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = 4;
  });

  return { dayTex, nightTex, roughTex, cloudTex };
}

export function createMoonTextures() {
  const w = 1024;
  const h = 512;
  const diffC = document.createElement('canvas');
  const bumpC = document.createElement('canvas');
  diffC.width = bumpC.width = w;
  diffC.height = bumpC.height = h;
  const dctx = diffC.getContext('2d');
  const bctx = bumpC.getContext('2d');

  const dImg = dctx.createImageData(w, h);
  const bImg = bctx.createImageData(w, h);
  const dd = dImg.data;
  const bd = bImg.data;

  // Recognizable lunar maria basins (u, v, rx, ry, depth)
  const maria = [
    [0.42, 0.36, 0.085, 0.12, 0.42], // Mare Imbrium
    [0.34, 0.48, 0.11, 0.18, 0.38],  // Oceanus Procellarum
    [0.53, 0.37, 0.055, 0.075, 0.39],// Mare Serenitatis
    [0.58, 0.47, 0.065, 0.08, 0.40], // Mare Tranquillitatis
    [0.64, 0.54, 0.045, 0.06, 0.33], // Mare Fecunditatis
    [0.67, 0.41, 0.032, 0.042, 0.41],// Mare Crisium
    [0.46, 0.58, 0.06, 0.075, 0.30], // Mare Nubium
    [0.52, 0.53, 0.038, 0.045, 0.30],// Mare Vaporum
    [0.18, 0.58, 0.05, 0.07, 0.20],  // Orientale
    [0.83, 0.35, 0.045, 0.06, 0.22], // Moscoviense
  ];

  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const idx = (y * w + x) * 4;
      const n1 = fbmWrap(u, v, 8, 4, 211);
      const n2 = fbmWrap(u, v, 24, 3, 419);
      let mare = 0;
      for (let i = 0; i < maria.length; i++) {
        const [mu, mv, rx, ry, depth] = maria[i];
        let du = Math.abs(u - mu);
        if (du > 0.5) du = 1 - du;
        const dv = v - mv;
        const d2 = (du / rx) ** 2 + (dv / ry) ** 2;
        if (d2 < 2.2) {
          const jitter = (n1 - 0.5) * 0.55;
          mare = Math.max(mare, depth * Math.exp(-(d2 + jitter) * 1.45));
        }
      }
      const highland = 166 + (n1 - 0.5) * 44 + (n2 - 0.5) * 26;
      const val = Math.max(46, Math.min(230, highland * (1 - mare * 0.85)));
      dd[idx] = val;
      dd[idx + 1] = val * 0.99;
      dd[idx + 2] = val * 0.97;
      dd[idx + 3] = 255;

      const bh = Math.max(0, Math.min(255, 130 + (n1 - 0.5) * 70 + (n2 - 0.5) * 45 - mare * 55));
      bd[idx] = bd[idx + 1] = bd[idx + 2] = bh;
      bd[idx + 3] = 255;
    }
  }
  dctx.putImageData(dImg, 0, 0);
  bctx.putImageData(bImg, 0, 0);

  // Stamp realistic multi-scale rimmed craters
  const rand = mulberry32(4242);
  const drawCrater = (cx, cy, r, brightness, hasRays = false) => {
    if (hasRays) {
      dctx.save();
      dctx.translate(cx, cy);
      for (let i = 0; i < 14; i++) {
        const ang = (i / 14) * Math.PI * 2 + rand() * 0.3;
        const len = r * (3.2 + rand() * 4.5);
        const g = dctx.createLinearGradient(0, 0, Math.cos(ang) * len, Math.sin(ang) * len);
        g.addColorStop(0, 'rgba(225,224,220,0.34)');
        g.addColorStop(1, 'rgba(225,224,220,0)');
        dctx.strokeStyle = g;
        dctx.lineWidth = r * (0.18 + rand() * 0.25);
        dctx.beginPath();
        dctx.moveTo(0, 0);
        dctx.lineTo(Math.cos(ang) * len, Math.sin(ang) * len);
        dctx.stroke();
      }
      dctx.restore();
    }
    const dg = dctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 1.25);
    dg.addColorStop(0, `rgba(${brightness - 28},${brightness - 28},${brightness - 30},0.42)`);
    dg.addColorStop(0.74, `rgba(${brightness - 18},${brightness - 18},${brightness - 20},0.35)`);
    dg.addColorStop(0.88, `rgba(${Math.min(245, brightness + 42)},${Math.min(245, brightness + 41)},${Math.min(245, brightness + 38)},0.52)`);
    dg.addColorStop(1.0, 'rgba(150,150,150,0)');
    dctx.fillStyle = dg;
    dctx.beginPath();
    dctx.arc(cx, cy, r * 1.25, 0, Math.PI * 2);
    dctx.fill();

    const bg = bctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r * 1.25);
    bg.addColorStop(0, 'rgba(52,52,52,0.58)');
    bg.addColorStop(0.72, 'rgba(72,72,72,0.48)');
    bg.addColorStop(0.88, 'rgba(232,232,232,0.68)');
    bg.addColorStop(1.0, 'rgba(128,128,128,0)');
    bctx.fillStyle = bg;
    bctx.beginPath();
    bctx.arc(cx, cy, r * 1.25, 0, Math.PI * 2);
    bctx.fill();
  };

  // Tycho & Copernicus hero ray craters
  drawCrater(0.465 * w, 0.74 * h, 14, 195, true);
  drawCrater(0.43 * w, 0.44 * h, 13, 190, true);
  drawCrater(0.75 * w, 0.62 * h, 11, 185, true);

  for (let i = 0; i < 420; i++) {
    const cx = rand() * w;
    const cy = 20 + rand() * (h - 40);
    const r = Math.pow(rand(), 2.6) * 20 + 1.4;
    const br = 125 + Math.floor(rand() * 65);
    drawCrater(cx, cy, r, br, false);
  }

  const diffTex = new THREE.CanvasTexture(diffC);
  const bumpTex = new THREE.CanvasTexture(bumpC);
  diffTex.colorSpace = THREE.SRGBColorSpace;
  diffTex.wrapS = bumpTex.wrapS = THREE.RepeatWrapping;
  diffTex.anisotropy = bumpTex.anisotropy = 4;
  return { diffTex, bumpTex };
}

// Starship 304L brushed stainless steel barrel-ring texture
export function createStainlessTextures() {
  const w = 512;
  const h = 512;
  const diffC = document.createElement('canvas');
  const bumpC = document.createElement('canvas');
  const roughC = document.createElement('canvas');
  diffC.width = bumpC.width = roughC.width = w;
  diffC.height = bumpC.height = roughC.height = h;
  const dctx = diffC.getContext('2d');
  const bctx = bumpC.getContext('2d');
  const rctx = roughC.getContext('2d');

  const rand = mulberry32(991);
  const rings = 16;
  const rh = h / rings;

  for (let i = 0; i < rings; i++) {
    const y = i * rh;
    const shade = 198 + Math.floor((rand() - 0.5) * 26);
    const rVal = 66 + Math.floor((rand() - 0.5) * 24);
    dctx.fillStyle = `rgb(${shade},${shade + 2},${shade + 6})`;
    dctx.fillRect(0, y, w, rh);
    rctx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
    rctx.fillRect(0, y, w, rh);
    bctx.fillStyle = `rgb(${124 + Math.floor((rand() - 0.5) * 14)},128,128)`;
    bctx.fillRect(0, y, w, rh);

    // Subtle circumferential brushing streaks
    for (let s = 0; s < 14; s++) {
      const sy = y + rand() * rh;
      const alpha = 0.04 + rand() * 0.05;
      dctx.fillStyle = rand() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(80,90,105,${alpha})`;
      dctx.fillRect(0, sy, w, 1.2);
    }

    // Horizontal weld seam between stacked steel rings
    dctx.fillStyle = 'rgba(72,78,88,0.55)';
    dctx.fillRect(0, y, w, 2);
    dctx.fillStyle = 'rgba(235,240,248,0.35)';
    dctx.fillRect(0, y + 2, w, 1);

    bctx.fillStyle = 'rgb(70,70,70)';
    bctx.fillRect(0, y, w, 2);
    rctx.fillStyle = 'rgb(145,145,145)';
    rctx.fillRect(0, y, w, 2);

    // Vertical weld line staggered per ring
    const vx = Math.floor(((i * 0.37) % 1) * w);
    dctx.fillStyle = 'rgba(90,95,104,0.35)';
    dctx.fillRect(vx, y, 2, rh);
    bctx.fillStyle = 'rgb(95,95,95)';
    bctx.fillRect(vx, y, 2, rh);
  }

  const map = new THREE.CanvasTexture(diffC);
  const bumpMap = new THREE.CanvasTexture(bumpC);
  const roughnessMap = new THREE.CanvasTexture(roughC);
  map.colorSpace = THREE.SRGBColorSpace;
  [map, bumpMap, roughnessMap].forEach((t) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
  });
  return { map, bumpMap, roughnessMap };
}

// Photovoltaic deep-navy solar array grid
export function createSolarPanelTexture() {
  const w = 512;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#0a1f44');
  g.addColorStop(0.5, '#12366e');
  g.addColorStop(1, '#081a38');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Cell matrix
  ctx.strokeStyle = 'rgba(148, 197, 255, 0.32)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  // Major panel frames
  ctx.strokeStyle = 'rgba(215, 228, 245, 0.65)';
  ctx.lineWidth = 2.5;
  for (let x = 0; x <= w; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  ctx.strokeRect(1, 1, w - 2, h - 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// White finned thermal radiator texture
export function createRadiatorTexture() {
  const w = 256;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#dde5ee';
  ctx.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 8) {
    ctx.fillStyle = 'rgba(130,148,168,0.45)';
    ctx.fillRect(0, y, w, 1.5);
  }
  ctx.strokeStyle = '#9aaaba';
  ctx.lineWidth = 3;
  for (let x = 0; x <= w; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// Quilted Whipple MMOD armor texture
export function createWhippleTexture() {
  const w = 256;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#adb8c5';
  ctx.fillRect(0, 0, w, h);
  const step = 32;
  ctx.strokeStyle = 'rgba(65,75,88,0.55)';
  ctx.lineWidth = 2;
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      ctx.strokeRect(x + 1, y + 1, step - 2, step - 2);
      ctx.fillStyle = 'rgba(235,242,250,0.42)';
      ctx.fillRect(x + 4, y + 4, 4, 4);
      ctx.fillStyle = 'rgba(70,80,94,0.6)';
      ctx.beginPath();
      ctx.arc(x + 5, y + 5, 1.5, 0, Math.PI * 2);
      ctx.arc(x + step - 5, y + step - 5, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// Sintered interlocking hex-tile lunar landing pad texture
export function createLandingPadTexture() {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#4f545c';
  ctx.fillRect(0, 0, size, size);

  // Subtle hex grid pavers
  const r = 14;
  const dx = r * 1.5;
  const dy = r * Math.sqrt(3);
  ctx.strokeStyle = 'rgba(30,33,38,0.55)';
  ctx.lineWidth = 1.2;
  for (let col = -1; col < size / dx + 2; col++) {
    for (let row = -1; row < size / dy + 2; row++) {
      const cx = col * dx;
      const cy = row * dy + (col % 2 ? dy / 2 : 0);
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const px = cx + r * Math.cos(a);
        const py = cy + r * Math.sin(a);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }

  // Blast scorch center gradient
  const sc = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size * 0.42);
  sc.addColorStop(0, 'rgba(20,22,26,0.65)');
  sc.addColorStop(0.55, 'rgba(35,38,44,0.22)');
  sc.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sc;
  ctx.fillRect(0, 0, size, size);

  // Safety outer ring & crosshairs
  ctx.strokeStyle = 'rgba(245, 180, 50, 0.72)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.42, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(226, 232, 240, 0.52)';
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 10]);
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Fine lunar regolith ground albedo + bump for surface hero diorama (1024×1024 crisp crater detail)
export function createRegolithTexture() {
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const n1 = fbmWrap(u, v, 8, 4, 613);
      const n2 = valueNoise2(u * 64, v * 64, 64, 919);
      const grain = hash2(x, y, 811);
      const val = Math.floor(114 + (n1 - 0.5) * 48 + (n2 - 0.5) * 20 + (grain - 0.5) * 24);
      const idx = (y * size + x) * 4;
      d[idx] = val;
      d[idx + 1] = val;
      d[idx + 2] = Math.max(0, val - 2);
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const rand = mulberry32(7373);
  for (let i = 0; i < 420; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const r = 1.6 + Math.pow(rand(), 2.4) * 26;
    const g = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r * 1.25);
    g.addColorStop(0, 'rgba(54,54,56,0.48)');
    g.addColorStop(0.76, 'rgba(78,78,80,0.32)');
    g.addColorStop(0.9, 'rgba(188,188,186,0.42)');
    g.addColorStop(1, 'rgba(120,120,120,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.25, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.anisotropy = 8;
  return tex;
}

// Load real local high-resolution NASA/LRO planet maps (4K Earth day, 2K normal/spec/lights/clouds, 2K LRO Moon + elevation)
export async function loadPlanetTextures(maxAniso = 8) {
  const loader = new THREE.TextureLoader();
  const loadOne = (url, isColor = true) =>
    new Promise((resolve, reject) => {
      loader.load(
        url,
        (t) => {
          t.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          t.wrapS = THREE.RepeatWrapping;
          t.wrapT = THREE.ClampToEdgeWrapping;
          t.anisotropy = Math.min(8, maxAniso);
          t.generateMipmaps = true;
          t.minFilter = THREE.LinearMipmapLinearFilter;
          t.magFilter = THREE.LinearFilter;
          resolve(t);
        },
        undefined,
        reject
      );
    });

  try {
    const [dayTex, normalTex, specTex, nightTex, cloudTex, moonColor, moonBump] = await Promise.all([
      loadOne('./assets/earth_day_2k.jpg', true),
      loadOne('./assets/earth_normal_2k.jpg', false),
      loadOne('./assets/earth_specular_2k.jpg', false),
      loadOne('./assets/earth_lights_2k.png', true),
      loadOne('./assets/earth_clouds_2k.jpg', false),
      loadOne('./assets/moon_color_2k.jpg', true),
      loadOne('./assets/moon_bump_2k.jpg', false),
    ]);
    return {
      earth: { dayTex, normalTex, specTex, nightTex, cloudTex },
      moon: { diffTex: moonColor, bumpTex: moonBump },
      hiRes: true,
    };
  } catch (err) {
    console.warn('Falling back to procedural planet textures:', err);
    const e = createEarthTextures();
    const m = createMoonTextures();
    // Synthesize neutral flat normal texture for fallback
    const nc = document.createElement('canvas');
    nc.width = nc.height = 4;
    const nctx = nc.getContext('2d');
    nctx.fillStyle = 'rgb(128,128,255)';
    nctx.fillRect(0, 0, 4, 4);
    const flatN = new THREE.CanvasTexture(nc);
    return {
      earth: { dayTex: e.dayTex, normalTex: flatN, specTex: e.roughTex, nightTex: e.nightTex, cloudTex: e.cloudTex },
      moon: m,
      hiRes: false,
    };
  }
}

// Crinkled gold/silver MLI blanket bump
export function createMLITexture(tint = '#d4a64a') {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, size, size);
  const rand = mulberry32(5512);
  for (let i = 0; i < 420; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const s = 6 + rand() * 18;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,250,225,0.16)' : 'rgba(40,30,10,0.16)';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + s, y + (rand() - 0.5) * s);
    ctx.lineTo(x + (rand() - 0.5) * s, y + s);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}
