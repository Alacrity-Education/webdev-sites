import type { Lang } from '@/lib/i18n'
import type { Media } from '@/lib/types'

/** A photo in the width the screen needs, without layout shift. */
export const Img = ({ media, lang, sizes = '100vw', priority }: { media: Media; lang: Lang; sizes?: string; priority?: boolean }) => (
  // eslint-disable-next-line @next/next/no-img-element -- static export, no optimiser
  <img
    src={media.variants?.[0]?.url ?? media.url}
    srcSet={media.variants?.map((f) => `${f.url} ${f.width}w`).join(', ')}
    sizes={media.variants && sizes}
    width={media.width}
    height={media.height}
    alt={media.alt[lang]}
    loading={priority ? 'eager' : 'lazy'}
    fetchPriority={priority ? 'high' : undefined}
    style={media.focus ? { objectPosition: media.focus } : undefined}
  />
)
