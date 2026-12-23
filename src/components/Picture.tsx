import React from 'react'
import type { Media } from '@/types'

export const Picture: React.FC<{ media: Media; className?: string; eager?: boolean }> = ({ media, className, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} className={className} decoding="async" height={media.height} loading={eager ? 'eager' : 'lazy'} src={media.url} width={media.width} />
)
