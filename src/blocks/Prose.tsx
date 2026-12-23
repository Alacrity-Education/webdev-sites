import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[]; after?: string[] }> = ({ text, list, after, ...section }) => (
  <Section {...section}>
    <div className="prose">
      <Paragraphs text={text} />
      {list && (
        <ul className="bullets">
          {list.map((l) => (
            <li key={l}>{joined(l)}</li>
          ))}
        </ul>
      )}
      <Paragraphs text={after} />
    </div>
  </Section>
)
