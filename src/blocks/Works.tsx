import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Reference works as the company lists them: name, place, square metres. */
export const Works: React.FC<SectionProps & { groups: { title?: string; items: [string, string, string][] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className={`works works-${groups.length}`}>
      {groups.map((g, i) => (
        <div key={i}>
          {g.title && <h3>{g.title}</h3>}
          <ul>
            {g.items.map(([name, place, area]) => (
              <li key={name}>
                <span>
                  {joined(name)}
                  <span className="muted line">{place}</span>
                </span>
                <span className="area">{area}&nbsp;mp</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)
