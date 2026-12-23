import React from 'react'
import { Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Labels and values, with an optional photo beside them. */
export const Facts: React.FC<SectionProps & { items: { label: string; value: string }[]; image?: Media; focus?: string }> = ({ items, image, focus, ...section }) => {
  const list = (
    <dl className="facts">
      {items.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>
            <Md>{f.value}</Md>
          </dd>
        </div>
      ))}
    </dl>
  )
  if (!image) return <Section {...section}>{list}</Section>
  return (
    <Section {...section}>
      <div className="facts-photo">
        {list}
        <figure>
          <Picture focus={focus} media={image} />
          <figcaption>Din galeria firmei</figcaption>
        </figure>
      </div>
    </Section>
  )
}
