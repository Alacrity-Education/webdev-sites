import { notFound } from 'next/navigation'

import { CallButtons, Cards, listOf, PageHead, Pic, Source } from '@/components/Bits'
import { meta } from '@/components/meta'
import { CLEARANCE, OFFERS, product, PRODUCTS } from '@content/products'
import { OFFICIAL } from '@content/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => PRODUCTS.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const p = product((await params).slug)
  return meta(p.name, `${p.name}: ${p.short} Fotografii și comenzi la telefon, 0742 578 187.`, `/${p.slug}`)
}

const CATEGORY = {
  sicriu: { label: 'Sicrie complet echipate', href: '/sicrie-complet-echipate', others: 'Alte modele de sicrie' },
  respeta: { label: 'Respete sicriu', href: '/respete-sicriu', others: 'Celălalt model de respetă' },
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const p = PRODUCTS.find((x) => x.slug === slug)
  if (!p) notFound()
  const cat = CATEGORY[p.kind]
  const list = listOf(p)
  const at = list.indexOf(p)
  const others = [1, 2, 3].map((n) => list[(at + n) % list.length].slug).filter((s, i, a) => s !== slug && a.indexOf(s) === i)
  const framed = p.cut ? 'framed' : undefined
  // One or two photos stand beside the text, so that the rest fill whole rows of two below it.
  const main = p.photos.slice(0, p.photos.length % 2 ? 1 : 2)
  const rest = p.photos.slice(main.length)
  return (
    <>
      <PageHead title={p.name} trail={cat} />
      <div className="wrap section product">
        <div className="product-main">{main.map((n, i) => <Pic key={n} name={n} sizes="(min-width: 1000px) 780px, 100vw" eager={!i} className={framed} />)}</div>
        <div className="product-info">
          {p.text.map((t) => <p key={t}>{t}</p>)}
          {p.facts.length > 0 && <dl className="facts">{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
          {p.kind === 'sicriu' && p.facts.length === 0 && p.text.length === 1 && <p>Lemnul și culorile nu sunt publicate. Întrebați la telefon.</p>}
          {OFFERS.includes(slug) && <p>Trecut de firmă la <a href="/oferte-speciale">oferte speciale</a>{CLEARANCE.includes(slug) && <> și la <a href="/lichidari-stoc">lichidări de stoc</a></>}.</p>}
          {p.see && <p>Catalogul are și <a href={`/${p.see}`}>{product(p.see).name}</a>, alt model.</p>}
          <div className="ask">
            <p><strong>Preț și dimensiuni la telefon.</strong> Spuneți numele modelului: {p.name}</p>
            <CallButtons />
          </div>
        </div>
        {rest.length > 0 && <ul className="shots">{rest.map((n) => <li key={n}><Pic name={n} sizes="(min-width: 700px) 590px, 100vw" className={framed} /></li>)}</ul>}
      </div>
      <section className="section tint">
        <div className="wrap">
          <h2>{cat.others}</h2>
          <Cards slugs={others} heading="h3" />
          {p.kind === 'sicriu' && <p className="more"><a href={cat.href}>Vedeți toate modelele</a></p>}
        </div>
      </section>
      <Source href={OFFICIAL + p.source} label="Vedeți produsul pe site-ul oficial" />
    </>
  )
}
