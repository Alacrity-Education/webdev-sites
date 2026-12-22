import React from 'react'

import { getGlobal, type FooterData, type HeaderData } from '@/components/gal/content'
import { Logo, River } from '@/components/gal/Logo'
import { A, Photo } from '@/components/gal/ui'
import type { MenuLink } from '@/components/SiteMenu/SiteMenu'

const Links: React.FC<{ links: MenuLink[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href + l.label}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Funding notice, contact details, the menu's groups (from header.json), notice. */
export async function Footer() {
  const { items } = await getGlobal<HeaderData>('header')
  const { contact, funding, disclaimer } = await getGlobal<FooterData>('footer')
  return (
    <footer>
      <div className="wrap funding">
        <Photo image={funding.strip} sizes="(max-width: 800px) 100vw, 760px" />
        <p>{funding.text}</p>
      </div>
      <River className="river--footer" />
      <div className="site-footer">
        <div className="wrap site-footer__grid">
          <div className="site-footer__contact">
            <Logo />
            <address>
              <p>{contact.address}</p>
              <p>
                <a href={contact.phoneHref}>{contact.phone}</a>
                <br />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <br />
                <A href={contact.facebook}>Facebook</A>
              </p>
              <p>Program cu publicul: {contact.publicHours}</p>
            </address>
          </div>
          {items.map((i) => (
            <nav
              key={i.label}
              aria-label={`${i.label} (subsol)`}
              data-wide={i.children!.some((c) => 'children' in c) || undefined}
            >
              <h2>{i.label}</h2>
              {i.children!.some((c) => 'children' in c) ? (
                <div>
                  {i.children!.map((c) =>
                    'children' in c ? (
                      <section key={c.label}>
                        <h3>{c.label}</h3>
                        <Links links={c.children} />
                      </section>
                    ) : null,
                  )}
                </div>
              ) : (
                <Links links={i.children as MenuLink[]} />
              )}
            </nav>
          ))}
        </div>
        <p className="wrap site-footer__note">
          {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>
        </p>
      </div>
    </footer>
  )
}
