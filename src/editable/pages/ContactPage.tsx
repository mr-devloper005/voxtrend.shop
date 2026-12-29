import { pagesContent } from '@/editable/content/pages.content'
import { EditableContactLeadForm } from '@/editable/components/EditableContactLeadForm'
import { PageHero } from '@/editable/components/PageHero'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export default function ContactPage() {
  const { contact } = pagesContent
  return (
    <EditableSiteShell>
      <main>
        <PageHero title={contact.title} description={contact.description} />
        <section className="vt-container py-12 sm:py-20">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold uppercase sm:text-3xl">{contact.formTitle}</h2>
            <EditableContactLeadForm />
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
