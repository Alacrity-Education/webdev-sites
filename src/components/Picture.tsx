import React from 'react'
import type { Media } from '@/types'

export const Picture: React.FC<{ media: Media; focus?: string }> = ({ media, focus }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} decoding="async" height={media.height} loading="lazy" src={media.url} style={focus ? { objectPosition: focus } : undefined} width={media.width} />
)
