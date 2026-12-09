
"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Text, useGLTF } from "@react-three/drei";
import * as THREE from "three";

export default function HeldItem({
  name,
  visible,
}: {
  name: string;
  visible: boolean;
}) {
  const { scene: flaskScene } = useGLTF("/models/flask.glb");

const flask = useMemo(() => {
  const clone = flaskScene.clone(true);
  clone.updateMatrixWorld(true);

  const bounds = new THREE.Box3().setFromObject(clone);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());

  const scale = 0.22 / Math.max(size.x, size.y, size.z);

  clone.scale.setScalar(scale);
  clone.position.set(
    -center.x * scale,
    -bounds.min.y * scale,
    -center.z * scale
  );

  return clone;
}, [flaskScene]);
  const ref = useRef<THREE.Group>(null);
  const { camera } = useThree();

  const { scene } = useGLTF("/models/player-hand.glb");

  const hand = useMemo(() => {
    const clone = scene.clone(true);

    const bounds = new THREE.Box3().setFromObject(clone);
    const size = bounds.getSize(new THREE.Vector3());

    // Длина кисти и запястья в игре — около 27 см.
    const maxDimension = Math.max(size.x, size.y, size.z);
    const scale = 0.27 / maxDimension;

    clone.scale.setScalar(scale);

    // Центрируем модель относительно её геометрии.
    const center = bounds.getCenter(new THREE.Vector3());

    clone.position.set(
      -center.x * scale,
      -center.y * scale,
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

    // Рука находится справа и в нижней части экрана.
    const offset = new THREE.Vector3(0.34, -0.32, -0.72);

    offset.applyQuaternion(camera.quaternion);

    ref.current.position.copy(camera.position).add(offset);
    ref.current.quaternion.copy(camera.quaternion);
  });

  if (!visible) return null;

  return (
    <group ref={ref}>
      {/* Кисть. Локальный поворот направляет пальцы вперёд. */}
      <primitive
        object={hand}
        rotation={[-Math.PI / 1, 0, Math.PI]}
        position={[0, -0.015, -0.06]}
      />

      {/* Ампула в области ладони */}
    <group position={[0.015, 0.025, -0.17]} rotation={[0.12, 0, -0.08]}>
      <primitive object={flask} />

      <Text
        position={[0, 0.12, 0.055]}
        fontSize={0.015}
        color="#0f172a"
        anchorX="center"
        anchorY="middle"
        maxWidth={0.09}
        textAlign="center"
      >
        {name}
      </Text>
    </group>
    </group>
  );
}

useGLTF.preload("/models/flask.glb");
useGLTF.preload("/models/player-hand.glb");
