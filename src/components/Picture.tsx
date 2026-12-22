import React from 'react'
import type { Media } from '@/types'

/** An image from content/media, with its smaller copies as srcset. */
export const Picture: React.FC<{
  media: Media
  sizes?: string
  className?: string
  priority?: boolean
  focus?: string
}> = ({ media, sizes = '100vw', className, priority, focus }) => {
  const set = [...Object.values(media.sizes ?? {}), media]
    .sort((a, b) => a.width - b.width)
    .map((s) => `${s.url} ${s.width}w`)
  return (
    <img
      src={media.url}
      srcSet={set.length > 1 ? set.join(', ') : undefined}
      sizes={set.length > 1 ? sizes : undefined}
      width={media.width}
      height={media.height}
      alt={media.alt}
      className={className}
      style={focus ? { objectPosition: focus } : undefined}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  )
}

export const Figure: React.FC<{
  media: Media
  caption?: string
  sizes?: string
  className?: string
}> = ({ media, caption, sizes, className }) => (
  <figure className={className}>
    <Picture media={media} sizes={sizes} />
    {(caption || media.credit) && (
      <figcaption>
        {caption}
        {caption && media.credit ? ' ' : ''}
        {media.credit && <span>Foto: {media.credit}</span>}
      </figcaption>
    )}
  </figure>
)
