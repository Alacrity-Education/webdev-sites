import React from 'react'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Group } from '@/types'

/** The products of a category, one table per brand. On phones each row becomes a small list, so nothing is hidden. */
export const Catalog: React.FC<{ groups: Group[]; note?: string }> = ({ groups, note }) => (
  <section className="band">
    <div className="wrap">
      {groups.length > 2 && (
        <nav aria-label="Pe această pagină" className="jump">
          <ul>
            {groups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`}>{g.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {note && <p className="catalog-note">{note}</p>}
      {groups.map((g) => (
        <section className="group" id={g.id} key={g.id}>
          <div className="group-head">
            <h2>{joined(g.title)}</h2>
            {g.image && <Picture media={g.image} />}
          </div>
          <div className="group-body">
            <table className={`spec cols-${g.columns.length}`}>
              <caption className="sr">{g.title}</caption>
              <thead className={g.columns.length === 1 ? 'sr' : undefined}>
                <tr>
                  {g.columns.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {g.rows.map((r, i) => (
                  <tr key={i}>
                    <th scope="row">{joined(r[0]!)}</th>
                    {r.slice(1).map((v, c) => (
                      <td data-label={g.columns[c + 1]} data-none={v === '–' || undefined} key={c}>
                        {joined(v)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {g.note && (
              <p className="group-note">
                <Md>{g.note}</Md>
              </p>
            )}
          </div>
        </section>
      ))}
    </div>
  </section>
)
