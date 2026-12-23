import React from 'react'
import { Grain, names, range } from '@/components/Grain'
import { joined } from '@/components/Md'
import { getCompany } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The company's table of products: name and grain size, with the grain drawn to scale. */
export async function SortTable({ head, drawing, ...section }: SectionProps & { head: [string, string]; drawing: string }) {
  const { sorts, note } = await getCompany()
  const n = names[section.locale]
  return (
    <Section {...section}>
      <table className="sorts">
        <thead>
          <tr>
            <th scope="col">{head[0]}</th>
            <th scope="col">{head[1]}</th>
            <th aria-hidden="true">{drawing}</th>
          </tr>
        </thead>
        {[sorts.filter((s) => s.raw), sorts.filter((s) => !s.raw)].map((group, i) => (
          <tbody key={i}>
            {i > 0 && (
              <tr>
                <th className="sorts-group" colSpan={3} scope="rowgroup">
                  {n.sorts}
                </th>
              </tr>
            )}
            {group.map((s) => (
              <tr key={range(s)}>
                <th scope="row">{s.raw ? n.raw : n.sort}</th>
                <td>{range(s)}</td>
                <td>
                  <Grain sort={s} />
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      <p className="note">{joined(note[section.locale])}</p>
    </Section>
  )
}
