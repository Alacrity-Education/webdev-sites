import React from 'react'
import { joined, Md } from '@/components/Md'
import { getWorks } from '@/data/works'
import { Section, type SectionProps } from './Section'

const HEAD = ['No.', 'Work', 'Beneficiary', 'Place', 'Well type', 'Depth', 'Period']

/** The full list of works. On phones each work becomes a block with its labels. */
export async function Works({ note, ...section }: SectionProps & { note?: string }) {
  const works = await getWorks()
  return (
    <Section {...section}>
      <table className="works" role="table">
        <thead role="rowgroup">
          <tr role="row">
            {HEAD.map((h) => (
              <th key={h} role="columnheader" scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {works.map((w) => (
            <tr id={`work-${w.no}`} key={w.no} role="row">
              <td className="works-no" role="cell">
                {w.no}
              </td>
              <td className="works-name" role="cell">
                <strong>{joined(w.wells)}</strong>
                {w.work}
              </td>
              {[w.client, w.place, w.type, w.depth, w.period].map((v, i) => (
                <td data-label={HEAD[i + 2]} key={HEAD[i + 2]} role="cell">
                  <span>{joined(v)}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </Section>
  )
}
