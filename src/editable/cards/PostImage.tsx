'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { BrandMark } from '@/editable/shell/BrandMark'

type PostImageProps = { src: string; alt: string; sizes: string; priority?: boolean; className?: string; contain?: boolean }

type Stage = 'optimized' | 'retry' | 'original' | 'missing'
const nextStage: Record<Stage, Stage> = { optimized: 'retry', retry: 'original', original: 'missing', missing: 'missing' }

/*
  Feed images are often multi-megabyte PNGs, so serve them resized. The
  optimizer can time out while its cache is cold, so try it twice, then use the
  original; if that is broken too, show
  a branded tile. The parent must be positioned and sized.
*/
function PostImageInner({ src, alt, sizes, priority = false, className = '', contain = false }: PostImageProps) {
  const [stage, setStage] = useState<Stage>(src ? 'optimized' : 'missing')
  const ref = useRef<HTMLImageElement>(null)
  const advance = () => setStage((current) => nextStage[current])

  // An image can fail before hydration attaches onError.
  useEffect(() => {
    const node = ref.current
    if (node?.complete && node.currentSrc && node.naturalWidth === 0) advance()
  }, [])

  if (stage === 'missing') {
    return (
      <span role="img" aria-label={alt} className="absolute inset-0 flex items-center justify-center bg-[var(--vt-lavender)]">
        <BrandMark className="h-1/4 max-h-16 min-h-8 w-auto" />
      </span>
    )
  }

  return (
    <Image
      key={stage}
      ref={ref}
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={stage === 'original'}
      onError={advance}
      className={`${contain ? 'object-contain' : 'object-cover'} ${className}`}
    />
  )
}

export function PostImage(props: PostImageProps) {
  return <PostImageInner key={props.src} {...props} />
}
