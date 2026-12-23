import type { Lang } from '@/lib/i18n'
import type { Media } from '@/lib/types'

/** `sizes` is the width the photo is drawn at, before cropping. */
export const Photo = ({ media, lang, sizes, eager }: { media: Media; lang: Lang; sizes: string; eager?: boolean }) => (
  <span className="frame">
    {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
    <img
      src={media.url}
      srcSet={media.variants.map((v) => `${v.url} ${v.width}w`).join(', ')}
      sizes={sizes}
      alt={media.alt[lang]}
      width={media.width}
      height={media.height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  </span>
)
