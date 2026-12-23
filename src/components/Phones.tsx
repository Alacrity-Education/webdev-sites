import React from 'react'
import type { Contact } from '@/types'

/** The company's numbers, each under the label from its contact page. */
export const Phones: React.FC<{ groups: Contact['phones'] }> = ({ groups }) => (
  <dl className="phones">
    {groups.map((g) => (
      <div key={g.role}>
        <dt>{g.role}</dt>
        {g.numbers.map((n) => (
          <dd key={n.href}>
            <a href={n.href}>{n.label}</a>
          </dd>
        ))}
      </div>
    ))}
  </dl>
)
