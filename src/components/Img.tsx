import type { Lang } from '@/lib/i18n'
import type { Media } from '@/lib/types'

/** A photo without layout shift. The centre's own files come in one size; our smaller copies in several. */
export const Img = ({ media, lang, sizes = '100vw', priority, whole }: { media: Media; lang: Lang; sizes?: string; priority?: boolean; /** Never cropped: for posters. */ whole?: boolean }) => (
  // eslint-disable-next-line @next/next/no-img-element -- static export, no optimiser
  <img
    className={whole ? 'whole' : undefined}
    src={media.url}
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
