
"use client";

import { Text } from "@react-three/drei";
import { SHELF_SLOTS } from "@/data/vr";
import RoomProps from "./RoomProps";

const WALL = "#f1f5f9";
const BASEBOARD = "#94a3b8";

function Ceiling() {
  return (
    <group>
      <mesh position={[0, 4.2, 0]}>
        <boxGeometry args={[12, 0.2, 12]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.95} />
      </mesh>

      {[-3, 0, 3].map((x) =>
        [-3, 0, 3].map((z) => (
          <group key={`${x}-${z}`} position={[x, 4.075, z]}>
            <mesh>
              <boxGeometry args={[1.35, 0.045, 0.55]} />
              <meshStandardMaterial
                color="#f8fafc"
                emissive="#fff4d6"
                emissiveIntensity={0.55}
              />
            </mesh>
          </group>
        ))
      )}
    </group>
  );
}

function MedicalCabinet() {
  return (
    <group position={[0, 0, -5.1]}>
      {[-1.35, 1.35].map((x) => (
        <mesh key={x} position={[x, 1.15, 0]} castShadow>
          <boxGeometry args={[0.12, 2.3, 1.1]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
        </mesh>
      ))}

      <mesh position={[0, 1.15, -0.5]}>
        <boxGeometry args={[2.8, 2.3, 0.08]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>

      {[0.25, 0.95, 1.65, 2.32].map((y, index) => (
        <mesh
          key={index}
          position={[0, y, 0]}
          castShadow
          receiveShadow
          onUpdate={(mesh) => {
            mesh.userData.placementShelf = index === 1;
          }}
        >
          <boxGeometry args={[2.7, 0.09, 1.05]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.55} />
        </mesh>
      ))}

      {[0.25, 0.95, 1.65, 2.32].map((y, index) => (
        <mesh key={index} position={[0, y - 0.035, 0.54]}>
          <boxGeometry args={[2.7, 0.045, 0.045]} />
          <meshStandardMaterial color="#0d9488" />
        </mesh>
      ))}

      <mesh position={[0, 2.42, 0]} castShadow>
        <boxGeometry args={[2.95, 0.12, 1.2]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
    </group>
  );
}

function ShelfMarkers({
  placedCount,
  wrongSlot,
}: {
  placedCount: number;
  wrongSlot: number | null;
}) {
  return (
    <group>
      {SHELF_SLOTS.map((slot, index) => {
        const color =
          wrongSlot === index
            ? "#ef4444"
            : index < placedCount
              ? "#22c55e"
              : index === placedCount
                ? "#facc15"
                : "#94a3b8";

        return (
          <group key={index} position={[slot[0], slot[1], slot[2]]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.14, 0.014, 6, 20]} />
              <meshBasicMaterial color={color} />
            </mesh>

            <Text
              position={[0, 0.025, 0.2]}
              fontSize={0.08}
              color={color}
              anchorX="center"
            >
              {String(index + 1)}
            </Text>
          </group>
        );
      })}
    </group>
  );
}

// Плинтус вдоль стены
function Baseboard({
  position,
  size,
}: {
  position: [number, number, number];
  size: [number, number, number];
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={BASEBOARD} />
    </mesh>
  );
}

export default function MedicalRoom({
  placedCount,
  wrongSlot,
}: {
  placedCount: number;
  wrongSlot: number | null;
}) {
  return (
    <group>
      {/* Пол — 12 × 12 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#dbeafe" roughness={0.9} />
      </mesh>

      {/* Задняя стена с оконным проёмом */}
    <mesh position={[-5.4, 2.1, -6]}>
  <boxGeometry args={[2.2, 5.2, 0.3]} />
  <meshStandardMaterial color={WALL} />
</mesh>

{/* Правая часть */}
<mesh position={[1.6, 2.1, -6]}>
  <boxGeometry args={[9.8, 5.2, 0.3]} />
  <meshStandardMaterial color={WALL} />
</mesh>

{/* Подоконная часть */}
<mesh position={[-3.8, 0.775, -6]}>
  <boxGeometry args={[2, 1.55, 0.3]} />
  <meshStandardMaterial color={WALL} />
</mesh>

{/* Верхняя часть над окном */}
<mesh position={[-3.8, 3.975, -6]}>
  <boxGeometry args={[3, 1.45, 0.3]} />
  <meshStandardMaterial color={WALL} />
</mesh>

      {/* Левая стена */}
      <mesh position={[-6, 2.1, 0]}>
        <boxGeometry args={[0.3, 4.2, 12]} />
        <meshStandardMaterial color="#e0f2fe" />
      </mesh>

      {/* Передняя стена */}
      <mesh position={[0, 2.1, 6]}>
        <boxGeometry args={[12, 4.2, 0.3]} />
        <meshStandardMaterial color={WALL} />
      </mesh>

      {/* Правая стена с дверным проёмом */}
      <mesh position={[6, 2.1, -1.375]}>
        <boxGeometry args={[0.3, 4.2, 9.25]} />
        <meshStandardMaterial color={WALL} />
      </mesh>

      <mesh position={[6, 2.1, 5.375]}>
        <boxGeometry args={[0.3, 4.2, 1.25]} />
        <meshStandardMaterial color={WALL} />
      </mesh>

      {/* Стена над дверью */}
      <mesh position={[6, 3.3, 4]}>
        <boxGeometry args={[0.3, 1.8, 1.5]} />
        <meshStandardMaterial color={WALL} />
      </mesh>

      {/* Дверная коробка */}
      {[3.25, 4.75].map((z) => (
        <mesh key={z} position={[5.78, 1.2, z]}>
          <boxGeometry args={[0.16, 2.4, 0.09]} />
          <meshStandardMaterial color="#94a3b8" />
        </mesh>
      ))}

      <mesh position={[5.78, 2.4, 4]}>
        <boxGeometry args={[0.16, 0.09, 1.5]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>

      {/* Дверь — взаимодействие по E */}
      <mesh
        position={[5.79, 1.2, 4]}
        onUpdate={(mesh) => {
          mesh.userData.exitDoor = true;
        }}
      >
        <boxGeometry args={[0.08, 2.32, 1.32]} />
        <meshStandardMaterial color="#64748b" roughness={0.75} />
      </mesh>

      {/* Ручка */}
      <mesh position={[5.72, 1.15, 4.48]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial
          color="#facc15"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Плинтусы — задняя, передняя и левая стены */}
      <Baseboard position={[0, 0.12, -5.78]} size={[12, 0.22, 0.12]} />
      <Baseboard position={[0, 0.12, 5.78]} size={[12, 0.22, 0.12]} />
      <Baseboard position={[-5.78, 0.12, 0]} size={[0.12, 0.22, 12]} />

      {/* Плинтус правой стены — с разрывом под дверь */}
      <Baseboard position={[5.78, 0.12, -1.375]} size={[0.12, 0.22, 9.25]} />
      <Baseboard position={[5.78, 0.12, 5.375]} size={[0.12, 0.22, 1.25]} />

      <Ceiling />
      <MedicalCabinet />
      <ShelfMarkers placedCount={placedCount} wrongSlot={wrongSlot} />
      <RoomProps />

    </group>
  );
}
