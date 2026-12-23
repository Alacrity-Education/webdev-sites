import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** One picture that is not a photo (certificates, supplier logos) at its own size, with the same facts as text.
 *  `aside` puts a tall picture beside them. */
export const Figure: React.FC<SectionProps & { image: Media; items: Fact[]; aside?: boolean }> = ({ image, items, aside, ...section }) => (
  <Section {...section}>
    <div className={aside ? 'figure figure-aside' : 'figure'}>
      <Picture media={image} />
      <FactList items={items} />
    </div>
  </Section>
)
