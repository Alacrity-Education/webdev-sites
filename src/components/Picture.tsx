import React from 'react'
import type { Media } from '@/types'

export const Picture: React.FC<{ media: Media; eager?: boolean }> = ({ media, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} decoding="async" fetchPriority={eager ? 'high' : undefined} height={media.height} loading={eager ? 'eager' : 'lazy'} src={media.url} width={media.width} />
)
