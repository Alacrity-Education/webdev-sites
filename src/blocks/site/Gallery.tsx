import React from 'react'

import { type Common, Section } from '@/components/ui'
import type { Img } from '@/site/content'

import { GalleryGrid } from './GalleryGrid'

/** Photographs that open larger, in place. */
export const Gallery: React.FC<Common & { images: Img[] }> = ({ images, ...rest }) => (
  <Section {...rest}>
    <GalleryGrid images={images} name={rest.heading ?? ''} lang={rest.lang} />
  </Section>
)
