import React from 'react'
import type { Drawing } from '@/types'

/** One of our own drawings. The company's product photos stay on its site. */
export const Picture: React.FC<{ image: Drawing; priority?: boolean }> = ({ image, priority }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={image.alt} decoding="async" height={image.height} loading={priority ? 'eager' : 'lazy'} src={image.src} width={image.width} />
)
