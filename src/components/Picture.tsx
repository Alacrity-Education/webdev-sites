import React from 'react'
import type { Media, Photo } from '@/types'

/** A photo from content/media: linked from gamatravelevents.ro, or a changed copy kept in public/foto. */
export const Picture: React.FC<{ media: Media; priority?: boolean; focus?: string; sizes?: string; className?: string }> = ({
  media,
  priority,
  focus,
  sizes,
  className,
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={media.small && sizes}
    src={media.url}
    srcSet={media.small && `${media.small.url} ${media.small.width}w, ${media.url} ${media.width}w`}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)

/** The brush frame of the logo around a photo. Some of the company's pictures are published with the frame
 *  already drawn (`ready`); the others get the same shape as a mask and the same brush line over it. */
export const Framed: React.FC<{ photo: Photo; priority?: boolean }> = ({ photo, priority }) =>
  photo.ready ? (
    <Picture className="framed-ready" focus={photo.focus} media={photo.image} priority={priority} />
  ) : (
    <span className={`framed ring-${photo.ring ?? 'orange'}`}>
      <Picture focus={photo.focus} media={photo.image} priority={priority} />
    </span>
  )
