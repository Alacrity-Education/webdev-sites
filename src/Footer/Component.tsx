import React from 'react'

import { getFooter, getHeader, type LinkItem, type Place } from '@/components/casa/content'
import { A } from '@/components/casa/ui'
import { Logo } from '@/components/Logo/Logo'
import type { MenuLink } from '@/components/SiteMenu/SiteMenu'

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

const Address: React.FC<{ place: Place }> = ({ place: p }) => (
  <address>
    <b>{p.name}</b>
    <br />
    {p.address}
    <br />
    {p.hours.map((h) => (
      <React.Fragment key={h}>
        {h}
        <br />
      </React.Fragment>
    ))}
    <a href={p.phoneHref}>{p.phone}</a>
    <br />
    <a href={`mailto:${p.email}`}>{p.email}</a>
  </address>
)

/** The menu again (from header.json), both addresses and the notice. */
export async function Footer() {
  const { items, cta } = await getHeader()
  const { house, cinema, links, disclaimer } = await getFooter()
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__columns">
        <div>
          <Logo />
        </div>
        <Address place={house} />
        <Address place={cinema} />
        {items
          .filter((i) => i.children)
          .map((i) => (
            <Column key={i.label} title={i.label} links={i.children as MenuLink[]} />
          ))}
        <Column
          title="Activități"
          links={[...items.flatMap((i) => (i.href ? [{ label: i.label, href: i.href }] : [])), cta]}
        />
        <Column title="Legături" links={links} />
      </div>
      <p className="wrap site-footer__note">
        {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>
      </p>
    </footer>
  )
}
