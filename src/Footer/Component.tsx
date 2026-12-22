import React from 'react'

import { getGlobal, type FooterData, type HeaderData } from '@/components/site/content'
import { Logo } from '@/components/site/Logo'
import { A, Photo } from '@/components/site/ui'

/** Furrows, from the lower half of the association's badge. The site's one motif. */
const Furrows = () => (
  <svg className="furrows" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
    <path fill="#a3b31b" d="M0 58C360 8 760 0 1440 34V90H0Z" />
    <path fill="#7ca42a" d="M0 74C420 26 860 16 1440 50V90H0Z" />
    <path fill="#50351f" d="M0 90C480 44 940 34 1440 66V90Z" />
  </svg>
)

/** Funders, the menu's groups as columns (from header.json), contact details, notice. */
export async function Footer() {
  const { items, cta } = await getGlobal<HeaderData>('header')
  const { contact, funding, disclaimer } = await getGlobal<FooterData>('footer')
  const single = items.filter((i) => !i.children)
  const columns = [
    ...items
      .filter((i) => i.children)
      .map((i) => ({
        title: i.label,
        links: i.children!.flatMap((c) => ('children' in c ? c.children : [c])),
      })),
    { title: 'Alte pagini', links: [...single.map((i) => ({ label: i.label, href: i.href! })), cta] },
  ]
  return (
    <footer>
      <div className="funding">
        <div className="wrap">
          <ul>
            {funding.logos.map((l) => (
              <li key={l.name}>
                <Photo image={l.image} />
              </li>
            ))}
          </ul>
          <p>{funding.text}</p>
        </div>
      </div>
      <Furrows />
      <div className="site-footer">
        <div className="wrap">
          <div className="site-footer__contact">
            <Logo />
            <address>
              <span>{contact.address}</span>
              <span>
                Tel. <a href={contact.phoneHref}>{contact.phone}</a>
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
