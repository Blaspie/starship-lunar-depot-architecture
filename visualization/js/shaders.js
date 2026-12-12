import * as THREE from '../vendor/three.module.min.js';

// Photorealistic 4K NASA Earth surface shader with derivative TBN normal mapping,
// ocean specular glint, projected cloud shadows, Rayleigh limb scatter & 2K city lights
export function createEarthMaterial(dayTex, nightTex, specTex, normalTex, cloudTex, sunDir) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uDayMap: { value: dayTex },
      uNightMap: { value: nightTex },
      uSpecMap: { value: specTex },
      uNormalMap: { value: normalTex },
      uCloudMap: { value: cloudTex },
      uCloudOffset: { value: 0.0 },
      uSunDir: { value: sunDir.clone().normalize() },
      uNormalScale: { value: 1.65 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vPosWorld;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vPosWorld = wp.xyz;
        vNormalWorld = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uDayMap;
      uniform sampler2D uNightMap;
      uniform sampler2D uSpecMap;
      uniform sampler2D uNormalMap;
      uniform sampler2D uCloudMap;
      uniform float uCloudOffset;
      uniform vec3 uSunDir;
      uniform float uNormalScale;

      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vPosWorld;

      // Cotangent frame from screen-space derivatives (gives crisp mountain relief without vertex tangents)
      vec3 perturbNormal(vec3 N, vec3 p, vec2 uv, vec3 mapN) {
        vec3 dp1 = dFdx(p);
        vec3 dp2 = dFdy(p);
        vec2 duv1 = dFdx(uv);
        vec2 duv2 = dFdy(uv);
        vec3 dp2perp = cross(dp2, N);
        vec3 dp1perp = cross(N, dp1);
        vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
        vec3 B = dp2perp * duv1.y + dp1perp * duv2.y;
        float invmax = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-8);
        mat3 TBN = mat3(T * invmax, B * invmax, N);
        return normalize(TBN * mapN);
      }

      void main() {
        vec3 Ngeom = normalize(vNormalWorld);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vPosWorld);

        vec3 mapN = texture2D(uNormalMap, vUv).xyz * 2.0 - 1.0;
        mapN.xy *= uNormalScale;
        vec3 N = perturbNormal(Ngeom, vPosWorld, vUv, normalize(mapN));

        float specMask = texture2D(uSpecMap, vUv).r; // high = ocean, low = land
        float ocean = smoothstep(0.18, 0.55, specMask);
        // Keep ocean flat for clean sun glint; keep full topographic bump on land
        vec3 Nlit = normalize(mix(N, Ngeom, ocean * 0.92));

        float ndlGeom = dot(Ngeom, L);
        float ndl = dot(Nlit, L);
        float dayFactor = smoothstep(-0.14, 0.20, ndlGeom);
        float diffuse = max(ndl, 0.0);

        vec3 dayCol = texture2D(uDayMap, vUv).rgb;
        // Subtle vibrancy boost for realistic orbital photography look
        float luma = dot(dayCol, vec3(0.299, 0.587, 0.114));
        dayCol = mix(vec3(luma), dayCol, 1.14);

        // Soft cloud shadow projected onto Earth's surface
        vec2 cUv = vec2(fract(vUv.x + uCloudOffset + 0.0022), clamp(vUv.y - 0.0012, 0.0, 1.0));
        float cloudShadow = 1.0 - smoothstep(0.18, 0.78, texture2D(uCloudMap, cUv).r) * 0.34 * smoothstep(0.0, 0.3, ndlGeom);

        // Crisp sun glint over oceans (broad scatter + tight hotspot)
        vec3 H = normalize(L + V);
        float ndh = max(dot(Nlit, H), 0.0);
        float glint = (pow(ndh, 68.0) * 0.72 + pow(ndh, 14.0) * 0.14) * ocean * smoothstep(0.0, 0.25, ndlGeom) * cloudShadow;

        // Rayleigh atmospheric scattering rising toward the sunlit limb
        float fresnel = pow(clamp(1.0 - max(dot(Ngeom, V), 0.0), 0.0, 1.0), 3.1);
        float sunVis = smoothstep(-0.22, 0.38, ndlGeom);
        vec3 atmoTint = vec3(0.24, 0.56, 1.0) * fresnel * (0.14 + 0.78 * sunVis);

        // Subtle warm sunset glow across the terminator
        float termArg = (ndlGeom + 0.025) * 9.0;
        float term = exp(-(termArg * termArg));
        vec3 termTint = vec3(0.75, 0.34, 0.14) * term * 0.19;

        // Real 2K NASA Black Marble city lights on the night hemisphere
        vec3 nightLights = texture2D(uNightMap, vUv).rgb;
        float cloudBlock = 1.0 - texture2D(uCloudMap, vec2(fract(vUv.x + uCloudOffset), vUv.y)).r * 0.52;
        vec3 nightSide = dayCol * 0.018 + nightLights * vec3(1.0, 0.80, 0.48) * 1.45 * cloudBlock * (1.0 - dayFactor);

        vec3 daySide = dayCol * (0.045 + 1.24 * pow(diffuse, 0.88)) * cloudShadow + vec3(1.0, 0.97, 0.92) * glint;

        vec3 col = mix(nightSide, daySide, dayFactor) + atmoTint + termTint;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

