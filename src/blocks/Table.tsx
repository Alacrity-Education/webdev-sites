import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export type Data = { caption: string; head: string[]; rows: string[][] }

/** Real tables. On phones each row becomes a small list with the column names. */
export const Table: React.FC<SectionProps & { tables: Data[]; after?: string[] }> = ({ tables, after, ...section }) => (
  <Section {...section}>
    <div className={tables.length > 1 ? 'tables tables-two' : 'tables'}>
      {tables.map((t) => (
        <table key={t.caption}>
          <caption>{joined(t.caption)}</caption>
          <thead>
            <tr>
              {t.head.map((h) => (
                <th key={h} scope="col">
                  {joined(h)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r) => (
              <tr key={r.join()}>
                {r.map((cell, n) =>
                  n ? (
                    <td data-label={t.head[n]} key={n}>
                      {joined(cell)}
                    </td>
                  ) : (
                    <th data-label={/^[\d./ ]+$/.test(cell) ? t.head[n] : undefined} key={n} scope="row">
                      {joined(cell)}
                    </th>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
    {after && (
      <div className="prose">
        <Paragraphs text={after} />
      </div>
    )}
  </Section>
)
