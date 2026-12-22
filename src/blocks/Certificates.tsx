import React from 'react'
import { Buttons } from '@/components/Md'
import type { Action } from '@/types'
import { joined } from '@/utilities/text'
import { Section, type SectionProps } from './Section'

/** A table on wide screens; on phones each certificate becomes a short list with its own labels. */
export const Certificates: React.FC<SectionProps & { caption: string; columns: string[]; rows: string[][]; actions?: Action[] }> = ({ caption, columns, rows, actions, ...section }) => (
  <Section wide {...section}>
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
        {rows.map(([head, ...cells]) => (
          <tr key={head}>
            <th scope="row">{joined(head!)}</th>
            {cells.map((c, i) => (
              <td data-label={columns[i + 1]} key={i}>
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <Buttons actions={actions} lang={section.lang} />
  </Section>
)
