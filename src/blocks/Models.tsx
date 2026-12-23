import React from 'react'
import { joined, Md } from '@/components/Md'
import { getCategories } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The units of one category, under the request to confirm them by phone. On a phone every row becomes a card, with the column name before each value. */
export const Models: React.FC<SectionProps & { category: string; note?: string }> = async ({ category, note, ...section }) => {
  const c = (await getCategories()).find((x) => x.slug === category)
  if (!c) throw new Error(`content/pages: unknown category "${category}"`)
  return (
    <Section {...section}>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
      <table className="models" role="table">
        <caption className="sr">{c.title}</caption>
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">Model</th>
            {c.columns.map((h) => (
              <th key={h} role="columnheader" scope="col">
                {joined(h)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {c.models.map((m) => (
            <tr id={m.slug} key={m.slug} role="row">
              <th role="rowheader" scope="row">
                {m.name}
              </th>
              {m.cells.map((cell, i) => (
                <td key={c.columns[i]} role="cell">
                  <span aria-hidden="true" className="cell-label">
                    {joined(c.columns[i]!)}
                  </span>
                  <span className={i ? undefined : 'figure'}>{joined(cell)}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  )
}
