import type { ReactNode } from 'react'
import { EditableNavbar } from '@/editable/shell/EditableNavbar'
import { EditableFooter } from '@/editable/shell/EditableFooter'
import { EditablePageMotion } from '@/editable/shell/EditablePageMotion'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { bodyFont, displayFont } from '@/editable/theme/fonts'

export function EditableSiteShell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`editable-site-root ${displayFont.variable} ${bodyFont.variable} ${dc.shell.page} flex min-h-screen flex-col ${className}`}>
      {/* React hoists these into <head>. Bump ?v= when the logo changes. */}
      <link rel="icon" href="/favicon.ico?v=2" sizes="48x48" />
      <link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml" sizes="any" />
      <link rel="apple-touch-icon" href="/apple-icon.png?v=2" />
      <EditableNavbar />
      <EditablePageMotion>{children}</EditablePageMotion>
      <EditableFooter />
    </div>
  )
}
