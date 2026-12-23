import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { name: string; text: string; href: string; more: string; image: Media }

/** The services side by side, each with a photo from the company's halls. */
export const Services: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((s) => (
        <li key={s.href}>
          <Picture media={s.image} />
          <div>
            <h3>{joined(s.name)}</h3>
            <p>
              <Md>{s.text}</Md>
            </p>
            <p className="more">
              <A href={s.href}>{s.more}</A>
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
