import type { Lang } from '@/lib/i18n'
import type { Media } from '@/lib/types'

/** A photo linked from the company's website. The gallery photos carry a thin white edge, which the frame crops. */
export const Photo = ({ media, lang, eager }: { media: Media; lang: Lang; eager?: boolean }) => (
  <span className="frame">
    {/* eslint-disable-next-line @next/next/no-img-element -- linked from the company's website */}
    <img
      src={media.url}
      alt={lang === 'hu' ? media.altHu : media.alt}
      width={media.width}
      height={media.height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  </span>
)