// High-detail 2K satellite cloud deck shader with twilight tinting & dark night side
export function createCloudMaterial(cloudTex, sunDir, opacity = 0.82) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uCloudMap: { value: cloudTex },
      uSunDir: { value: sunDir.clone().normalize() },
      uOpacity: { value: opacity },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vPosWorld;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vPosWorld = wp.xyz;
        vNormalWorld = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uCloudMap;
      uniform vec3 uSunDir;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vPosWorld;

      void main() {
        float c = texture2D(uCloudMap, vUv).r;
        float alpha = smoothstep(0.08, 0.75, c) * uOpacity;
        if (alpha < 0.01) discard;

        vec3 N = normalize(vNormalWorld);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vPosWorld);
        float ndl = dot(N, L);

        float lit = smoothstep(-0.14, 0.28, ndl);
        float diff = 0.03 + 1.12 * max(ndl, 0.0);
        float termArg = (ndl + 0.01) * 9.5;
        float term = exp(-(termArg * termArg));
        vec3 cloudCol = mix(vec3(0.06, 0.09, 0.14), vec3(0.95, 0.97, 1.0) * diff, lit);
        cloudCol += vec3(0.85, 0.42, 0.22) * term * 0.22;

        // Soft Rayleigh blue fade near limb
        float rim = pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 3.0);
        cloudCol = mix(cloudCol, vec3(0.42, 0.68, 1.0), rim * 0.35 * lit);

        // Hide dark-side clouds partially so city lights glow sharply
        gl_FragColor = vec4(cloudCol, alpha * (0.28 + 0.72 * lit));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
  });
}

