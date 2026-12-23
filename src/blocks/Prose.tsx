import React from 'react'
import { Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Text, then an optional list. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[] }> = ({ text, list, ...section }) => (
  <Section {...section}>
    <div className="prose">
      <Paragraphs lang={section.lang} text={text} />
      {list && (
        <ul className="bullets">
          {list.map((l) => (
            <li key={l}>
              <Md lang={section.lang}>{l}</Md>
            </li>
          ))}
        </ul>
      )}
    </div>
  </Section>
)
