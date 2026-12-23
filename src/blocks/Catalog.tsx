import React from 'react'
import { Art } from '@/components/Art'
import { A, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Category, Contact } from '@/types'

/** The whole catalogue on one page. Prices are given on request. */
export async function Catalog() {
  const [{ items }, c] = await Promise.all([getGlobal<{ items: Category[] }>('catalog'), getGlobal<Contact>('contact')])
  const mail = (t: string) => `mailto:${c.email}?subject=${encodeURIComponent(`Cerere de ofertă: ${t}`)}`
  return (
    <div className="wrap catalog">
      {items.map((k) => (
        <section className={k.groups ? 'category' : 'category category-short'} id={k.id} key={k.id}>
          <div>
            <h2>{joined(k.title)}</h2>
            {k.art && <Art name={k.art} />}
          </div>
          <div>
            {k.text && (
              <p>
                <Md>{k.text}</Md>
              </p>
            )}
            {k.groups?.map((g, i) => (
              <div className="products" key={i}>
                {g.title && <h3>{joined(g.title)}</h3>}
                <ul>
                  {g.products.map((p) => (
                    <li key={p.name}>
                      <strong>{joined(p.name)}</strong>
                      {p.details && (
                        <ul className="details">
                          {p.details.map((d) => (
                            <li key={d}>{joined(d)}</li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="category-links">
              <A href={mail(k.title)}>Cereți o ofertă prin e-mail</A>
              {k.service && <A href={`/servicii#${k.service}`}>Montaj și service</A>}
            </p>
          </div>
        </section>
      ))}
    </div>
  )
}
