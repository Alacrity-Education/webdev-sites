import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** A comparison; on phones each row becomes a block with its own labels. */
export const Table: React.FC<SectionProps & { caption: string; head: string[]; rows: string[][]; note?: string; actions?: Action[] }> = ({
  caption,
  head,
  rows,
  note,
  actions,
  ...section
}) => (
  <Section {...section}>
    <table className="table">
      <caption className="sr">{caption}</caption>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {joined(h)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]}>
            <th scope="row">
              <Md>{r[0]!}</Md>
            </th>
            {r.slice(1).map((c, i) => (
              <td data-label={head[i + 1]} key={head[i + 1]}>
                <Md>{c}</Md>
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
    <Buttons actions={actions} />
  </Section>
)
