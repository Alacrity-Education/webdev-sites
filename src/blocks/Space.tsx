import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Step = { when: string; area: number; label: string; text: string }

/** The working space over the years: squares whose area is in proportion to the square metres. */
export const Space: React.FC<SectionProps & { items: Step[]; note?: string }> = ({ items, note, ...section }) => {
  const max = Math.max(...items.map((i) => i.area))
  return (
    <Section {...section}>
      <ol className="space">
        {items.map((i) => (
          <li key={i.when}>
            <span aria-hidden="true" className="space-box">
              <i style={{ width: `${Math.sqrt(i.area / max) * 100}%` }} />
            </span>
            <h3>{i.when}</h3>
            <p className="space-area">{joined(i.label)}</p>
            <p>
              <Md>{i.text}</Md>
            </p>
          </li>
        ))}
      </ol>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </Section>
  )
}
