import React from 'react'
import { Art, type ArtProps } from '@/components/Art'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href?: string; text: string; art: ArtProps }

/** Products, each with its drawing; the card leads to its page. */
export const Catalog: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className={`cards cards-${items.length === 4 ? 4 : 3}`}>
      {items.map((i) => {
        const inside = (
          <>
            <Art {...i.art} />
            {section.title ? <h3>{joined(i.title)}</h3> : <h2 className="as-h3">{joined(i.title)}</h2>}
            <p>{joined(i.text)}</p>
          </>
        )
        return (
          <li key={i.title}>
            {i.href ? (
              <A className="card" href={i.href}>
                {inside}
              </A>
            ) : (
              <div className="card">{inside}</div>
            )}
          </li>
        )
      })}
    </ul>
  </Section>
)
