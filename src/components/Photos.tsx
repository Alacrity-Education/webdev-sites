import React from 'react'
import type { Photo } from '@/types'
import { joined } from './Md'
import { Picture } from './Picture'

/** Photos at about the size at which they were published. */
export const Photos: React.FC<{ photos: Photo[] }> = ({ photos }) => (
  <ul className="photos">
    {photos.map((p) => (
      <li key={p.image.id}>
        <figure>
          <Picture media={p.image} />
          {p.caption && <figcaption>{joined(p.caption)}</figcaption>}
        </figure>
      </li>
    ))}
  </ul>
)
