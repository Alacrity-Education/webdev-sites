import React from 'react'
import { FactList, type Fact } from '@/components/FactList'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Scanned certificates with their own data. The scan opens in full size. */
export const Certificates: React.FC<SectionProps & { items: { title: string; media: Media; facts: Fact[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="certificates">
      {items.map((c) => (
        <article key={c.title}>
          <a href={c.media.url}>
            <Picture media={c.media} />
            <span className="sr">Deschideți imaginea mărită (pe alt site)</span>
          </a>
          <div>
            <h3>{joined(c.title)}</h3>
            <FactList items={c.facts} />
          </div>
        </article>
      ))}
    </div>
  </Section>
)
