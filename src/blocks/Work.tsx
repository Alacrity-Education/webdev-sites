import React from 'react'
import { joined } from '@/components/Md'
import { Captioned } from '@/components/Picture'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** One group of services: the list, and a photo with the company's caption. */
export const Work: React.FC<SectionProps & { items: string[]; photo?: Photo }> = ({ title, items, photo, ...section }) => (
  <Section {...section}>
    <div className="work">
      <div>
        <h2>{joined(title!)}</h2>
        <ul className="points points-small">
          {items.map((t) => (
            <li key={t}>{joined(t)}</li>
          ))}
        </ul>
      </div>
      {photo && <Captioned photo={photo} />}
    </div>
  </Section>
)
