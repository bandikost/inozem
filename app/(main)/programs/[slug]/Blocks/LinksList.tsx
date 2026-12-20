
"use client"

import { useEffect, useState } from "react"

type LinkGroup = {
  title: string
  items: {
    name: string
    href: string
  }[]
}

interface Props {
  links: LinkGroup[]
  programmId: number
}

export default function LinksList({ links, programmId }: Props) {
  const [viewedLinks, setViewedLinks] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Загружаем просмотренные ссылки конкретной программы
  useEffect(() => {
    let cancelled = false

    async function loadViewedLinks() {
      try {
        const response = await fetch(
          `/api/programs/viewed-links?programmId=${programmId}`,
          { cache: "no-store" }
        )

        if (!response.ok) return

        const data = await response.json()

        if (!cancelled) {
          setViewedLinks(data.viewedLinks || [])
        }
      } catch (error) {
        console.error("Ошибка загрузки просмотров:", error)
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadViewedLinks()

    return () => {
      cancelled = true
    }
  }, [programmId])

  // Отмечаем ссылку просмотренной
  const handleClick = async (href: string) => {
    if (viewedLinks.includes(href)) return

    // Мгновенно обновляем интерфейс
    setViewedLinks((prev) =>
      prev.includes(href) ? prev : [...prev, href]
    )

    try {
      const response = await fetch("/api/programs/viewed-links", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          programmId,
          href,
        }),
      })

      if (!response.ok) {
        throw new Error("Не удалось сохранить просмотр")
      }
    } catch (error) {
      console.error("Ошибка сохранения просмотра:", error)

      // Если сохранение не удалось, убираем отметку
      setViewedLinks((prev) =>
        prev.filter((link) => link !== href)
      )
    }
  }

  return (
    <div className="space-y-12">
      {links.map((group, i) => (
        <div
          key={`${group.title}-${i}`}
          className="rounded-2xl bg-slate-50/80 py-5 px-1 ring-1 ring-slate-200/70 md:p-6"
        >
          {group.title?.trim() && (
            <div className="mb-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-200 to-transparent" />

              <h2 className="text-center text-xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                {group.title}
              </h2>

              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-200 to-transparent" />
            </div>
          )}

          <div className="grid gap-3 md:grid-cols-2">
            {group.items.map((link) => {
              const isViewed = viewedLinks.includes(link.href)

              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => handleClick(link.href)}
                 className={`group relative flex flex-col xs:flex-row xs:items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-4 text-base text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md md:text-lg ${
                    isViewed ? "opacity-50" : ""
                    }`}
                >
                  <span className="pr-4 leading-snug">
                    {link.name}
                  </span>

                  <div className="mt-4 flex shrink-0 items-center gap-2 xs:mt-0">
                    {isViewed && (
                      <span className="absolute rounded-full bg-gray-400 border border-gray-500 p-1 text-sm text-white -top-5 left-0">
                        Просмотрено
                      </span>
                    )}

                    <span className="rounded-full bg-violet-50 px-3 py-1 text-sm font-medium text-violet-700 transition-colors group-hover:bg-violet-100">
                      открыть
                    </span>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
