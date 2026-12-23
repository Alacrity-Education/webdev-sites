import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Row = string[] | { group: string }

/** A table that becomes a list of records on phones. `summary` folds it behind a line to click. */
export const Table: React.FC<SectionProps & { caption: string; columns: string[]; rows: Row[]; summary?: string; note?: string; actions?: Action[] }> = ({ caption, columns, rows, summary, note, actions, ...section }) => {
  const table = (
    <table>
      <caption className="sr">{caption}</caption>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) =>
          Array.isArray(r) ? (
            <tr key={r.join('|')}>
              {r.map((cell, i) =>
                i ? (
                  <td data-label={columns[i]} key={i}>
                    <span className="cell">
                      {cell.split('\n').map((line) => (
                        <span key={line}>{joined(line)}</span>
                      ))}
                    </span>
                  </td>
                ) : (
                  <th data-label={columns[i]} key={i} scope="row">
                    <span className="cell">
                      {cell.split('\n').map((line) => (
                        <span key={line}>{joined(line)}</span>
                      ))}
                    </span>
                  </th>
                ),
              )}
            </tr>
          ) : (
            <tr className="table-group" key={r.group}>
              <th colSpan={columns.length} scope="colgroup">
                {r.group}
              </th>
            </tr>
          ),
        )}
      </tbody>
    </table>
  )
  return (
    <Section {...section}>
      {summary ? (
        <details className="fold">
          <summary>{summary}</summary>
          {table}
        </details>
      ) : (
        table
      )}
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </Section>
  )
}
