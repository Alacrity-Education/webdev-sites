import React from 'react'
import { Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { text?: string[]; list?: string[]; after?: string[] }

/** Text, then an optional list and closing text. */
export const Prose: React.FC<Props> = ({ text, list, after, ...section }) => (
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
      <Paragraphs lang={section.lang} text={after} />
    </div>
  </Section>
)
