import React from 'react'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Catalog, Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Address, hours, the menu, the categories and the notice that the site is unofficial. */
export async function Footer() {
  const [c, nav, { categories }] = await Promise.all([
    getGlobal<Contact>('contact'),
    getGlobal<Nav>('header'),
    getGlobal<Catalog>('catalog'),
  ])
  const pages = [...nav.items, nav.cta] as { label: string; href: string }[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p>
              STAR COM TRADING SRL
              <br />
              {c.street}
              <br />
              {c.town}
            </p>
            <p>
              Telefon: <A href={c.phoneHref}>{c.phone}</A>
              <br />
              WhatsApp: <A href={c.whatsappHref}>{c.whatsapp}</A>
              <br />
              <A href={`mailto:${c.email}`}>{c.email}</A>
            </p>
            <p>
              {c.hours.map((h) => (
                <React.Fragment key={h.days}>
                  {h.days}: {h.time}
                  <br />
                </React.Fragment>
              ))}
              {c.hoursNote}
            </p>
          </address>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {pages.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
              <li>
                <A href={c.account}>Contul meu</A>
              </li>
              <li>
                <A href={c.facebook}>Facebook</A>
              </li>
              <li>
                <A href={c.instagram}>Instagram</A>
              </li>
            </ul>
          </nav>
          <nav aria-label="Categorii de produse" className="footer-wide">
            <h2>Produse</h2>
            <ul>
              {categories.map((k) => (
                <li key={k.id}>
                  <A href={`/produse/${k.id}`}>{k.title}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={OFFICIAL_URL}>starcomtrading.ro</A>
        </p>
      </div>
    </footer>
  )
}
