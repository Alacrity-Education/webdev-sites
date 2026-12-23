import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Door = { title: string; href: string; text: string; image: Media; links: Action[] }

/** The two halves of the catalogue, wood and metal, each with the categories of the company's own menu. */
export const Doors: React.FC<SectionProps & { items: Door[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="doors">
      {items.map((d) => (
        <article className="door" key={d.href}>
          <Picture media={d.image} />
          <h2>
            <A href={d.href}>{d.title}</A>
          </h2>
          <p>{joined(d.text)}</p>
          <ul>
            {d.links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </Section>
)
