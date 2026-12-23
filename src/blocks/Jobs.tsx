import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** What a type of cleaning includes: one list, or several under small headings. */
export const Jobs: React.FC<SectionProps & { groups: { title?: string; items: string[] }[]; after?: string[] }> = ({ groups, after, ...section }) => (
  <Section {...section}>
    <div className="jobs">
      {groups.map((g, n) => (
        <div key={g.title ?? n}>
          {g.title && <h3>{g.title}</h3>}
          <ul>
            {g.items.map((i) => (
              <li key={i}>{joined(i)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    {after && (
      <div className="terms">
        <Paragraphs text={after} />
      </div>
    )}
  </Section>
)
