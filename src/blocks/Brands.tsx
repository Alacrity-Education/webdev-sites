import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { name: string; image: Media; text: string; link: Action }

/** The makers the company distributes, with the logos it shows itself. */
export const Brands: React.FC<SectionProps & { items: Item[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="brands">
      {items.map((i) => (
        <li key={i.name}>
          <span className="brand-logo">
            <Picture media={i.image} />
          </span>
          <h3>{i.name}</h3>
          <p>{joined(i.text)}</p>
          <A href={i.link.href}>{i.link.label}</A>
        </li>
      ))}
    </ul>
    {note && (
      <p>
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
