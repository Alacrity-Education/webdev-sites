import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import { A, joined } from '@/components/Md'
import { PageHead } from '@/components/RenderPage'
import { RequestButton } from '@/components/RequestButton'
import { getCatalog, getGlobal, productId } from '@/data/site'
import type { Contact, Product } from '@/types'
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
  return c ? pageMetadata({ slug: `produse/${c.slug}`, title: c.title, meta: { description: c.lead } }) : {}
}

const nb = (s: string) => s.replace(/ /g, '\u00a0')

const Card: React.FC<{ p: Product }> = ({ p }) => (
  <li className="card" id={productId(p)}>
    <div className="card-top">
      <div className="card-photos" data-many={p.photos.length > 1 ? '' : undefined}>
        {p.photos.map((f) => (
          <figure key={f.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={p.photos.length > 1 ? `${p.name}, cod ${f.codes.join(', ')}` : p.name} decoding="async" height={f.h} loading="lazy" src={f.src} width={f.w} />
            {p.photos.length > 1 && <figcaption aria-hidden="true">{f.codes.length > 2 ? `${f.codes[0]} – ${f.codes.at(-1)}` : f.codes.join(', ')}</figcaption>}
          </figure>
        ))}
        {!p.photos.length && <p className="no-photo">Fără fotografie</p>}
      </div>
      <div>
        <h3>{joined(p.name)}</h3>
        {p.text && <p>{joined(p.text)}</p>}
      </div>
    </div>
    <table data-cols={p.cols.length}>
      <thead>
        <tr>
          <th scope="col">Cod</th>
          {p.cols.map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
          <td />
        </tr>
      </thead>
      <tbody>
        {p.variants.map((v) => (
          <tr key={v.code}>
            <th scope="row">{v.code}</th>
            {v.cells.map((x, i) => (
              <td key={p.cols[i]}>{i === v.cells.length - 1 && x.length > 14 ? x : nb(x)}</td>
            ))}
            <td>
              <RequestButton item={`${p.name}${v.cells.length ? `, ${v.cells.join(', ')}` : ''} (cod ${v.code})`} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </li>
)

export default async function CategoryPage(args: Args) {
  const { c, next } = await find(args)
  if (!c) notFound()
  const { phones } = await getGlobal<Contact>('contact')
  return (
    <>
      <PageHead hero={{ title: c.title, lead: c.lead, photo: c.photo }}>
        <p className="ask">
          Catalog TTS din anii 2007–2009. Pentru preț și disponibilitate, sunați la <a href={phones[0]!.href}>{phones[0]!.label}</a>.
        </p>
      </PageHead>
      <div className="wrap category" data-plain={c.sections.length < 2 ? '' : undefined}>
        {c.sections.length > 1 && (
          <nav aria-label="Pe această pagină">
            <ul>
              {c.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div>
          {c.sections.map((s) => (
            <section id={s.id} key={s.id}>
              <h2 className={c.sections.length < 2 ? 'sr' : undefined}>{joined(s.title)}</h2>
              <ul className="cards">
                {s.products.map((p) => (
                  <Card key={productId(p)} p={p} />
                ))}
              </ul>
            </section>
          ))}
          {c.brochures && (
            <section>
              <h2>Broșuri TTS</h2>
              <ul className="brochures">
                {c.brochures.map((b) => (
                  <li key={b.href}>
                    <A href={b.href}>{b.label}</A>
                  </li>
                ))}
              </ul>
              <p className="muted">Broșurile sunt documente PDF ale producătorului, în limbi străine.</p>
            </section>
          )}
          <p className="next">
            Categoria următoare: <Link href={`/produse/${next.slug}`}>{next.title}</Link>
          </p>
        </div>
      </div>
    </>
  )
}
