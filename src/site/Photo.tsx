import React from 'react'
import type { Img } from './types'

/** O imagine din content/media, cu dimensiuni fixe ca să nu sară pagina la încărcare. */
export const Photo: React.FC<{
  media: Img
  className?: string
  caption?: boolean
  priority?: boolean
}> = ({ media, className, caption, priority }) => (
  <figure className={className}>
    <img
      src={media.url ?? ''}
      alt={media.alt ?? ''}
      width={media.width ?? undefined}
      height={media.height ?? undefined}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
    />
    {caption && media.alt && <figcaption>{media.alt}</figcaption>}
  </figure>
)
