import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type RigData = { rigs: string[]; rows: { label: string; values: string[]; main?: boolean }[] }

/** The rig types side by side. `short` keeps the rows marked `main`. */
export async function Rigs({ short, note, more, ...section }: SectionProps & { short?: boolean; note?: string; more?: Action }) {
  const { rigs, rows } = await getGlobal<RigData>('rigs')
  return (
    <Section {...section}>
      <table className="rigs" role="table">
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">
              <span className="sr">Specification</span>
            </th>
            {rigs.map((r) => (
              <th key={r} role="columnheader" scope="col">
                {joined(r)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows
            .filter((r) => !short || r.main)
            .map((r) => (
              <tr key={r.label} role="row">
                <th role="rowheader" scope="row">
                  {joined(r.label)}
                </th>
                {r.values.map((v, i) => (
                  <td key={rigs[i]} role="cell">
                    {v.split('\n').map((line) => (
                      <span key={line}>{joined(line)}</span>
                    ))}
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
      {more && (
        <p>
          <A className="more" href={more.href}>
            {more.label}
          </A>
        </p>
      )}
    </Section>
  )
}
