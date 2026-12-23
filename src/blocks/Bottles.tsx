import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Single wines, each with its bottle and its data. */
export const Bottles: React.FC<SectionProps & { items: { name: string; image: Media; facts: Fact[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="bottles">
      {items.map((b) => (
        <article className="bottle" key={b.name}>
          <Picture media={b.image} sizes="9rem" />
          <div>
            <h3>{b.name}</h3>
            <FactList items={b.facts} />
          </div>
        </article>
      ))}
    </div>
  </Section>
)
