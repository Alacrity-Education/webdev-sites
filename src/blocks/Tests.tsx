import React from 'react'
import { joined } from '@/components/Md'
import { T } from '@/i18n'
import { Section, type SectionProps } from './Section'

type Test = { nr: number; id: string; name: string; methods?: string[]; materials: string[]; references: string[] }

const List: React.FC<{ items: string[] }> = ({ items }) => (
  <ul>
    {items.map((i) => (
      <li key={i}>{joined(i)}</li>
    ))}
  </ul>
)

/** One table of the accreditation annex. On phones every test becomes a block, with the column names inside. */
export const Tests: React.FC<SectionProps & { groups: { title: string; tests: Test[] }[] }> = ({ groups, ...section }) => {
  const t = T[section.lang]
  return (
    <Section {...section} wide>
      <table className="tests" role="table">
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">
              {t.nr}
            </th>
            <th role="columnheader" scope="col">
              {t.test}
            </th>
            <th role="columnheader" scope="col">
              {t.material}
            </th>
            <th role="columnheader" scope="col">
              {t.reference}
            </th>
          </tr>
        </thead>
        {groups.map((g) => (
          <tbody key={g.title} role="rowgroup">
            <tr className="tests-group" role="row">
              <th colSpan={4} role="rowheader" scope="rowgroup">
                {g.title}
              </th>
            </tr>
            {g.tests.map((r) => (
              <tr id={r.id} key={r.id} role="row">
                <td role="cell">{r.nr}</td>
                <td role="cell">
                  <strong>{joined(r.name)}</strong>
                  {r.methods && <List items={r.methods} />}
                </td>
                <td data-label={t.material} role="cell">
                  <List items={r.materials} />
                </td>
                <td data-label={t.reference} role="cell">
                  <ul>
                    {r.references.map((ref) => {
                      const [code, ...rest] = ref.split(', ')
                      return (
                        <li key={ref}>
                          <span className="nowrap">{code}</span>
                          {rest.length > 0 && (
                            <>
                              , <span className="nowrap">{rest.join(', ')}</span>
                            </>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </Section>
  )
}
