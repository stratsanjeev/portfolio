import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { InView3D } from './InView3D';

function DentalCareScene({ hovered }: { hovered: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetY = state.pointer.x * (hovered ? 0.35 : 0.14) - 0.16;
    const targetX = -state.pointer.y * (hovered ? 0.22 : 0.09) + 0.08;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.07);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.07);
    groupRef.current.position.y = Math.sin(t * 1.4) * 0.05;
  });

  return (
    <group ref={groupRef}>
      {/* Main Clinic Dashboard Slab */}
      <mesh>
        <boxGeometry args={[3.4, 2.1, 0.12]} />
        <meshStandardMaterial color="#121318" metalness={0.5} roughness={0.35} />
      </mesh>

      {/* Top Header Bar */}
      <mesh position={[0, 0.78, 0.08]}>
        <boxGeometry args={[3.1, 0.24, 0.04]} />
        <meshStandardMaterial color="#1c1e26" metalness={0.4} roughness={0.4} />
      </mesh>

      {/* Accent Status Pill */}
      <mesh position={[1.15, 0.78, 0.1]}>
        <boxGeometry args={[0.55, 0.12, 0.05]} />
        <meshStandardMaterial color="#e8e4dc" emissive="#e8e4dc" emissiveIntensity={0.25} />
      </mesh>

      {/* Left Sidebar Nav Panel */}
      <mesh position={[-1.18, -0.14, 0.08]}>
        <boxGeometry args={[0.72, 1.38, 0.05]} />
        <meshStandardMaterial color="#181a20" metalness={0.35} roughness={0.45} />
      </mesh>

      {/* Appointment Cards Grid */}
      {[
        [-0.2, 0.22, '#e8e4dc'],
        [0.85, 0.22, '#34d399'],
        [-0.2, -0.46, '#60a5fa'],
        [0.85, -0.46, '#a78bfa'],
      ].map(([x, y, accent], idx) => (
        <group key={idx} position={[x as number, y as number, 0.13]}>
          <mesh>
            <boxGeometry args={[0.92, 0.56, 0.06]} />
            <meshStandardMaterial color="#1f222b" metalness={0.45} roughness={0.32} />
          </mesh>
          <mesh position={[-0.22, 0.14, 0.04]}>
            <boxGeometry args={[0.28, 0.08, 0.03]} />
            <meshStandardMaterial
              color={accent as string}
              emissive={accent as string}
              emissiveIntensity={0.45}
            />
          </mesh>
          <mesh position={[0, -0.04, 0.04]}>
            <boxGeometry args={[0.68, 0.06, 0.02]} />
            <meshStandardMaterial color="#3f4354" />
          </mesh>
          <mesh position={[-0.1, -0.16, 0.04]}>
            <boxGeometry args={[0.48, 0.05, 0.02]} />
            <meshStandardMaterial color="#2e313d" />
          </mesh>
        </group>
      ))}

      {/* Floating Auth / MongoDB Badge */}
      <mesh position={[-1.25, -0.78, 0.3]}>
        <boxGeometry args={[1.15, 0.34, 0.08]} />
        <meshStandardMaterial color="#e8e4dc" metalness={0.25} roughness={0.3} />
      </mesh>
    </group>
  );
}

function AILeadFlowScene({ hovered }: { hovered: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef1 = useRef<THREE.Mesh>(null);
  const pulseRef2 = useRef<THREE.Mesh>(null);

  const nodes = useMemo<[number, number, number][]>(
    () => [
      [-1.45, 0.55, 0.1],
      [-1.45, -0.55, -0.1],
      [0, 0, 0.25],
      [1.4, 0.6, -0.05],
      [1.4, -0.6, 0.15],
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetY = state.pointer.x * (hovered ? 0.42 : 0.18) + Math.sin(t * 0.35) * 0.1;
      const targetX = -state.pointer.y * (hovered ? 0.25 : 0.1) + 0.08;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.06);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.06);
      groupRef.current.position.y = Math.sin(t * 1.5) * 0.05;
    }

    if (pulseRef1.current) {
      const p = (t * 0.55) % 1;
      pulseRef1.current.position.set(
        THREE.MathUtils.lerp(nodes[0][0], nodes[2][0], p),
        THREE.MathUtils.lerp(nodes[0][1], nodes[2][1], p),
        THREE.MathUtils.lerp(nodes[0][2], nodes[2][2], p)
      );
    }
    if (pulseRef2.current) {
      const p = (t * 0.55 + 0.5) % 1;
      pulseRef2.current.position.set(
        THREE.MathUtils.lerp(nodes[2][0], nodes[3][0], p),
        THREE.MathUtils.lerp(nodes[2][1], nodes[3][1], p),
        THREE.MathUtils.lerp(nodes[2][2], nodes[3][2], p)
      );
    }
  });

  return (
    <group ref={groupRef}>
      <Line points={[nodes[0], nodes[2]]} color="#52525b" lineWidth={1.5} />
      <Line points={[nodes[1], nodes[2]]} color="#52525b" lineWidth={1.5} />
      <Line points={[nodes[2], nodes[3]]} color="#e8e4dc" lineWidth={1.8} />
      <Line points={[nodes[2], nodes[4]]} color="#e8e4dc" lineWidth={1.8} />

      <mesh position={nodes[2]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#e8e4dc"
          emissive="#e8e4dc"
          emissiveIntensity={0.28}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>
      <mesh position={nodes[2]} rotation={[0.5, 0.4, 0]}>
        <torusGeometry args={[0.68, 0.015, 8, 36]} />
        <meshBasicMaterial color="#e8e4dc" transparent opacity={0.45} />
      </mesh>

      {[nodes[0], nodes[1], nodes[3], nodes[4]].map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[0.52, 0.52, 0.22]} />
          <meshStandardMaterial
            color={i < 2 ? '#1e2028' : '#262933'}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>
      ))}

      <mesh ref={pulseRef1}>
        <sphereGeometry args={[0.075, 12, 12]} />
        <meshBasicMaterial color="#ff5c3d" />
      </mesh>
      <mesh ref={pulseRef2}>
        <sphereGeometry args={[0.075, 12, 12]} />
        <meshBasicMaterial color="#34d399" />
      </mesh>
    </group>
  );
}

export function ProjectShowcase3D({ projectId }: { projectId: 'dentalcare' | 'aileadflow' }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative h-full w-full select-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <InView3D>
        <Canvas
          dpr={[1, 1.25]}
          camera={{ position: [0, 0, 4.4], fov: 42 }}
          gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[4, 5, 4]} intensity={1.3} color="#ffffff" />
          <pointLight position={[-3, -2, 3]} intensity={0.85} color="#e8e4dc" />
          {projectId === 'dentalcare' ? (
            <DentalCareScene hovered={hovered} />
          ) : (
            <AILeadFlowScene hovered={hovered} />
          )}
        </Canvas>
      </InView3D>
      <div className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-zinc-400 backdrop-blur-md">
        Interactive 3D Stage · Move Pointer
      </div>
    </div>
  );
}
