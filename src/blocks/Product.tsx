import React from 'react'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Measured } from '@/components/Plan'
import type { Drawing, Lang, Media } from '@/types'

type Props = {
  lang: Lang
  id: string
  title: string
  text?: string
  photos: Media[]
  drawings: { d: Drawing; label: string }[]
  /** rem per millimetre, one for the whole group */
  scale: number
  caption: string
  columns: string[]
  rows: { id?: string; cells: string[] }[]
  notes: string[]
}

/** One product group: photos, plan views at one scale and the published figures. On phones each row becomes a small list. */
export const Product: React.FC<Props> = ({ lang, id, title, text, photos, drawings, scale, caption, columns, rows, notes }) => (
  <section className="product wrap" id={id}>
    <div className="product-head">
      <h2>{joined(title)}</h2>
      {text && (
        <p>
          <Md lang={lang}>{text}</Md>
        </p>
      )}
    </div>
    <div className={`product-photos n${photos.length}`}>
      {photos.map((m) => (
        <Picture key={m.id} lang={lang} media={m} />
      ))}
    </div>
    <div className="product-data">
      <div className="drawings">
        {drawings.map(({ d, label }, i) => (
          <Measured d={d} key={i} label={label} scale={scale} />
        ))}
      </div>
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
        <tbody>
          {rows.map(({ id: rowId, cells: [first, ...rest] }) => (
            <tr id={rowId} key={first}>
              <th data-label={columns[0]} scope="row">
                {first}
              </th>
              {rest.map((v, i) => (
                <td data-label={columns[i + 1]} key={i}>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {notes.map((n, i) => (
        <p className="note" key={i}>
          {joined(n)}
        </p>
      ))}
    </div>
  </section>
)
