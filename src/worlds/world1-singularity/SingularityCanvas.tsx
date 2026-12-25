"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  sampleBookPoints,
  sampleCodeBracketPoints,
  sampleMechatronicArmPoints,
  sampleNamePoints,
  samplePortalPoints,
} from "./morphTargets";

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uMorph;
  uniform vec2 uMouse;
  uniform float uPixelRatio;

  attribute vec3 aTarget1;
  attribute vec3 aTarget2;
  attribute vec3 aTarget3;
  attribute vec3 aTarget4;
  attribute float aSeed;

  varying float vMix;
  varying float vSeed;

  void main() {
    float m = clamp(uMorph, 0.0, 4.0);
    vec3 pos = position;

    if (m < 1.0) {
      pos = mix(position, aTarget1, smoothstep(0.0, 1.0, m));
    } else if (m < 2.0) {
      pos = mix(aTarget1, aTarget2, smoothstep(0.0, 1.0, m - 1.0));
    } else if (m < 3.0) {
      pos = mix(aTarget2, aTarget3, smoothstep(0.0, 1.0, m - 2.0));
    } else {
      pos = mix(aTarget3, aTarget4, smoothstep(0.0, 1.0, m - 3.0));
    }

    // Subtle organic drift
    pos.x += sin(uTime * 0.8 + aSeed * 12.0) * 0.035;
    pos.y += cos(uTime * 0.7 + aSeed * 9.0) * 0.035;

    // Cursor scatter in XY plane
    vec2 mouseWorld = uMouse * vec2(4.8, 2.8);
    vec2 diff = pos.xy - mouseWorld;
    float dist = length(diff);
    float radius = 1.45;
    if (dist < radius && dist > 0.0001) {
      float force = (1.0 - dist / radius);
      force = force * force * 1.15;
      pos.xy += normalize(diff) * force;
      pos.z += force * 0.75;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = (2.6 + aSeed * 2.2) * uPixelRatio * (5.2 / max(1.0, -mvPosition.z));

    vMix = m / 4.0;
    vSeed = aSeed;
  }
`;

const FRAGMENT_SHADER = `
  varying float vMix;
  varying float vSeed;

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;

    float alpha = smoothstep(0.5, 0.08, d);
    vec3 lime = vec3(0.714, 1.0, 0.235);
    vec3 violet = vec3(0.486, 0.361, 1.0);
    vec3 cyan = vec3(0.133, 0.827, 0.933);
    vec3 white = vec3(0.933, 0.945, 0.969);

    vec3 col = mix(white, lime, step(0.68, vSeed));
    col = mix(col, mix(cyan, violet, vSeed), vMix * 0.85);

    gl_FragColor = vec4(col, alpha * 0.92);
  }
`;

function ParticleField({
  morphProgress,
  particleCount,
}: {
  morphProgress: number;
  particleCount: number;
}) {
  const { pointer } = useThree();
  const smoothMouse = useRef(new THREE.Vector2(0, 0));

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const p0 = sampleNamePoints(particleCount);
    const p1 = sampleMechatronicArmPoints(particleCount);
    const p2 = sampleCodeBracketPoints(particleCount);
    const p3 = sampleBookPoints(particleCount);
    const p4 = samplePortalPoints(particleCount);

    const seeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) seeds[i] = Math.random();

    geo.setAttribute("position", new THREE.BufferAttribute(p0, 3));
    geo.setAttribute("aTarget1", new THREE.BufferAttribute(p1, 3));
    geo.setAttribute("aTarget2", new THREE.BufferAttribute(p2, 3));
    geo.setAttribute("aTarget3", new THREE.BufferAttribute(p3, 3));
    geo.setAttribute("aTarget4", new THREE.BufferAttribute(p4, 3));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    return geo;
  }, [particleCount]);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMorph: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uPixelRatio: {
          value:
            typeof window !== "undefined"
              ? Math.min(window.devicePixelRatio || 1, 2)
              : 1,
        },
      },
    });
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state) => {
    smoothMouse.current.lerp(pointer, 0.12);
    material.uniforms.uTime.value = state.clock.getElapsedTime();
    material.uniforms.uMorph.value = THREE.MathUtils.lerp(
      material.uniforms.uMorph.value,
      morphProgress * 4,
      0.1
    );
    material.uniforms.uMouse.value.copy(smoothMouse.current);
  });

  return <points geometry={geometry} material={material} />;
}

export function SingularityCanvas({
  morphProgress,
  particleCount,
}: {
  morphProgress: number;
  particleCount: number;
}) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6.2], fov: 48 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ParticleField
        morphProgress={morphProgress}
        particleCount={particleCount}
      />
    </Canvas>
  );
}
