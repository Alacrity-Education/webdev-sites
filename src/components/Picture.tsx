import React from 'react'
import type { Media } from '@/types'

export const Picture: React.FC<{ media: Media; className?: string; first?: boolean }> = ({ media, className, first }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} className={className} decoding="async" height={media.height} loading={first ? 'eager' : 'lazy'} src={media.url} width={media.width} />
)
