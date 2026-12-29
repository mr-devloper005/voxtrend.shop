import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const tones = {
  light: { pill: 'border border-black/10 bg-white text-black hover:border-black', dot: 'bg-black text-white' },
  dark: { pill: 'bg-black text-white hover:bg-[#1f1f1f]', dot: 'bg-[var(--vt-lime)] text-black' },
  violet: { pill: 'bg-white text-black shadow-[0_4px_24px_rgba(0,0,0,0.35)]', dot: 'bg-[var(--vt-violet)] text-white' },
} as const

export type ArrowPillTone = keyof typeof tones

/** Visual only. Use inside an element that is already a link or button. */
export function ArrowPillLabel({ children, tone = 'light', small = false }: { children: React.ReactNode; tone?: ArrowPillTone; small?: boolean }) {
  return (
    <span className={`inline-flex w-fit items-center rounded-full font-medium uppercase transition-colors duration-200 ${tones[tone].pill} ${small ? 'gap-2 py-1 pl-3 pr-1 text-xs' : 'gap-3 py-1.5 pl-5 pr-1.5 text-sm'}`}>
      {children}
      <span className={`inline-flex shrink-0 items-center justify-center rounded-full ${tones[tone].dot} ${small ? 'h-6 w-6' : 'h-9 w-9'}`}>
        <ArrowUpRight className={`${small ? 'h-3.5 w-3.5' : 'h-4 w-4'} transition-transform duration-200 group-hover:rotate-45`} />
      </span>
    </span>
  )
}

export function ArrowPill({ href, children, tone = 'light' }: { href: string; children: React.ReactNode; tone?: ArrowPillTone }) {
  return (
    <Link href={href} className="group inline-flex rounded-full">
      <ArrowPillLabel tone={tone}>{children}</ArrowPillLabel>
    </Link>
  )
}
