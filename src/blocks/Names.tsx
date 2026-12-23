import React from 'react'
import { joined } from '@/components/Md'

/** The company's beneficiaries, by kind of organisation. */
export const Names: React.FC<{ groups: { title: string; names: string[] }[] }> = ({ groups }) => (
  <section className="band">
    <div className="wrap name-groups">
      {groups.map((g) => (
        <div key={g.title}>
          <h2>{joined(g.title)}</h2>
          <ul>
            {g.names.map((n) => (
              <li key={n}>{joined(n)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
)
