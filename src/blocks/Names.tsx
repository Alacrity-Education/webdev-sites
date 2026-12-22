import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Group = { title?: string; text?: string; names: string[] }

/** Lists of members: councils and commissions. */
export const Names: React.FC<SectionProps & { groups: Group[]; note?: string }> = ({ groups, note, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="names">
        {groups.map((g, i) => (
          <div key={g.title ?? i}>
            {g.title && <H>{joined(g.title)}</H>}
            {g.text && <p className="names-text">{joined(g.text)}</p>}
            <ul>
              {g.names.map((n) => (
                <li key={n}>{joined(n)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </Section>
  )
}
