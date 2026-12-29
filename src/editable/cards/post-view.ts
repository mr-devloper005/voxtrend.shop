import type { SitePost } from '@/lib/site-connector'
import { getTaskConfig, type TaskKey } from '@/lib/site-config'
import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'
import { getPostImages } from '@/lib/task-data'
import { getEditableExcerpt, toPlainText } from '@/editable/cards/PostCards'

export type PostView = {
  key: string
  task: TaskKey
  href: string
  title: string
  image: string
  category: { slug: string; name: string } | null
  readTime: string
  date: string
  isoDate: string
  location: string
  phone: string
  author: string
  excerpt: string
}

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

export const taskRoute = (task: TaskKey) => getTaskConfig(task)?.route || `/${task}`

export const categoryHref = (task: TaskKey, slug: string) => `${taskRoute(task)}?category=${encodeURIComponent(slug)}`

function formatDate(value?: string | null) {
  const date = value ? new Date(value) : null
  if (!date || Number.isNaN(date.getTime())) return ''
  const part = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...options }).format(date)
  return `${part({ day: 'numeric' })} ${part({ month: 'short' })}, ${part({ year: 'numeric' })}`
}

/** Everything a card shows, read from the post. Missing fields stay empty and are not rendered. */
export function toPostView(post: SitePost, task: TaskKey): PostView {
  const content = post.content && typeof post.content === 'object' ? post.content : {}
  const slug = text(content.category) ? normalizeCategory(text(content.category)) : ''
  const known = CATEGORY_OPTIONS.find((item) => item.slug === slug)
  const words = toPlainText(content.body).split(' ').length
  const stored = text(content.readingTime)
  const isArticle = task === 'article'
  return {
    key: post.id || post.slug,
    task,
    href: `${taskRoute(task)}/${post.slug}`,
    title: toPlainText(post.title),
    image: getPostImages(post)[0] || text(content.featuredImage) || '',
    category: known ? { slug: known.slug, name: known.name } : null,
    readTime: isArticle ? (stored ? (/read/i.test(stored) ? stored : `${stored} read`) : words > 1 ? `${Math.max(1, Math.round(words / 200))} min read` : '') : '',
    date: formatDate(post.publishedAt || post.createdAt),
    isoDate: post.publishedAt || post.createdAt || '',
    location: text(content.location) || text(content.city) || text(content.address),
    phone: text(content.phone),
    author: text(post.authorName) || text(content.author),
    excerpt: getEditableExcerpt(post, 170),
  }
}

/** Drops repeated slugs and re-posted titles, keeping the newest. */
export function uniqueViews(views: PostView[]) {
  const seen = new Set<string>()
  return views.filter((view) => {
    const title = `${view.task}:${view.title.toLowerCase()}`
    if (seen.has(view.href) || seen.has(title)) return false
    seen.add(view.href).add(title)
    return true
  })
}

/** Keeps feed order but moves posts that reuse an earlier picture to the back. */
export function spreadByImage(views: PostView[]) {
  const seen = new Set<string>()
  const first: PostView[] = []
  const repeats: PostView[] = []
  for (const view of views) {
    if (view.image && !seen.has(view.image)) {
      seen.add(view.image)
      first.push(view)
    } else repeats.push(view)
  }
  return [...first, ...repeats]
}
