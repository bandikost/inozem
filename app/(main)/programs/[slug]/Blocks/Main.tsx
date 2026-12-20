

import MediaGallery from "@/components/ui/LazyLoad/ImageGallery"
import Comments from "../Components/Comments"
import LinksList from "./LinksList"

type LinkGroup = {
  title: string
  items: {
    name: string
    href: string
  }[]
}

type VideoItem = {
  type: "video"
  src: string
  preview: string
  subtitles: string[]
}

type VideoGroup = {
  title: string
  headlineId: string
  items: VideoItem[]
}

interface Props {
  sources?: VideoGroup[] | VideoItem[]
  links?: LinkGroup[]
  programmId: number
}

function normalizeSources(sources: VideoGroup[] | VideoItem[] = []): VideoGroup[] {
  if (!sources.length) return []

  const first = sources[0] as VideoGroup | VideoItem

  if ("items" in first) return sources as VideoGroup[]

  return [
    {
      title: "",
      headlineId: "",
      items: sources as VideoItem[],
    },
  ]
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-200 to-transparent" />
      <h2 className="text-center text-xl font-semibold tracking-tight text-slate-900 md:text-3xl">{title}</h2>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-200 to-transparent" />
    </div>
  )
}

export default function Main({ sources = [], links = [], programmId }: Props) {
  const normalizedSources = normalizeSources(sources)
  const hasVideos = normalizedSources.length > 0
  const hasLinks = links.length > 0

  if (!hasVideos && !hasLinks) return null

  return (
    <section className="relative py-6">
      <div className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.10)]">
          <div className="h-1 h-1 bg-gradient-to-r from-[#7A4385] via-[#8D4C98] to-[#A75BB3]" />

          {hasLinks && (
          <LinksList
            links={links}
            programmId={programmId}
          />
        )}
          {hasVideos &&
    normalizedSources.map((group, i) => (
      <div key={`${group.title}-${i}`}>
        {group.title?.trim() && <SectionTitle title={group.title} />}

        <MediaGallery
          cols="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          items={group.items}
        />
      </div>
    ))}
          
        </div>
      </div>
      <Comments programmId={programmId} />
    </section>
  )
}