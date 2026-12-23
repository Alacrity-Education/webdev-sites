import React from 'react'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The company's reasons to choose it, in its own words, each under a photo. */
export const Reasons: React.FC<SectionProps & { items: { image: Media; name: string; text: string }[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="reasons">
      {items.map((r) => (
        <li key={r.name}>
          <Picture media={r.image} />
          <h3>{joined(r.name)}</h3>
          <p>{joined(r.text)}</p>
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
