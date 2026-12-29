import type { Metadata } from 'next'
import { SchemaJsonLd } from '@/components/seo/schema-jsonld'
import { SITE_CONFIG, isTaskEnabled, type TaskKey } from '@/lib/site-config'
import { buildPageMetadata } from '@/lib/seo'
import { fetchPaginatedTaskPosts } from '@/lib/task-data'
import { pagesContent } from '@/editable/content/pages.content'
import { categoryHref, spreadByImage, toPostView, uniqueViews, type PostView } from '@/editable/cards/post-view'
import { FeaturedPosts, FreshlyPublished, HomeHero, HomeListings, HomeSubscribe, MoreStories } from '@/editable/sections/HomeSections'
import { CategoryCarousel, type CategoryTile } from '@/editable/sections/CategoryCarousel'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { Ads } from '@/lib/ads'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  const { metadata } = pagesContent.home
  return buildPageMetadata({
    path: '/',
    title: metadata.title,
    description: metadata.description,
    openGraphTitle: metadata.openGraphTitle,
    openGraphDescription: metadata.openGraphDescription,
    image: SITE_CONFIG.defaultOgImage,
    keywords: [...metadata.keywords],
  })
}

async function loadViews(task: TaskKey, limit: number) {
  if (!isTaskEnabled(task)) return []
  const { posts } = await fetchPaginatedTaskPosts(task, { limit })
  return spreadByImage(uniqueViews(posts.map((post) => toPostView(post, task))))
}

/** One tile per category that has posts, most used first, each with its own picture where possible. */
function categoryTiles(views: PostView[]): CategoryTile[] {
  const groups = new Map<string, PostView[]>()
  for (const view of views) {
    if (view.category) groups.set(view.category.slug, [...(groups.get(view.category.slug) || []), view])
  }
  const used = new Set<string>()
  return [...groups.values()]
    .sort((a, b) => b.length - a.length)
    .map((group) => {
      const pick = group.find((view) => view.image && !used.has(view.image)) || group[0]
      used.add(pick.image)
      const { slug, name } = pick.category!
      return { slug, name, href: categoryHref(group[0].task, slug), image: pick.image }
    })
}

export default async function HomePage() {
  // Ads are awaited here, not rendered as async children: suspending inside <main>
  // makes React report an intermittent hydration mismatch.
  const [articles, listings, headerAd, sidebarAd] = await Promise.all([
    loadViews('article', 60),
    loadViews('listing', 24),
    Ads({ slot: 'header', showLabel: true, eager: true, className: 'mx-auto mt-8 w-full px-4' }),
    Ads({ slot: 'sidebar', showLabel: true, className: 'mx-auto mb-12 w-full px-4' }),
  ])
  const pool = articles.length ? articles : listings
  const hero = pool.slice(0, 3)
  // Small feeds reuse the hero posts below rather than leaving the sections empty.
  const body = articles.length > 7 ? articles.slice(3) : articles
  const fresh = body.slice(0, 4)
  const featured = body.slice(4, 8)
  const more = body.slice(8, 20)
  const tiles = categoryTiles([...articles, ...listings])
  const baseUrl = SITE_CONFIG.baseUrl.replace(/\/$/, '')

  return (
    <EditableSiteShell>
      <main>
        <SchemaJsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_CONFIG.name,
            url: baseUrl,
            potentialAction: {
              '@type': 'SearchAction',
              target: `${baseUrl}/search?q={search_term_string}`,
              'query-input': 'required name=search_term_string',
            },
          }}
        />
        <HomeHero stack={hero} topics={tiles.slice(0, 4)} />
        {headerAd}
        <FreshlyPublished posts={fresh} />
        <FeaturedPosts posts={featured} />
        {tiles.length ? <CategoryCarousel tiles={tiles} /> : null}
        <HomeListings listings={listings.slice(0, 6)} />
        <MoreStories posts={more} />
        {sidebarAd}
        <HomeSubscribe post={articles[body.length > 20 ? 23 : 0] || pool[0]} />
      </main>
    </EditableSiteShell>
  )
}
