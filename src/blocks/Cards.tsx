import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; image: Media; drawing?: boolean }

/** The main directions of work, each with one picture. `drawing` shows a plan whole instead of cropping it. */
export const Cards: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.href}>
          <A className={i.drawing ? 'card card-drawing' : 'card'} href={i.href}>
            <Picture media={i.image} />
            <h3>{joined(i.title)}</h3>
            <p>{joined(i.text)}</p>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)
