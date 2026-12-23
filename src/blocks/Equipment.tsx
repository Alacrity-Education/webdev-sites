import Link from 'next/link'
import React from 'react'
import { CategoryIcon } from '@/components/CategoryIcon'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getCategories } from '@/data/site'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const pieces = (n: number) => (n === 1 ? '1 bucată' : n < 20 ? `${n} bucăți` : `${n} de bucăți`)

/** One category: every product with photo, quantity and the main published data. */
export async function Equipment({ category, note }: { category: string; note: string }) {
  const c = (await getCategories()).find((x) => x.slug === category)
  if (!c) throw new Error(`content/pages: unknown equipment category "${category}"`)
  return (
    <section className="band">
      <div className="wrap stack">
        <p className="note">
          {joined(note)} <A href={`${OFFICIAL_URL}echipamente/${c.slug}`}>Fișele complete pe site-ul oficial</A>
        </p>
        {c.groups.map((g) => {
          const Name = g.title ? 'h3' : 'h2'
          return (
            <div className="group" key={g.title ?? c.slug}>
              {g.title && <h2>{g.title}</h2>}
              <ul className="products">
                {g.items.map((i) => (
                  <li id={`produs-${i.id}`} key={i.id}>
                    <Picture media={i.image} whole />
                    <Name className="name">{i.name}</Name>
                    <p className="muted">{i.type}</p>
                    <p className="quantity">{pieces(i.quantity)}</p>
                    {i.specs.length > 0 && (
                      <ul className="specs">
                        {i.specs.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    )}
                    {i.note && <p className="small">{i.note}</p>}
                    {i.missing && (
                      <p className="placeholder">
                        <strong>De completat:</strong> {i.missing}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/** The whole list on one page: names and quantities, by category. */
export async function EquipmentIndex() {
  const categories = await getCategories()
  return (
    <section className="band">
      <div className="wrap index">
        {categories.map((c) => (
          <article key={c.slug}>
            <CategoryIcon slug={c.slug} />
            <div>
              <h2>
                <Link href={`/echipamente/${c.slug}`}>{c.label}</Link>
              </h2>
              <ul className="list">
                {c.groups.flatMap((g) =>
                  g.items.map((i) => (
                    <li key={i.id}>
                      <Link href={`/echipamente/${c.slug}#produs-${i.id}`}>
                        <span className="times">{i.quantity}{' '}×</span>
                        <span>
                          {i.name} <span className="muted">{i.type}</span>
                        </span>
                      </Link>
                    </li>
                  )),
                )}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
