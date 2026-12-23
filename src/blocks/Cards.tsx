import React from 'react'
import { Md, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Products with a small picture. The drawings are 400 px wide, so they are never enlarged. */
export const Cards: React.FC<SectionProps & { items: { title: string; image: Media; facts?: string; text?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.title}>
          <div className="card-image">
            <Picture media={i.image} />
          </div>
          <h3>{joined(i.title)}</h3>
          {i.facts && <p className="card-facts">{joined(i.facts)}</p>}
          {i.text && (
            <p>
              <Md>{i.text}</Md>
            </p>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
