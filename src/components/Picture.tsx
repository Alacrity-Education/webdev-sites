import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media: linked from carmitaclassic.ro, or a smaller copy in public/images. */
export const Picture: React.FC<{ media: Media; className?: string; priority?: boolean; focus?: string; sizes?: string; zoom?: number }> = ({
  media,
  className,
  priority,
  focus = media.focus,
  sizes,
  zoom,
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={media.srcSet ? (sizes ?? '100vw') : undefined}
    src={media.url}
    srcSet={media.srcSet}
    style={focus || zoom || media.fit ? { objectPosition: focus, scale: zoom, objectFit: media.fit, padding: media.fit && '.5rem' } : undefined}
    width={media.width}
  />
)
