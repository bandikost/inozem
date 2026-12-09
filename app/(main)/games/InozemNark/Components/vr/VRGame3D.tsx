
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Canvas } from "@react-three/fiber";
import { PointerLockControls } from "@react-three/drei";

import EmptyModuleScene from "./EmptyModuleScene";
import Module1Scene from "./Module1Scene";
import type { AmpouleData } from "@/data/vr";

type VRGame3DProps = {
  moduleId: number;
  initialItems: AmpouleData[];
  onExit?: () => void;
};

export default function VRGame3D({
  moduleId,
  initialItems,
  onExit,
}: VRGame3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);
  const [pointerLocked, setPointerLocked] = useState(false);
  const [progress, setProgress] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handlePointerLock = () => {
  const locked = document.pointerLockElement !== null;

  setPointerLocked(locked);

  if (locked) {
    setHasStarted(true);
    setGameStarted(true);
  } else {
    setGameStarted(false);
  }
};

    document.addEventListener("pointerlockchange", handlePointerLock);

    return () => {
      document.removeEventListener("pointerlockchange", handlePointerLock);
    };
  }, [hasStarted]);

  // Первый клик по сцене включает полноэкранный режим.
  const handleFirstClick = useCallback(() => {
    const container = containerRef.current;

    if (!container || hasStarted) return;

    if (!document.fullscreenElement) {
      container.requestFullscreen().catch((error) => {
        console.error("Ошибка полноэкранного режима:", error);
      });
    }
  }, [hasStarted]);

  // Продолжение после паузы.
  const startGame = useCallback(() => {
    const container = containerRef.current;
    const canvas = container?.querySelector("canvas");

    if (!container || !canvas) return;

    if (!document.fullscreenElement) {
      container.requestFullscreen().catch((error) => {
        console.error("Ошибка полноэкранного режима:", error);
      });
    }

    canvas.requestPointerLock();
  }, []);

  // Пауза по Esc или при взаимодействии с дверью.
  const pauseGame = useCallback(() => {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    } else {
      setGameStarted(false);
    }
  }, []);

  // Выход из практики.
  const exitGame = useCallback(async () => {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }

    if (document.fullscreenElement === containerRef.current) {
      try {
        await document.exitFullscreen();
      } catch (error) {
        console.error("Ошибка выхода из полноэкранного режима:", error);
      }
    }

    onExit?.();
  }, [onExit]);

  const handleProgress = useCallback((count: number) => {
    setProgress(count);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div
      ref={containerRef}
      onPointerDown={handleFirstClick}
      className="fixed inset-0 z-[99999] bg-black"
      style={{ width: "100vw", height: "100dvh" }}
    >
      <Canvas
        dpr={[1, 1.25]}
        camera={{ position: [0, 1.7, 5], fov: 75, near: 0.1, far: 70 }}
        shadows
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#a9cce3"]} />
        <fog attach="fog" args={["#dbeafe", 18, 38]} />

        <ambientLight intensity={0.72} />
        <hemisphereLight args={["#ffffff", "#64748b", 0.45]} />

        <directionalLight
          position={[-5, 9, 5]}
          intensity={1.35}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
          shadow-camera-near={0.5}
          shadow-camera-far={25}
        />

        <PointerLockControls makeDefault />

        {moduleId === moduleId ? (
          <Module1Scene
  key={moduleId}
  initialItems={initialItems}
  onProgress={handleProgress}
  onRequestExit={pauseGame}
/>
        ) : (
          <EmptyModuleScene moduleId={moduleId} />
        )}
      </Canvas>

      {/* Прицел */}
      {gameStarted && pointerLocked && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2">
          <div className="relative flex h-6 w-6 items-center justify-center">
            <div className="absolute h-5 w-[2px] bg-white shadow-[0_0_3px_#000]" />
            <div className="absolute h-[2px] w-5 bg-white shadow-[0_0_3px_#000]" />
            <div className="absolute h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_3px_#000]" />
          </div>
        </div>
      )}

      {/* Информация о модуле */}
      <div className="absolute left-5 top-5 z-10 rounded-xl bg-slate-950/75 px-4 py-3 text-white shadow-lg">
        <div className="text-sm font-semibold">Модуль {moduleId}</div>

        {moduleId === 1 && (
          <div className="mt-1 text-xs text-slate-200">
  Размещено ампул: {progress}/{initialItems.length}
</div>
        )}
      </div>

      {/* Подсказки */}
      {gameStarted && pointerLocked && (
        <div className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 rounded-xl bg-slate-950/75 px-5 py-3 text-center text-sm text-white shadow-lg">
          WASD — движение · Мышь — осмотр · E — взаимодействие
        </div>
      )}

      {/* Окно паузы */}
      {hasStarted && !gameStarted && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/65">
          <div className="w-[min(90%,420px)] rounded-2xl bg-white p-7 text-center shadow-2xl">
            <h2 className="text-2xl font-bold text-gray-900">
              Практика приостановлена
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              Вы хотите вернуться к списку модулей или продолжить выполнение практического задания?
            </p>

            <button
              onClick={exitGame}
              className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Вернуться к модулям
            </button>

            <button
              onClick={startGame}
              className="mt-3 w-full rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
            >
              Продолжить
            </button>
          </div>
        </div>
      )}
    </div>,
    document.body
  );
}
