import React from 'react'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Kind = { title: string; text?: string; list?: string[]; example?: { image: Media; caption: string } }

/** What the company builds, side by side; on the offer page each with its parts and one photo. */
export const Kinds: React.FC<SectionProps & { items: Kind[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="kinds">
      {items.map((k) => (
        <li key={k.title}>
          <h3>{joined(k.title)}</h3>
          {k.text && (
            <p>
              <Md>{k.text}</Md>
            </p>
          )}
          {k.list && (
            <ul className="bullets">
              {k.list.map((l) => (
                <li key={l}>{joined(l)}</li>
              ))}
            </ul>
          )}
          {k.example && (
            <figure>
              <Picture media={k.example.image} />
              <figcaption>
                <Md>{k.example.caption}</Md>
              </figcaption>
            </figure>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
