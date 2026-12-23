import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { t } from '@/i18n/lang'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = {
  name: string
  text?: string
  points?: string[]
  image?: Media
  /** Address of the manual; `manualLabel` when it is not a user guide. */
  manual?: string
  manualLabel?: string
  href?: string
}

/** Equipment: a card for each model, the picture at its own size. With `href` the whole card leads to a page. */
export const Catalog: React.FC<SectionProps & { items: Item[]; compact?: boolean; note?: string }> = ({ items, compact, note, ...section }) => (
  <Section {...section}>
    <ul className={compact ? 'cards cards-compact' : 'cards'}>
      {items.map((c) => (
        <li className="card" key={c.name}>
          {c.image && (
            <div className="card-photo">
              <Picture media={c.image} />
            </div>
          )}
          <div className="card-text">
            <h3>{c.href ? <A href={c.href}>{joined(c.name)}</A> : joined(c.name)}</h3>
            {c.text && (
              <p>
                <Md>{c.text}</Md>
              </p>
            )}
            {c.points && (
              <ul className="bullets">
                {c.points.map((p) => (
                  <li key={p}>
                    <Md>{p}</Md>
                  </li>
                ))}
              </ul>
            )}
            {c.manual && (
              <p className="more">
                <A href={c.manual}>
                  {c.manualLabel ?? t().manual}
                  <span className="sr">, {c.name}</span>
                </A>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
