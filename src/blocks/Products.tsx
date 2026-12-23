import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { name: string; text: string; href: string; image: Media; /** Show the whole picture on this background instead of cropping it. */ whole?: string }

export const Products: React.FC<SectionProps & { items: Item[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="products">
      {items.map((p) => (
        <li key={p.href}>
          <div className={p.whole ? 'shot whole' : 'shot'} style={p.whole ? { background: p.whole } : undefined}>
            <Picture media={p.image} />
          </div>
          <h3>
            <A href={p.href}>{joined(p.name)}</A>
          </h3>
          <p>{joined(p.text)}</p>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
