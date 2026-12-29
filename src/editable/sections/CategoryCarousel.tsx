'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PostImage } from '@/editable/cards/PostImage'

export type CategoryTile = { slug: string; name: string; href: string; image: string }

const nameColors = ['text-[var(--vt-cyan)]', 'text-white', 'text-[var(--vt-lime)]', 'text-white']

export function CategoryCarousel({ tiles }: { tiles: CategoryTile[] }) {
  const rail = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: true })

  const measure = useCallback(() => {
    const node = rail.current
    if (!node) return
    setEdge({ start: node.scrollLeft <= 4, end: node.scrollLeft + node.clientWidth >= node.scrollWidth - 4 })
  }, [])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  const move = (direction: 1 | -1) => rail.current?.scrollBy({ left: direction * rail.current.clientWidth * 0.75, behavior: 'smooth' })
  const arrow = 'inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors disabled:cursor-default disabled:border disabled:border-black/15 disabled:bg-white disabled:text-black/40 bg-black text-white'

  return (
    <section aria-labelledby="categories-title" className="bg-[var(--vt-mist)] py-16 sm:py-24">
      <div className="vt-container">
        <div className="flex items-end justify-between gap-6">
          <h2 id="categories-title" className="vt-title min-w-0">Featured categories</h2>
          {edge.start && edge.end ? null : (
            <div className="hidden shrink-0 gap-2 sm:flex">
              <button type="button" className={arrow} disabled={edge.start} onClick={() => move(-1)} aria-label="Previous categories"><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" className={arrow} disabled={edge.end} onClick={() => move(1)} aria-label="More categories"><ChevronRight className="h-5 w-5" /></button>
            </div>
          )}
        </div>
        <ul ref={rail} onScroll={measure} className="mt-10 flex snap-x gap-3 overflow-x-auto [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden">
          {tiles.map((tile, index) => (
            <li key={tile.slug} className="w-[62%] shrink-0 snap-start sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]">
              <Link href={tile.href} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-black outline-offset-[-3px]">
                <PostImage src={tile.image} alt="" sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 62vw" className="transition-transform duration-500 group-hover:scale-[1.04]" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
                <span className={`editable-display absolute inset-x-5 bottom-5 text-xl font-bold uppercase leading-tight xl:text-2xl ${nameColors[index % nameColors.length]}`}>{tile.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
