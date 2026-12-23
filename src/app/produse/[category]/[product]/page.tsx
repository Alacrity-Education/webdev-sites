import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { A, joined } from '@/components/Md'
import { PageHead } from '@/components/PageHead'
import { getCatalog, getGlobal, getProducts } from '@/data/site'
import type { Contact, ListInfo, Maker } from '@/types'
import { formatDate } from '@/utilities/dates'
import { asksLot, CONFIRM_LOT, IMAGES, lei, orderMail, STOCK } from '@/utilities/format'
import { OFFICIAL_URL, pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ category: string; product: string }> }

export const dynamicParams = false
export const generateStaticParams = async () =>
  (await getProducts()).map((p) => {
    const [, , category, product] = p.href.split('/')
    return { category: category!, product: product! }
  })

const find = async ({ params }: Args) => {
  const { category, product } = await params
  const near = (await getProducts()).filter((p) => p.href.startsWith(`/produse/${category}/`))
  const i = near.findIndex((p) => p.slug === product)
  return { p: near[i], prev: near[i - 1], next: near[i + 1], c: (await getCatalog()).find((c) => c.slug === category)! }
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const { p, c } = await find(args)
  if (!p) return {}
  const title = p.name.includes(p.model) || c.slug === 'trepane' ? p.name : `${p.name} (${p.model})`
  return pageMetadata({
    slug: p.href.slice(1),
    title: c.slug === 'oferte' ? `${title}, ofertă` : title,
    meta: { description: `${p.name}, ${p.maker}, cod ${p.code}. ${p.specs.join(', ')}. ${lei(p.price)}, TVA inclus.`.replace(/\u00a0/g, ' ') },
  })
}

export default async function ProductPage(args: Args) {
  const { p, prev, next, c } = await find(args)
  if (!p) notFound()
  const [{ date }, contact, { makers }, all] = await Promise.all([
    getGlobal<ListInfo>('list'),
    getGlobal<Contact>('contact'),
    getGlobal<{ makers: Maker[] }>('makers'),
    getProducts(),
  ])
  const day = joined(formatDate(date))
  const other = all.find((x) => x.href === `/produse/${p.offer ?? p.regular}`)
  const catalog = makers.some((m) => m.name === p.maker && m.pdfs.length)
  const facts: [string, React.ReactNode][] = [
    ['Producător', p.maker],
    ['Model', p.model],
    ['Cod Oftamedica', p.code],
    ...(p.pack ? [['Ambalaj', p.pack] as [string, string]] : []),
    ...(p.steril === undefined ? [] : [['Sterilitate', p.steril ? 'steril' : 'nesteril'] as [string, string]]),
  ]
  return (
    <>
      <PageHead
        title={p.name}
        trail={[
          { label: 'Lista de prețuri', href: '/produse' },
          { label: c.title, href: `/produse/${c.slug}` },
        ]}
      />
      <div className="wrap product">
        <div className="product-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={`${p.name}, fotografia produsului`} decoding="async" height={300} src={IMAGES + p.photo} width={300} />
          <p>
            <A href={IMAGES + p.sheet}>Fișa produsului, cu imagini și dimensiuni</A>
          </p>
          {catalog && (
            <p>
              <a href="/cataloage">Cataloage {p.maker}</a>
            </p>
          )}
        </div>
        <aside aria-label="Preț și comandă" className="buy">
          <p className="buy-price">{lei(p.price)}</p>
          <p>TVA inclus, preț la {day}</p>
          <p>
            <span className="stock" data-stock={p.stock}>
              {STOCK[p.stock]}
            </span>{' '}
            la {day}
          </p>
          {p.confirm && <p className="confirm">{p.confirm}</p>}
          {asksLot(c.slug) && <p className="confirm">{CONFIRM_LOT}</p>}
          {other && (
            <p>
              {p.offer ? 'Același model, la ofertă din stoc limitat: ' : 'Prețul obișnuit al modelului: '}
              <a href={other.href}>{lei(other.price)}</a>
            </p>
          )}
          <p className="actions">
            <a className="btn" href={contact.phone.href}>
              Sunați {contact.phone.label}
            </a>
            <a className="btn btn-line" href={orderMail(contact.email, p)}>
              {p.stock ? 'Comandați prin e-mail' : 'Întrebați de stoc prin e-mail'}
            </a>
          </p>
          <p className="muted">
            Livrare prin curier. <a href="/comenzi">Comenzi, plată și livrare</a>
          </p>
        </aside>
        <div className="product-text">
          <ul className="dots">
            {p.specs.map((s) => (
              <li key={s}>{joined(s)}</li>
            ))}
          </ul>
          <dl className="facts">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="wrap product-end">
        <nav aria-label="Alte produse din categorie">
          {prev && (
            <a href={prev.href} rel="prev">
              <small>Precedent</small>
              {joined(prev.name)}
            </a>
          )}
          {next && (
            <a href={next.href} rel="next">
              <small>Următor</small>
              {joined(next.name)}
            </a>
          )}
        </nav>
        <p className="muted">
          <A href={`${OFFICIAL_URL}pagini_v2/${p.page}`}>Produsul pe oftamedica.ro</A>
        </p>
      </div>
    </>
  )
}
