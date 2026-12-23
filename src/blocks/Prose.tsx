import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Text, with the company's motto beside it when there is one. */
export const Prose: React.FC<SectionProps & { text: string[]; quote?: string }> = ({ text, quote, ...section }) => (
  <Section {...section}>
    <div className={quote ? 'prose-row' : undefined}>
      <div className="prose">
        <Paragraphs text={text} />
      </div>
      {quote && <p className="motto">„{joined(quote)}”</p>}
    </div>
  </Section>
)
