import React from 'react'
import { A, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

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

/** One marked box for everything the firm still has to supply. The menu links to its lines. */
export const Gaps: React.FC<
  SectionProps & { label: string; items: { id: string; title: string; text: string }[] }
> = ({ label, items, ...section }) => (
  <Section {...section}>
    <div className="todo gaps">
      <p>{label}:</p>
      <ul>
        {items.map((i) => (
          <li id={i.id} key={i.id}>
            <strong>{i.title}:</strong> {i.text}
          </li>
        ))}
      </ul>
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
