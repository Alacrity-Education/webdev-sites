import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The company's own three-part promise in large type, beside the text that explains it. */
export const Aims: React.FC<SectionProps & { aims: string[]; text: string[] }> = ({ aims, text, ...section }) => (
  <Section {...section}>
    <div className="pair">
      <div>
        <Paragraphs text={text} />
      </div>
      <ul className="aims">
        {aims.map((a) => (
          <li key={a}>{joined(a)}</li>
        ))}
      </ul>
    </div>
  </Section>
)
