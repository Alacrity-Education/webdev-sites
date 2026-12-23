import React from 'react'
import type { Media } from '@/types'

export const Picture: React.FC<{ media: Media; className?: string; focus?: string; eager?: boolean; alt?: string }> = ({ media, className, focus, eager, alt }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt ?? media.alt} className={className} decoding="async" height={media.height} loading={eager ? 'eager' : 'lazy'} src={media.url} style={focus ? { objectPosition: focus } : undefined} width={media.width} />
)
