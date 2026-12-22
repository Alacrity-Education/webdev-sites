import React from 'react'

import { getFooter, getHeader, type LinkItem } from '@/components/casa/content'
import { A } from '@/components/casa/ui'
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

/** The menu again (from header.json), contact details, links and the notice. */
export async function Footer() {
  const { items, cta } = await getHeader()
  const { contact, links, disclaimer } = await getFooter()
  return (
    <footer className="site-footer">
      <div className="slats" aria-hidden="true" />
      <div className="wrap site-footer__columns">
        <div className="site-footer__contact">
          <Logo white />
          <address>
            Piața Unirii nr. 7, 425200 Năsăud
            <br />
            <a href={contact.phoneHref}>{contact.phone}</a>
            <br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </address>
        </div>
        <Column
          title="Pagini"
          links={[...items.flatMap((i) => (i.href ? [{ label: i.label, href: i.href }] : [])), cta]}
        />
        {items
          .filter((i) => i.children)
          .map((i) => (
            <Column key={i.label} title={i.label} links={i.children as LinkItem[]} />
          ))}
        <Column
          title="Legături"
          links={links}
        />
      </div>
      <p className="wrap site-footer__note">
        {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>
      </p>
    </footer>
  )
}
