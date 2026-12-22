import React from 'react'

import { getFooter, getHeader, tel } from '@/components/site/content'
import { A, nb } from '@/components/site/ui'
import type { MenuGroup, MenuLink } from '@/components/SiteMenu/SiteMenu'

const links = (children: (MenuLink | MenuGroup)[]) => children.flatMap((c) => ('children' in c ? c.children : [c]))

/** Contact details, the same groups as the menu (header.json), documents and the notice. */
export async function Footer() {
  const { items } = await getHeader()
  const { address, email, units, documents, disclaimer } = await getFooter()
  return (
    <footer className="site-footer mosaic mosaic--top">
      <div className="wrap">
        <div className="site-footer__top">
          <div className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" width={2304} height={2528} loading="lazy" />
            <span>
              <strong>Monteoru</strong>
              Resort &amp; Spa
            </span>
          </div>
          <address>
            {address.map((l) => (
              <React.Fragment key={l}>
                {nb(l)}
                <br />
              </React.Fragment>
            ))}
            <a href={`mailto:${email}`}>{email}</a>
          </address>
          <ul className="site-footer__phones">
            {units.map((u) => (
              <li key={u.key}>
                {nb(u.name)}
                <br />
                <a href={tel(u.phones[0]!)}>{nb(u.phones[0]!)}</a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Pagini (subsol)" className="site-footer__groups">
          {items.map((g) => (
            <div key={g.label}>
              <h2>{nb(g.label)}</h2>
              <ul>
                {links(g.children ?? []).map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{nb(l.label)}</A>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2>Documente</h2>
            <ul>
              {documents.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{nb(l.label)}</A>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <p className="site-footer__note">
          {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>
        </p>
      </div>
    </footer>
  )
}
