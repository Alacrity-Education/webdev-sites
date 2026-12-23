import React from 'react'
import { A, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Entry = { id?: string; label: string; href?: string; text?: string; items?: string[] }

/** Rows as in an account book: the name on the left, what it covers on the right, a double line at the end. */
export const Entries: React.FC<SectionProps & { items: Entry[] }> = ({ items, ...section }) => {
  const Name = section.title ? 'h3' : 'h2'
  return (
    <Section {...section} wide>
      <ul className="entries">
        {items.map((i) => (
          <li id={i.id} key={i.label}>
            <Name>{i.href ? <A href={i.href}>{i.label}</A> : i.label}</Name>
            <div className="stack">
              {i.items && (
                <ul className={i.items.length > 6 ? 'points two' : 'points'}>
                  {i.items.map((t) => (
                    <li key={t}>
                      <Md>{t}</Md>
                    </li>
                  ))}
                </ul>
              )}
              {i.text && (
                <p>
                  <Md>{i.text}</Md>
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
