import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Technical data. The first column names the row; on phones every row becomes a small list of its own. */
export const Table: React.FC<SectionProps & { caption: string; columns: string[]; rows: string[][]; note?: string; actions?: Action[] }> = ({
  caption,
  columns,
  rows,
  note,
  actions,
  ...section
}) => (
  <Section {...section}>
    <div>
      <table className="data">
        <caption>{joined(caption)}</caption>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col">
                {joined(c)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row">
                    <Md>{cell}</Md>
                  </th>
                ) : (
                  <td data-label={columns[i]} key={i}>
                    <Md>{cell}</Md>
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {note && (
        <p className="table-note">
          <Md>{note}</Md>
        </p>
      )}
    </div>
    <Buttons actions={actions} />
  </Section>
)
