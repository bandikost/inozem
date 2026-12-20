import { NewsDBRow } from "@/app/interface/newsDB"
import BlogSearch from "./components/BlogSearch"
import { headers } from "next/headers"
import LoadingLink from "@/components/Load/LoadingLink"
import { ChevronRight } from "lucide-react"

export const metadata = {
  title: `Блог | ЧОУ ДПО "Академия медицинского образования имени Ф.И.Иноземцева"`,
  description:
    "Полезные статьи, новости и экспертные материалы в сфере медицинского образования.",
}

export default async function BlogPage() {
  const headersList = await headers()
  const host = headersList.get("host")
  const protocol = process.env.NODE_ENV === "development" ? "http" : "https"

  const response = await fetch(`${protocol}://${host}/api/blog`, {
    cache: "no-store",
  })

 if (!response.ok) {
  const errorText = await response.text()

  throw new Error(`Ошибка API: ${response.status}`)
}

  const news: NewsDBRow[] = await response.json()


  return (
   <section className="min-h-screen">
    <div className="container mx-auto px-2 my-27">
           <nav className="mb-8 flex flex-wrap items-center gap-x-2 gap-y-2 text-md text-zinc-500">
      
            <LoadingLink href="/" className="shrink-0 hover:text-blue transition hover:underline">
              Главная
            </LoadingLink>
      
            <ChevronRight size={14} className="shrink-0" />
      
        <span className="min-w-0 flex-1 truncate text-zinc-800 opacity-70">
          Новости
        </span>
      
      </nav>

          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
              Знания, которые
              <span className="text-[#8D4C98]"> меняют практику</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg sm:leading-8">
              Новости медицинского образования, полезные материалы,
              профессиональные рекомендации и актуальные знания
              для специалистов здравоохранения.
            </p>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="h-1 w-16 rounded-full bg-[#8D4C98]" />
            <div className="h-1 w-6 rounded-full bg-violet-200" />
            <div className="h-1 w-2 rounded-full bg-violet-100" />
          </div>
        </div>

        {news.length > 0 ? (
          <BlogSearch news={news} />
        ) : (
          <div className="rounded-3xl border border-slate-200 bg-white px-6 py-20 text-center">
            <p className="text-lg font-medium text-slate-700">
              Пока нет публикаций
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Скоро здесь появятся новые материалы.
            </p>
          </div>
        )}
      </section>
  
  )
}