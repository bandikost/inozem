import LoadingLink from "@/components/Load/LoadingLink"
import { getBlogBySlug } from "@/lib/blog/blog"
import { CalendarDays, ChevronRight } from "lucide-react"
import { notFound } from "next/navigation"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}


  

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params
  const blogSlug = await getBlogBySlug(slug)

  if (!blogSlug) {
    return { title: `Статья не найдена | ЧОУ ДПО "Академия медицинского образования имени Ф.И.Иноземцева` }
  }

  return {
    title: `${blogSlug.header} | ЧОУ ДПО "Академия медицинского образования имени Ф.И.Иноземцева"`,
    description: blogSlug.descript,
  }
}

export default async function BlogPostPage({
  params,
}: BlogPostPageProps) {
  const { slug } = await params
  const news = await getBlogBySlug(slug)

  if (!news) notFound()

  return (
     <section className="min-h-screen">
    <div className="container mx-auto px-2 my-27">
           <nav className="mb-8 flex flex-wrap items-center gap-x-2 gap-y-2 text-md text-zinc-500">
      
            <LoadingLink href="/" className="shrink-0 hover:text-blue transition hover:underline">
              Главная
            </LoadingLink>
      
            <ChevronRight size={14} className="shrink-0" />

            <LoadingLink href="/blog" className="shrink-0 hover:text-blue transition hover:underline">
              Новости
            </LoadingLink>

             <ChevronRight size={14} className="shrink-0" />
      
        <span className="min-w-0 flex-1 truncate text-zinc-800 opacity-70">
          {news.header}
        </span>
      
      </nav>

        <header className="mb-10 border-b border-slate-200 pb-8 md:mb-12 md:pb-10">
          <div className="mb-5 flex items-center gap-2 text-sm font-medium text-[#8D4C98]">
            <CalendarDays size={16} />
            <time>{news.date}</time>
          </div>

          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            {news.header}
          </h1>

          {news.descript && (
            <p className="mt-6 text-base leading-7 text-slate-500 sm:text-lg sm:leading-8">
              {news.descript}
            </p>
          )}
        </header>

        <div
          className="
            blog-content
            text-base leading-8 text-slate-700
            [&_p]:mb-6
            [&_h2]:mb-5 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-snug [&_h2]:text-slate-900
            [&_h3]:mb-4 [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-slate-900
            [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6
            [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6
            [&_li]:pl-1
            [&_a]:font-medium [&_a]:text-[#8D4C98] [&_a]:underline [&_a]:underline-offset-4
            [&_strong]:font-semibold [&_strong]:text-slate-900
            [&_blockquote]:my-8 [&_blockquote]:border-l-4 [&_blockquote]:border-[#8D4C98] [&_blockquote]:bg-white [&_blockquote]:px-5 [&_blockquote]:py-4 [&_blockquote]:italic
            [&_img]:my-8 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-2xl
            [&_table]:my-8 [&_table]:w-full [&_table]:border-collapse
            [&_td]:border [&_td]:border-slate-200 [&_td]:p-3
            [&_th]:border [&_th]:border-slate-200 [&_th]:bg-slate-100 [&_th]:p-3
          "
          dangerouslySetInnerHTML={{ __html: news.text }}
        />
      </div>
    </section>
  )
}
