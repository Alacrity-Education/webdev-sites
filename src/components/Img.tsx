import type { Lang } from '@/lib/i18n'
import type { Media } from '@/lib/types'

/**
 * Blogger serves any width, as WebP, through the size part of a photo's address:
 * ".../s0/name.jpg" or "...=s0". Records in content/media/ always keep that "s0" (the original).
 */
const atWidth = (url: string, w: number) => {
  const out = url.replace(/\/s0\/(?=[^/]+$)/, `/w${w}-rw/`).replace(/=s0$/, `=w${w}-rw`)
  if (out === url) throw new Error(`content/media: the address must contain "s0": ${url}`)
  return out
}

/** A photo in the width the screen needs, without layout shift. */
export const Img = ({ media, lang, sizes = '100vw', priority }: { media: Media; lang: Lang; sizes?: string; priority?: boolean }) => {
  const files =
    media.variants ??
    [400, 700, 1100, 1600].filter((w, i) => i === 0 || w <= media.width).map((width) => ({ url: atWidth(media.url, width), width }))
  const middle = files[Math.min(files.length - 1, 1)]!
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export, no optimiser
    <img
      src={middle.url}
      srcSet={files.map((f) => `${f.url} ${f.width}w`).join(', ')}
      sizes={sizes}
      width={media.width}
      height={media.height}
      alt={media.alt[lang]}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      style={media.focus ? { objectPosition: media.focus } : undefined}
    />
  )
}
