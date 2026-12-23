import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { when: string; title: string; value: string; text: string }

/** The company's projects, in order of time. */
export const Timeline: React.FC<SectionProps & { items: Item[]; after?: string[] }> = ({ items, after, ...section }) => (
  <Section {...section}>
    <ol className="timeline">
      {items.map((i) => (
        <li key={i.when}>
          <p className="when">{i.when}</p>
          <div>
            <h3>{joined(i.title)}</h3>
            <p>
              <strong>{joined(i.value)}</strong>
            </p>
            <p>{joined(i.text)}</p>
          </div>
        </li>
      ))}
    </ol>
    <div className="prose">
      <Paragraphs text={after} />
    </div>
  </Section>
)
