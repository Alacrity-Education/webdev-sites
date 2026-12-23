import React from 'react'
import type { Shot as Data } from '@/types'

export const shotURL = (path: string) => `https://otelhidraulic.ro/static_images/${path}`

/** A catalogue picture on the company's site. */
export const Shot: React.FC<{ shot: Data; alt: string }> = ({ shot: [path, width, height], alt }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} decoding="async" height={height} loading="lazy" src={shotURL(path)} width={width} />
)
