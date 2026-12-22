import React from 'react'

import { getFooter, getHeader, type LinkItem } from '@/components/site/content'
import { A, nb, tel } from '@/components/site/ui'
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

/** Contact details, the menu again (from header.json) and the notice. */
export async function Footer() {
  const { items, cta } = await getHeader()
  const { contact, more, links, disclaimer } = await getFooter()
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__columns">
        <div>
          <Logo />
          <address>
            {nb('Str. 1 Decembrie 1918, nr. 62, 805300 Tecuci')}
            <br />
            Secretariat: <a href={tel(contact.secretariat)}>{contact.secretariat}</a>
            <br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </address>
        </div>
        {items
          .filter((i) => i.children)
          .map((i) => (
            <Column key={i.label} title={i.label} links={i.children as LinkItem[]} />
          ))}
        <Column
          title="Pagini"
          links={[...items.flatMap((i) => (i.href ? [{ label: i.label, href: i.href }] : [])), cta]}
        />
        <Column title="Casa de Cultură" links={[...more, ...links]} />
      </div>
      <p className="wrap site-footer__note">
        {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>
      </p>
    </footer>
  )
}
