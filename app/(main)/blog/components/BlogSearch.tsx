"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Search, ArrowUpRight, Newspaper } from "lucide-react"
import { NewsDBRow } from "@/app/interface/newsDB"

export default function BlogSearch({
  news,
}: {
  news: NewsDBRow[]
}) {
  const [search, setSearch] = useState("")

  const filteredNews = useMemo(() => {
    const query = search.toLowerCase().trim()

    if (!query) return news

    return news.filter((item) =>
      `${item.header} ${item.descript}`
        .toLowerCase()
        .includes(query)
    )
  }, [news, search])

  return (
    <section>

      <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#8D4C98]">
            База знаний
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Последние публикации
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {news.length} материалов
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Найти статью..."
            className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#9B65A5] focus:ring-4 focus:ring-violet-100"
          />
        </div>
      </div>

  
      {filteredNews.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {filteredNews.map((item, index) => (
            <Link
              key={item.id}
              href={`/blog/${item.slug}`}
              className="group flex min-h-[280px] flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_16px_40px_rgba(80,40,90,0.09)] sm:p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-[#8D4C98] transition-colors group-hover:bg-violet-100">
                  <Newspaper className="h-5 w-5" />
                </div>

                <span className="text-xs font-medium text-slate-400">
                  {item.date}
                </span>
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-semibold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[#8D4C98] sm:text-xl">
                  {item.header}
                </h3>

                <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-500">
                  {item.descript}
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-sm font-semibold text-[#8D4C98]">
                  Читать статью
                </span>

                <ArrowUpRight className="h-5 w-5 text-slate-400 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8D4C98]" />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center">
          <Search className="mx-auto h-8 w-8 text-slate-300" />
          <p className="mt-4 font-medium text-slate-700">
            Ничего не найдено
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Попробуйте изменить поисковый запрос.
          </p>
        </div>
      )}
    </section>
  )
}