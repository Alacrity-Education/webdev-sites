import React from 'react'
import type { Media, Window } from '@/types'

/** A photo from content/media, linked from expresso.ro. */
export const Picture: React.FC<{ media: Media; className?: string; priority?: boolean; focus?: string }> = ({ media, className, priority, focus }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)

/** One part of a larger picture. The file stays whole and linked; the box shows only the window. */
export const Crop: React.FC<{ media: Media; window: Window; alt: string; className?: string }> = ({ media, window: [x, y, w, h], alt, className }) => (
  <span className={`crop ${className ?? ''}`} style={{ aspectRatio: `${w} / ${h}`, maxWidth: w * 1.25 }}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt={alt}
      decoding="async"
      height={media.height}
      loading="lazy"
      src={media.url}
      style={{ width: `${(media.width / w) * 100}%`, height: `${(media.height / h) * 100}%`, left: `${(-x / w) * 100}%`, top: `${(-y / h) * 100}%` }}
      width={media.width}
    />
  </span>
)
