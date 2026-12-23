import type { Lang } from '@/lib/i18n'
import type { Media } from '@/lib/types'

/** A photo linked from the company's website; `small` takes the company's 400 px copy. */
export const Photo = ({ media, lang, eager, small }: { media: Media; lang: Lang; eager?: boolean; small?: boolean }) => {
  const file = (small && media.thumb) || media
  return (
    <span className="frame">
      {/* eslint-disable-next-line @next/next/no-img-element -- linked from the company's website */}
      <img
        src={file.url}
        alt={media.alt[lang]}
        width={file.width}
        height={file.height}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
      />
    </span>
  )
}
