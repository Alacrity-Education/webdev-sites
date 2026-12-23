import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductCard, requestName } from '@/components/Card'
import { Crumbs } from '@/components/Crumbs'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { RequestButton } from '@/components/RequestButton'
import { getCatalog, getGlobal, GROUPS, hrefOf } from '@/data/site'
import type { Contact } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => [...new Set((await getCatalog()).flatMap((c) => c.products.map((p) => p.slug)))].map((slug) => ({ slug }))

const find = async ({ params }: Args) => {
  const { slug } = await params
  for (const c of await getCatalog()) {
    const p = c.products.find((x) => x.slug === slug)
    if (!p) continue
    // The next four, going round at the end. Pilots' gear and parachutes have one or two products a category, so their neighbours count too.
    const near = c.group === 'salvare' ? c.products : (await getCatalog()).filter((x) => x.sub === c.sub).flatMap((x) => x.products)
    const i = near.indexOf(p)
    return { c, p, next: [...near.slice(i + 1), ...near.slice(0, i)].slice(0, 4) }
  }
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const f = await find(args)
  if (!f) return {}
  const name = f.p.own ? f.p.name : `${f.p.type}, ${f.p.name}`
  return pageMetadata({ slug: `produs/${f.p.slug}`, title: name, meta: { description: `${name}. Cereți ofertă la Condor Camp, București, telefon 021 255 56 60.` } })
}

export default async function ProductPage(args: Args) {
  const f = await find(args)
  if (!f) notFound()
  const { c, p, next } = f
  const { phone } = await getGlobal<Contact>('contact')
  const lang = p.own ? undefined : 'en'
  return (
    <div className="wrap">
      <article className="product">
        <Crumbs items={[{ label: GROUPS[c.group].title, href: GROUPS[c.group].href }, ...(c.group === 'parasute' ? [] : [{ label: c.title, href: hrefOf(c) }])]} />
        <div className="product-photos">
          {p.photos.length ? p.photos.map((m, i) => <Picture className={m.cover ? 'cover' : undefined} key={m.id} media={m} priority={!i} />) : <p className="card-empty">Fotografie la cerere</p>}
        </div>
        <div className="product-text">
          <h1>{joined(p.type)}</h1>
          {!p.own && (
            <p className="lead" lang="en">
              {p.name}
            </p>
          )}
          {p.model && (
            <p className="muted" lang="en">
              {p.model}
            </p>
          )}
          <div className="ask">
            <RequestButton item={requestName(p)} />
            <p>
              Preț și disponibilitate la telefon <a href={phone.href}>{phone.label}</a>
            </p>
          </div>
          {p.specialOrder && <p className="special">Se aduce numai la comandă specială. Cereți termenul și condițiile înainte de a comanda.</p>}
          {!p.text.length && <p>Întrebați la telefon despre datele tehnice.</p>}
          {p.text.length > 0 && (
            <section>
              <h2>Descriere{!p.own && ' (în engleză)'}</h2>
              <div className="description" lang={lang}>
                {p.text.map((t, i) =>
                  t.p ? (
                    <p key={i}>{t.p}</p>
                  ) : t.ul ? (
                    <ul className="dots" key={i}>
                      {t.ul.map((l, j) => (
                        <li key={j}>{l}</li>
                      ))}
                    </ul>
                  ) : (
                    <div className="table" key={i} role="region" aria-label="Tabel" tabIndex={0}>
                      <table>
                        <tbody>
                          {t.table!.map((r, j) => (
                            <tr key={j}>
                              {r.map((x, k) => (
                                <td key={k}>{x}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ),
                )}
              </div>
            </section>
          )}
        </div>
      </article>
      {next.length > 0 && (
        <section className="related">
          <h2>{c.group === 'salvare' ? 'Din aceeași categorie' : 'Vedeți și'}</h2>
          <ul className="cards">
            {next.map((n) => (
              <ProductCard key={n.id} level="h3" p={n} />
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
