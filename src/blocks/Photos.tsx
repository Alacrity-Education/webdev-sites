import React from 'react'
import { Gallery } from '@/components/Gallery'
import { joined, Paragraphs } from '@/components/Md'
import type { Media } from '@/types'

/** More photos under a product, with a small heading of their own. */
export const Photos: React.FC<{ title: string; text?: string[]; photos: Media[]; level?: 2 | 3; id?: string; tone?: 'pale' }> = ({ title, text, photos, level = 3, id, tone }) => {
  const H = level === 2 ? 'h2' : 'h3'
  return (
    <section className={`band${tone ? ` tone-${tone}` : ''}${level === 3 ? ' band-sub' : ''}`} id={id}>
      <div className="wrap">
        <div className="section-head photos-head">
          <H>{joined(title)}</H>
          <Paragraphs text={text} />
        </div>
        <Gallery photos={photos} wide />
      </div>
    </section>
  )
}
