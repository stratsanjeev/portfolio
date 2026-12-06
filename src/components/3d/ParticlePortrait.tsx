import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export interface PointerState {
  active: boolean;
  ndcX: number;
  ndcY: number;
}

// Configurable Cursor Black-Hole Interaction Constants
export const CURSOR_HOLE_RADIUS_DESKTOP = 0.12;
export const CURSOR_HOLE_RADIUS_MOBILE = 0.1;
export const CURSOR_DISPLACEMENT_STRENGTH = 0.42;
export const CURSOR_VORTEX_SWIRL = 0.05;
export const CURSOR_DEPTH_PUSH = 0.28;

// Persist across InView3D unmount/remount so initial assembly plays once on page load
let hasCompletedInitialAssembly = false;

const vertexShader = /* glsl */ `
  uniform float uAssembly;
  uniform float uShatter;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uBaseSize;
  uniform vec2 uPointer;
  uniform float uPointerActive;
  uniform float uHoleRadius;
  uniform float uDisplacementStrength;
  uniform float uVortexSwirl;
  uniform float uDepthPush;

  attribute vec3 aStartPos;
  attribute vec3 aColor;
  attribute float aSeed;
  attribute float aLum;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vHoleRim;

  void main() {
    vColor = aColor;

    // 1. Initial page-load assembly (runs once)
    float stagger = aSeed * 0.28;
    float localT = clamp((uAssembly - stagger) / (1.0 - stagger), 0.0, 1.0);
    float eased = 1.0 - pow(1.0 - localT, 3.0);

    float arc = sin(eased * 3.14159265) * (1.0 - eased);
    vec3 swirlOffset = vec3(
      cos(aSeed * 12.566 + uTime * 0.8) * 0.45 * arc,
      sin(aSeed * 12.566 + uTime * 0.8) * 0.45 * arc,
      (aSeed - 0.5) * 1.1 * arc
    );

    vec3 pos = mix(aStartPos, position, eased) + swirlOffset;

    // 2. Concentrated Digital Black Hole cursor displacement
    vHoleRim = 0.0;
    float shatterDamp = 1.0 - smoothstep(0.0, 0.35, uShatter);
    if (uPointerActive > 0.001 && eased > 0.85 && shatterDamp > 0.001) {
      vec2 diff = pos.xy - uPointer;
      float dist = length(diff);
      if (dist < uHoleRadius) {
        float falloff = 1.0 - smoothstep(0.0, uHoleRadius, dist);
        vec2 dir = dist > 0.0001 ? diff / dist : vec2(1.0, 0.0);
        vec2 tangent = vec2(-dir.y, dir.x);

        float strength = uPointerActive * shatterDamp * (eased - 0.85) / 0.15;
        pos.xy += dir * pow(falloff, 1.25) * uDisplacementStrength * strength;
        pos.xy += tangent * falloff * uVortexSwirl * strength;
        pos.z -= pow(falloff, 1.15) * uDepthPush * strength;

        vHoleRim = falloff * strength;
      }
    }

    // 3. Reversible scroll-progress 3D shatter & dispersion
    float shatterStagger = aSeed * 0.18;
    float localShatter = clamp((uShatter - shatterStagger) / (1.0 - shatterStagger), 0.0, 1.0);
    float shatterEase = localShatter * localShatter * (3.0 - 2.0 * localShatter);

    if (shatterEase > 0.0001) {
      vec2 radialDir = length(position.xy) > 0.001 ? normalize(position.xy) : vec2(0.0, 1.0);
      float angle = aSeed * 6.2831853;
      vec3 randomDir = vec3(
        radialDir.x * 0.65 + cos(angle) * 0.75,
        radialDir.y * 0.65 + sin(angle) * 0.75 + 0.25,
        (aSeed - 0.38) * 1.45
      );

      // Controlled rotation around Z during shatter
      float rotAngle = (aSeed - 0.5) * 1.6 * shatterEase;
      float c = cos(rotAngle);
      float s = sin(rotAngle);
      pos.xy = mat2(c, -s, s, c) * pos.xy;

      pos += randomDir * (1.8 + aSeed * 2.4) * shatterEase;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Perspective-scaled square pixel size
    float sizeBoost = 1.0 + vHoleRim * 0.28;
    gl_PointSize = clamp((uBaseSize * sizeBoost * uPixelRatio) / max(-mvPosition.z, 0.5), 1.5, 22.0);

    // Fade in during initial assembly, fade out gradually as portrait shatters
    float assemblyAlpha = smoothstep(0.0, 0.22, localT) * mix(0.65, 1.0, aLum);
    float shatterAlpha = 1.0 - smoothstep(0.32, 1.0, localShatter);
    vAlpha = assemblyAlpha * shatterAlpha;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHoleRim;

  void main() {
    if (vAlpha < 0.01) discard;

    // Crisp square digital pixel with subtle dark LED bezel
    vec2 uv = gl_PointCoord;
    vec2 edge = step(vec2(0.07), uv) * step(vec2(0.07), 1.0 - uv);
    float squareMask = edge.x * edge.y;
    if (squareMask < 0.5) discard;

    vec3 finalColor = mix(vColor, vec3(0.95, 0.93, 0.89), vHoleRim * 0.22);
    gl_FragColor = vec4(finalColor, vAlpha);
  }
`;

