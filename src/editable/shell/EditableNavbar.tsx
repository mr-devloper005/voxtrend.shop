'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Search, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { BrandLogo } from '@/editable/shell/BrandMark'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const menuButton = useRef<HTMLButtonElement>(null)
  const { session, logout } = useEditableLocalAuthSession()

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`))
  const primary = globalContent.nav.primaryLinks
  const account = session ? [] : [{ label: 'Log in', href: '/login' }, { label: 'Sign up', href: '/signup' }]
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 bg-black text-white">
      <div className="vt-container grid h-[72px] grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {primary.slice(0, 3).map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? 'page' : undefined} className={`text-sm font-medium uppercase transition-colors hover:text-[var(--vt-lime)] ${isActive(item.href) ? 'text-[var(--vt-lime)]' : ''}`}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/" onClick={close} aria-label={`${SITE_CONFIG.name} home`} className="justify-self-start lg:justify-self-center">
          <BrandLogo />
        </Link>

        <div className="flex items-center gap-2 justify-self-end sm:gap-4">
          <Link href="/search" onClick={close} aria-label="Search" className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:text-[var(--vt-lime)]">
            <Search className="h-5 w-5" />
          </Link>
          <button ref={menuButton} type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="site-menu" className="inline-flex h-11 items-center gap-2 rounded-full border border-white/50 px-5 text-sm font-medium uppercase transition-colors hover:border-[var(--vt-lime)] hover:text-[var(--vt-lime)]">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open ? (
        <div id="site-menu" className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto bg-black">
          <div className="vt-container flex min-h-full flex-col justify-between gap-10 py-8">
            <nav aria-label="Menu" className="grid gap-1">
              {primary.map((item) => (
                <Link key={item.href} href={item.href} onClick={close} aria-current={isActive(item.href) ? 'page' : undefined} className={`editable-display w-fit text-4xl font-extrabold uppercase leading-[1.15] transition-colors hover:text-[var(--vt-lime)] sm:text-6xl ${isActive(item.href) ? 'text-[var(--vt-lime)]' : 'text-[var(--vt-lavender)]'}`}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/20 pt-6 text-base">
              <Link href="/create" onClick={close} className="py-2 hover:text-[var(--vt-lime)]">Write a draft</Link>
              {account.map((item) => <Link key={item.href} href={item.href} onClick={close} className="py-2 hover:text-[var(--vt-lime)]">{item.label}</Link>)}
              {session ? <button type="button" onClick={() => { logout(); close() }} className="py-2 hover:text-[var(--vt-lime)]">Log out {session.name}</button> : null}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
