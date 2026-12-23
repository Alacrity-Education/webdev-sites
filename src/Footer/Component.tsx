import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Buttons, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { offer: { title: string; text: string }; notice: string }
type Named = { items: { id: string; title: string }[] }

const Column: React.FC<{ title: string; items: MenuLink[] }> = ({ title, items }) => (
  <div>
    <h2>{title}</h2>
    <ul>
      {items.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{joined(l.label)}</A>
        </li>
      ))}
    </ul>
  </div>
)

/** How to ask for an offer, contact, the company's own footer groups (services, works, the company)
 *  and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c, services, works] = await Promise.all([
    getGlobal<FooterData>('footer'),
    getGlobal<Nav>('header'),
    getGlobal<Contact>('contact'),
    getGlobal<Named>('services'),
    getGlobal<Named>('works'),
  ])
  const under = (page: string, { items }: Named) => items.map((i) => ({ label: i.title, href: `${page}#${i.id}` }))
  const company = nav.items.flatMap((i) => (i.children ?? []) as MenuLink[])
  const rest = nav.items.filter((i) => i.href === '/cariere' || i.href === '/contact') as MenuLink[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <section className="offer" id="oferta">
          <div>
            <h2>{f.offer.title}</h2>
            <p>
              <Md>{f.offer.text}</Md>
            </p>
          </div>
          <Buttons
            actions={[
              { label: `Sunați: ${c.phone.label}`, href: c.phone.href },
              { label: c.email, href: `mailto:${c.email}` },
            ]}
          />
        </section>
        <div className="footer-grid">
          <address>
            <Logo />
            <p>
              {c.address.map((l) => (
                <span key={l}>{joined(l)}</span>
              ))}
            </p>
            <p>
              <span>
                Telefon <a href={c.phone.href}>{c.phone.label}</a>
              </span>
              <span>Fax {c.fax}</span>
              <span>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </span>
            </p>
            <p>
              {c.legal.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </p>
          </address>
          <nav aria-label="Pagini">
            <Column items={under('/servicii', services)} title="Servicii" />
            <Column items={under('/lucrari-reprezentative', works)} title="Lucrări reprezentative" />
            <Column items={[...company, ...rest]} title="Firma" />
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
