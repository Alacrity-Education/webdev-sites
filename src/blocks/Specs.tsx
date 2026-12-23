import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Group = { title: string; rows: [string, string][] }

/** Published data of one product: groups of label and value. */
export const Specs: React.FC<SectionProps & { groups: Group[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="specs">
      {groups.map((g) => (
        <div key={g.title}>
          <h2>{joined(g.title)}</h2>
          <dl>
            {g.rows.map(([label, value]) => (
              <div key={label}>
                <dt>{joined(label)}</dt>
                <dd>
                  <Md>{value}</Md>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  </Section>
)
