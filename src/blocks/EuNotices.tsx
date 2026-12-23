import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Official notices of funded projects, word for word as the company published them. */
export const EuNotices: React.FC<SectionProps & { date: string; items: string[][] }> = ({ date, items, ...section }) => (
  <Section {...section} tone="pale">
    <p className="note">{date}</p>
    <div className="eu-notices">
      {items.map((lines) => (
        <blockquote key={lines[2]}>
          {lines.map((l) => (
            <p key={l}>
              <Md>{l}</Md>
            </p>
          ))}
        </blockquote>
      ))}
    </div>
  </Section>
)
