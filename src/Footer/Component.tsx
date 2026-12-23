import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Buttons, joined, Md } from '@/components/Md'
import { Roof } from '@/components/Roof'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action, Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { offer: { title: string; text: string }; notice: string }

/** How to ask for an offer (by phone, or with the form on the company's own site), contact, the same pages as the menu, the company's registration and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  return (
    <footer className="site-footer">
      <Roof />
      <div className="wrap">
        <section className="offer" id="oferta">
          <h2>{f.offer.title}</h2>
          <p>
            <Md>{f.offer.text}</Md>
          </p>
          <Buttons
            actions={[
              { label: `Sunați: ${c.phone.label}`, href: c.phone.href },
              { label: 'Formularul de contact', href: `${OFFICIAL_URL}contact.html` },
            ]}
          />
        </section>
        <div className="footer-grid">
          <div>
            <Logo light />
            <p>{c.legal.map((l) => <span key={l}>{l}</span>)}</p>
          </div>
          <address>
            <h2>Contact</h2>
            <p>{c.address.map((l) => <span key={l}>{joined(l)}</span>)}</p>
            <p>
              <span>
                Telefon/fax <a href={c.phone.href}>{c.phone.label}</a>
              </span>
            </p>
          </address>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {(nav.items as Action[]).map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
