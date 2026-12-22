import React from 'react'
import { Drawing } from '@/components/Drawing'
import { Picture } from '@/components/Picture'
import { countOf, getFleet, pieces } from '@/data/fleet'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** The hire list, with the list of types beside it as on the company's own site. */
export async function Fleet() {
  const [groups, c] = await Promise.all([getFleet(), getGlobal<Contact>('contact')])
  return (
    <div className="wrap fleet">
      <nav aria-label="Categorii de utilaje" className="fleet-nav">
        <ul>
          {groups.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`}>
                {g.title} <span className="count">{countOf(g)}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="fleet-list">
        {groups.map((g) => (
          <section aria-labelledby={`${g.id}-titlu`} id={g.id} key={g.id}>
            <header className="fleet-head">
              <div>
                <h2 id={`${g.id}-titlu`}>{g.title}</h2>
                <p>
                  {pieces(countOf(g))}.{' '}
                  <a href={`mailto:${c.email}?subject=${encodeURIComponent(`Cerere de ofertă: ${g.one}`)}`}>
                    Cereți ofertă<span className="sr"> pentru {g.one}</span>
                  </a>
                </p>
              </div>
              <Drawing group={g} />
            </header>
            {g.items.map((m) => (
              <article className="machine" id={m.id} key={m.id}>
                <div className={m.image.height > m.image.width ? 'photo photo-tall' : 'photo'}>
                  <Picture media={m.image} />
                </div>
                <div>
                  <h3>{m.name}</h3>
                  <p className="count">{pieces(m.count)}</p>
                </div>
                <dl>
                  {m.specs.map((s) => (
                    <div key={s.label}>
                      <dt>{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </section>
        ))}
      </div>
    </div>
  )
}
