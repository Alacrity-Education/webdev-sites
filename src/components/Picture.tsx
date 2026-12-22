import React from 'react'
import type { Media } from '@/types'

/** `sizes` tells the browser how wide the picture is shown, so it can pick the right copy. */
export const Picture: React.FC<{ media: Media; sizes?: string; className?: string; first?: boolean }> = ({ media, sizes, className, first }) => {
  const several = media.variants && media.variants.length > 1
  // A small original is shown at its own size: enlarged or cropped it would look worse.
  const small = media.width < 400 && 'small'
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={media.alt}
      className={[className, small].filter(Boolean).join(' ') || undefined}
      decoding="async"
      fetchPriority={first ? 'high' : undefined}
      height={media.height}
      loading={first ? undefined : 'lazy'}
      sizes={several ? sizes : undefined}
      src={media.url}
      srcSet={several ? media.variants!.map((v) => `${v.url} ${v.width}w`).join(', ') : undefined}
      style={media.focus && media.focus !== '50% 50%' ? { objectPosition: media.focus } : undefined}
      width={media.width}
    />
  )
}
