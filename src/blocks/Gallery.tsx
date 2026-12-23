import React from 'react'
import { A } from '@/components/Md'
import type { Action, Lang, Media } from '@/types'
import { PhotoGrid } from './PhotoGrid'
import { Section, type SectionProps } from './Section'

/** Photos in a grid; each opens large. `wide` shows two per row for photos of the workshop. */
export const Gallery: React.FC<SectionProps & { images: Media[]; more?: Action; wide?: boolean; lang: Lang }> = ({ images, more, wide, lang, ...section }) => (
  <Section {...section}>
    <PhotoGrid images={images} lang={lang} wide={wide} />
    {more && (
      <p>
        <A className="more" href={more.href}>
          {more.label}
        </A>
      </p>
    )}
  </Section>
)
