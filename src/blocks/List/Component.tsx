import React from 'react'
import { A, Md } from '@/components/Md'
import { Section, type SectionProps } from '../Section/Component'

/** Titled entries in one or two columns: projects, people, rules, thematic trails. */
export const ListBlock: React.FC<SectionProps & { columns?: 1 | 2; items: { title: string; text?: string; meta?: string; href?: string }[] }> = ({ items, columns = 2, ...section }) => (
  <Section {...section}>
    <ul className={`entries entries-${columns}`}>
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.href ? <A href={i.href}>{i.title}</A> : i.title}</h3>
          {i.meta && <p className="meta">{i.meta}</p>}
          {i.text && (
            <p>
              <Md>{i.text}</Md>
            </p>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
