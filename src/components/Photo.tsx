import { images, type ImageName, type Photo as P } from '@content/images'
import type { Lang } from '@/site/routes'

/** A photo from content/images.ts: linked from the ensemble's website, or a smaller copy kept here. */
export function Photo({ name, lang, sizes = '100vw', eager, className, decorative }: {
  name: ImageName; lang: Lang; sizes?: string; eager?: boolean; className?: string; decorative?: boolean
}) {
  const i: P = images[name]
  const copy = (w: number) => `/images/${i.file}-${w}.webp`
  return (
    <img
      className={className}
      src={i.src ?? copy(i.widths!.at(-1)!)}
      srcSet={i.file && i.widths!.map((w) => `${copy(w)} ${w}w`).join(', ')}
      sizes={i.file && sizes}
      width={i.width}
      height={i.height}
      style={i.focus ? { objectPosition: i.focus } : undefined}
      alt={decorative ? '' : i.alt[lang]}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  )
}
