import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media. */
export const Picture: React.FC<{ media: Media; className?: string; priority?: boolean; sizes?: string }> = ({
  media,
  className,
  priority,
  sizes,
}) => {
  const srcSet = media.variants && media.variants.length > 1 && media.variants.map((v) => `${v.url} ${v.width}w`).join(', ')
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={media.alt}
      className={className}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      height={media.height}
      loading={priority ? 'eager' : 'lazy'}
      sizes={srcSet ? sizes : undefined}
      src={media.url}
      srcSet={srcSet || undefined}
      style={media.focus ? { objectPosition: media.focus } : undefined}
      width={media.width}
    />
  )
}
