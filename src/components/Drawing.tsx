import React from 'react'
import type { Media } from '@/types'

/** A line drawing linked from the firm's website. The CSS lets the page colour through its white. */
export const Drawing: React.FC<{ media: Media; alt: string; eager?: boolean; className?: string }> =
  ({ media: m, alt, eager, className = '' }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      className={`drawing ${className}`}
      decoding="async"
      height={m.height}
      loading={eager ? undefined : 'lazy'}
      src={m.url}
      width={m.width}
    />
  )
