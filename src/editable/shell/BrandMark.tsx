/*
  Voxtrend logo. A speech bubble ("vox") holding a V whose right arm climbs
  ("trend"). Keep the geometry in step with public/favicon.svg.
*/
export function BrandMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path fill="#efff75" d="M32 3a29 29 0 1 1-15.6 53.4L4 61l4.1-13A29 29 0 0 1 32 3Z" />
      <path fill="none" stroke="#000" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" d="M19 27l11 17 16-27" />
    </svg>
  )
}

export function BrandLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <BrandMark className="h-8 w-8 shrink-0" />
      <span className="editable-display text-xl font-extrabold uppercase leading-none">Voxtrend</span>
    </span>
  )
}
