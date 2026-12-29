import Link from 'next/link'
import { CalendarDays, Clock3, MapPin } from 'lucide-react'
import { PostImage } from '@/editable/cards/PostImage'
import { categoryHref, type PostView } from '@/editable/cards/post-view'
import { ArrowPillLabel } from '@/editable/components/ArrowPill'

const pillColors = [
  'bg-[var(--vt-lime)] text-black',
  'bg-[var(--vt-pink)] text-black',
  'bg-[var(--vt-violet)] text-white',
  'bg-black text-white',
  'bg-[var(--vt-cyan)] text-black',
  'bg-[var(--vt-red)] text-white',
]

const pillColor = (slug: string) => {
  let hash = 0
  for (const char of slug) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  return pillColors[hash % pillColors.length]
}

export function CategoryPill({ view, plain = false }: { view: PostView; plain?: boolean }) {
  if (!view.category) return null
  return (
    <Link
      href={categoryHref(view.task, view.category.slug)}
      className={`relative z-10 inline-flex rounded-full px-3 py-1 text-xs font-medium leading-none hover:underline ${plain ? 'bg-white text-black' : pillColor(view.category.slug)}`}
    >
      {view.category.name}
    </Link>
  )
}

export function PostMeta({ view, plain = false, className = '' }: { view: PostView; plain?: boolean; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] ${className}`}>
      <CategoryPill view={view} plain={plain} />
      {view.readTime ? <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" aria-hidden="true" />{view.readTime}</span> : null}
      {view.date ? <time dateTime={view.isoDate} className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />{view.date}</time> : null}
    </div>
  )
}

/* Cards use a stretched title link so the category pill can stay a separate link. */
const stretched = 'after:absolute after:inset-0 after:content-[""]'

export function PortraitCard({ view, sizes, priority = false, raised = false }: { view: PostView; sizes: string; priority?: boolean; raised?: boolean }) {
  return (
    <article className={`group relative min-w-0 ${raised ? 'lg:-translate-y-3' : ''}`}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--vt-mist)]">
        <PostImage src={view.image} alt="" sizes={sizes} priority={priority} className="transition-transform duration-500 group-hover:scale-[1.04]" />
      </div>
      <h3 className="mt-5 text-lg font-bold uppercase leading-[1.1] xl:text-xl">
        <Link href={view.href} className={`line-clamp-3 ${stretched}`}>{view.title}</Link>
      </h3>
      <PostMeta view={view} className="mt-4" />
    </article>
  )
}

export function StoryRow({ view }: { view: PostView }) {
  return (
    <article className="group relative grid min-w-0 grid-cols-[104px_minmax(0,1fr)] items-start gap-4 sm:grid-cols-[128px_minmax(0,1fr)]">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-[var(--vt-mist)]">
        <PostImage src={view.image} alt="" sizes="128px" />
      </div>
      <div className="min-w-0">
        <h3 className="font-bold uppercase leading-[1.15]">
          <Link href={view.href} className={`line-clamp-3 group-hover:underline ${stretched}`}>{view.title}</Link>
        </h3>
        <PostMeta view={view} className="mt-3" />
      </div>
    </article>
  )
}

export function ListingCard({ view }: { view: PostView }) {
  return (
    <article className="group relative flex min-w-0 flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-black/10 bg-white">
        <PostImage src={view.image} alt="" contain sizes="(min-width:1024px) 30vw, (min-width:640px) 48vw, 100vw" className="p-5" />
      </div>
      <h3 className="mt-5 text-lg font-bold uppercase leading-[1.1] xl:text-xl">
        <Link href={view.href} className={`line-clamp-2 ${stretched}`}>{view.title}</Link>
      </h3>
      {view.location ? <p className="mt-2 flex items-start gap-1.5 text-sm text-[var(--slot4-muted-text)]"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><span className="line-clamp-1">{view.location}</span></p> : null}
      <PostMeta view={view} className="mt-4" />
    </article>
  )
}

export function SideStory({ view }: { view: PostView }) {
  return (
    <article className="group relative grid min-h-0 min-w-0 grid-cols-2 gap-4 sm:gap-5">
      <div className="relative min-h-44 overflow-hidden rounded-2xl bg-[var(--vt-mist)]">
        <PostImage src={view.image} alt="" sizes="(min-width:1024px) 25vw, 50vw" className="transition-transform duration-500 group-hover:scale-[1.04]" />
      </div>
      <div className="flex min-w-0 flex-col justify-center py-1">
        <PostMeta view={view} />
        <h3 className="mt-3 text-base font-bold uppercase leading-[1.1] sm:text-lg xl:text-xl">
          <Link href={view.href} className={`line-clamp-4 ${stretched}`}>{view.title}</Link>
        </h3>
        <span className="mt-4"><ArrowPillLabel small>Read now</ArrowPillLabel></span>
      </div>
    </article>
  )
}
