import React from 'react'

import { getFooter, getHeader, type LinkItem } from '@/components/site/content'
import { A } from '@/components/site/ui'

const Column: React.FC<{ title: string; links: LinkItem[] }> = ({ title, links }) => (
  <nav aria-label={`${title} (subsol)`}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact details, the menu again (from header.json) and the notice. */
export async function Footer() {
  const { items, cta } = await getHeader()
  const { contact: c, disclaimer } = await getFooter()
  const single = items.flatMap((i) => (i.href ? [{ label: i.label, href: i.href }] : []))
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__columns">
        <div>
          <h2>Casa Municipală de Cultură Rădăuți</h2>
          <address>
            {c.address}
            <br />
            <a href={c.phoneHref}>{c.phone}</a>
            <br />
            <a href={`mailto:${c.email}`}>{c.email}</a>
            <br />
            <A href={c.facebook}>Facebook</A>
          </address>
          <ul>
            {[...single, cta].map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </div>
        {items
          .filter((i) => i.children)
          .map((i) => (
            <Column key={i.label} title={i.label} links={i.children as LinkItem[]} />
          ))}
      </div>
      <p className="wrap site-footer__note">
        {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>
      </p>
    </footer>
  )
}
