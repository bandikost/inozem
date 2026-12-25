
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";


import {
  createInitialItems,
  DEFAULT_ITEM_NAMES,
  type AmpouleData,
} from "@/data/vr";
import VRGame3D from "../VRGame3D";

interface VRModule {
  id: number;
  title: string;
  content: string;
  gameConfig: {
    items?: string[];
  };
}

export default function VRModulePage() {
  const params = useParams<{ id: string }>();
  const moduleId = Number(params.id);

  const [module, setModule] = useState<VRModule | null>(null);
  const [initialItems, setInitialItems] = useState<AmpouleData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showPractice, setShowPractice] = useState(false);

  useEffect(() => {
    if (!Number.isInteger(moduleId) || moduleId < 1) {
      setError("Некорректный ID модуля");
      setLoading(false);
      return;
    }

    async function loadModule() {
      try {
        const response = await fetch(`/api/vr/modules/${moduleId}`);

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "Учебный модуль не найден"
              : "Не удалось загрузить модуль"
          );
        }

        const data: VRModule = await response.json();

        const names = Array.isArray(data.gameConfig?.items)
  ? data.gameConfig.items.filter(
      (item): item is string => typeof item === "string"
    )
  : DEFAULT_ITEM_NAMES;

setModule(data);
setInitialItems(createInitialItems(names));
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Произошла ошибка загрузки"
        );
      } finally {
        setLoading(false);
      }
    }

    loadModule();
  }, [moduleId]);

  if (showPractice && module) {
    return (
      <VRGame3D
        moduleId={module.id}
        initialItems={initialItems}
        onExit={() => setShowPractice(false)}
      />
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f6f9] text-[#625b6b]">
        Загрузка учебного модуля...
      </div>
    );
  }

  if (error || !module) {
    return (
      <main className="min-h-screen bg-[#f7f6f9] px-5 py-20">
        <div className="mx-auto max-w-3xl rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
          {error || "Модуль не найден"}
          <div className="mt-5">
            <Link href="/games/InozemNark" className="font-semibold underline">
              Вернуться к списку модулей
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full bg-[#f7f6f9] px-5 pb-16 pt-28 text-[#292431]">
      <div className="mx-auto max-w-[1200px]">
        <section className="overflow-hidden rounded-2xl border border-[#e8e3eb] bg-white shadow-[0_5px_25px_rgba(47,32,58,0.045)]">
          <div className="border-b border-[#eee9f1] px-6 py-7 sm:px-10">
            <Link
              href="/vr"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#786a81] transition hover:text-[#70518e]"
            >
              ← Все модули
            </Link>

            <div className="mb-4">
              <span className="rounded-md bg-[#f2edf5] px-3 py-1.5 text-xs font-bold tracking-wider text-[#70518e]">
                МОДУЛЬ {String(module.id).padStart(2, "0")}
              </span>
            </div>

            <h1 className="max-w-4xl text-2xl font-bold leading-snug text-[#382b46] sm:text-3xl">
              {module.title}
            </h1>
          </div>

          <article
            className="
              break-words
              px-6 py-6 text-[15px] leading-7 text-[#514b57]
              sm:px-10 sm:py-7 sm:text-base
              [&_h1]:mb-3 [&_h1]:mt-6 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-[#382b46]
              [&_h2]:mb-3 [&_h2]:mt-6 [&_h2]:border-b [&_h2]:border-[#eee9f1] [&_h2]:pb-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#493657]
              [&_h3]:mb-2 [&_h3]:mt-5 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#70518e]
              [&_p]:mb-3
              [&_strong]:font-semibold [&_strong]:text-[#382b46]
              [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6
              [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-6
              [&_li]:pl-1
              [&_blockquote]:my-4 [&_blockquote]:border-l-4 [&_blockquote]:border-[#9276a7] [&_blockquote]:bg-[#f8f5fa] [&_blockquote]:px-4 [&_blockquote]:py-2
              [&_hr]:my-5 [&_hr]:border-[#eee9f1]
              [&_table]:my-4 [&_table]:w-full [&_table]:border-collapse
              [&_th]:border [&_th]:border-[#e8e3eb] [&_th]:bg-[#f5f1f7] [&_th]:p-2 [&_th]:text-left [&_th]:font-semibold [&_th]:text-[#493657]
              [&_td]:border [&_td]:border-[#e8e3eb] [&_td]:p-2
            "
            dangerouslySetInnerHTML={{ __html: module.content }}
          />

          <div className="border-t border-[#eee9f1] bg-[#fbf9fc] px-6 py-7 sm:px-10">
            <h2 className="text-lg font-bold text-[#382b46]">
              Практическое закрепление
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#827a89]">
              Перейдите к интерактивной 3D-сцене, чтобы применить
              полученные знания на практике.
            </p>

            <button
              onClick={() => setShowPractice(true)}
              className="mt-5 inline-flex items-center gap-3 rounded-xl bg-[#70518e] px-7 py-4 font-semibold text-white shadow-[0_4px_12px_rgba(112,81,142,0.18)] transition hover:bg-[#5d4078]"
            >
              Перейти к 3D-практике →
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
