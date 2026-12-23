import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { name: string; text: string; href?: string; image: Media; facts?: { label: string; value: string }[] }

/** Products with a picture. `small` keeps small pictures close to their own size. */
export const Cards: React.FC<SectionProps & { items: Item[]; small?: boolean }> = ({ items, small, ...section }) => (
  <Section {...section}>
    <ul className={small ? 'cards cards-small' : 'cards'}>
      {items.map((i) => (
        <li key={i.name}>
          <Picture media={i.image} sizes={small ? '14rem' : '(min-width: 64rem) 23rem, (min-width: 40rem) 45vw, 92vw'} />
          <h3>{i.href ? <A href={i.href}>{i.name}</A> : i.name}</h3>
          <p>
            <Md>{i.text}</Md>
          </p>
          {i.facts && (
            <dl>
              {i.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{joined(f.value)}</dd>
                </div>
              ))}
            </dl>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
