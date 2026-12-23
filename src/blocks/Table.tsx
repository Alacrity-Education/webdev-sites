import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Group = { title?: string; rows: string[][] }

/** Figures from the company's lists. On phones each row becomes a small list, so no figure is hidden. */
export const Table: React.FC<SectionProps & { caption: string; columns: string[]; groups: Group[]; note?: string[]; actions?: Action[] }> = ({
  caption,
  columns,
  groups,
  note,
  actions,
  ...section
}) => (
  <Section {...section}>
    <table className="spec">
      <caption>{joined(caption)}</caption>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      {groups.map((g, n) => (
        <tbody key={n}>
          {g.title && (
            <tr className="spec-group">
              <th colSpan={columns.length} scope="rowgroup">
                {g.title}
              </th>
            </tr>
          )}
          {g.rows.map((r) => (
            <tr key={r[0]}>
              <th scope="row">{r[0]}</th>
              {r.slice(1).map((v, i) => (
                <td data-label={columns[i + 1]} key={columns[i + 1]}>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      ))}
    </table>
    {note && (
      <div className="prose note">
        {note.map((n, i) => (
          <p key={i}>
            <Md>{n}</Md>
          </p>
        ))}
      </div>
    )}
    <Buttons actions={actions} />
  </Section>
)
