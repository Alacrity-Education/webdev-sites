import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import { Call } from '@/components/Call'
import { Paragraphs, joined } from '@/components/Md'
import { OpenTarget } from '@/components/OpenTarget'
import { Picture } from '@/components/Picture'
import { PageHead } from '@/components/RenderPage'
import { Specs, versions } from '@/components/Specs'
import { StockCard } from '@/components/StockCard'
import { brandId, getCatalog, getStock } from '@/data/site'
import type { Category, Model } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ category: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getCatalog()).map((c) => ({ category: c.slug }))

const find = async ({ params }: Args) => {
  const { category } = await params
  return (await getCatalog()).find((c) => c.slug === category)
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const c = await find(args)
  if (!c) return {}
  const brands = c.brands.slice(0, 6).join(', ')
  return pageMetadata({ slug: `produse/${c.slug}`, title: c.title, meta: { description: `${c.title} la Agro Universal, Carei: ${brands}. Modele, date tehnice și piese.` } })
}

const Item: React.FC<{ m: Model }> = ({ m }) => {
  const list = versions(m)
  const photo = m.photos[0]
  return (
    <li className={photo ? 'model' : 'model no-photo'} id={m.slug}>
      {photo && <Picture media={photo} />}
      <div>
        {/* A maker shown as one entry (tyres) already has its name in the heading above. */}
        {m.name !== m.brand && <h3>{joined(m.name)}</h3>}
        <Paragraphs text={m.text} />
        {list.length > 1 && (
          <p className="versions">
            <span>{list.length} versiuni:</span> {list.join(', ')}
          </p>
        )}
        {(m.list || m.tables) &&
          (m.open || !photo ? (
            <Specs machine={m} />
          ) : (
            <details>
              <summary>
                {m.tables ? 'Date tehnice' : 'Caracteristici'}
                <span className="sr"> {m.name}</span>
              </summary>
              <Specs machine={m} />
            </details>
          ))}
      </div>
    </li>
  )
}

/** Makers in the order in which their machines stand on the page. */
const byBrand = (c: Category) => {
  const groups = new Map<string, Model[]>()
  for (const m of c.models) groups.set(m.brand, [...(groups.get(m.brand) ?? []), m])
  return [...groups]
}

export default async function CategoryPage(args: Args) {
  const c = await find(args)
  if (!c) notFound()
  const [catalog, stock] = await Promise.all([getCatalog(), getStock()])
  const groups = byBrand(c)
  const shown = new Set(groups.map(([b]) => b))
  const others = c.brands.filter((b) => !shown.has(b))
  const inStock = stock.filter((s) => s.category === c.slug)
  return (
    <>
      <OpenTarget />
      <PageHead hero={{ title: c.title, lead: c.lead }}>
        <div className="head-tile">
          <Picture alt="" media={c.tile} priority />
        </div>
      </PageHead>
      <div className="section">
        <div className="wrap">
          <nav aria-label="Mărci pe această pagină" className="chips">
            <ul>
              {groups.map(([b]) => (
                <li key={b}>
                  <a href={`#marca-${brandId(b)}`}>{b}</a>
                </li>
              ))}
              {inStock.length > 0 && (
                <li>
                  <a className="chip-stock" href="#prezentate">
                    Utilaje prezentate ({inStock.length})
                  </a>
                </li>
              )}
            </ul>
            {others.length > 0 && (
              <p>
                {groups.length ? 'De asemenea: ' : ''}
                {others.join(', ')}.
              </p>
            )}
          </nav>
          <p className="intro">Câteva dintre produsele pe care le putem furniza. Pentru alte modele și pentru piese, sunați-ne.</p>
          {groups.map(([b, models]) => (
            <section className="maker" id={`marca-${brandId(b)}`} key={b}>
              <h2>{b}</h2>
              <ul>
                {models.map((m) => (
                  <Item key={m.slug} m={m} />
                ))}
              </ul>
            </section>
          ))}
          {inStock.length > 0 && (
            <section className="maker" id="prezentate">
              <h2>Utilaje prezentate din această categorie</h2>
              <p className="intro">Întrebați ce este pe stoc, înainte de drum.</p>
              <ul className="stock-grid">
                {inStock.map((s) => (
                  <StockCard item={s} key={s.slug} level="h3" />
                ))}
              </ul>
            </section>
          )}
          <Call />
          <nav aria-label="Alte categorii" className="other">
            <h2>Alte categorii</h2>
            <ul className="names">
              {catalog
                .filter((x) => x.slug !== c.slug)
                .map((x) => (
                  <li key={x.slug}>
                    <Link href={`/produse/${x.slug}`}>{x.label}</Link>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  )
}
