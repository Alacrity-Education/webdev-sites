import React from 'react'
import { Gallery } from '@/components/Gallery'
import { getGlobal } from '@/data/site'
import type { Contact, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** A gallery. `offer`: the enlarged photo leads to an e-mail about that model. */
export async function Photos({ photos, offer, ...section }: SectionProps & { photos: Photo[]; offer?: boolean }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <Gallery
        offer={offer ? { email: c.email, phone: c.phone } : undefined}
        shots={photos.map(({ image, caption }) => ({ src: image.url, width: image.width, height: image.height, name: caption ?? image.alt }))}
      />
    </Section>
  )
}
