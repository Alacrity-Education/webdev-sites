import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Short texts or lists side by side. */
export const Columns: React.FC<SectionProps & { items: { title: string; text?: string; list?: string[] }[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
  <Section {...section}>
      <ul className={items.length === 2 ? 'columns columns-2' : 'columns'}>
        {items.map((i) => (
          <li key={i.title}>
            <H>{joined(i.title)}</H>
            {i.text && (
              <p>
                <Md>{i.text}</Md>
              </p>
            )}
            {i.list && (
              <ul className="bullets">
                {i.list.map((l) => (
                  <li key={l}>{joined(l)}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
  }
