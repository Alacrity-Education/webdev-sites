import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Topic = { title: string; id?: string; text?: string[]; list?: string[] }

/** Subjects of a page one under the other: the name on the left, what belongs to it on the right. */
export const Topics: React.FC<SectionProps & { items: Topic[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="topics">
      {items.map((t) => (
        <section id={t.id} key={t.title}>
          {section.title ? <h3>{joined(t.title)}</h3> : <h2>{joined(t.title)}</h2>}
          <div>
            <Paragraphs text={t.text} />
            {t.list && (
              <ul className={t.list.length > 5 ? 'bullets bullets-two' : 'bullets'}>
                {t.list.map((l) => (
                  <li key={l}>
                    <Md>{l}</Md>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
    </div>
  </Section>
)