// High-detail LRO Lunar surface shader: Lommel-Seeliger/Lambert dust photometry,
// dual-scale crater relief normals (LRO laser altimetry + high-freq detail) & subtle Earthshine
export function createMoonMaterial(colorTex, bumpTex, sunDir, { earthshine = 0.085, bumpStrength = 4.2 } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColorMap: { value: colorTex },
      uBumpMap: { value: bumpTex },
      uSunDir: { value: sunDir.clone().normalize() },
      uEarthshine: { value: earthshine },
      uBumpStrength: { value: bumpStrength },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vPosWorld;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vPosWorld = wp.xyz;
        vNormalWorld = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uColorMap;
      uniform sampler2D uBumpMap;
      uniform vec3 uSunDir;
      uniform float uEarthshine;
      uniform float uBumpStrength;

      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vPosWorld;

      void main() {
        vec3 Ngeom = normalize(vNormalWorld);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vPosWorld);

        // Compute tangent basis via screen-space derivatives
        vec3 dp1 = dFdx(vPosWorld);
        vec3 dp2 = dFdy(vPosWorld);
        vec2 duv1 = dFdx(vUv);
        vec2 duv2 = dFdy(vUv);
        vec3 dp2perp = cross(dp2, Ngeom);
        vec3 dp1perp = cross(Ngeom, dp1);
        vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
        vec3 B = dp2perp * duv1.y + dp1perp * duv2.y;
        float invmax = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-8);
        mat3 TBN = mat3(T * invmax, B * invmax, Ngeom);

        // Finite-difference LRO elevation gradient + fine albedo micro-crater derivative
        vec2 e1 = vec2(1.0 / 1024.0, 1.0 / 512.0);
        float hL = texture2D(uBumpMap, vUv - vec2(e1.x, 0.0)).r;
        float hR = texture2D(uBumpMap, vUv + vec2(e1.x, 0.0)).r;
        float hD = texture2D(uBumpMap, vUv - vec2(0.0, e1.y)).r;
        float hU = texture2D(uBumpMap, vUv + vec2(0.0, e1.y)).r;

        vec2 e2 = vec2(1.0 / 2048.0, 1.0 / 1024.0);
        float cL = texture2D(uColorMap, vUv - vec2(e2.x, 0.0)).r;
        float cR = texture2D(uColorMap, vUv + vec2(e2.x, 0.0)).r;
        float cD = texture2D(uColorMap, vUv - vec2(0.0, e2.y)).r;
        float cU = texture2D(uColorMap, vUv + vec2(0.0, e2.y)).r;

        float dx = (hL - hR) * uBumpStrength + (cL - cR) * (uBumpStrength * 0.28);
        float dy = (hD - hU) * uBumpStrength + (cD - cU) * (uBumpStrength * 0.28);
        vec3 N = normalize(TBN * normalize(vec3(dx, dy, 1.0)));

        float mu0Geom = dot(Ngeom, L);
        float mu0 = max(dot(N, L), 0.0);
        float mu = max(dot(N, V), 0.08);

        // Authentic lunar dust photometry (blend of Lommel-Seeliger & Lambert -> realistic flat bright disc + razor-sharp terminator!)
        float lommel = mu0 / (mu0 + mu * 0.62 + 0.001);
        float shade = mix(mu0, lommel * 1.25, 0.58);
        // Smooth self-shadowing cutoff right past the geometric terminator
        float termMask = smoothstep(-0.04, 0.09, mu0Geom);
        // Enhance crater-rim micro-contrast near the raking terminator
        float grazeArg = (mu0Geom - 0.14) * 5.0;
        float grazingBoost = 1.0 + 0.35 * exp(-(grazeArg * grazeArg));

        vec3 albedo = texture2D(uColorMap, vUv).rgb;
        // Slight cool-neutral contrast tuning to bring out lunar maria & bright ray craters
        albedo = pow(max(albedo, vec3(0.0)), vec3(1.06));

        vec3 sunlit = albedo * shade * termMask * grazingBoost * 1.18;
        vec3 darkSide = albedo * vec3(0.76, 0.86, 1.0) * uEarthshine * (0.45 + 0.55 * max(dot(N, normalize(-L + vec3(0.0, 0.2, 0.3))), 0.0));

        gl_FragColor = vec4(sunlit + darkSide, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

// Outer Fresnel Rayleigh atmosphere halo (BackSide additive sphere)
export function createAtmosphereMaterial(sunDir, color = new THREE.Color(0x3b8bff), intensity = 1.15) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uSunDir: { value: sunDir.clone().normalize() },
      uColor: { value: color },
      uIntensity: { value: intensity },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalWorld;
      varying vec3 vPosWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vPosWorld = wp.xyz;
        vNormalWorld = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uSunDir;
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec3 vNormalWorld;
      varying vec3 vPosWorld;
      void main() {
        vec3 N = normalize(vNormalWorld);
        vec3 V = normalize(cameraPosition - vPosWorld);
        float rim = pow(clamp(0.68 - dot(-N, V), 0.0, 1.0), 3.6);
        float sunSide = smoothstep(-0.35, 0.45, dot(N, normalize(uSunDir)));
        float alpha = rim * (0.14 + 0.86 * sunSide) * uIntensity;
        gl_FragColor = vec4(uColor * (0.85 + 0.35 * sunSide), clamp(alpha, 0.0, 0.92));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  });
}

