import React from 'react'

import { type Common, nb, Section } from '@/components/site/ui'

type Group = { title: string; count: number; status: string; planned?: boolean }

/** The course drawn as cups, one circle for each hole. Planned holes are only outlined. */
export const Holes: React.FC<Common & { groups: Group[] }> = ({ groups, ...rest }) => (
  <Section {...rest}>
    <ul className="holes">
      {groups.map((g) => (
        <li key={g.title} className={g.planned ? 'holes__group holes__group--planned' : 'holes__group'}>
          <div className="holes__cups" aria-hidden="true">
            {Array.from({ length: g.count }, (_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </div>
          <h3>{nb(g.title)}</h3>
          <p>{nb(g.status)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
