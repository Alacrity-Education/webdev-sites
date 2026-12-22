import React from 'react'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; image: Media; focus?: string; diagram?: boolean }

/** Kinds of equipment or works, each with its photo; the card leads to its page. */
export const Catalog: React.FC<SectionProps & { items: Item[]; cols?: 3 | 4; after?: string[]; actions?: Action[] }> = ({
  items,
  cols = 4,
  after,
  actions,
  ...section
}) => (
  <Section {...section}>
    <ul className={`cards cards-${cols}`}>
      {items.map((i) => (
        <li key={i.href}>
          <A className="card" href={i.href}>
            <Picture className={i.diagram ? 'diagram' : undefined} focus={i.focus} media={i.image} />
            {section.title ? <h3>{i.title}</h3> : <h2 className="as-h3">{i.title}</h2>}
            <p>{joined(i.text)}</p>
          </A>
        </li>
      ))}
    </ul>
    {after && (
      <div className="prose">
        <Paragraphs text={after} />
      </div>
    )}
    <Buttons actions={actions} />
  </Section>
)
