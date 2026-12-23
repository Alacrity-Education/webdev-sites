import Link from 'next/link'
import React from 'react'
import { A } from '@/components/Bits'
import { Picture } from '@/components/Picture'
import { Sample } from '@/components/Sample'
import { getCatalog, getGlobal, getPage } from '@/data/site'
import type { Media, Contact } from '@/types'
import { data } from '@/data'
import { pageMetadata } from '@/utilities/siteMetadata'

const media = async (id: number) => (await data.findByID({ collection: 'media', id })) as unknown as Media

export default async function Home() {
  const [page, catalog, c, cytiva] = await Promise.all([getPage('home'), getCatalog(), getGlobal<Contact>('contact'), media(21)])
  const phone = c.phones[0]!
  return (
    <>
      <div className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>{page.title}</h1>
            <p className="lead">{page.lead}</p>
            <p className="actions">
              <A className="btn" href="/produse">
                Vedeți produsele
              </A>
              <A className="btn btn-line" href={phone.href}>
                {phone.label}
              </A>
            </p>
          </div>
          <Sample />
        </div>
      </div>

      <section className="band">
        <div className="wrap">
          <h2>Produse pentru laborator</h2>
          <ul className="index">
            {catalog.map((k) => (
              <li key={k.slug}>
                <Link href={`/produse/${k.slug}`}>
                  {k.photo ? (
                    <Picture alt="" media={k.photo} />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt="" height={64} loading="lazy" src="/icon.svg" width={64} />
                  )}
                  <span>
                    <strong>{k.title}</strong>
                    <span>{k.lead}</span>
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/cerere-oferta">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" height={64} loading="lazy" src="/icon.svg" width={64} />
                <span>
                  <strong>Nu găsiți produsul?</strong>
                  <span>Scrieți ce căutați, într-{'\u2060'}o cerere de ofertă.</span>
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="band service">
        <div className="wrap">
          <h2>{c.units[1]!.title}</h2>
          <div>
            <p>
              Pentru service, contactați <strong>{c.units[1]!.name}</strong> la <a href={phone.href}>{phone.label}</a>.
            </p>
            <p>
              <Link className="btn" href="/contact#service">
                Contact service
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Materiale de referință, din 1991</h2>
            <p>Firma EMSAR a fost înființată în anul 1991, pentru comercializarea de materiale de referință standardizate. Din 1993 a adăugat materiale de laborator, iar după 1994 și aparatură.</p>
            <p>
              <Link href="/despre-noi">Despre noi</Link>
            </p>
          </div>
          <div>
            <h2>Furnizori și parteneri</h2>
            <a className="partner" href="https://www.cytivalifesciences.com/en/us">
              <Picture alt="Cytiva (pe alt site)" media={cytiva} />
            </a>
          </div>
        </div>
      </section>

      <section className="band contact-band">
        <div className="wrap">
          <h2>Contact</h2>
          <p>
            {c.units[0]!.name}
            <br />
            {c.address[0]}
            <br />
            {c.address[1]}
          </p>
          <p>
            {c.phones.map((p) => (
              <React.Fragment key={p.href}>
                Tel/fax <a href={p.href}>{p.label}</a>
                <br />
              </React.Fragment>
            ))}
          </p>
          <p>
            <a href={`mailto:${c.emails[0]}`}>{c.emails[0]}</a>
            <br />
            Sunați înainte de a veni.
          </p>
        </div>
      </section>
    </>
  )
}

export const generateMetadata = async () => {
  const p = await getPage('home')
  return pageMetadata('/', p.meta.title!, p.meta.description)
}
