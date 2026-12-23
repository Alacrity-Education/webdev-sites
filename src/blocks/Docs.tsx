import React from 'react'
import { A, joined } from '@/components/Md'
import { STRINGS } from '@/utilities/strings'
import { Section, type SectionProps } from './Section'

/** Files of the company, by year. Without `href` the document is only named: visitors ask for it. */
export const Docs: React.FC<SectionProps & { groups: { title: string; links: { label: string; href?: string }[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="docs">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{joined(g.title)}</h3>
          <ul>
            {g.links.map((l) => (
              <li key={l.label}>
                {l.href ? (
                  <A href={l.href} note={STRINGS[section.lang].menu.external}>
                  {l.label}
                </A>
                ) : (
                  l.label
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)
