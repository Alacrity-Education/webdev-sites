import type { ReactNode } from 'react'

import { photo } from '@content/photos'
import { COFFINS, LININGS, type Product, product } from '@content/products'
import { PHONES, READ_ON } from '@content/site'

export const tel = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
const solid = (n: string) => n.replaceAll(' ', ' ')

export const Tel = ({ n }: { n: string }) => <a className="tel" href={tel(n)}>{solid(n)}</a>
export const Phones = () => <><Tel n={PHONES[0]} /> sau <Tel n={PHONES[1]} /></>

export const Handset = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
)
export const CallButtons = () => (
  <p className="buttons">
    {PHONES.map((n) => (
      <a key={n} className="btn" href={tel(n)} aria-label={`Sunați la ${n}`}><Handset />{solid(n)}</a>
    ))}
  </p>
)

/** A photo from content/media/, in the size the screen needs. */
export function Pic({ name, sizes, eager, className, alt, ground }: { name: string; sizes: string; eager?: boolean; className?: string; alt?: string; ground?: string }) {
  const p = photo(name)
  return (
    <img
      src={p.url} srcSet={p.variants.map((v) => `${v.url} ${v.width}w`).join(', ')} sizes={sizes}
      width={p.width} height={p.height} alt={alt ?? p.alt} className={className}
      style={ground ? { background: ground } : undefined}
      loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined}
    />
  )
}

/** Something the company has not published yet. */
export const Gap = ({ children }: { children: ReactNode }) => <p className="gap"><strong>De completat de firmă:</strong> {children}</p>

export function Cards({ slugs, heading: H = 'h2' }: { slugs: string[]; heading?: 'h2' | 'h3' }) {
  return (
    <ul className="cards">
      {slugs.map(product).map((p) => (
        <li key={p.slug} className="card">
          <Pic name={p.card ?? p.photos[0]} sizes="(min-width: 900px) 390px, 50vw" className={p.cut ? 'whole' : p.strip ? 'strip' : p.low ? 'low' : undefined} ground={p.strip} alt="" />
          <div><H><a href={`/${p.slug}`}>{p.name}</a></H><p>{p.short}</p></div>
        </li>
      ))}
    </ul>
  )
}

export const PageHead = ({ title, lead, trail }: { title: string; lead?: ReactNode; trail?: { label: string; href: string } }) => (
  <div className="page-head">
    <div className="wrap">
      {trail && <p className="trail"><a href={trail.href}>{trail.label}</a></p>}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  </div>
)

export const Source = ({ href, label = 'Vedeți pagina oficială' }: { href: string; label?: string }) => (
  <div className="wrap source">
    <p>Informații de pe site-ul oficial, citite la {READ_ON}. Pentru preț și disponibilitate, sunați. <a href={href}>{label}</a></p>
  </div>
)

export const CallBand = ({ title = 'Comenzi și prețuri la telefon', children }: { title?: string; children?: ReactNode }) => (
  <section className="call-band lace">
    <div className="wrap">
      <div><h2>{title}</h2><p>{children ?? 'Prețurile nu sunt publicate pe site. Sunați și spuneți modelul și culoarea care vă interesează.'}</p></div>
      <CallButtons />
    </div>
  </section>
)

export const listOf = (p: Product) => (p.kind === 'sicriu' ? COFFINS : LININGS)
