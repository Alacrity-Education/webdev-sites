import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Equipment for hire. Each row opens a message with the equipment already in the subject. */
export const Rentals: React.FC<SectionProps & { email: string; items: { id: string; name: string }[] }> = ({ email, items, ...section }) => (
  <Section {...section}>
    <ul className="rentals">
      {items.map((i) => (
        <li id={i.id} key={i.id}>
          <h2>{joined(i.name)}</h2>
          <a href={`mailto:${email}?subject=${encodeURIComponent(`Închiriere: ${i.name}`)}`}>
            Cereți preț prin e-mail<span className="sr"> pentru {i.name}</span>
          </a>
        </li>
      ))}
    </ul>
  </Section>
)
