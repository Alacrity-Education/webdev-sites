import React from 'react'
import { DrillHead } from '@/components/DrillHead'
import { Logo } from '@/components/Logo'
import { A, Buttons, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { offer: { title: string; text: string }; notice: string }

/** Under the ground line: how to ask for an offer, contact, the same pages as the menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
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
              { label: 'Scrieți un e-mail', href: `mailto:${c.email}` },
            ]}
          />
        </section>
      </div>
      {/* The bore from the front page, passing between the two parts of the footer. */}
      <svg aria-hidden="true" className="footer-bore" viewBox="0 0 1200 24">
        <path className="bore" d="M-3000 12H1060" />
        <DrillHead transform="translate(1128 12)" />
      </svg>
      <div className="wrap">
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
                Mobil <a href={c.phone.href}>{c.phone.label}</a>
              </span>
              <span>
                Tel./fax <a href={c.landline.href}>{c.landline.label}</a>
              </span>
              <span>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </span>
            </p>
          </address>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {nav.items.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <>
                      <strong>{item.label}</strong>
                      <ul>
                        {item.children.map((l) => 'href' in l && (
                          <li key={l.href}>
                            <A href={l.href}>{l.label}</A>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <A href={item.href!}>{item.label}</A>
                  )}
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
