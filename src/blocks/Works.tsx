import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Works: the client and what was done, as in the company's own list. */
export const Works: React.FC<SectionProps & { groups: { title: string; id: string; items: [client: string, work: string][] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    {groups.map((g) => (
      <div className="works" id={g.id} key={g.id}>
        <h3>{g.title}</h3>
        <table>
          <thead>
            <tr>
              <th scope="col">Beneficiar</th>
              <th scope="col">Lucrare</th>
            </tr>
          </thead>
          <tbody>
            {g.items.map(([client, work]) => (
              <tr key={client + work}>
                <th scope="row">{joined(client)}</th>
                <td>{joined(work)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ))}
  </Section>
)
