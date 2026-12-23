import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Term = { id: string; term: string; abbr?: string; text: string[]; list?: string[]; after?: string[] }

/** The dictionary: every term has the address it has on the company's site (#au, #ac...). */
export const Terms: React.FC<SectionProps & { items: Term[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="terms">
      {items.map((t) => (
        <article id={t.id} key={t.id}>
          <h2>
            {joined(t.term)}
            {t.abbr && <abbr>{t.abbr}</abbr>}
          </h2>
          <div className="prose">
            <Paragraphs text={t.text} />
            {t.list && (
              <ul className="bullets">
                {t.list.map((l) => (
                  <li key={l}>
                    <Md>{l}</Md>
                  </li>
                ))}
              </ul>
            )}
            <Paragraphs text={t.after} />
          </div>
        </article>
      ))}
    </div>
  </Section>
)
