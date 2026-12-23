import React from 'react'
import type { Media } from '@/types'

/** A linked photo, or our smaller copies of it (`variants`) in several widths. */
export const Picture: React.FC<{ media: Media; className?: string; sizes?: string; first?: boolean }> = ({ media, className, sizes, first }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    fetchPriority={first ? 'high' : undefined}
    height={media.height}
    loading={first ? undefined : 'lazy'}
    sizes={media.variants && (sizes ?? '100vw')}
    src={media.url}
    srcSet={media.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    style={media.focus ? { objectPosition: media.focus } : undefined}
    width={media.width}
  />
)
