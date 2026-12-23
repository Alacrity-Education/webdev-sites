import Link from 'next/link'
import React from 'react'
import { getGroups, getSpecials } from '@/data/site'
import { Picture } from './Picture'

/** Every category of the catalogue, under the headings of the menu. */
export const Products: React.FC<{ level: 'h2' | 'h3' }> = async ({ level: H }) => (
  <div className="groups">
    {(await getGroups()).map(([group, categories]) => (
      <section key={group}>
        <H>{group}</H>
        <ul>
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={`/produse/${c.slug}`}>
                <strong>{c.title}</strong>
                <span>{c.lead}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    ))}
  </div>
)

/** The ten kinds of special belts, in the two groups of the menu. */
export const Specials: React.FC = async () => {
  const all = await getSpecials()
  return (
    <>
      {[
        { title: 'Straturi de transport', list: all.filter((s) => s.layer) },
        { title: 'Alte curele speciale', list: all.filter((s) => !s.layer) },
      ].map((g) => (
        <section className="special-group" key={g.title}>
          <h2>{g.title}</h2>
          <ul className="tiles">
            {g.list.map((s) => (
              <li key={s.slug}>
                <Link href={`/curele-speciale/${s.slug}`}>
                  <Picture alt="" media={s.cover} />
                  <strong>{s.title}</strong>
                  <span>{s.lead}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
