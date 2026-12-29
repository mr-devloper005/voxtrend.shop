import { pagesContent } from '@/editable/content/pages.content'
import { ArrowPill } from '@/editable/components/ArrowPill'
import { PageHero } from '@/editable/components/PageHero'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export default function AboutPage() {
  const { about } = pagesContent
  return (
    <EditableSiteShell>
      <main>
        <PageHero title={about.title} description={about.description} />
        <section className="vt-container py-14 sm:py-20">
          <div className="max-w-3xl space-y-6 text-lg leading-8 sm:text-xl sm:leading-9">
            {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>
        <section className="bg-[var(--vt-mist)] py-14 sm:py-20">
          <div className="vt-container grid gap-10 md:grid-cols-3">
            {about.values.map((value) => (
              <div key={value.title}>
                <h2 className="text-2xl font-bold uppercase">{value.title}</h2>
                <p className="mb-6 mt-3 max-w-xs leading-7">{value.description}</p>
                <ArrowPill href={value.href}>{value.action}</ArrowPill>
              </div>
            ))}
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
