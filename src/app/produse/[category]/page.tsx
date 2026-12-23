import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { PageHead } from '@/components/RenderPage'
import { RequestButton } from '@/components/RequestButton'
import { getCatalog, productId } from '@/data/site'
import type { Product, Section } from '@/types'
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
  return c ? pageMetadata({ slug: `produse/${c.slug}`, title: c.title, meta: { description: `${c.title}: ${c.lead}` } }) : {}
}

/** The sheet number, with the other numbers the company gives for the same product. */
const sheet = (p: Product) => (p.also ? `${p.code} (și ${p.also.join(', ')})` : p.code)

const Item: React.FC<{ p: Product; id: string; section: Section }> = ({ p, id, section }) => (
  <li className="item" id={id}>
    <div>
      {/* A section with one product of the same name needs no second heading. */}
      {p.name !== section.title && <h3>{joined(p.name)}</h3>}
      {p.key && <p>{joined(p.key)}</p>}
      {p.specs && (
        <ul className="dots">
          {p.specs.map((s) => (
            <li key={s}>{joined(s)}</li>
          ))}
        </ul>
      )}
      {p.details ? (
        <details>
          <summary>Fișa {sheet(p)}, text în engleză</summary>
          <div lang="en">
            <p>
              <strong>{p.en}</strong>
            </p>
            {p.details.map((d, i) => (
              <p key={i}>{d}</p>
            ))}
          </div>
        </details>
      ) : (
        p.code && <p className="muted small">Fișa {sheet(p)}</p>
      )}
    </div>
    <RequestButton item={p.code ? `${p.name} (fișa ${p.code})` : p.name} />
  </li>
)

export default async function CategoryPage(args: Args) {
  const { c, next } = await find(args)
  if (!c) notFound()
  const pdf = c.official.endsWith('.pdf')
  return (
    <>
      <PageHead hero={{ title: c.title, lead: c.lead }}>{c.photo && <Picture media={c.photo} priority />}</PageHead>
      <div className="wrap category">
        <nav aria-label="Pe această pagină">
          <ol>
            {c.sections.map((s) => (
              <li key={s.n}>
                <a href={`#s${s.n}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div>
          {c.intro && <p className="intro">{c.intro}</p>}
          {pdf && (
            <div className="catalog-pdf">
              <p>{c.note}</p>
              <p>
                <A className="btn" href={c.official}>
                  Deschideți catalogul PDF
                </A>
              </p>
            </div>
          )}
          {c.sections.map((s) => (
            <section id={`s${s.n}`} key={s.n}>
              <h2>{joined(s.title)}</h2>
              {s.text && (
                <p>
                  <Md>{s.text}</Md>
                </p>
              )}
              {s.brands && (
                <ul className="brands">
                  {s.brands.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {s.photos && (
                <div className="section-photos">
                  {s.photos.map((m) => (
                    <Picture key={m.id} media={m} />
                  ))}
                </div>
              )}
              {s.products && (
                <ul className="items">
                  {s.products.map((p) => (
                    <Item id={productId(s, p)} key={p.name + p.code} p={p} section={s} />
                  ))}
                </ul>
              )}
              {s.ask && (
                <p>
                  {s.ask === s.title ? 'În ofertă, fără descriere publicată.' : `În ofertă, fără descriere publicată: ${s.ask[0]!.toLowerCase()}${s.ask.slice(1)}.`} Cereți detalii la telefon <a href="tel:+40314272202">031 427 22 02</a>.
                </p>
              )}
              {s.after && (
                <p>
                  <Md>{s.after}</Md>
                </p>
              )}
            </section>
          ))}
          <p className="note">
            Datele sunt cele publicate pe site-ul oficial{!pdf && <>, la <A href={c.official}>{c.title}</A></>}. Confirmați disponibilitatea și caracteristicile înainte de comandă.{' '}
            Fișele și aprobările sunt cele publicate de firmă (site din 2011); cereți certificatul în vigoare.
          </p>
          <p className="next">
            Categoria următoare: <Link href={`/produse/${next.slug}`}>{next.title}</Link>
          </p>
        </div>
      </div>
    </>
  )
}
