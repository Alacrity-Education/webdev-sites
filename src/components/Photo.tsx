import type { Lang } from '@/lib/i18n'
import type { Media } from '@/lib/types'

/** Grids and cards use our small copy; `large` shows the photo from the company's website. */
export const Photo = ({ media, lang, large, eager }: { media: Media; lang: Lang; large?: boolean; eager?: boolean }) => (
  <span className="frame">
    {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
    <img
      src={large ? media.url : media.thumb.url}
      alt={media.alt[lang]}
      width={media.width}
      height={media.height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  </span>
)
