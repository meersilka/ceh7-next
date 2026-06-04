"use client";

import { Canvas, useFrame, type ThreeElements } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

type GearArgs = {
  radius: number;
  thickness: number;
  teeth: number;
  toothHeight: number;
  toothWidth: number;
  holeRadius: number;
};

function buildGearGeometry({
  radius,
  thickness,
  teeth,
  toothHeight,
  toothWidth,
  holeRadius,
}: GearArgs) {
  const shape = new THREE.Shape();
  const innerR = radius;
  const outerR = radius + toothHeight;
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = a0 + (toothWidth / teeth) * Math.PI * 2;
    const a2 = a0 + ((1 - toothWidth) / teeth) * Math.PI * 2;
    const a3 = a0 + (Math.PI * 2) / teeth;
    if (i === 0) shape.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    shape.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * innerR, Math.sin(a3) * innerR);
  }
  const hole = new THREE.Path();
  hole.absarc(0, 0, holeRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.045,
    bevelSegments: 8,
    curveSegments: 64,
  });
  geometry.center();
  geometry.computeVertexNormals();
  return geometry;
}

function Gear({
  position,
  scale = 1,
  speed = 0.3,
  gearArgs,
  color = "#1a1a20",
  emissive = "#000000",
  emissiveIntensity = 0,
  roughness = 0.55,
  ...rest
}: Omit<ThreeElements["mesh"], "args"> & {
  speed?: number;
  gearArgs: GearArgs;
  color?: string;
  emissive?: string;
  emissiveIntensity?: number;
  roughness?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => buildGearGeometry(gearArgs), [gearArgs]);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * speed;
  });

  return (
    <mesh
      ref={ref}
      position={position}
      scale={scale}
      geometry={geometry}
      castShadow
      receiveShadow
      {...rest}
    >
      <meshStandardMaterial
        color={color}
        metalness={0.42}
        roughness={roughness}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
        flatShading={false}
      />
    </mesh>
  );
}

export default function Gear3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 38 }}
      dpr={[1, 2]}
      shadows
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      style={{ background: "transparent" }}
    >
      {/* мягкое заполняющее освещение в цвет сайта */}
      <ambientLight intensity={0.4} color="#2a2a30" />

      {/* основной направленный свет — белый с лёгким тёплым оттенком, даёт чёткую геометрию */}
      <directionalLight
        position={[5, 7, 6]}
        intensity={2.6}
        color="#f0ede2"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
      />

      {/* rim light — оранжевая контурная подсветка снизу-сзади, фирменный акцент */}
      <directionalLight position={[-4, -2, -3]} intensity={2.2} color="#ff5b1f" />

      {/* fill сверху-слева холодный для глубины */}
      <pointLight position={[-3, 4, 5]} intensity={0.8} color="#a8a8b0" />

      <ContactShadows
        position={[0, -2.6, 0]}
        opacity={0.5}
        scale={14}
        blur={2.4}
        far={6}
        resolution={1024}
        color="#000000"
      />

      {/* главная шестерня — графит */}
      <Gear
        position={[0.5, 0.5, 0]}
        scale={1}
        speed={0.4}
        color="#2a2a32"
        roughness={0.55}
        gearArgs={{
          radius: 1.4,
          thickness: 0.5,
          teeth: 22,
          toothHeight: 0.34,
          toothWidth: 0.45,
          holeRadius: 0.55,
        }}
      />

      {/* боковая — глубокий чёрно-графит */}
      <Gear
        position={[-1.55, -1.0, -0.3]}
        scale={0.78}
        speed={-0.55}
        color="#16161c"
        roughness={0.62}
        gearArgs={{
          radius: 1.0,
          thickness: 0.42,
          teeth: 16,
          toothHeight: 0.3,
          toothWidth: 0.45,
          holeRadius: 0.35,
        }}
      />

      {/* малая — оранжевая, фирменный акцент */}
      <Gear
        position={[2.0, -1.45, -0.6]}
        scale={0.55}
        speed={0.82}
        color="#ff5b1f"
        emissive="#ff5b1f"
        emissiveIntensity={0.18}
        roughness={0.5}
        gearArgs={{
          radius: 0.85,
          thickness: 0.38,
          teeth: 13,
          toothHeight: 0.28,
          toothWidth: 0.45,
          holeRadius: 0.3,
        }}
      />
    </Canvas>
  );
}
