import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; image: Media; links?: Action[] }

/** What the company builds, each with its photo; the card leads to its part of the gallery. */
export const Catalog: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards cards-catalog">
      {items.map((i) => (
        <li key={i.href}>
          <A className="card" href={i.href}>
            <Picture media={i.image} />
            {section.title ? <h3>{i.title}</h3> : <h2>{i.title}</h2>}
            <p>{joined(i.text)}</p>
          </A>
          {i.links && (
            <ul className="card-links">
              {i.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