// Clean steady translucent trajectory tube shader (pulse-free; highlights on hover)
export function createFlowArcMaterial(colorHex, baseAlpha = 0.46) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uBaseAlpha: { value: baseAlpha },
      uHover: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uBaseAlpha;
      uniform float uHover;
      varying vec2 vUv;
      void main() {
        float edgeFade = smoothstep(0.0, 0.035, vUv.x) * (1.0 - smoothstep(0.965, 1.0, vUv.x));
        vec3 col = mix(uColor * 0.88, uColor * 1.32 + vec3(0.08), uHover);
        float alpha = clamp(uBaseAlpha, 0.0, 0.98) * edgeFade;
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    blending: THREE.NormalBlending,
    depthWrite: false,
  });
}

// Volumetric Raptor methalox (liquid methane + LOX) vacuum thruster plume shader
// Blue-white incandescent nozzle core -> electric methane sky-blue -> violet-lavender expansion tail
export function createMethanePlumeMaterial({ isCore = false, seed = 0.0 } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0.0 },
      uIntensity: { value: 1.0 },
      uSeed: { value: seed },
      uIsCore: { value: isCore ? 1.0 : 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uIntensity;
      uniform float uSeed;
      uniform float uIsCore;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        if (uIntensity <= 0.005) discard;
        // LatheGeometry points run from far tail tip (vUv.y = 0) up to nozzle exit plane (vUv.y = 1)
        float axial = clamp(1.0 - vUv.y, 0.0, 1.0);
        float ndv = clamp(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.0, 1.0);

        float ripple = 0.88 + 0.12 * sin(axial * 20.0 - uTime * 34.0 + uSeed);
        float flicker = 0.92 + 0.08 * sin(uTime * 47.0 + uSeed * 5.7) * cos(uTime * 29.0 + uSeed * 2.1);
        float diamond = pow(max(0.0, cos(axial * 24.0 - 0.35)), 4.0) * (1.0 - smoothstep(0.05, 0.72, axial));
        float rootRamp = smoothstep(0.0, 0.04, axial);

        vec3 col;
        float alpha;
        if (uIsCore > 0.5) {
          vec3 cRoot = vec3(3.25, 3.60, 4.85);
          vec3 cMid  = vec3(0.45, 1.52, 3.75);
          vec3 cTip  = vec3(0.62, 0.42, 2.75);
          col = mix(cRoot, cMid, smoothstep(0.0, 0.36, axial));
          col = mix(col, cTip, smoothstep(0.34, 0.94, axial));
          col += vec3(0.85, 1.15, 1.75) * diamond * 1.1;

          float radial = pow(ndv, 0.55);
          float fade = pow(1.0 - axial, 1.02) * rootRamp;
          alpha = radial * fade * (0.94 + 0.32 * diamond) * flicker * uIntensity;
        } else {
          vec3 cRoot = vec3(0.78, 1.68, 3.35);
          vec3 cMid  = vec3(0.28, 0.88, 2.85);
          vec3 cTip  = vec3(0.76, 0.28, 2.15);
          col = mix(cRoot, cMid, smoothstep(0.0, 0.32, axial));
          col = mix(col, cTip, smoothstep(0.30, 0.90, axial));
          col *= (0.96 + 0.22 * diamond);

          float radial = pow(ndv, 0.92);
          float fade = pow(1.0 - axial, 1.22) * rootRamp;
          alpha = radial * fade * ripple * flicker * 0.84 * uIntensity;
        }

        if (alpha <= 0.004) discard;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.98));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide,
  });
}

// Soft plasma bow-shock glow for Earth skip-pass aerocapture tanker
export function createPlasmaMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        if (uIntensity <= 0.005) discard;
        float flicker = 0.88 + 0.12 * sin(uTime * 28.0 + vUv.x * 19.0);
        float core = pow(max(dot(vNormal, vViewDir), 0.0), 0.8);
        vec3 col = mix(vec3(1.0, 0.32, 0.05), vec3(1.0, 0.92, 0.72), core);
        float fade = smoothstep(0.0, 0.65, vUv.y);
        gl_FragColor = vec4(col * 1.8 * flicker, fade * uIntensity * 0.85);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

