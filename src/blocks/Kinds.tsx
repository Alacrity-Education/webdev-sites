import React from 'react'
import { joined, Md } from '@/components/Md'
import type { Photo } from '@/types'
import { PhotoGrid } from './Gallery'
import { Section, type SectionProps } from './Section'

type Kind = { id: string; title: string; list: string[]; text?: string; photos: Photo[]; size?: 'small' }

/** Groups of services: the list and an example on the left, photos on the right. */
export const Kinds: React.FC<SectionProps & { items: Kind[] }> = ({ items, ...section }) => (
  <Section {...section}>
    {items.map((k) => (
      <article className="kind" id={k.id} key={k.id}>
        <div className="prose">
          <h3>{joined(k.title)}</h3>
          <ul className="ruled">
            {k.list.map((l) => (
              <li key={l}>{joined(l)}</li>
            ))}
          </ul>
          {k.text && (
            <p className="fine">
              <Md>{k.text}</Md>
            </p>
          )}
        </div>
        <PhotoGrid items={k.photos} size={k.size} />
      </article>
    ))}
  </Section>
)
