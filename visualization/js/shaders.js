import * as THREE from '../vendor/three.module.min.js';

// Day/Night photorealistic Earth surface shader with specular oceans, twilight scatter & city lights
export function createEarthMaterial(dayTex, nightTex, roughTex, sunDir) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uDayMap: { value: dayTex },
      uNightMap: { value: nightTex },
      uRoughMap: { value: roughTex },
      uSunDir: { value: sunDir.clone().normalize() },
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
      uniform sampler2D uRoughMap;
      uniform vec3 uSunDir;
      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vPosWorld;

      void main() {
        vec3 N = normalize(vNormalWorld);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vPosWorld);

        float ndl = dot(N, L);
        float dayFactor = smoothstep(-0.14, 0.22, ndl);
        float diffuse = max(ndl, 0.0);

        vec3 dayCol = texture2D(uDayMap, vUv).rgb;
        vec3 nightCol = texture2D(uNightMap, vUv).rgb;
        float rough = texture2D(uRoughMap, vUv).r; // low = ocean, high = land
        float oceanMask = 1.0 - smoothstep(0.25, 0.55, rough);

        // Ocean sun glint
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 42.0) * oceanMask * smoothstep(0.0, 0.2, ndl) * 0.55;

        // Subtle Rayleigh limb scatter on sunlit hemisphere
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.4);
        vec3 atmoTint = vec3(0.24, 0.56, 1.0) * fresnel * (0.18 + 0.72 * smoothstep(-0.2, 0.35, ndl));

        // Soft warm terminator band
        float term = exp(-pow((ndl + 0.02) * 8.5, 2.0));
        vec3 termTint = vec3(0.55, 0.26, 0.14) * term * 0.18;

        // Dark-side subtle earthshine + warm golden city lights
        vec3 nightSide = dayCol * 0.022 + nightCol * vec3(1.0, 0.78, 0.45) * 1.15 * (1.0 - dayFactor);
        vec3 daySide = dayCol * (0.06 + 1.18 * pow(diffuse, 0.88)) + vec3(0.95, 0.97, 1.0) * spec;

        vec3 col = mix(nightSide, daySide, dayFactor) + atmoTint + termTint;
        gl_FragColor = vec4(col, 1.0);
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
      }
    `,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  });
}

// Animated translucent Van Allen radiation belt torus shader
export function createRadiationBeltMaterial(colorHex, baseOpacity = 0.22) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(colorHex) },
      uOpacity: { value: baseOpacity },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        float fres = pow(1.0 - abs(dot(vNormalView, vViewDir)), 1.6);
        float wave = 0.72 + 0.28 * sin(vUv.x * 25.1327 - uTime * 1.4 + sin(vUv.y * 12.566) * 1.2);
        float band = 0.65 + 0.35 * sin(vUv.y * 18.849 + uTime * 0.9);
        float a = (0.35 + 0.65 * fres) * wave * band * uOpacity;
        gl_FragColor = vec4(uColor * 1.3, a);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

// Glowing animated directional trajectory tube shader
export function createFlowArcMaterial(colorHex, speed = 0.35, repeats = 3.0, baseAlpha = 0.32) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(colorHex) },
      uSpeed: { value: speed },
      uRepeats: { value: repeats },
      uBaseAlpha: { value: baseAlpha },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uSpeed;
      uniform float uRepeats;
      uniform float uBaseAlpha;
      varying vec2 vUv;
      void main() {
        float phase = fract(vUv.x * uRepeats - uTime * uSpeed);
        float pulse = smoothstep(0.0, 0.72, phase) * (1.0 - smoothstep(0.72, 0.88, phase));
        float head = exp(-pow((phase - 0.75) * 18.0, 2.0));
        float edgeFade = smoothstep(0.0, 0.04, vUv.x) * smoothstep(1.0, 0.96, vUv.x);
        vec3 col = uColor * (0.9 + 1.2 * pulse) + vec3(1.0) * head * 0.65;
        float alpha = (uBaseAlpha + 0.62 * pulse + 0.35 * head) * edgeFade;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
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
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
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
