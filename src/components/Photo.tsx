import { say } from '@/data'
import type { Lang } from '@/lib/i18n'
import type { Media } from '@/lib/types'

/** `quiet`: the name stands right beside the picture, so a screen reader does not need it twice. */
export const Photo = ({ media, lang, quiet, eager, sizes }: { media: Media; lang: Lang; quiet?: boolean; eager?: boolean; sizes?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element -- static export; most pictures are linked from the company's website
  <img
    src={media.url}
    srcSet={media.small && `${media.small.url} ${media.small.width}w, ${media.url} ${media.width}w`}
    sizes={media.small && sizes}
    alt={quiet ? '' : say(media.alt, lang)}
    width={media.width}
    height={media.height}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
  />
)
