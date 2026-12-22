import React from 'react'

import { getFooter, getHeader, type LinkItem } from '@/components/cmc/content'
import { A } from '@/components/cmc/ui'
import { Logo } from '@/components/Logo/Logo'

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

/** The menu again (from header.json), contact details, partners and the notice. */
export async function Footer() {
  const { items, cta } = await getHeader()
  const { contact, partners, disclaimer } = await getFooter()
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__columns">
        <div className="site-footer__contact">
          <Logo white />
          <address>
            Secretariat: str. Azotului nr. 1A, Făgăraș
            <br />
            Sediu: str. Mihai Viteazul nr. 1, Făgăraș
            <br />
            <a href={contact.phoneHref}>{contact.phone}</a>
            <br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </address>
        </div>
        <Column
          title="Casa de Cultură"
          links={[...items.flatMap((i) => (i.href ? [{ label: i.label, href: i.href }] : [])), cta]}
        />
        {items
          .filter((i) => i.children)
          .map((i) => (
            <Column key={i.label} title={i.label} links={i.children as LinkItem[]} />
          ))}
        <Column
          title="Legături"
          links={[
            { label: 'Facebook', href: contact.facebook },
            { label: 'YouTube', href: contact.youtube },
            ...partners,
          ]}
        />
      </div>
      <p className="wrap site-footer__note">
        {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>
      </p>
    </footer>
  )
}
