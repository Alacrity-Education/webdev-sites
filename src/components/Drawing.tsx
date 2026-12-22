import React from 'react'
import type { Room } from '@/types'

/** A room, seen through the outline of the house. */
export const Drawing: React.FC<{ room: Room; alt?: string; first?: boolean }> = ({ room, alt = '', first }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={alt}
    className="drawing"
    decoding="async"
    fetchPriority={first ? 'high' : undefined}
    height={room === 'casa' ? 980 : 472}
    loading={first ? 'eager' : 'lazy'}
    src={`/desene/${room}.svg`}
    width={room === 'casa' ? 1430 : 700}
  />
)
