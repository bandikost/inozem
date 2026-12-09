
"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

type RoomModelProps = {
  src: string;
  position: [number, number, number];
  targetSize: [number, number, number];
  rotation?: [number, number, number];
  fitHeight?: boolean;
  castShadow?: boolean;
  scaleOverride?: number;
  collidable?: boolean;
};

function RoomModel({
  src,
  position,
  targetSize,
  rotation = [0, 0, 0],
  fitHeight = false,
  castShadow = true,
  scaleOverride,
  collidable = false,
}: RoomModelProps) {
  const { scene } = useGLTF(src);

  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.updateMatrixWorld(true);

    const bounds = new THREE.Box3().setFromObject(clone);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());

    const scale =
      scaleOverride ??
      (fitHeight
        ? targetSize[1] / size.y
        : Math.min(
            targetSize[0] / size.x,
            targetSize[1] / size.y,
            targetSize[2] / size.z
          ));

    clone.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = castShadow;
        object.receiveShadow = true;
      }
    });

    return {
  scene: clone,
  scale,
  size: size.clone().multiplyScalar(scale),
  offset: [
    -center.x,
    -bounds.min.y,
    -center.z,
  ] as [number, number, number],
};
  }, [scene, targetSize, fitHeight, castShadow, scaleOverride]);

  return (
  <group position={position} rotation={rotation}>
    <group scale={model.scale}>
      <primitive
        object={model.scene}
        position={model.offset}
      />
    </group>

    {collidable && (
      <mesh
        visible={false}
        position={[0, model.size.y / 2, 0]}
        userData={{ solidCollider: true }}
      >
        <boxGeometry
          args={[model.size.x, model.size.y, model.size.z]}
        />
        <meshBasicMaterial />
      </mesh>
    )}
  </group>
);
}


export default function RoomProps() {
  return (
    <group>
      {/* Скелет рядом с дверью справа */}
      <RoomModel
        src="/models/skeleton.glb"
        position={[5.3, 0, 5.35]}
        targetSize={[0.75, 3.85, 1.65]}
        rotation={[0, Math.PI / 0.8, 0]}
        collidable
      />

      {/* Экзаменатор */}
      <RoomModel
        src="/models/examiner.glb"
        position={[2.1, 0, -4.8]}
        targetSize={[1, 2.2, 1]}
        fitHeight
        collidable
      />

      {/* Ширма у окна */}
      <RoomModel
        src="/models/privacy-screen.glb"
        position={[-5.1, 0, -2.6]}
        targetSize={[3.5, 2.2, 1.45]}
        rotation={[0, Math.PI / -1, 0]}
        collidable
      />

      {/* ЭКГ */}
      <RoomModel
        src="/models/ecg-machine.glb"
        position={[-5, 0, -5.2]}
        targetSize={[1.85, 1.9, 1.7]}
        collidable
      />

      {/* Мусорка */}
      <RoomModel
        src="/models/biohazard-bin.glb"
        position={[5.4, 0, -3.6]}
        targetSize={[0.65, 0.9, 0.65]}
        rotation={[0, Math.PI / -2, 0]}
        collidable
      />

      {/* Часы над шкафом */}
      <RoomModel
        src="/models/wall-clock.glb"
        position={[0, 3.1, -5.78]}
        targetSize={[0.9, 0.9, 0.2]}
        collidable
      />

      {/* Окно */}
      <RoomModel
        src="/models/wooden-window.glb"
        position={[-3.8, 1.55, -5.9]}
        targetSize={[1.75, 2.05, 0.45]}
        collidable
      />

      {/* Окно */}
      <RoomModel
        src="/models/wooden-window.glb"
        position={[3.8, 1.55, -5.84]}
        targetSize={[1.75, 2.05, 0.45]}
        collidable
      />

      {/* Стол */}
      <RoomModel
        src="/models/oak-dining-table.glb"
        position={[4.65, 0, 0]}
        targetSize={[2.3, 2.9, 2.1]}
        collidable
      />

      
    {/* Кушетка */}
      <RoomModel
        src="/models/hospital-bed.glb"
        position={[-3.35, 0, -4.7]}
        targetSize={[2.3, 2.9, 2.1]}
        collidable
      />

      {/* Стол */}
      <RoomModel
        src="/models/oak-dining-table.glb"
        position={[-4.65, 0, 0]}
        targetSize={[2.3, 2.9, 2.1]}
        collidable
      />

      <RoomModel
        src="/models/hospital-cabinet.glb"
        position={[5.3, 0, -4.3]}
        targetSize={[1.6, 2.9, 2.1]}
         rotation={[0, Math.PI / -2, 0]}
         collidable
      />

      {/* Стул для ампул*/}
      <RoomModel
        src="/models/school-chair.glb"
        position={[5.0, 0, -1.0]}
        targetSize={[0.8, 3.05, 2.7]}
        rotation={[0, Math.PI / -3.2, 0]}
        collidable
      />

      {/* Монитор */}
      <RoomModel
        src="/models/desktop-monitor.glb"
        position={[4.65, 1.06, 0.45]}
        targetSize={[0.9, 0.9, 0.4]}
        rotation={[0, Math.PI, 0]}
        collidable
      />

      {/* Мышка */}
      <RoomModel
        src="/models/computer-mouse.glb"
        position={[4.05, 1.07, -0.22]}
        targetSize={[1.14, 0.12, 0.1]}
         rotation={[1.5, Math.PI, -0.2]}
         collidable
      />

      {/* Ручка */}
      <RoomModel
        src="/models/ballpoint-pen.glb"
        position={[5.05, 1.07, -0.2]}
        targetSize={[1, 1, 1]}
        scaleOverride={0.05425}
        rotation={[0, 0, -Math.PI / 2]}
        collidable
      />

      {/* Папки */}
      {[5.75, 5.65, 5.55, 5.45, 5.35].map((x, index) => (
        <RoomModel
          key={index}
          src="/models/office-binder.glb"
          position={[x, 1.44, 0.49]}
          targetSize={[1.6, 0.38, 0.09]}
           rotation={[0, -1.5, -Math.PI / 1]}
           collidable
        />
      ))}

      {/* Степлер */}
      <RoomModel
        src="/models/stapler.glb"
        position={[3.85, 1.06, 0.55]}
        targetSize={[0.18, 0.08, 0.12]}
        collidable
      />
    </group>
  );
}


useGLTF.preload("/models/biohazard-bin.glb");
useGLTF.preload("/models/ecg-machine.glb");
useGLTF.preload("/models/privacy-screen.glb");
useGLTF.preload("/models/skeleton.glb");
useGLTF.preload("/models/wall-clock.glb");
useGLTF.preload("/models/wooden-window.glb");
useGLTF.preload("/models/examiner.glb");
useGLTF.preload("/models/hospital-cabinet.glb");
useGLTF.preload("/models/school-chair.glb");
useGLTF.preload("/models/oak-dining-table.glb");
useGLTF.preload("/models/desktop-monitor.glb");
useGLTF.preload("/models/computer-mouse.glb");
useGLTF.preload("/models/ballpoint-pen.glb");
useGLTF.preload("/models/office-binder.glb");
useGLTF.preload("/models/stapler.glb");
useGLTF.preload("/models/hospital-bed.glb");
useGLTF.preload("/models/flask.glb");