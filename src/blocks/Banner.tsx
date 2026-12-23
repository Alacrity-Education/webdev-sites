import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

/** One wide photo across the page, uncropped. */
export const Banner: React.FC<{ image: Media; note?: string }> = ({ image, note }) => (
  <div className="wrap banner">
    <Picture className="tile" media={image} sizes="(max-width: 75rem) 100vw, 75rem" />
    {note && <p className="note">{joined(note)}</p>}
  </div>
)
