import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/seo'
import { fetchSiteFeed, type SitePost } from '@/lib/site-connector'
import { getPostTaskKey } from '@/lib/task-data'
import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'
import { isTaskEnabled, SITE_CONFIG } from '@/lib/site-config'
import { ListingCard, PortraitCard } from '@/editable/cards/MagazineCards'
import { toPlainText } from '@/editable/cards/PostCards'
import { toPostView, uniqueViews } from '@/editable/cards/post-view'
import { PageHero } from '@/editable/components/PageHero'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export const revalidate = 3

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/search',
    title: pagesContent.search.metadata.title,
    description: pagesContent.search.metadata.description,
  })
}

const matches = (post: SitePost, query: string, category: string) => {
  const content = post.content && typeof post.content === 'object' ? post.content : {}
  if (category && (typeof content.category !== 'string' || normalizeCategory(content.category) !== category)) return false
  if (!query) return true
  const haystack = [post.title, post.summary, content.description, content.body, content.excerpt, content.category, content.location, content.address, ...(post.tags || [])]
    .map(toPlainText)
    .join(' ')
    .toLowerCase()
  return query.split(/\s+/).every((word) => haystack.includes(word))
}

export default async function SearchPage({ searchParams }: { searchParams?: Promise<{ q?: string; category?: string; task?: string }> }) {
  const resolved = (await searchParams) || {}
  const query = (resolved.q || '').trim()
  const normalized = query.toLowerCase()
  const category = resolved.category ? normalizeCategory(resolved.category) : ''
  const enabledTasks = SITE_CONFIG.tasks.filter((item) => item.enabled)
  const task = enabledTasks.find((item) => item.key === (resolved.task || '').trim().toLowerCase())?.key || ''

  // The feed is newest first and mixes every type, so ask for each section on its own.
  const feeds = await Promise.all(
    enabledTasks
      .filter((item) => !task || item.key === task)
      .map((item) => fetchSiteFeed(500, { fresh: true, task: item.contentType, category: category || undefined })),
  )
  const results = uniqueViews(
    feeds
      .flatMap((feed) => feed?.posts || [])
      .flatMap((post) => {
        const key = getPostTaskKey(post)
        return key && isTaskEnabled(key) && matches(post, normalized, category) ? [toPostView(post, key)] : []
      }),
  )
    .sort((a, b) => {
      const inTitle = (title: string) => Number(Boolean(normalized) && title.toLowerCase().includes(normalized))
      return inTitle(b.title) - inTitle(a.title) || b.isoDate.localeCompare(a.isoDate)
    })
    .slice(0, normalized || category || task ? 80 : 24)

  const field = 'h-12 w-full rounded-full border border-white/50 bg-black px-5 text-base text-white placeholder:text-white/60'

  return (
    <EditableSiteShell>
      <main>
        <PageHero title={pagesContent.search.hero.title}>
          <form action="/search" className="mt-8 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto]">
            <input name="q" type="search" defaultValue={query} aria-label="Search for" placeholder={pagesContent.search.hero.placeholder} className={field} />
            <select key={`c-${category}`} name="category" defaultValue={category} aria-label="Category" className={field}>
              <option value="">All categories</option>
              {CATEGORY_OPTIONS.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
            </select>
            <select key={`t-${task}`} name="task" defaultValue={task} aria-label="Type" className={field}>
              <option value="">All types</option>
              {enabledTasks.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
            </select>
            <button type="submit" className="h-12 rounded-full bg-[var(--vt-lime)] px-8 text-base font-medium text-black transition-colors hover:bg-white">Search</button>
          </form>
        </PageHero>

        <section className="vt-container py-12 sm:py-20">
          <h2 className="text-2xl font-bold uppercase sm:text-3xl">{query ? `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${query}”` : pagesContent.search.resultsTitle}</h2>
          {results.length ? (
            <div className="mt-8 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {results.map((view) => view.task === 'listing'
                ? <ListingCard key={view.key} view={view} />
                : <PortraitCard key={view.key} view={view} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" />)}
            </div>
          ) : (
            <p className="mt-6 max-w-xl rounded-2xl bg-[var(--vt-mist)] p-8 leading-7">Nothing matched. Try a shorter keyword, or set category and type back to “All”.</p>
          )}
        </section>
      </main>
    </EditableSiteShell>
  )
}
