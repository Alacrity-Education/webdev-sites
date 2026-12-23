import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

/** Two or three photos in a row. */
export const Photos: React.FC<{ images: Media[] }> = ({ images }) => (
  <section aria-label="Photos" className="band">
    <div className="wrap photos">
      {images.map((m) => (
        <Picture key={m.id} media={m} />
      ))}
    </div>
  </section>
)
