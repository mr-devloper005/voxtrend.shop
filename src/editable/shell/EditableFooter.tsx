import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { BrandLogo } from '@/editable/shell/BrandMark'

export function EditableFooter() {
  return (
    <footer className="bg-black text-white">
      <div className="vt-container grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label={`${SITE_CONFIG.name} home`} className="inline-flex"><BrandLogo /></Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/70">{globalContent.footer.description}</p>
        </div>
        {globalContent.footer.columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-lg font-bold uppercase text-[var(--vt-lavender)]">{column.title}</h2>
            <ul className="mt-3">
              {column.links.map((link) => (
                <li key={link.href}><Link href={link.href} className="inline-block py-1.5 text-sm text-white/80 transition-colors hover:text-[var(--vt-lime)]">{link.label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/15">
        <p className="vt-container py-6 text-sm text-white/60">© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
