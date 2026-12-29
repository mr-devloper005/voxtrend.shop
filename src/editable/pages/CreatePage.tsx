'use client'

import { FormEvent, useMemo, useState } from 'react'
import Link from 'next/link'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { CATEGORY_OPTIONS } from '@/lib/categories'
import { PageHero } from '@/editable/components/PageHero'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

type DraftPost = {
  id: string
  task: TaskKey
  title: string
  category: string
  summary: string
  url: string
  image: string
  body: string
  createdAt: string
}

const STORE_KEY = 'slot4:created-posts'

const fieldClass = 'w-full min-w-0 rounded-2xl border border-black/50 bg-white px-5 py-3 text-base text-black'

const saveDraft = (draft: DraftPost) => {
  try {
    const existing = JSON.parse(window.localStorage.getItem(STORE_KEY) || '[]')
    const list = Array.isArray(existing) ? existing : []
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft, ...list].slice(0, 50)))
  } catch {
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft]))
  }
}

export default function CreatePage() {
  const { session } = useEditableLocalAuthSession()
  const enabledTasks = useMemo(() => SITE_CONFIG.tasks.filter((task) => task.enabled), [])
  const [task, setTask] = useState<TaskKey>((enabledTasks[0]?.key || 'article') as TaskKey)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [summary, setSummary] = useState('')
  const [url, setUrl] = useState('')
  const [image, setImage] = useState('')
  const [body, setBody] = useState('')
  const [created, setCreated] = useState<DraftPost | null>(null)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const draft: DraftPost = {
      id: `draft-${Date.now()}`,
      task,
      title: title.trim(),
      category: category.trim() || 'uncategorized',
      summary: summary.trim(),
      url: url.trim(),
      image: image.trim(),
      body: body.trim(),
      createdAt: new Date().toISOString(),
    }
    saveDraft(draft)
    setCreated(draft)
    setTitle('')
    setCategory('')
    setSummary('')
    setUrl('')
    setImage('')
    setBody('')
  }

  if (!session) {
    return (
      <EditableSiteShell>
        <main>
          <PageHero title={pagesContent.create.locked.title} description={pagesContent.create.locked.description}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/login" className="inline-flex h-12 items-center rounded-full bg-[var(--vt-lime)] px-7 font-medium text-black transition-colors hover:bg-white">Log in</Link>
              <Link href="/signup" className="inline-flex h-12 items-center rounded-full border border-white/60 px-7 font-medium transition-colors hover:border-[var(--vt-lime)] hover:text-[var(--vt-lime)]">Sign up</Link>
            </div>
          </PageHero>
        </main>
      </EditableSiteShell>
    )
  }

  return (
    <EditableSiteShell>
      <main>
        <PageHero title={pagesContent.create.hero.title} description={pagesContent.create.hero.description} />
        <section className="vt-container py-12 sm:py-20">
          <form onSubmit={submit} className="max-w-3xl">
            <h2 className="text-2xl font-bold uppercase sm:text-3xl">{pagesContent.create.formTitle}</h2>
            <div className="mt-6 grid gap-4">
              <select className={fieldClass} value={task} onChange={(event) => setTask(event.target.value as TaskKey)} aria-label="Type">
                {enabledTasks.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
              </select>
              <input className={fieldClass} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Title" aria-label="Title" required />
              <div className="grid gap-4 sm:grid-cols-2">
                <select className={fieldClass} value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Category">
                  <option value="">Choose a category</option>
                  {CATEGORY_OPTIONS.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
                </select>
                <input className={fieldClass} type="url" value={url} onChange={(event) => setUrl(event.target.value)} placeholder="Website or source URL" aria-label="Website or source URL" />
              </div>
              <input className={fieldClass} type="url" value={image} onChange={(event) => setImage(event.target.value)} placeholder="Image URL" aria-label="Image URL" />
              <textarea className={`${fieldClass} min-h-24`} value={summary} onChange={(event) => setSummary(event.target.value)} placeholder="Short summary" aria-label="Short summary" required />
              <textarea className={`${fieldClass} min-h-48`} value={body} onChange={(event) => setBody(event.target.value)} placeholder="Main text" aria-label="Main text" required />
            </div>
            {created ? <p role="status" className="mt-5 rounded-2xl bg-[var(--vt-lime)] p-4 font-medium">{pagesContent.create.successTitle} “{created.title}”</p> : null}
            <button type="submit" className="mt-6 h-12 rounded-full bg-black px-8 font-medium text-white transition-colors hover:bg-[var(--vt-violet)]">{pagesContent.create.submitLabel}</button>
          </form>
        </section>
      </main>
    </EditableSiteShell>
  )
}