interface ParticleData {
  positions: Float32Array;
  startPositions: Float32Array;
  colors: Float32Array;
  seeds: Float32Array;
  lums: Float32Array;
  count: number;
  baseSize: number;
}

function buildParticlesFromImage(img: HTMLImageElement, isMobile: boolean): ParticleData {
  const cols = isMobile ? 128 : 210;
  const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
  const rows = Math.round(cols / aspect);

  const canvas = document.createElement('canvas');
  canvas.width = cols;
  canvas.height = rows;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    return {
      positions: new Float32Array(0),
      startPositions: new Float32Array(0),
      colors: new Float32Array(0),
      seeds: new Float32Array(0),
      lums: new Float32Array(0),
      count: 0,
      baseSize: 12,
    };
  }

  ctx.drawImage(img, 0, 0, cols, rows);
  const { data } = ctx.getImageData(0, 0, cols, rows);

  const worldHeight = isMobile ? 3.9 : 4.65;
  const worldWidth = worldHeight * aspect;
  const yOffset = isMobile ? 0.15 : 0.08;

  const validIndices: number[] = [];
  for (let i = 0; i < cols * rows; i++) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    if (lum >= 0.045) {
      validIndices.push(i);
    }
  }

  const count = validIndices.length;
  const positions = new Float32Array(count * 3);
  const startPositions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const lums = new Float32Array(count);

  for (let k = 0; k < count; k++) {
    const idx = validIndices[k];
    const col = idx % cols;
    const row = Math.floor(idx / cols);

    const x = (col / (cols - 1) - 0.5) * worldWidth;
    const y = (0.5 - row / (rows - 1)) * worldHeight + yOffset;

    const r = data[idx * 4] / 255;
    const g = data[idx * 4 + 1] / 255;
    const b = data[idx * 4 + 2] / 255;
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const z = lum * 0.16;

    positions[k * 3] = x;
    positions[k * 3 + 1] = y;
    positions[k * 3 + 2] = z;

    const angle = Math.random() * Math.PI * 2;
    const spread = 0.9 + Math.random() * 2.5;
    startPositions[k * 3] = x + Math.cos(angle) * spread;
    startPositions[k * 3 + 1] = y + Math.sin(angle) * spread * 0.85;
    startPositions[k * 3 + 2] = (Math.random() - 0.5) * 4.2;

    colors[k * 3] = r;
    colors[k * 3 + 1] = g;
    colors[k * 3 + 2] = b;

    seeds[k] = Math.random();
    lums[k] = lum;
  }

  const baseSize = isMobile ? 12.5 : 13.5;
  return { positions, startPositions, colors, seeds, lums, count, baseSize };
}

