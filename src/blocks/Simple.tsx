import React from 'react'
import { A, Md, Paragraphs } from '@/components/Md'
import { Missing, Section, type SectionProps } from './Section'

/** Cards that lead to other pages. */
export const Cards: React.FC<
  SectionProps & { items: { title: string; text: string; href: string }[] }
> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.href}>
          <h3>
            <A href={i.href}>{i.title}</A>
          </h3>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)

/** Titles on the left, text on the right. The menu links to the rows. */
export const Rows: React.FC<
  SectionProps & { items: { id: string; title: string; text: string[]; missing?: string }[] }
> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="rows">
      {items.map((i) => (
        <div id={i.id} key={i.id}>
          <h3>{i.title}</h3>
          <div>
            <Paragraphs text={i.text} />
            {i.missing && <Missing>{i.missing}</Missing>}
          </div>
        </div>
      ))}
    </div>
  </Section>
)

export const Facts: React.FC<SectionProps & { rows: [string, string][] }> = ({
  rows,
  ...section
}) => (
  <Section {...section}>
    <dl className="facts">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>
            <Md>{v}</Md>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)
