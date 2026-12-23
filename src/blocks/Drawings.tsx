import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type File = { href: string; size: string }
type Group = { title: string; items: { title: string; dwg: File; pdf: File }[] }

/** Detail drawings, one system per row, each as DWG and as PDF. */
export const Drawings: React.FC<SectionProps & { groups: Group[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    {groups.map((g) => (
      <div key={g.title}>
        <h3 className="sub">{g.title}</h3>
        <ul className="drawings">
          {g.items.map((d) => (
            <li key={d.title}>
              <span className="drawing-name">{joined(d.title)}</span>
              {(['dwg', 'pdf'] as const).map((t) => (
                <A className="file" href={d[t].href} key={t}>
                  <span className="sr">{d.title}, </span>
                  {t.toUpperCase()}, {joined(d[t].size)}
                </A>
              ))}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </Section>
)
