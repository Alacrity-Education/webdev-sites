import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; image: Media; focus?: string }

/** The fields of work, each with one photo and its gallery; `wide` shows two large ones in a row. */
export const Catalog: React.FC<SectionProps & { items: Item[]; wide?: boolean }> = ({ items, wide, ...section }) => (
  <Section {...section}>
    <ul className={`cards${wide ? ' cards-wide' : ''}`}>
      {items.map((i) => (
        <li key={i.href}>
          <A className="card" href={i.href}>
            <Picture focus={i.focus} media={i.image} sizes={wide ? '(max-width: 640px) 100vw, 560px' : '(max-width: 960px) 50vw, 270px'} />
            {section.title ? <h3>{i.title}</h3> : <h2>{i.title}</h2>}
            <p>{joined(i.text)}</p>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)
