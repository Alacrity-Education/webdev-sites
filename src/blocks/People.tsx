import React from 'react'
import type { Media } from '@/types'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Section, type SectionProps } from './Section'

type Person = { name: string; role: string; text?: string; image: Media; focus?: string }

export const People: React.FC<SectionProps & { items: Person[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="people">
      {items.map((p) => (
        <li key={p.name}>
          <Picture focus={p.focus} media={p.image} />
          <div>
            <h3>{p.name}</h3>
            <p className="role">{joined(p.role)}</p>
            {p.text && (
              <p>
                <Md>{p.text}</Md>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
