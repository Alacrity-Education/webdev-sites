import React from 'react'
import { A, Buttons } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Suppliers: logo, name and, where given, their website. */
export const Suppliers: React.FC<SectionProps & { items: { name: string; image: Media; href?: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="suppliers">
      {items.map((i) => (
        <li key={i.name}>
          <span>
            <Picture media={{ ...i.image, alt: '' }} />
          </span>
          {i.href ? <A href={i.href}>{i.name}</A> : <strong>{i.name}</strong>}
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
