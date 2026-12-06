import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { InView3D } from './InView3D';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv * 2.2;
    float t = uTime * 0.14;
    vec2 q = vec2(fbm(uv + vec2(0.0, t)), fbm(uv + vec2(5.2, -t * 0.8)));
    vec2 r = vec2(fbm(uv + 2.5 * q + vec2(1.7, 9.2) + 0.15 * t), fbm(uv + 2.5 * q + vec2(8.3, 2.8) - 0.12 * t));
    float f = fbm(uv + 2.0 * r);

    float ridge = smoothstep(0.38, 0.72, f);
    vec3 darkBase = vec3(0.02, 0.02, 0.022);
    vec3 highlight = vec3(0.11, 0.108, 0.102);
    vec3 col = mix(darkBase, highlight, ridge * 0.75);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function FluidPlane() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <mesh scale={[12, 8, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export function ContactFluid3D() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 opacity-90" aria-hidden="true">
      <InView3D>
        <Canvas
          dpr={[1, 1.25]}
          camera={{ position: [0, 0, 2], fov: 50 }}
          gl={{ antialias: false, powerPreference: 'low-power' }}
        >
          <FluidPlane />
        </Canvas>
      </InView3D>
    </div>
  );
}
