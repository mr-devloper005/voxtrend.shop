import type { ReactNode } from 'react'

/** Black title band shared by every inner page. */
export function PageHero({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <header className="relative overflow-hidden bg-black text-white">
      <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 1000 300" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path d="M560 300C520 210 640 170 700 200s40 90-20 70 10-190 160-190 90 130 160 90" stroke="#e4e0f8" strokeOpacity=".4" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="vt-container relative py-14 sm:py-20">
        <h1 className="vt-title max-w-5xl text-balance text-[var(--vt-lavender)]">{title}</h1>
        {description ? <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">{description}</p> : null}
        {children}
      </div>
    </header>
  )
}
