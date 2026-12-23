import React from 'react'
import type { Group, RoomClass } from '@/types'

const COLUMNS: { key: RoomClass; title: string; text: string }[] = [
  { key: 'ab', title: 'A/B', text: 'clasele 1, 10 și 100' },
  { key: 'cd', title: 'C/D', text: 'clasele 1.000, 10.000 și 100.000' },
]

/** Every product that has a published class, by cleanroom class. */
export const ClassTable: React.FC<{ groups: Group[]; label: string }> = ({ groups, label }) => (
  <table className="classes">
    <caption className="sr">{label}</caption>
    <thead>
      <tr>
        <th scope="col">Articol</th>
        {COLUMNS.map((c) => (
          <th key={c.key} scope="col">
            <b className={`grade grade-${c.key}`}>{c.title}</b> <span>{c.text}</span>
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {groups.flatMap((g) =>
        g.sections
          .filter((s) => s.products.some((p) => p.classes))
          .map((s) => (
            <tr key={s.id}>
              <th scope="row">
                <a href={`/${g.slug}#${s.id}`}>{s.title.replace(', testate LAL', '')}</a>
              </th>
              {COLUMNS.map((c) => {
                const list = s.products.filter((p) => p.classes?.includes(c.key))
                return (
                  <td key={c.key}>
                    {list.length ? (
                      <ul>
                        {list.map((p) => (
                          <li key={p.id}>
                            <a href={`/${g.slug}#${p.id}`}>{p.code}</a>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="none">
                        <span aria-hidden="true">–</span>
                        <span className="sr">niciun model în catalog</span>
                      </span>
                    )}
                  </td>
                )
              })}
            </tr>
          )),
      )}
    </tbody>
  </table>
)
