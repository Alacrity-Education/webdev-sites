import React from 'react'

/** A record in content/media/: a photo linked from the school's site, or a changed copy with `variants`. */
export type PhotoDoc = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** CSS object-position: the part of the picture that must survive a crop. */
  focus?: string
  source?: string
  variants?: { url: string; width: number; height: number }[]
}

export const Photo: React.FC<{
  media: PhotoDoc
  /** The `sizes` attribute: how wide the picture is shown. */
  sizes: string
  className?: string
  eager?: boolean
  /** The picture repeats what the text next to it already says. */
  decorative?: boolean
}> = ({ media, sizes, className, eager, decorative }) => (
  // The static export has no image server, so sizes are made ahead or linked as they are.
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={media.variants?.at(-1)?.url ?? media.url}
    srcSet={media.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    sizes={media.variants ? sizes : undefined}
    width={media.width}
    height={media.height}
    alt={decorative ? '' : media.alt}
    className={className}
    style={{ objectPosition: media.focus }}
    loading={eager ? 'eager' : 'lazy'}
  />
)
