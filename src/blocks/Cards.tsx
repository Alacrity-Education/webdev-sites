import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Card = { title: string; text: string; href?: string; image?: Media }

/** The one card of this site: a picture, a name and one or two lines. With an address, the name is the link. */
export const Cards: React.FC<SectionProps & { items: Card[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className={`cards${items.some((i) => i.image?.fit) ? ' cards-profile' : ''}`}>
      {items.map((i) => (
        <li key={i.title}>
          {i.image && <Picture media={i.image} sizes="(min-width: 60rem) 24rem, (min-width: 40rem) 46vw, 92vw" />}
          <div>
            <h3>{i.href ? <A href={i.href}>{joined(i.title)}</A> : joined(i.title)}</h3>
            <p>
              <Md>{i.text}</Md>
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
