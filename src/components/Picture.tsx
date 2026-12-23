import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, linked from izolvest.ro. */
export const Picture: React.FC<{ media: Media; focus?: string; eager?: boolean }> = ({ media, focus, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    fetchPriority={eager ? 'high' : undefined}
    height={media.height}
    loading={eager ? 'eager' : 'lazy'}
    src={media.url}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)

/** Photos in equal frames, with a caption only where the source gives one. */
export const Photos: React.FC<{ photos: { image: Media; caption?: string; focus?: string }[] }> = ({ photos }) => (
  <ul className="photos">
    {photos.map((p) => (
      <li key={p.image.id}>
        <figure>
          <Picture focus={p.focus} media={p.image} />
          {p.caption && <figcaption>{p.caption}</figcaption>}
        </figure>
      </li>
    ))}
  </ul>
)
