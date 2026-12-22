import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Board, type Flute } from '@/drawings/Board'
import { Section, type SectionProps } from './Section'

type Item = {
  title: string
  text: string
  /** One drawing for each published combination of waves. */
  sections: { flutes: Flute[]; label: string }[]
  /** Only one flat paper. */
  single?: boolean
  facts?: { label: string; value: string }[]
}

/** The three types of corrugated board, each with its section. */
export const Boards: React.FC<SectionProps & { items: Item[]; note?: string; more?: { label: string; href: string } }> = ({ items, note, more, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="boards">
        {items.map((i) => (
          <li key={i.title}>
            <div className="board-text">
              <H>{joined(i.title)}</H>
              <p>{joined(i.text)}</p>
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
            </div>
            <div className="board-sections">
              {i.sections.map((s) => (
                <figure key={s.label}>
                  <Board flutes={s.flutes} single={i.single} />
                  <figcaption>{joined(s.label)}</figcaption>
                </figure>
              ))}
            </div>
          </li>
        ))}
      </ul>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
      {more && (
        <p>
          <A className="more" href={more.href}>
            {more.label}
          </A>
        </p>
      )}
    </Section>
  )
}
