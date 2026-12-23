import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The stages of a well site, in the order the company lists them. */
export const Stages: React.FC<SectionProps & { items: { title: string; text?: string }[]; compact?: boolean }> = ({ items, compact, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ol className={compact ? 'stages stages-compact' : 'stages'}>
        {items.map((s) => (
          <li key={s.title}>
            <H>{joined(s.title)}</H>
            {s.text && (
              <p>
                <Md>{s.text}</Md>
              </p>
            )}
          </li>
        ))}
      </ol>
    </Section>
  )
}
