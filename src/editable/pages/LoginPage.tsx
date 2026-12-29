import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalLoginForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/login', title: 'Login', description: pagesContent.auth.login.metadataDescription })
}

export default function LoginPage() {
  const { login } = pagesContent.auth
  return (
    <EditableSiteShell>
      <main className="bg-black text-white">
        <section className="vt-container grid items-center gap-10 py-14 sm:py-20 lg:min-h-[calc(100vh-72px)] lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="vt-title text-[var(--vt-lavender)]">{login.title}</h1>
            <p className="mt-5 max-w-md text-base leading-7 text-white/75 sm:text-lg">{login.description}</p>
          </div>
          <div className="w-full rounded-2xl bg-white p-6 text-black sm:p-10">
            <h2 className="text-2xl font-bold uppercase">{login.formTitle}</h2>
            <EditableLocalLoginForm />
            <p className="mt-6 text-sm">New here? <Link href="/signup" className="font-medium text-[var(--vt-violet)] underline underline-offset-4">{login.createCta}</Link></p>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
