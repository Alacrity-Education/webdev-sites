import React from 'react'
import { A, joined, Paragraphs } from '@/components/Md'
import { getWorks } from '@/data/works'

const BOTTOM = 4500

/** Every drilling work on the company's list, drawn from the surface down to its depth.
 *  Wide screens show the wells side by side, small ones as rows. Each links to its row in the list. */
export async function Depths({ title, id, intro, more }: { title: string; id?: string; intro: string[]; more: { label: string; href: string } }) {
  const wells = (await getWorks()).filter((w) => w.chart)
  return (
    <section className="depths" id={id}>
      <div className="wrap">
        <div className="section-head">
          <h2>{joined(title)}</h2>
          <Paragraphs text={intro} />
        </div>
        <div className="depth-chart">
          <div aria-hidden="true" className="depth-scale">
            {[0, 1000, 2000, 3000, 4000].map((m) => (
              <span key={m} style={{ '--at': m / BOTTOM } as React.CSSProperties}>
                {m ? `${m.toLocaleString('en-GB')} m` : 'Surface'}
              </span>
            ))}
          </div>
          <ol>
            {wells.map(({ no, client, chart: c }) => (
              <li key={no} style={{ '--depth': c!.depth / BOTTOM } as React.CSSProperties}>
                <a href={`/beneficiaries-experience#work-${no}`} title={`${client}, ${c!.place}, ${c!.year}`}>
                  <span className="depth-name">
                    {c!.name}
                    <small>
                      {c!.place}, {c!.year}
                    </small>
                  </span>
                  <span className="depth-hole">
                    <i aria-hidden="true" />
                    <b>{joined(c!.value)}</b>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
        <p>
          <A className="more" href={more.href}>
            {more.label}
          </A>
        </p>
      </div>
    </section>
  )
}
