"use client";

import { Text } from "@react-three/drei";

export default function EmptyModuleScene({ moduleId }: { moduleId: number }) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[16, 16]} />
        <meshStandardMaterial color="#dbeafe" />
      </mesh>
      <mesh position={[0, 2, -5]}>
        <boxGeometry args={[4, 4, 0.3]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      <Text position={[0, 2, -4.8]} fontSize={0.3} color="#334155" anchorX="center">
        Модуль {moduleId}
      </Text>
    </group>
  );
}
