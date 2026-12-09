
"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

import Ampoule from "./Ampoule";
import HeldItem from "./HeldItem";
import MedicalRoom from "./Room";
import {
  createInitialItems,
  SHELF_SLOTS,
  type AmpouleData,
} from "@/data/vr";

type GameAmpoule = AmpouleData & {
  slotIndex: number | null;
};

const PLAYER_RADIUS = 0.3;

const obstacles = [
  // Стол
  { x: 3.5, z: 0.8, width: 2.2, depth: 1.3 },

  // Стул
  { x: 3.5, z: 2.0, width: 0.8, depth: 0.8 },

  // Медицинский шкаф
  { x: 0, z: -5.1, width: 3.05, depth: 1.35 },

  // Умывальник
  { x: 5.1, z: -0.5, width: 1.2, depth: 1.5 },

  // Мусорка
  { x: 4.7, z: -0.5, width: 0.45, depth: 0.45 },

  // Экзаменатор
  { x: 2.1, z: -4.8, width: 0.65, depth: 0.65 },

  // ЭКГ
  { x: -5, z: -4.2, width: 0.7, depth: 0.7 },

  // Ширма
  { x: -4.5, z: -3.2, width: 3.5, depth: 0.45 },

  // Скелет
  { x: 4.9, z: 4.2, width: 0.5, depth: 0.45 },
];

