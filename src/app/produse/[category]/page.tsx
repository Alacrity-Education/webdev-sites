import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { PageHead } from '@/components/RenderPage'
import { RequestButton, SizeButton } from '@/components/RequestButton'
import { getCatalog, rowName } from '@/data/site'
import type { Row, Section } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ category: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getCatalog()).map((c) => ({ category: c.slug }))

const find = async ({ params }: Args) => {
  const { category } = await params
  const all = await getCatalog()
  const i = all.findIndex((c) => c.slug === category)
  return { c: all[i], next: all[(i + 1) % all.length]! }
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const { c } = await find(args)
  return c
    ? pageMetadata({ slug: `produse/${c.slug}`, title: c.title, meta: { description: `${c.title}. ${c.lead} Dimensiuni, producător și cerere de ofertă la QUID T.` } })
    : {}
}

/** The one value that all lines share, or nothing. */
const same = (rows: Row[], key: keyof Row) => (rows.length > 1 && rows.every((r) => r[key] === rows[0]![key]) ? rows[0]![key] : undefined)

/** Lengths as a grid of buttons, one grid for each profile. A maker common to the grid stands in its heading. */
const Sizes: React.FC<{ s: Section }> = ({ s }) => {
  const profiles = new Map<string, Row[]>()
  for (const r of s.rows!) profiles.set(r.p, [...(profiles.get(r.p) ?? []), r])
  return [...profiles].map(([p, rows]) => {
    const maker = same(rows, 'prod')
    const obs = same(rows, 'obs')
    const about = [maker, obs].filter(Boolean).join(', ')
    return (
      <div className="profile" key={p}>
        {profiles.size === 1 && p === s.title ? (
          about && <p className="muted">{about}</p>
        ) : (
          <h3>
            Profil {p}
            {about && <span>, {about}</span>}
          </h3>
        )}
        <ul className="sizes">
          {rows.map((r) => (
            <li data-wide={(!obs && (r.obs?.length ?? 0) > 16) || undefined} key={rowName(r)}>
              <SizeButton item={rowName(r)}>
                <strong>{r.l}</strong>
                {r.mm && <span>{r.mm} mm</span>}
                {r.cod && <span>{r.cod}</span>}
                {r.obs && !obs && <span>{r.obs}</span>}
                {r.prod && !maker && <span>{r.prod}</span>}
              </SizeButton>
            </li>
          ))}
        </ul>
      </div>
    )
  })
}

const COLUMNS: [keyof Row, string][] = [
  ['p', 'Produs sau profil'],
  ['l', 'Lungime'],
  ['cod', 'Cod'],
  ['lat', 'Lățime'],
  ['obs', 'Detalii'],
  ['prod', 'Producător'],
]
const Table: React.FC<{ s: Section }> = ({ s }) => {
  const columns = COLUMNS.filter(([k]) => s.rows!.some((r) => r[k]))
  return (
    <table>
      <caption className="sr">{s.title}</caption>
      <thead>
        <tr>
          {columns.map(([k, label]) => (
            <th key={k} scope="col">
              {label}
            </th>
          ))}
          <th scope="col">
            <span className="sr">Cerere</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {s.rows!.map((r) => (
          <tr key={rowName(r)}>
            {columns.map(([k, label], i) =>
              i ? (
                <td data-label={label} key={k}>
                  {r[k] ?? <span className="none">–</span>}
                </td>
              ) : (
                <th key={k} scope="row">
                  {r[k]}
                </th>
              ),
            )}
            <td>
              <RequestButton item={rowName(r)} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const Names: React.FC<{ s: Section }> = ({ s }) => (
  <ul className="sizes sizes-wide">
    {s.rows!.map((r) => (
      <li key={r.p}>
        <SizeButton item={`Curea tractoraș ${r.p}`}>
          <strong>{r.p}</strong>
        </SizeButton>
      </li>
    ))}
  </ul>
)

export default async function CategoryPage(args: Args) {
  const { c, next } = await find(args)
  if (!c) notFound()
  const sizes = c.sections.some((s) => s.view === 'sizes')
  const units = new Set(c.sections.flatMap((s) => s.um ?? []))
  return (
    <>
      <PageHead hero={{ title: c.title, lead: c.lead }} up={{ label: 'Produse', href: '/produse' }}>
        <Picture media={c.photo} priority />
      </PageHead>
      <div className="wrap category">
        {c.names && (
          <p>
            Denumiri: <strong>{c.names}</strong>
          </p>
        )}
        {units.size === 1 && <p>Unitate de măsură: {[...units][0]}</p>}
        {c.brands && (
          <details>
            <summary>Mărci de mașini și tractorașe ({c.brands.length})</summary>
            <p>{c.brands.join(', ')}</p>
          </details>
        )}
        <p>
          {sizes ? 'Atingeți o lungime ca să o puneți în cerere. ' : 'Adăugați produsele dorite în cerere. '}Pentru stoc și preț, sunați la <a href="tel:+40727874243">0727 874 243</a> sau trimiteți{' '}
          <Link href="/contact#cerere">cererea</Link> prin e-mail.
        </p>
        {c.also && (
          <p>
            Vedeți și: <Link href={c.also.href}>{c.also.label}</Link>
          </p>
        )}
        {c.sections.length > 1 && (
          <nav aria-label="Pe această pagină" className="jump">
            <ul>
              {c.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {c.sections.map((s) => (
          <section id={s.id} key={s.id}>
            <div className="section-head">
              <div>
                <h2>{joined(s.title)}</h2>
                {s.um && units.size > 1 && <p className="muted">Unitate de măsură: {s.um}</p>}
                {s.text && (
                  <p>
                    <Md>{s.text}</Md>
                  </p>
                )}
              </div>
              {s.photo && <Picture media={s.photo} />}
            </div>
            {s.rows && (s.view === 'sizes' ? <Sizes s={s} /> : s.view === 'names' ? <Names s={s} /> : <Table s={s} />)}
          </section>
        ))}
        <p className="next">
          Categoria următoare: <Link href={`/produse/${next.slug}`}>{next.title}</Link>
        </p>
      </div>
    </>
  )
}
