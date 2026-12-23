import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Bullets } from './Bullets'
import { Section, type SectionProps } from './Section'

/** Short points in two columns on wide screens. */
export const Checklist: React.FC<SectionProps & { items: string[]; after?: string[] }> = ({ items, after, ...section }) => (
  <Section {...section}>
    <Bullets className="bullets-two" items={items} />
    {after && (
      <div className="prose">
        <Paragraphs text={after} />
      </div>
    )}
  </Section>
)
