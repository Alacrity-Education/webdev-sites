import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Short items side by side; numbered when they are steps in order. */
export const Items: React.FC<SectionProps & { items: { title: string; text: string }[]; numbered?: boolean }> = ({ items, numbered, ...section }) => {
  const Tag = numbered ? 'ol' : 'ul'
  return (
    <Section {...section}>
      <Tag className={`items${numbered ? ' numbered' : ''}`}>
        {items.map((i) => (
          <li key={i.title}>
            <h3>{joined(i.title)}</h3>
            <p>
              <Md>{i.text}</Md>
            </p>
          </li>
        ))}
      </Tag>
    </Section>
  )
}
