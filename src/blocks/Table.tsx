import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Data = { caption: string; head: string[]; rows: string[][] }

/** Tables with a row heading. On phones each row becomes a small list with the column names. */
export const Table: React.FC<SectionProps & { tables: Data[]; note?: string }> = ({ tables, note, ...section }) => (
  <Section {...section}>
    <div className={`tables tables-${tables.length}`}>
      {tables.map((t) => (
        <table className={t.head.length > 2 ? 'wide' : undefined} key={t.caption}>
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
            {t.rows.map(([name, ...cells]) => (
              <tr key={name}>
                <th scope="row">{joined(name!)}</th>
                {cells.map((c, i) => (
                  <td data-label={t.head[i + 1]} key={i}>
                    <Md>{c}</Md>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
