import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Phones } from '@/components/Call'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Specs } from '@/components/Specs'
import { StockCard } from '@/components/StockCard'
import { getCatalog, getStock } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ item: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getStock()).map((s) => ({ item: s.slug }))

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const { item } = await params
  const s = (await getStock()).find((x) => x.slug === item)
  return s ? pageMetadata({ slug: `utilaje-pe-stoc/${s.slug}`, title: s.name, meta: { description: `${s.name}: ${s.fact}. Fotografii și date tehnice. Agro Universal, Carei.` } }) : {}
}

export default async function StockPage({ params }: Args) {
  const { item } = await params
  const [catalog, stock] = await Promise.all([getCatalog(), getStock()])
  const s = stock.find((x) => x.slug === item)
  if (!s) notFound()
  const c = catalog.find((x) => x.slug === s.category)!
  const same = stock.filter((x) => x.category === s.category && x.slug !== s.slug)
  const [first, ...rest] = s.photos
  return (
    <div className="section machine">
      <div className="wrap">
        <p className="crumbs">
          <Link href="/utilaje-pe-stoc">Utilaje prezentate</Link> <span aria-hidden="true">/</span> <Link href={`/utilaje-pe-stoc#${c.slug}`}>{c.label}</Link>
        </p>
        <div className="machine-top">
          <div className={first!.width < 600 ? 'gallery small' : 'gallery'}>
            <Picture media={first!} priority />
            {rest.length > 0 && (
              <div>
                {rest.map((p) => (
                  <a aria-label={`Deschideți ${p.alt}`} href={p.url} key={p.id}>
                    <Picture media={p} />
                  </a>
                ))}
              </div>
            )}
          </div>
          <div>
            <h1>{joined(s.name)}</h1>
            <p className="lead">{joined(s.fact)}</p>
            <div className="ask">
              <p>Întrebați ce este pe stoc și la ce preț, înainte de drum.</p>
              <p>
                <strong>Sediu central:</strong> <Phones department={0} />
              </p>
              <p>
                <strong>Piese și service:</strong> <Phones department={1} />
              </p>
            </div>
          </div>
        </div>
        {(s.text || s.list || s.tables) && (
          <section className="machine-data">
            <h2>{s.tables ? 'Date tehnice' : 'Caracteristici'}</h2>
            <Paragraphs text={s.text} />
            <Specs machine={s} />
          </section>
        )}
        <section className="maker">
          <h2>{same.length ? 'Din aceeași categorie' : 'Vedeți și'}</h2>
          {same.length > 0 && (
            <ul className="stock-grid">
              {same.map((x) => (
                <StockCard item={x} key={x.slug} level="h3" />
              ))}
            </ul>
          )}
          <p className="more">
            <Link href={`/produse/${c.slug}`}>{c.title}: mărci, modele și piese</Link>
          </p>
        </section>
      </div>
    </div>
  )
}
