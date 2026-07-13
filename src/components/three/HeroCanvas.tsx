"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function FloatingShape({
  position,
  color,
  speed,
  size,
}: {
  position: [number, number, number];
  color: string;
  speed: number;
  size: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * speed;
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.5;
    meshRef.current.position.x = position[0] + Math.cos(t * 0.7) * 0.3;
    meshRef.current.rotation.x = t * 0.4;
    meshRef.current.rotation.z = t * 0.2;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <icosahedronGeometry args={[size, 1]} />
      <meshStandardMaterial
        color={color}
        wireframe
        transparent
        opacity={0.35}
      />
    </mesh>
  );
}

function Shapes() {
  const shapes = useMemo(
    () => [
      { position: [-3, 1, -2] as [number, number, number], color: "#6366F1", speed: 0.4, size: 1.2 },
      { position: [3.5, -1, -3] as [number, number, number], color: "#818CF8", speed: 0.3, size: 0.9 },
      { position: [-1, -2, -4] as [number, number, number], color: "#A5B4FC", speed: 0.5, size: 0.7 },
      { position: [1.5, 2.5, -5] as [number, number, number], color: "#F59E0B", speed: 0.35, size: 0.6 },
      { position: [4, 1.5, -6] as [number, number, number], color: "#FBBF24", speed: 0.25, size: 1.0 },
      { position: [-4, -0.5, -4] as [number, number, number], color: "#C084FC", speed: 0.45, size: 0.5 },
    ],
    []
  );

  return (
    <>
      {shapes.map((shape, i) => (
        <FloatingShape key={i} {...shape} />
      ))}
    </>
  );
}

export default function HeroCanvas() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        <pointLight position={[-10, -10, -5]} intensity={0.3} color="#818CF8" />
        <Shapes />
      </Canvas>
    </div>
  );
}
