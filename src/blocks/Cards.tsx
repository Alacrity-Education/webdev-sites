import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Card = { id?: string; name: string; text: string; href?: string; photo?: Media }

/** Pictures with a name and one sentence. With `href` the name leads to a page. */
export const Cards: React.FC<SectionProps & { items: Card[]; plain?: boolean }> = ({ items, plain, ...section }) => (
  <Section {...section}>
    <ul className={plain ? 'cards cards-plain' : 'cards'}>
      {items.map((c) => (
        <li id={c.id} key={c.name}>
          {c.photo && (
            <div className="shot">
              <Picture media={c.photo} />
            </div>
          )}
          <h3>{c.href ? <A href={c.href}>{joined(c.name)}</A> : joined(c.name)}</h3>
          {c.text && (
            <p>
              <Md>{c.text}</Md>
            </p>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
