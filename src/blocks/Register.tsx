import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Group = { id: string; title: string; rows: [work: string, place: string, done: string][] }

/** The company's list of works, one table for each kind. On phones each row becomes a small block;
 *  the roles keep it a table for screen readers there too. */
export const Register: React.FC<SectionProps & { groups: Group[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <nav aria-label="Grupe de lucrări" className="jump">
      <ul>
        {groups.map((g) => (
          <li key={g.id}>
            <a href={`#${g.id}`}>{g.title}</a>
          </li>
        ))}
      </ul>
    </nav>
    {groups.map((g) => {
      const done = g.rows.some((r) => r[2])
      return (
        <section className="register" id={g.id} key={g.id}>
          <h3 id={`${g.id}-titlu`}>{g.title}</h3>
          <table aria-labelledby={`${g.id}-titlu`} role="table">
            <thead role="rowgroup">
              <tr role="row">
                <th role="columnheader" scope="col">Lucrarea</th>
                <th role="columnheader" scope="col">Locul</th>
                {done && <th role="columnheader" scope="col">Ce s-a executat</th>}
              </tr>
            </thead>
            <tbody role="rowgroup">
              {g.rows.map(([work, place, what]) => (
                <tr key={work} role="row">
                  <th role="rowheader" scope="row">{joined(work)}</th>
                  <td role="cell">{joined(place)}</td>
                  {done && (
                    <td role="cell">
                      <Md>{what}</Md>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )
    })}
  </Section>
)
