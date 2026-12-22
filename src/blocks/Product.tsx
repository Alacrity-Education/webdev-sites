import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

type Group = { title?: string; rows: string[][] }

/** Something for sale: photo, dated price list, note. The last column is the price. */
export const Product: React.FC<{
  id: string
  title: string
  text?: string[]
  image: Media
  caption: string
  columns: string[]
  groups: Group[]
  note?: string[]
  tone?: 'pale'
}> = ({ id, title, text, image, caption, columns, groups, note, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap product">
      <Picture media={image} />
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <table>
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
                <tr>
                  <th className="table-group" colSpan={columns.length} scope="rowgroup">
                    {g.title}
                  </th>
                </tr>
              )}
              {g.rows.map((r) => (
                <tr key={r.join()}>
                  {r.map((c, i) => (
                    <td key={i}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
        <Paragraphs text={note} />
      </div>
    </div>
  </section>
)
