import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Heading on the left, a plain list on the right. */
export const Bullets: React.FC<SectionProps & { items: string[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section} beside>
    <div>
      <ul className="bullets">
        {items.map((x) => (
          <li key={x}>{joined(x)}</li>
        ))}
      </ul>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </div>
  </Section>
)
