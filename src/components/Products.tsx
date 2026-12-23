import Link from 'next/link'
import React from 'react'
import { categoryHref, counted, getCatalog, getGroups, productId, twin } from '@/data/site'
import type { Category, Product } from '@/types'
import { joined } from './Md'
import { Picture } from './Picture'
import { RequestButton } from './RequestButton'
import { Zoom } from './Zoom'

/** The five groups of the catalogue, each with its own categories. */
export async function GroupTiles() {
  const [groups, catalog] = await Promise.all([getGroups(), getCatalog()])
  return (
    <ul className="groups">
      {groups.map((g) => (
        <li key={g.slug}>
          <Picture alt="" media={g.photo} />
          <h3>
            <Link href={`/produse/${g.slug}`}>{g.title}</Link>
          </h3>
          <ul>
            {catalog
              .filter((c) => c.group === g.slug)
              .map((c) => (
                <li key={c.slug}>
                  <Link href={categoryHref(c)}>{c.title}</Link>
                </li>
              ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}

/** The categories of one group, with a picture and the number of products. */
export const CategoryTiles: React.FC<{ items: Category[] }> = ({ items }) => (
  <ul className="tiles">
    {items.map((c) => (
      <li key={c.slug}>
        <Link href={categoryHref(c)}>
          <Picture alt="" media={c.photo ?? c.products[0]!.image} />
          <strong>{c.title}</strong>
          <span>{c.products.length ? counted(c.products.length, 'produs', 'produse') : 'tipuri și accesorii'}</span>
        </Link>
      </li>
    ))}
  </ul>
)

const SWATCH: Record<string, [string, string]> = {
  verde: ['verde', '#1f8a3b'],
  rosu: ['roșu', '#d22222'],
  oranj: ['oranj', '#f07a13'],
  galben: ['galben', '#ffd21f'],
  albastru: ['albastru', '#1c5fb8'],
  alb: ['alb', '#fff'],
}
const Colors: React.FC<{ of: string[] }> = ({ of }) => (
  <p className="colors">
    <span>Culori:</span>
    {of.map((k) => (
      <span key={k}>
        <i aria-hidden="true" style={{ background: SWATCH[k]![1] }} />
        {SWATCH[k]![0]}
      </span>
    ))}
  </p>
)

const Item: React.FC<{ c: Category; p: Product; first: boolean }> = ({ c, p, first }) => {
  const which = twin(c, p)
  const alt = which ? `${p.image.alt}, ${which}` : p.image.alt
  const picked = [p.name, p.code ? `cod ${p.code}` : which && `${which}, pagina ${c.title}`].filter(Boolean).join(', ')
  return (
    <li className="item" id={productId(c, p)}>
      <Zoom alt={alt} size={p.image.width} src={p.image.url}>
        <Picture alt={alt} media={p.image} priority={first} />
      </Zoom>
      <div className="item-text">
        <h2>{joined(p.name)}</h2>
        {p.kind && <p className="kind">{joined(p.kind)}</p>}
        {(p.code || which) && <p className="code">{p.code ? `Cod ${p.code}` : which![0]!.toUpperCase() + which!.slice(1)}</p>}
        {(p.features || p.specs) && (
          <div className="item-data">
            {p.features && (
              <ul className="dots">
                {p.features.map((f) => (
                  <li key={f}>{joined(f)}</li>
                ))}
              </ul>
            )}
            {p.specs && (
              <dl className="specs">
                {p.specs.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{joined(v)}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )}
        {p.groups && (
          <div className="item-groups">
            {p.groups.map((g) => (
              <div key={g.title}>
                <h3>{joined(g.title)}</h3>
                <ul className="dots">
                  {g.items.map((i) => (
                    <li key={i}>{joined(i)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        {p.colors && <Colors of={p.colors} />}
        {p.note && <p className="note">{p.note}</p>}
        <RequestButton item={picked} />
      </div>
    </li>
  )
}

/** Products with data stand one under the other; plain ones, known only by picture, side by side. */
export const Items: React.FC<{ c: Category }> = ({ c }) => (
  <ul className={c.products.some((p) => p.features || p.specs || p.groups) ? 'items' : 'items items-plain'}>
    {c.products.map((p, i) => (
      <Item c={c} first={i < 2} key={productId(c, p)} p={p} />
    ))}
  </ul>
)
