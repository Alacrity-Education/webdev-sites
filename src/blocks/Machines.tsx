import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Machine = { name: string; size?: string; count?: string }

/** The machine list, one table per kind of work. On phones each machine is a block of its own. */
export const Machines: React.FC<SectionProps & { groups: { title: string; rows: Machine[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    {groups.map((g) => (
      <table className="machines" key={g.title}>
        <caption>{joined(g.title)}</caption>
        <thead>
          <tr>
            <th scope="col">Utilaj</th>
            <th scope="col">Dimensiuni</th>
            <th scope="col">Bucăți</th>
          </tr>
        </thead>
        <tbody>
          {g.rows.map((r) => (
            <tr key={r.name}>
              <th scope="row">{r.name}</th>
              <td>{r.size}</td>
              <td data-unit={r.count && 'buc.'}>{r.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    ))}
  </Section>
)