export default function Module1Scene({
  initialItems,
  onProgress,
  onRequestExit,
}: {
  initialItems: AmpouleData[];
  onProgress: (count: number) => void;
  onRequestExit: () => void;
}) {
  const { camera, scene } = useThree();

  const [items, setItems] = useState<GameAmpoule[]>(() =>
  createInitialItems(initialItems.map((item) => item.name)).map((item) => ({
    ...item,
    slotIndex: null,
  }))
);

  const [heldItem, setHeldItem] = useState<number | null>(null);
  const [wrongSlot, setWrongSlot] = useState<number | null>(null);
  const [validation, setValidation] = useState<
    "pending" | "correct" | "incorrect"
  >("pending");

  const keys = useRef<Record<string, boolean>>({});
  const velocity = useRef(new THREE.Vector3());
  const direction = useRef(new THREE.Vector3());
  const right = useRef(new THREE.Vector3());
  const raycaster = useRef(new THREE.Raycaster());

  // Единственная функция проверки столкновений.
 const isBlocked = (x: number, z: number): boolean => {
  if (
    x - PLAYER_RADIUS < -5.85 ||
    x + PLAYER_RADIUS > 5.85 ||
    z - PLAYER_RADIUS < -5.85 ||
    z + PLAYER_RADIUS > 5.85
  ) {
    return true;
  }

  scene.updateMatrixWorld(true);

  let blocked = false;

  scene.traverse((object) => {
    if (!object.userData.solidCollider || blocked) return;

    const box = new THREE.Box3().setFromObject(object);

    const closestX = THREE.MathUtils.clamp(
      x,
      box.min.x,
      box.max.x
    );

    const closestZ = THREE.MathUtils.clamp(
      z,
      box.min.z,
      box.max.z
    );

    const dx = x - closestX;
    const dz = z - closestZ;

    if (
      dx * dx + dz * dz <
      PLAYER_RADIUS * PLAYER_RADIUS
    ) {
      blocked = true;
    }
  });

  // Коллизия процедурного медицинского шкафа.
  if (!blocked) {
    const box = {
      minX: -1.475,
      maxX: 1.475,
      minZ: -5.7,
      maxZ: -4.5,
    };

    const closestX = THREE.MathUtils.clamp(x, box.minX, box.maxX);
    const closestZ = THREE.MathUtils.clamp(z, box.minZ, box.maxZ);

    const dx = x - closestX;
    const dz = z - closestZ;

    blocked =
      dx * dx + dz * dz <
      PLAYER_RADIUS * PLAYER_RADIUS;
  }

  return blocked;
};

  const placedCount = items.filter((item) => item.placed).length;

  // Проверка запускается только после заполнения всех пяти мест.
  useEffect(() => {
    if (placedCount !== items.length) {
      setValidation("pending");
      return;
    }

    const correct = items.every(
  (item, index) => item.slotIndex === index
);

    setValidation(correct ? "correct" : "incorrect");
  }, [placedCount, items]);

  useEffect(() => {
    onProgress(placedCount);
  }, [placedCount, onProgress]);

  // Взаимодействие с объектами по клавише E.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      keys.current[event.code] = true;

      if (event.code !== "KeyE" || event.repeat) return;

      // Луч идёт из центра экрана — туда, куда направлен прицел.
      raycaster.current.setFromCamera(
        new THREE.Vector2(0, 0),
        camera
      );

      const hits = raycaster.current.intersectObjects(
        scene.children,
        true
      );

      // Проверяем дверь выхода.
      const doorHit = hits.find((hit) => {
        if (hit.distance > 3.5) return false;

        let object: THREE.Object3D | null = hit.object;

        while (object) {
          if (object.userData.exitDoor === true) {
            return true;
          }

          object = object.parent;
        }

        return false;
      });

      if (doorHit) {
        keys.current = {};
        onRequestExit();
        return;
      }

      // Если игрок не держит ампулу — ищем ампулу.
      if (heldItem === null) {
        const ampouleHit = hits.find((hit) => {
          if (hit.distance > 3.5) return false;

          let object: THREE.Object3D | null = hit.object;

          while (object) {
            if (object.userData.ampouleId !== undefined) {
              return true;
            }

            object = object.parent;
          }

          return false;
        });

        if (!ampouleHit) return;

        let object: THREE.Object3D | null = ampouleHit.object;
        let ampouleId: number | null = null;

        while (object) {
          if (object.userData.ampouleId !== undefined) {
            ampouleId = object.userData.ampouleId as number;
            break;
          }

          object = object.parent;
        }

        if (ampouleId === null) return;

        // Можно взять любую ампулу, в том числе уже установленную.
        setItems((current) =>
          current.map((item) =>
            item.id === ampouleId
              ? { ...item, placed: false, slotIndex: null }
              : item
          )
        );

        setHeldItem(ampouleId);
        setWrongSlot(null);
        return;
      }

      // Игрок держит ампулу — ищем полку.
      const shelfHit = hits.find(
        (hit) =>
          hit.object.userData.placementShelf === true &&
          hit.distance < 4
      );

      if (!shelfHit) return;

      // Определяем ближайший слот к точке попадания луча.
      let nearestSlot = -1;
      let nearestDistance = Infinity;

      SHELF_SLOTS.forEach((slot, index) => {
        const distance = Math.hypot(
          shelfHit.point.x - slot[0],
          shelfHit.point.z - slot[2]
        );

        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestSlot = index;
        }
      });

      // Нельзя поставить ампулу между слотами.
      if (nearestSlot === -1 || nearestDistance > 0.32) return;

      // Нельзя занять уже занятый слот.
      const occupied = items.some(
        (item) =>
          item.placed && item.slotIndex === nearestSlot
      );

      if (occupied) {
        setWrongSlot(nearestSlot);
        return;
      }

      const slot = SHELF_SLOTS[nearestSlot];

      const target: [number, number, number] = [
        slot[0],
        1.0,
        slot[2],
      ];

      setItems((current) =>
        current.map((item) =>
          item.id === heldItem
            ? {
                ...item,
                position: target,
                placed: true,
                slotIndex: nearestSlot,
              }
            : item
        )
      );

      setHeldItem(null);
      setWrongSlot(null);
    };

    const onKeyUp = (event: KeyboardEvent) => {
      keys.current[event.code] = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [camera, scene, heldItem, items, onRequestExit]);

  // Движение игрока и проверка столкновений.
  
  useFrame((_, delta) => {
     if (!document.pointerLockElement) {
    keys.current = {};
    return;
  }
    const step = 3.4 * Math.min(delta, 0.04);

    direction.current.set(0, 0, 0);
    camera.getWorldDirection(direction.current);
    direction.current.y = 0;
    direction.current.normalize();

    right.current
      .crossVectors(direction.current, camera.up)
      .normalize();

    velocity.current.set(0, 0, 0);

    if (keys.current.KeyW || keys.current.ArrowUp) {
      velocity.current.add(direction.current);
    }

    if (keys.current.KeyS || keys.current.ArrowDown) {
      velocity.current.sub(direction.current);
    }

    if (keys.current.KeyD || keys.current.ArrowRight) {
      velocity.current.add(right.current);
    }

    if (keys.current.KeyA || keys.current.ArrowLeft) {
      velocity.current.sub(right.current);
    }

    if (velocity.current.lengthSq() > 0) {
      velocity.current.normalize().multiplyScalar(step);

      const nextX = camera.position.x + velocity.current.x;
      const nextZ = camera.position.z + velocity.current.z;

      // Сначала проверяем движение по X.
      if (!isBlocked(nextX, camera.position.z)) {
        camera.position.x = nextX;
      }

      // Затем проверяем движение по Z.
      if (!isBlocked(camera.position.x, nextZ)) {
        camera.position.z = nextZ;
      }
    }

    camera.position.y = 1.7;
  });

  const heldName =
    items.find((item) => item.id === heldItem)?.name ?? "";

  const wrongSlots = items
    .filter(
      (item) =>
        item.placed &&
        item.slotIndex !== null &&
        item.slotIndex !== item.id - 1
    )
    .map((item) => item.slotIndex as number);

    console.log(
  "Координаты колб:",
  items.map((item) => ({
    name: item.name,
    position: item.position,
  }))
);

  return (
    <>
      <MedicalRoom
        placedCount={placedCount}
        wrongSlot={wrongSlot ?? wrongSlots[0] ?? null}
      />

      {items.map((item) =>
        item.id === heldItem ? null : (
          <Ampoule
            key={item.id}
            id={item.id}
            position={item.position}
            name={item.name}
            placed={item.placed}
          />
        )
      )}

      <HeldItem
        name={heldName}
        visible={heldItem !== null}
      />

      {validation === "correct" && (
        <group position={[0, 2.5, -4]}>
          <mesh>
            <boxGeometry args={[3, 0.55, 0.08]} />
            <meshBasicMaterial color="#16a34a" />
          </mesh>

          <Text
            position={[0, 0, 0.06]}
            fontSize={0.17}
            color="white"
            anchorX="center"
          >
            Все ампулы расставлены верно!
          </Text>
        </group>
      )}

      {validation === "incorrect" && (
        <group position={[0, 2.5, -4]}>
          <mesh>
            <boxGeometry args={[3.5, 0.55, 0.08]} />
            <meshBasicMaterial color="#dc2626" />
          </mesh>

          <Text
            position={[0, 0, 0.06]}
            fontSize={0.15}
            color="white"
            anchorX="center"
          >
            Есть ошибки. Переставьте ампулы.
          </Text>
        </group>
      )}
    </>
  );
}