export function ParticlePortrait({
  pointerRef,
  scrollProgressRef,
}: {
  pointerRef: MutableRefObject<PointerState>;
  scrollProgressRef: MutableRefObject<number>;
}) {
  const { camera, gl, size } = useThree();
  const [particleData, setParticleData] = useState<ParticleData | null>(null);

  const assemblyRef = useRef(hasCompletedInitialAssembly ? 1 : 0);
  const shatterRef = useRef(scrollProgressRef.current);
  const reducedMotionRef = useRef(false);
  const pointerWorldRef = useRef(new THREE.Vector2(0, 0));
  const pointerActiveRef = useRef(0);
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const hitPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
  const hitPoint = useMemo(() => new THREE.Vector3(), []);
  const ndcVec = useMemo(() => new THREE.Vector2(), []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reducedMotionRef.current = prefersReducedMotion;
    if (prefersReducedMotion) {
      assemblyRef.current = 1;
      hasCompletedInitialAssembly = true;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/portrait.jpg';
    img.onload = () => {
      if (cancelled) return;
      const isMobile = window.innerWidth < 768;
      setParticleData(buildParticlesFromImage(img, isMobile));
    };

    return () => {
      cancelled = true;
    };
  }, []);

  const geometry = useMemo(() => {
    if (!particleData || particleData.count === 0) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(particleData.positions, 3));
    geo.setAttribute('aStartPos', new THREE.BufferAttribute(particleData.startPositions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(particleData.colors, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(particleData.seeds, 1));
    geo.setAttribute('aLum', new THREE.BufferAttribute(particleData.lums, 1));
    return geo;
  }, [particleData]);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uAssembly: { value: assemblyRef.current },
        uShatter: { value: shatterRef.current },
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
        uBaseSize: { value: particleData?.baseSize ?? 13.5 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uPointerActive: { value: 0 },
        uHoleRadius: {
          value: size.width < 768 ? CURSOR_HOLE_RADIUS_MOBILE : CURSOR_HOLE_RADIUS_DESKTOP,
        },
        uDisplacementStrength: { value: CURSOR_DISPLACEMENT_STRENGTH },
        uVortexSwirl: { value: CURSOR_VORTEX_SWIRL },
        uDepthPush: { value: CURSOR_DEPTH_PUSH },
      },
    });
  }, [gl, particleData?.baseSize, size.width]);

  useEffect(() => {
    return () => {
      geometry?.dispose();
    };
  }, [geometry]);

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    // 1. Initial 3.0s particle assembly animation (runs once on load)
    if (assemblyRef.current < 1) {
      assemblyRef.current = Math.min(1, assemblyRef.current + dt / 3.0);
      if (assemblyRef.current >= 1) {
        hasCompletedInitialAssembly = true;
      }
    }

    // 2. Smoothly interpolate shatter progress from hero scroll progress (0 -> 1 -> 0)
    const targetShatter = reducedMotionRef.current ? 0 : scrollProgressRef.current;
    shatterRef.current = THREE.MathUtils.lerp(shatterRef.current, targetShatter, Math.min(1, dt * 10));

    // 3. Raycast pointer NDC onto z=0 portrait plane
    const pState = pointerRef.current;
    if (pState.active) {
      ndcVec.set(pState.ndcX, pState.ndcY);
      raycaster.setFromCamera(ndcVec, camera);
      if (raycaster.ray.intersectPlane(hitPlane, hitPoint)) {
        pointerWorldRef.current.lerp(new THREE.Vector2(hitPoint.x, hitPoint.y), 0.28);
      }
      pointerActiveRef.current = THREE.MathUtils.lerp(pointerActiveRef.current, 1, dt * 11);
    } else {
      pointerActiveRef.current = THREE.MathUtils.lerp(pointerActiveRef.current, 0, dt * 4.2);
    }

    material.uniforms.uAssembly.value = assemblyRef.current;
    material.uniforms.uShatter.value = shatterRef.current;
    material.uniforms.uTime.value = state.clock.getElapsedTime();
    material.uniforms.uPointer.value.copy(pointerWorldRef.current);
    material.uniforms.uPointerActive.value = pointerActiveRef.current;
    material.uniforms.uHoleRadius.value =
      size.width < 768 ? CURSOR_HOLE_RADIUS_MOBILE : CURSOR_HOLE_RADIUS_DESKTOP;
  });

  if (!geometry) return null;

  return <points geometry={geometry} material={material} frustumCulled={false} />;
}
