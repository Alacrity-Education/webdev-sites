import React from 'react'
import { joined } from '@/components/Md'

/** Reference works, grouped by kind of client. */
export const References: React.FC<{ groups: { title: string; names: string[] }[] }> = ({ groups }) => (
  <div className="wrap references">
    {groups.map((g) => (
      <section key={g.title}>
        <h2>{joined(g.title)}</h2>
        <ul>
          {g.names.map((n) => (
            <li key={n}>{joined(n)}</li>
          ))}
        </ul>
      </section>
    ))}
  </div>
)
