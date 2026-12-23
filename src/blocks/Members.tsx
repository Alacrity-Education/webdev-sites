import React from 'react'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The associations and the certificate, each with the mark shown on the company's own site. */
export const Members: React.FC<SectionProps & { items: { image: Media; title: string; text?: string }[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="members">
      {items.map((m) => (
        <li key={m.title}>
          <Picture media={m.image} />
          <div>
            <h3>{joined(m.title)}</h3>
            {m.text && <p>{joined(m.text)}</p>}
          </div>
        </li>
      ))}
    </ul>
    {note && (
      <p className="fine prose">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
