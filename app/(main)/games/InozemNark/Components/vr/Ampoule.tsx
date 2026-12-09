
"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, useGLTF } from "@react-three/drei";
import * as THREE from "three";

type Props = {
  position: [number, number, number];
  name: string;
  selected?: boolean;
  placed?: boolean;
  id: number;
};

export default function Ampoule({
  id,
  position,
  name,
  selected = false,
  placed = false,
}: Props) {
  const ref = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/models/flask.glb");

  const flask = useMemo(() => {
    const clone = scene.clone(true);
    clone.updateMatrixWorld(true);

    const bounds = new THREE.Box3().setFromObject(clone);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());

    // Высота модели в игре — около 40 см.
    const scale = 0.4 / Math.max(size.x, size.y, size.z);

    clone.scale.setScalar(scale);
    clone.position.set(
      -center.x * scale,
      -bounds.min.y * scale,
      -center.z * scale
    );

    clone.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });

    return clone;
  }, [scene]);

  useFrame(() => {
    if (!ref.current) return;

    const target = placed ? 0.88 : 1;
    const scale = THREE.MathUtils.lerp(
      ref.current.scale.x,
      target,
      0.12
    );

    ref.current.scale.setScalar(scale);
  });

  return (
    <group
      ref={ref}
      position={position}
      onUpdate={(group) => {
        group.userData.ampouleId = id;
      }}
    >
      <primitive object={flask} />

      <Text
        position={[0, 0.2, 0.09]}
        fontSize={0.026}
        color={selected ? "#ca8a04" : "#0f172a"}
        anchorX="center"
        anchorY="middle"
        maxWidth={0.16}
        textAlign="center"
      >
        {name}
      </Text>
    </group>
  );
}

useGLTF.preload("/models/flask.glb");
