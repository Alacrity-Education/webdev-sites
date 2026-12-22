import { images, type ImageName } from '@/site/images'
import type { Lang } from '@/site/routes'

/** A photo from content/images.json, which holds its sizes, alt texts and source page. */
export function Photo({ name, lang, sizes = '100vw', eager, className, decorative }: {
  name: ImageName; lang: Lang; sizes?: string; eager?: boolean; className?: string; decorative?: boolean
}) {
  const i = images[name]
  return (
    <img
      className={className}
      src={`/images/${name}-${i.widths.at(-1)}.webp`}
      srcSet={i.widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      width={i.width}
      height={i.height}
      alt={decorative ? '' : i.alt[lang]}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  )
}
