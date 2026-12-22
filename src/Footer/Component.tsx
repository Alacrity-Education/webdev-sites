import React from 'react'

import { Logo } from '@/components/Logo/Logo'
import { getFooter, getHeader } from '@/components/site/content'
import { A, nb } from '@/components/site/ui'
import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'

const flat = (item: MenuItem): MenuLink[] => (item.children ?? []).flatMap((c) => ('children' in c ? c.children : [c]))

const List: React.FC<{ title: string; links: MenuLink[] }> = ({ title, links }) => (
  <nav aria-label={`${title} (subsol)`}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.label}>
          <A href={l.href}>{nb(l.label)}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Eleven roofs, as many as the centre has cabins. */
const Roofs = () => (
  <svg className="roofs" viewBox="0 0 660 36" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
    <path d={Array.from({ length: 11 }, (_, i) => `M${i * 60 + 8} 36l22-34 22 34z`).join('')} />
  </svg>
)

/** The menu again (from header.json), contact details and the notice. */
export async function Footer() {
  const { items } = await getHeader()
  const { contact, disclaimer } = await getFooter()
  const single = [{ label: 'Acasă', href: '/' }, ...items.filter((i) => i.href)] as MenuLink[]
  return (
    <footer className="site-footer">
      <Roofs />
      <div className="site-footer__body">
        <div className="wrap">
          <div className="site-footer__columns">
            <div>
              <Logo />
              <address>
                {contact.address.map((l) => (
                  <React.Fragment key={l}>
                    {nb(l)}
                    <br />
                  </React.Fragment>
                ))}
              </address>
              <p>
                Echitație: <a href={contact.riding.href}>{nb(contact.riding.number)}</a>
                <br />
                Cazare: <a href={contact.stay.href}>{nb(contact.stay.number)}</a>
              </p>
              <p>{contact.company}</p>
            </div>
            {items
              .filter((i) => i.children)
              .map((i) => (
                <List key={i.label} title={i.label} links={flat(i)} />
              ))}
            <List title="Pagini" links={single} />
          </div>
          <p className="site-footer__note">
            {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>
          </p>
        </div>
      </div>
    </footer>
  )
}
