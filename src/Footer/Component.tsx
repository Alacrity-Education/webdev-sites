import React from 'react'

import { getGlobal, type FooterData, type HeaderData } from '@/components/flag/content'
import { Logo } from '@/components/flag/Logo'
import { A, Photo } from '@/components/flag/ui'

/** Funding notice, the menu's groups as columns (from header.json), contact details, notice. */
export async function Footer() {
  const { items, cta } = await getGlobal<HeaderData>('header')
  const { contact, funding, disclaimer } = await getGlobal<FooterData>('footer')
  const single = [...items.filter((i) => !i.children), cta].map((i) => ({ label: i.label, href: i.href! }))
  const columns = [
    ...items
      .filter((i) => i.children)
      .map((i) => ({
        title: i.label,
        links: i.children!.flatMap((c) => ('children' in c ? c.children : [c])),
      })),
    { title: 'Pagini', links: single },
  ]
  return (
    <footer>
      <div className="funding">
        <div className="wrap">
          <Photo image={funding.strip} />
          <p>{funding.text}</p>
        </div>
      </div>
      <div className="site-footer">
        <div className="wrap">
          <div className="site-footer__contact">
            <Logo />
            <address>
              <span>{contact.address}</span>
              <span>
                <a href={contact.phoneHref}>{contact.phone}</a>
                {', '}
                <a href={contact.mobileHref}>{contact.mobile}</a>
              </span>
              <span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </span>
            </address>
          </div>
          <div className="site-footer__menu">
            {columns.map((c) => (
              <nav key={c.title} aria-label={`${c.title} (subsol)`}>
                <h2>{c.title}</h2>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.href + l.label}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <p className="site-footer__note">
            {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>
          </p>
        </div>
      </div>
    </footer>
  )
}
