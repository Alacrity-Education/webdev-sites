import React from 'react'
import { joined, Md, plain } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** A table whose rows become stacked lists on phones. The first cell names the row. */
export const Table: React.FC<SectionProps & { caption: string; columns: string[]; rows: string[][]; note?: string }> = ({ caption, columns, rows, note, ...section }) => (
  <Section {...section}>
    <table className={columns.length > 5 ? 'table table-wide' : 'table'}>
      <caption>
        <Md>{caption}</Md>
      </caption>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={plain(c)} scope="col">
              <Md>{c}</Md>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) =>
              i ? (
                <td data-label={joined(plain(columns[i]!))} key={i}>
                  <Md>{c}</Md>
                </td>
              ) : (
                <th key={i} scope="row">
                  <Md>{c}</Md>
                </th>
              ),
            )}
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
