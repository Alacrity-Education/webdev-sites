import type { Metadata } from 'next'
import Link from 'next/link'
import { Phones } from '@/components/Call'
import { A, Buttons, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { StockCard } from '@/components/StockCard'
import { brandId, getBrands, getCatalog, getContact, getGlobal, getPage, getStock } from '@/data/site'
import type { Media } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

type HomeData = {
  photo: Media
  stock: { title: string; text: string; items: string[] }
  categories: { title: string; text: string; extra: { label: string; href: string; image: Media } }
  services: { title: string; columns: { title: string; list: string[] }[]; action: { label: string; href: string } }
  offers: { title: string; items: { title: string; text: string; image: Media; href: string; link: string }[] }
  brands: { title: string; text: string }
  visit: { title: string; text: string; image: Media }
}

export default async function Home() {
  const [page, h, stock, catalog, brands, contact] = await Promise.all([getPage('home'), getGlobal<HomeData>('home'), getStock(), getCatalog(), getBrands(), getContact()])
  const { hero } = page!
  const shown = h.stock.items.map((s) => {
    const item = stock.find((i) => i.slug === s)
    if (!item) throw new Error(`content/globals/home.json: no stock item "${s}"`)
    return item
  })
  return (
    <>
      <div className="hero">
        <div className="hero-photo">
          <Picture media={h.photo} priority />
        </div>
        <div className="wrap">
          <div className="hero-text">
            <h1>{joined(hero.title)}</h1>
            <p className="lead">{joined(hero.lead!)}</p>
            <Buttons actions={hero.actions} />
          </div>
        </div>
      </div>
      <div className="strip">
        <dl className="wrap">
          <div>
            <dt>Piese și service</dt>
            <dd>
              <Phones department={1} />
            </dd>
          </div>
          <div>
            <dt>Sediu central</dt>
            <dd>
              <Phones department={0} />
            </dd>
          </div>
          <div>
            <dt>Adresa</dt>
            <dd>{contact.address.map(joined).join(', ')}</dd>
          </div>
        </dl>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>{h.stock.title}</h2>
            <p>{h.stock.text}</p>
          </div>
          <ul className="stock-grid">
            {shown.map((s) => (
              <StockCard item={s} key={s.slug} level="h3" />
            ))}
          </ul>
          <p className="more">
            <Link href="/utilaje-pe-stoc">Toate utilajele prezentate</Link>
          </p>
        </div>
      </section>

      <section className="section pale">
        <div className="wrap">
          <div className="section-head">
            <h2>{h.categories.title}</h2>
            <p>{h.categories.text}</p>
          </div>
          <ul className="tiles">
            {[...catalog.map((c) => ({ label: c.label, href: `/produse/${c.slug}`, image: c.tile })), h.categories.extra].map((t) => (
              <li key={t.href}>
                <Link href={t.href}>
                  <Picture alt="" media={t.image} />
                  <span>{t.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>{h.services.title}</h2>
          <div className="lists">
            {h.services.columns.map((c) => (
              <div key={c.title}>
                <h3>{c.title}</h3>
                <ul className="dots">
                  {c.list.map((l) => (
                    <li key={l}>{joined(l)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="more">
            <Link href={h.services.action.href}>{h.services.action.label}</Link>
          </p>
        </div>
      </section>

      <section className="section pale">
        <div className="wrap">
          <h2>{h.offers.title}</h2>
          <ul className="offers">
            {h.offers.items.map((o) => (
              <li key={o.href}>
                <Picture alt="" media={o.image} />
                <div>
                  <h3>{o.title}</h3>
                  <p>{joined(o.text)}</p>
                  <p>
                    <A href={o.href}>{o.link}</A>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>{h.brands.title}</h2>
          <ul className="names">
            {brands.map((b) => (
              <li key={b.name}>
                <Link href={`/marci#${brandId(b.name)}`}>{b.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="visit">
        <div className="wrap">
          <Picture media={h.visit.image} />
          <div>
            <h2>{h.visit.title}</h2>
            <p>
              <Md>{h.visit.text}</Md>
            </p>
            <p className="visit-address">
              {contact.address.map((l) => (
                <span key={l}>{joined(l)}</span>
              ))}
            </p>
            <Buttons
              actions={[
                { label: 'Contact', href: '/contact' },
                { label: 'Strada Uzinei pe hartă', href: contact.map },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  )
}

export const generateMetadata = async (): Promise<Metadata> => pageMetadata((await getPage('home'))!)
