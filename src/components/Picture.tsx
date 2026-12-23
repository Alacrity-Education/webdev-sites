import React from 'react'
import type { Media, WithLang } from '@/types'

/** A photo linked from ruady-service.ro. The originals are 360 × 480 px, so frames stay under 360 px. */
export const Picture: React.FC<WithLang & { media: Media; priority?: boolean }> = ({ lang, media, priority }) => (
  <span className="frame">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt={media.alt[lang]}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      height={media.height}
      loading={priority ? 'eager' : 'lazy'}
      src={media.url}
      width={media.width}
    />
  </span>
)
