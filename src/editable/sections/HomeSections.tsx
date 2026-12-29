import Link from 'next/link'
import { taskRoute, type PostView } from '@/editable/cards/post-view'
import { ListingCard, PortraitCard, PostMeta, SideStory, StoryRow } from '@/editable/cards/MagazineCards'
import { PostImage } from '@/editable/cards/PostImage'
import { ArrowPill, ArrowPillLabel } from '@/editable/components/ArrowPill'
import { SubscribeForm } from '@/editable/components/SubscribeForm'
import { BrandMark } from '@/editable/shell/BrandMark'
import { pagesContent } from '@/editable/content/pages.content'

const copy = pagesContent.home

/* ---- Hero ---- */
export function HomeHero({ stack, topics }: { stack: PostView[]; topics: Array<{ name: string; href: string }> }) {
  const [lead, ...behind] = stack
  // Painted back to front: the lead post sits on top.
  const layers = [behind[1], behind[0], lead]
  const blanks = ['bg-[var(--vt-cyan)]', 'bg-[var(--vt-violet)]', 'bg-[var(--vt-lavender)]']

  return (
    <section className="relative overflow-hidden bg-black text-white">
      <svg className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block" viewBox="0 0 550 370" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path d="M10 92C45 78 88 92 112 108c44 28 40 56 18 90s-36 88-14 94 46-3 70-6M368 226c44-5 62 22 92 36s58 10 84 3" stroke="#e4e0f8" strokeOpacity=".75" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="relative mx-auto max-w-[1760px] px-4 pb-10 pt-10 sm:pt-14 lg:pb-14">
        <h1 className="vt-hero-title text-center text-[var(--vt-lavender)]">{copy.hero.title}</h1>

        <div className="vt-stack relative z-10 mx-auto -mt-[5.5vw] aspect-[4/5] w-[min(72vw,20rem)] sm:w-[min(34vw,27rem)] 2xl:-mt-24">
          {layers.map((view, index) => {
            const top = index === 2
            const frame = 'absolute inset-0 block overflow-hidden rounded-2xl'
            if (!view) {
              return top ? (
                <Link key="blank-lead" href={taskRoute('article')} className={`group ${frame} ${blanks[index]}`}>
                  <span className="absolute inset-0 flex items-center justify-center"><BrandMark className="h-28 w-28" /></span>
                  <span className="absolute inset-x-0 bottom-10 flex justify-center"><ArrowPillLabel tone="violet">Explore</ArrowPillLabel></span>
                </Link>
              ) : <span key={`blank-${index}`} className={`${frame} ${blanks[index]}`} aria-hidden="true" />
            }
            return (
              <Link key={view.key} href={view.href} aria-label={view.title} title={view.title} className={`group ${frame} bg-[var(--vt-mist)]`}>
                <PostImage src={view.image} alt="" sizes="(min-width:640px) 34vw, 72vw" priority={top} />
                {top ? <span className="absolute inset-0 flex items-center justify-center"><ArrowPillLabel tone="violet">Explore</ArrowPillLabel></span> : null}
              </Link>
            )
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-end justify-between gap-8 sm:mt-6 lg:absolute lg:inset-x-8 lg:bottom-12 lg:mt-0">
          <p className="max-w-[17rem] text-sm leading-6 text-white/80">
            {copy.hero.description[0]} <Link href={taskRoute('article')} className="font-bold uppercase text-[var(--vt-lime)] hover:underline">{copy.hero.description[1]}</Link> {copy.hero.description[2]}
          </p>
          {topics.length ? (
            <ul className="text-sm font-medium uppercase italic leading-6 text-[var(--vt-lime)] lg:mb-52 lg:mr-10">
              {topics.map((topic, index) => <li key={topic.href}><Link href={topic.href} className="hover:underline">{topic.name}</Link>{index < topics.length - 1 ? ' /' : ''}</li>)}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  )
}

/* ---- Freshly published ---- */
export function FreshlyPublished({ posts }: { posts: PostView[] }) {
  return (
    <section aria-labelledby="fresh-title" className="py-16 sm:py-24">
      <div className="vt-container">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 id="fresh-title" className="vt-title w-min">{copy.fresh.title}</h2>
          <div>
            <p className="max-w-[15rem] text-sm font-medium leading-6">{copy.fresh.description}</p>
            <div className="mt-4"><ArrowPill href={taskRoute('article')}>View all articles</ArrowPill></div>
          </div>
        </div>
        {posts.length ? (
          <div className="mt-12 grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {posts.map((view, index) => <PortraitCard key={view.key} view={view} raised={index === 1} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" />)}
          </div>
        ) : (
          <p className="mt-12 max-w-xl rounded-2xl bg-[var(--vt-mist)] p-8 text-lg leading-8">{copy.fresh.empty}</p>
        )}
      </div>
    </section>
  )
}

/* ---- Featured posts ---- */
export function FeaturedPosts({ posts }: { posts: PostView[] }) {
  const [lead, ...rest] = posts
  if (!lead) return null
  return (
    <section aria-labelledby="featured-title" className="pb-16 sm:pb-24">
      <div className="vt-container">
        <h2 id="featured-title" className="vt-title text-center">{copy.featured.title}</h2>
        <div className={`mt-10 grid gap-5 ${rest.length ? 'lg:grid-cols-2' : ''}`}>
          <article className="group relative flex min-h-[30rem] flex-col justify-end overflow-hidden rounded-2xl bg-[var(--vt-violet)] text-white sm:min-h-[38rem]">
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <clipPath id="vt-lead-shape" clipPathUnits="objectBoundingBox">
                <path d="M0 0H.9C.9 .1 .96 .22 .93 .48C.89 .84 .66 1 .4 1C.22 1 .08 .95 0 .88Z" />
              </clipPath>
            </svg>
            <div className="absolute inset-x-0 top-0 h-[60%] bg-[var(--vt-lavender)] [clip-path:url(#vt-lead-shape)]">
              <PostImage src={lead.image} alt="" sizes="(min-width:1024px) 50vw, 100vw" className="transition-transform duration-500 group-hover:scale-[1.03]" />
            </div>
            <div className="p-6 sm:p-10">
              <PostMeta view={lead} plain />
              <h3 className="mt-5 max-w-xl text-2xl font-bold uppercase leading-[1.08] sm:text-4xl">
                <Link href={lead.href} className="line-clamp-4 after:absolute after:inset-0 after:content-['']">{lead.title}</Link>
              </h3>
            </div>
          </article>
          {rest.length ? <div className="grid gap-4 lg:auto-rows-fr">{rest.map((view) => <SideStory key={view.key} view={view} />)}</div> : null}
        </div>
      </div>
    </section>
  )
}

/* ---- Business listings ---- */
export function HomeListings({ listings }: { listings: PostView[] }) {
  if (!listings.length) return null
  return (
    <section aria-labelledby="listings-title" className="py-16 sm:py-24">
      <div className="vt-container">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 id="listings-title" className="vt-title w-min">{copy.listings.title}</h2>
          <div>
            <p className="max-w-[15rem] text-sm font-medium leading-6">{copy.listings.description}</p>
            <div className="mt-4"><ArrowPill href={taskRoute('listing')}>View all listings</ArrowPill></div>
          </div>
        </div>
        <div className="mt-12 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((view) => <ListingCard key={view.key} view={view} />)}
        </div>
      </div>
    </section>
  )
}

/* ---- More stories ---- */
export function MoreStories({ posts }: { posts: PostView[] }) {
  if (!posts.length) return null
  return (
    <section aria-labelledby="more-title" className="pb-16 sm:pb-24">
      <div className="vt-container">
        <h2 id="more-title" className="vt-title">{copy.more.title}</h2>
        <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((view) => <StoryRow key={view.key} view={view} />)}
        </div>
      </div>
    </section>
  )
}

/* ---- Subscribe ---- */
export function HomeSubscribe({ post }: { post?: PostView }) {
  return (
    <section aria-labelledby="subscribe-title" className="relative overflow-hidden bg-[var(--vt-lime)] text-black">
      <div className="vt-container grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
        <div className="min-w-0">
          <h2 id="subscribe-title" className="vt-title">{copy.subscribe.title}</h2>
          <SubscribeForm />
          <ol className="mt-8 max-w-xl">
            {copy.subscribe.points.map((point, index) => (
              <li key={point.title} className="group/point grid grid-cols-[2.5rem_1fr] pb-8 last:pb-0">
                <span className="relative text-sm font-medium after:absolute after:bottom-[-1.25rem] after:left-2 after:top-8 after:w-px after:bg-black/40 group-last/point:after:hidden">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-lg font-bold uppercase leading-tight"><Link href={point.href} className="hover:underline">{point.title}</Link></h3>
                  <p className="mt-2 text-sm leading-6">{point.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="relative flex flex-col items-center justify-end">
          <svg viewBox="0 0 250 150" fill="none" className="mb-6 w-full max-w-md lg:absolute lg:-right-8 lg:top-0" aria-hidden="true">
            <path d="M4 72c60 4 128 4 128-34 0-26-34-30-34-4 0 40 78 28 78 62 0 28-46 22-34-8 14-34 44-14 62-26 24-16 4-54 44-56M22 60 4 72l20 11" stroke="#000" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          {post ? (
            <Link href={post.href} className="group relative block aspect-square w-full max-w-lg" aria-label={post.title} title={post.title}>
              <svg width="0" height="0" className="absolute" aria-hidden="true">
                <clipPath id="vt-blob" clipPathUnits="objectBoundingBox">
                  <path d="M.16 .16C.3 .02 .5 .1 .66 .05C.86 -.01 1 .08 .98 .26C.96 .44 1 .56 .98 .76C.96 .96 .8 1 .62 .97C.44 .94 .3 1 .14 .95C-.02 .9 0 .74 .05 .6C.1 .44 .02 .3 .16 .16Z" />
                </clipPath>
              </svg>
              <span className="absolute inset-0 bg-[var(--vt-lavender)] [clip-path:url(#vt-blob)]">
                <PostImage src={post.image} alt="" sizes="(min-width:1024px) 40vw, 100vw" className="transition-transform duration-500 group-hover:scale-[1.03]" />
              </span>
            </Link>
          ) : <BrandMark className="h-56 w-56 [&_path:first-child]:fill-white" />}
        </div>
      </div>
    </section>
  )
}

