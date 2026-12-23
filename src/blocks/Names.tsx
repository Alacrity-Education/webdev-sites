import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Short names in even columns: aircraft types or families of parts. */
export const Names: React.FC<SectionProps & { items: string[]; wide?: boolean; note?: string }> = ({ items, wide, note, ...section }) => (
  <Section {...section}>
    <ul className={wide ? 'names names-wide' : 'names'}>
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
    {note && (
      <p className="prose">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
