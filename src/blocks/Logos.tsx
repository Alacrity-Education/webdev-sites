import React from 'react'
import { Picture } from '@/components/Picture'
import type { Locale, Media } from '@/types'

/** Logos of a funded project, at the size the company shows them. */
export const Logos: React.FC<{ images: Media[]; locale: Locale }> = ({ images, locale }) => (
  <div className="wrap logos">
    {images.map((m) => (
      <Picture key={m.id} locale={locale} media={m} />
    ))}
  </div>
)
