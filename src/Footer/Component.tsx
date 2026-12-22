import React from 'react'

import { Logo } from '@/components/Logo/Logo'
import { getFooter, getMenu } from '@/components/site/content'
import { A, nb } from '@/components/site/ui'
import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'

const flat = (item: MenuItem): MenuLink[] => (item.children ?? []).flatMap((c) => ('children' in c ? c.children : [c]))

/** The menu again (from header.json), contact details and the notice. */
export async function Footer() {
  const { items, cta } = await getMenu()
  const c = await getFooter()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__columns">
          <div>
            <Logo />
            <address>
              {c.address.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
              {c.phones.map((p) => (
                <React.Fragment key={p.href}>
                  <a href={p.href}>{p.label}</a>
                  <br />
                </React.Fragment>
              ))}
              <a href={`mailto:${c.emails[0]}`}>{c.emails[0]}</a>
            </address>
          </div>
          {items
            .filter((i) => i.children)
            .map((i) => (
              <nav key={i.label} aria-label={`${i.label} (subsol)`}>
                <h2>{i.label}</h2>
                <ul>
                  {flat(i).map((l) => (
                    <li key={l.label}>
                      <A href={l.href}>{nb(l.label)}</A>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
        </div>
        <p className="site-footer__links">
          {[...items.filter((i) => i.href), cta].map((i) => (
            <A key={i.label} href={i.href!}>
              {i.label}
            </A>
          ))}
        </p>
        <p className="site-footer__note">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={c.official}>asociatiaeconomistilor.ro</A>
        </p>
      </div>
    </footer>
  )
}