// 3D CR3BP Rotating-Frame Gravity-Potential (Jacobi / Roche) Contour Mesh Shader
// Features anti-aliased fwidth equipotential contours, subtle grid lines, radial edge fade,
// and a highlighted critical Roche figure-8 saddle contour crossing precisely at EML1.
export function createGravityPotentialMaterial(saddlePot, potMin, potMax, maxRadius, centerX) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSaddlePot: { value: saddlePot },
      uPotMin: { value: potMin },
      uPotMax: { value: potMax },
      uMaxRadius: { value: maxRadius },
      uCenterX: { value: centerX },
    },
    vertexShader: /* glsl */ `
      attribute float aPotential;
      varying float vPot;
      varying vec2 vXZ;
      void main() {
        vPot = aPotential;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vXZ = wp.xz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uSaddlePot;
      uniform float uPotMin;
      uniform float uPotMax;
      uniform float uMaxRadius;
      uniform float uCenterX;

      varying float vPot;
      varying vec2 vXZ;

      void main() {
        // Radial soft vignette so no hard rectangular border floats in space
        vec2 rel = vec2((vXZ.x - uCenterX) * 0.84, vXZ.y * 1.18);
        float dist = length(rel) / uMaxRadius;
        float edgeFade = 1.0 - smoothstep(0.62, 0.98, dist);
        if (edgeFade <= 0.005) discard;

        // Normalized potential depth: 0 = outer rim / saddle crest, 1 = deep planetary well
        float depth = clamp((vPot - uPotMin) / max(0.001, uPotMax - uPotMin), 0.0, 1.0);

        // Log-compressed equipotential contour spacing so BOTH shallow L1 saddle and deep wells show crisp rings
        float cCoord = log2(max(0.08, vPot - uPotMin + 0.14)) * 9.5;
        float cFw = max(fwidth(cCoord), 0.0005);
        float cDist = abs(fract(cCoord - 0.5) - 0.5) / cFw;
        float contour = 1.0 - smoothstep(0.55, 1.45, cDist);

        // Subtle warped wireframe coordinate grid
        vec2 gCoord = vXZ * (18.0 / max(10.0, uMaxRadius));
        vec2 gFw = max(fwidth(gCoord), vec2(0.0005));
        vec2 gDist = abs(fract(gCoord - 0.5) - 0.5) / gFw;
        float grid = 1.0 - smoothstep(0.45, 1.25, min(gDist.x, gDist.y));

        // Critical Roche figure-8 saddle contour intersecting right at EML1!
        float sDiff = abs(vPot - uSaddlePot);
        float sFw = max(fwidth(vPot), 0.0004);
        float saddleLine = 1.0 - smoothstep(0.8, 2.6, sDiff / sFw);
        float saddlePulse = 0.85 + 0.15 * sin(uTime * 2.2);

        // Color ramp: subtle slate-indigo outer -> deep royal blue/violet in funnel -> crisp cyan contours
        vec3 baseFill = mix(vec3(0.04, 0.11, 0.22), vec3(0.11, 0.20, 0.48), pow(depth, 0.65));
        vec3 contourCol = mix(vec3(0.16, 0.58, 0.88), vec3(0.45, 0.84, 1.0), pow(depth, 0.5));
        vec3 gridCol = vec3(0.20, 0.42, 0.68);
        vec3 rocheCol = vec3(0.55, 0.96, 1.0) * (1.28 * saddlePulse);

        vec3 col = baseFill;
        col = mix(col, gridCol, grid * 0.28);
        col = mix(col, contourCol, contour * 0.72);
        col += rocheCol * saddleLine * 0.92;

        float alpha = (0.075 + depth * 0.14 + grid * 0.065 + contour * 0.24 + saddleLine * 0.45) * edgeFade;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.82));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

// Soft procedural glow sprite texture (for sun corona, thrusters, beacons)
export function createGlowTexture(innerRgba, midRgba, outerRgba = 'rgba(0,0,0,0)') {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, innerRgba);
  g.addColorStop(0.28, midRgba);
  g.addColorStop(1.0, outerRgba);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
