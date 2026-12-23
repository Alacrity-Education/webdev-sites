import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

type Part = { id: string; title: string; text?: string[]; groups: { id: string; title: string; rows: { place: string; names: string[] }[] }[] }

/** Recommended places to stay: by region or country, then by town. */
export const Places: React.FC<{ parts: Part[] }> = ({ parts }) => (
  <>
    {parts.map((p) => (
      <section className="band part" id={p.id} key={p.id}>
        <div className="wrap stack">
          <div className="prose">
            <h2>{joined(p.title)}</h2>
            <Paragraphs text={p.text} />
          </div>
          <nav aria-label={p.title} className="chips">
            <ul>
              {p.groups.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`}>{g.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="regions">
            {p.groups.map((g) => (
              <section id={g.id} key={g.id}>
                <h3>{g.title}</h3>
                <dl className="stays">
                  {g.rows.map((r) => (
                    <div key={r.place + r.names[0]}>
                      <dt>{joined(r.place)}</dt>
                      {r.names.map((n) => (
                        <dd key={n}>{joined(n)}</dd>
                      ))}
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </div>
      </section>
    ))}
  </>
)
