import type { Media } from '@/lib/types'

/** Blogger serves any width through the size part of a photo's address. */
const atWidth = (url: string, w: number) => url.replace('/s0/', `/w${w}/`)

/** A linked photo, in the width the screen needs, without layout shift. */
export const Img = ({ media, sizes = '100vw', priority }: { media: Media; sizes?: string; priority?: boolean }) => {
  const linked = media.url.includes('/s0/') // a cropped copy in public/img has one size
  // A tall photo or scan is never shown wide, and its full size is heavy.
  const max = media.height > media.width ? 1000 : 1600
  const widths = [400, 640, 1000, 1600].filter((w) => linked && w < media.width && w <= max)
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export, no optimiser
    <img
      src={atWidth(media.url, Math.min(media.width, max))}
      srcSet={[...widths.map((w) => `${atWidth(media.url, w)} ${w}w`), ...(media.width <= max ? [`${media.url} ${media.width}w`] : [])].join(', ')}
      sizes={sizes}
      width={media.width}
      height={media.height}
      alt={media.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      data-whole={media.whole}
      style={media.focus ? { objectPosition: media.focus } : undefined}
    />
  )
}
