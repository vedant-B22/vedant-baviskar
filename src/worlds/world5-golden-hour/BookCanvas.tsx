"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { BOOK_DATA } from "@/data/book";

function InteractiveBook({ isOpen }: { isOpen: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const coverPivotRef = useRef<THREE.Group>(null);

  const [frontTex, backTex, spineTex] = useTexture([
    BOOK_DATA.covers.front,
    BOOK_DATA.covers.back,
    BOOK_DATA.covers.spine,
  ]);

  useEffect(() => {
    [frontTex, backTex, spineTex].forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
    });
  }, [frontTex, backTex, spineTex]);

  const pageMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#f8f1e3",
        roughness: 0.88,
        metalness: 0.02,
      }),
    []
  );

  useEffect(() => {
    return () => {
      pageMat.dispose();
    };
  }, [pageMat]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.position.y =
        Math.sin(state.clock.getElapsedTime() * 1.1) * 0.08;
      const targetX = isOpen ? 0.72 : 0;
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetX,
        Math.min(1, delta * 5.5)
      );
    }
    if (coverPivotRef.current) {
      const targetRot = isOpen ? -Math.PI * 0.72 : 0;
      coverPivotRef.current.rotation.y = THREE.MathUtils.lerp(
        coverPivotRef.current.rotation.y,
        targetRot,
        Math.min(1, delta * 5.5)
      );
    }
  });

  // Dimensions: width 2.1, height 3.1, thickness 0.28
  const w = 2.1;
  const h = 3.1;
  const d = 0.28;

  return (
    <group ref={groupRef} rotation={[0.12, -0.35, 0.04]}>
      {/* Inner page block */}
      <mesh position={[0.02, 0, 0]} material={pageMat} castShadow receiveShadow>
        <boxGeometry args={[w - 0.08, h - 0.08, d - 0.05]} />
      </mesh>

      {/* Back cover */}
      <mesh position={[0, 0, -d / 2]} castShadow receiveShadow>
        <boxGeometry args={[w, h, 0.025]} />
        <meshStandardMaterial map={backTex} roughness={0.65} />
      </mesh>

      {/* Spine */}
      <mesh position={[-w / 2, 0, 0]} rotation={[0, -Math.PI / 2, 0]} castShadow>
        <boxGeometry args={[d, h, 0.025]} />
        <meshStandardMaterial map={spineTex} roughness={0.65} />
      </mesh>

      {/* Hinged Front Cover */}
      <group ref={coverPivotRef} position={[-w / 2, 0, d / 2]}>
        <mesh position={[w / 2, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[w, h, 0.025]} />
          <meshStandardMaterial map={frontTex} roughness={0.55} />
        </mesh>
      </group>
    </group>
  );
}

function DriftingPages() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 18;

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: (Math.random() - 0.5) * 9,
        y: (Math.random() - 0.5) * 6,
        z: -2 - Math.random() * 4,
        speed: 0.2 + Math.random() * 0.35,
        phase: i * 0.7,
      })),
    []
  );

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    seeds.forEach((s, i) => {
      dummy.position.set(
        s.x + Math.sin(t * s.speed + s.phase) * 0.5,
        ((s.y + t * s.speed * 0.4 + 4) % 8) - 4,
        s.z
      );
      dummy.rotation.set(
        Math.sin(t * 0.6 + s.phase) * 0.5,
        Math.cos(t * 0.5 + s.phase) * 0.6,
        Math.sin(t * 0.4 + s.phase) * 0.3
      );
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <planeGeometry args={[0.35, 0.48]} />
      <meshStandardMaterial
        color="#fbf4e6"
        side={THREE.DoubleSide}
        transparent
        opacity={0.72}
        roughness={0.9}
      />
    </instancedMesh>
  );
}

export function BookCanvas({ isOpen }: { isOpen: boolean }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.2, 5.8], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <ambientLight intensity={1.15} color="#fff5e4" />
      <directionalLight
        position={[4, 5, 4]}
        intensity={1.85}
        color="#ffd28a"
      />
      <directionalLight
        position={[-4, -2, 2]}
        intensity={0.65}
        color="#fde68a"
      />
      <InteractiveBook isOpen={isOpen} />
      <DriftingPages />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(Math.PI * 2) / 3}
      />
    </Canvas>
  );
}
