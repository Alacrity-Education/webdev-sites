import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ title: string; links: Action[] }> = ({ title, links }) => (
  <nav aria-label={`${title} (subsol)`}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{joined(l.label)}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact, the same groups as the menu and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getContact()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <address>
            <Logo />
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              {c.phones.map((p, i) => (
                <React.Fragment key={p.href}>
                  {i > 0 && ', '}
                  <a href={p.href}>{p.label}</a>
                </React.Fragment>
              ))}
            </p>
            <p>
              Tel./fax: <a href={c.fax.href}>{c.fax.label}</a>
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <Links key={g.label} links={g.children as Action[]} title={g.label} />
            ))}
          <Links links={nav.items.filter((i) => !i.children) as Action[]} title="Pagini" />
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>avglobal.ro</A>
        </p>
      </div>
    </footer>
  )
}
