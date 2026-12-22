import type { Lang } from '@/lib/i18n'
import type { Media } from '@/lib/types'

/** A photo linked from the library's own website, in the sizes that website already serves. */
export const Img = ({ media, lang, sizes = '100vw', priority }: { media: Media; lang: Lang; sizes?: string; priority?: boolean }) => (
  // eslint-disable-next-line @next/next/no-img-element -- static export, no optimiser
  <img
    src={media.url}
    srcSet={media.variants?.map((f) => `${f.url} ${f.width}w`).join(', ')}
    sizes={media.variants && sizes}
    width={media.width}
    height={media.height}
    alt={media.alt[lang]}
    data-tall={media.height > media.width * 1.1 || undefined}
    loading={priority ? 'eager' : 'lazy'}
    fetchPriority={priority ? 'high' : undefined}
    style={media.focus ? { objectPosition: media.focus } : undefined}
  />
)
