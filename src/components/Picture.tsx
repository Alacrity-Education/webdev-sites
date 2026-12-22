import React from 'react'
import type { Media } from '@/types'

/** A photo linked from the company's website, with the sizes that site already has. */
export const Picture: React.FC<{ media: Media; sizes?: string; priority?: boolean; className?: string }> = ({
  media,
  sizes = '(min-width: 62rem) 24rem, (min-width: 38rem) 50vw, 100vw',
  priority,
  className,
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={[className, media.fit === 'contain' && 'contain'].filter(Boolean).join(' ') || undefined}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={media.variants ? sizes : undefined}
    src={media.url}
    srcSet={media.variants ? [...media.variants, media].map((v) => `${v.url} ${v.width}w`).join(', ') : undefined}
    width={media.width}
  />
)
