import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Kind = { title: string; id?: string; href?: string; text?: string; image?: Media; whole?: boolean }

/** The kinds of one material. A kind without its own page is complete here and has an address (#id).
 *  `whole` shows a drawing uncropped. */
export const Kinds: React.FC<SectionProps & { items: Kind[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="kinds">
      {items.map((k) => (
        <li id={k.id} key={k.title}>
          <div className={`kind-image${k.whole ? ' whole' : ''}`}>
            {k.image ? <Picture media={k.image} /> : <span>Fotografie de completat</span>}
          </div>
          <h2>{k.href ? <A href={k.href}>{joined(k.title)}</A> : joined(k.title)}</h2>
          {k.text && (
            <p>
              <Md>{k.text}</Md>
            </p>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
