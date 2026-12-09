
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";


interface VRModule {
  id: number;
  title: string;
  content: string;
  gameConfig: Record<string, unknown>;
}

export default function VRCourse() {
  const [modules, setModules] = useState<VRModule[]>([]);
 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    async function loadModules() {
      try {
        const response = await fetch("/api/vr/modules");

        if (!response.ok) {
          throw new Error("Не удалось загрузить модули");
        }

        const data: VRModule[] = await response.json();
        setModules(data);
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

    loadModules();
  }, []);

  async function openModule(moduleId: number) {
    try {
      setError("");

      const response = await fetch(`/api/vr/modules/${moduleId}`);

      if (!response.ok) {
        throw new Error("Не удалось открыть модуль");
      }

      const module: VRModule = await response.json();

      
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Произошла ошибка"
      );
    }
  }



  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center bg-[#f7f6f9] text-[#625b6b]">
        Загрузка учебных модулей...
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto mt-10 max-w-3xl rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
        {error}
      </div>
    );
  }

  return (
    <main className="min-h-screen w-full bg-[#f7f6f9] px-5 pb-16 pt-28 text-[#292431]">
      <div className="mx-auto max-w-[1200px]">

        {/* Заголовок курса */}
        <header className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-[2px] w-8 bg-[#70518e]" />
            <span className="text-xs font-bold tracking-[2.5px] text-[#70518e]">
              АКАДЕМИЯ МЕДИЦИНСКОГО ОБРАЗОВАНИЯ
            </span>
          </div>

          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-[#382b46] sm:text-4xl">
            Обращение лекарственных препаратов
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-[#77717e]">
            Изучайте теоретический материал и закрепляйте знания
            в интерактивной 3D-практике.
          </p>

          <div className="mt-7 inline-flex items-center gap-2 rounded-lg border border-[#e7e0ec] bg-white px-4 py-2.5 text-sm font-medium text-[#65566f]">
            <span className="h-2 w-2 rounded-full bg-[#80629a]" />
            {modules.length} учебных модулей
          </div>
        </header>

        {/* Список модулей */}
       
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((module) => (
              <Link
  key={module.id}
  href={`/games/InozemNark/Components/vr/${module.id}`}
  className="group flex min-h-[230px] flex-col justify-between rounded-2xl border border-[#e8e3eb] bg-white p-6 text-left shadow-[0_3px_15px_rgba(47,32,58,0.035)] transition duration-200 hover:-translate-y-1 hover:border-[#bca9ca] hover:shadow-[0_10px_30px_rgba(65,43,82,0.09)]"
>
  <div className="flex items-center justify-between">
    <span className="rounded-md bg-[#f2edf5] px-3 py-1.5 text-xs font-bold tracking-wider text-[#70518e]">
      МОДУЛЬ {String(module.id).padStart(2, "0")}
    </span>

    <span className="text-2xl text-[#a28bb2] transition group-hover:translate-x-1 group-hover:text-[#70518e]">
      →
    </span>
  </div>

  <h2 className="my-7 text-xl font-semibold leading-relaxed text-[#382b46]">
    {module.title}
  </h2>

  <div className="flex items-center justify-between border-t border-[#f0edf2] pt-4">
    <span className="text-sm font-medium text-[#827a89]">
      Изучить материал
    </span>

    <span className="text-sm font-semibold text-[#70518e]">
      Открыть
    </span>
  </div>
</Link>
            ))}
          </section>
      

        {/* Содержимое модуля */}
       
      </div>
    </main>
  );
}
