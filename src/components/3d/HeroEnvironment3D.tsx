import { useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { InView3D } from './InView3D';
import { ParticlePortrait } from './ParticlePortrait';

export interface HeroPointerState {
  active: boolean;
  ndcX: number;
  ndcY: number;
}

function Starfield({ count = 420 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 11;
      arr[i * 3 + 2] = -Math.random() * 10 - 1.5;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.015;
    const targetX = state.pointer.x * 0.25;
    const targetY = state.pointer.y * 0.15;
    pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, targetX, 0.04);
    pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, targetY, 0.04);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#e8e4dc"
        size={0.032}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

function SpatialFrameRings() {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      const targetRotY = state.pointer.x * 0.14;
      const targetRotX = -state.pointer.y * 0.1;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05);
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.04;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.06;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.2, -3.2]}>
      {/* Outer architectural ring framing the portrait — subtle opacity */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[3.35, 0.008, 12, 96]} />
        <meshBasicMaterial color="#e8e4dc" transparent opacity={0.045} />
      </mesh>

      {/* Inner tilted orbital ring — subtle opacity */}
      <mesh ref={innerRingRef} rotation={[0.45, 0.2, 0]}>
        <torusGeometry args={[2.7, 0.006, 12, 80]} />
        <meshBasicMaterial color="#94a3b8" transparent opacity={0.04} />
      </mesh>

      {/* Subtle 3D perspective floor grid */}
      <gridHelper
        args={[22, 26, '#2a2924', '#141416']}
        position={[0, -3.4, -1.2]}
        rotation={[0.08, 0, 0]}
      />
    </group>
  );
}

function CameraRig() {
  useFrame((state) => {
    const targetX = state.pointer.x * 0.3;
    const targetY = state.pointer.y * 0.18;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.04);
    state.camera.lookAt(0, 0, -2);
  });
  return null;
}

export function HeroEnvironment3D({
  pointerRef,
  scrollProgressRef,
}: {
  pointerRef: MutableRefObject<HeroPointerState>;
  scrollProgressRef: MutableRefObject<number>;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      <InView3D>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 4.5], fov: 48 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.4} />
          <pointLight position={[3, 3, 2]} intensity={0.8} color="#e8e4dc" />
          <pointLight position={[-3, -2, 1]} intensity={0.5} color="#64748b" />
          <Starfield count={420} />
          <SpatialFrameRings />
          <ParticlePortrait pointerRef={pointerRef} scrollProgressRef={scrollProgressRef} />
          <CameraRig />
        </Canvas>
      </InView3D>
    </div>
  );
}
