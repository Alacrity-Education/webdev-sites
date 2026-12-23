import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; role: string; image: Media; text?: string[] }

/** Suppliers: logo at its published size, what comes from them, and a few words where there is room. */
export const Partners: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className={items[0]!.text ? 'partners partners-full' : 'partners'}>
      {items.map((p) => (
        <li key={p.title}>
          <span className="partner-logo">
            <Picture media={p.image} />
          </span>
          <div>
            {section.title ? <h3>{p.title}</h3> : <h2 className="as-h3">{p.title}</h2>}
            <p className="muted">{p.role}</p>
            {p.text?.map((t) => <p key={t}>{joined(t)}</p>)}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
