import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action } from '@/types'

type FooterData = { notice: string; useful: Action[] }

const Links: React.FC<{ title: string; links: Action[] }> = ({ title, links }) => (
  <nav aria-label={title}>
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

/** Contact, the same groups as the menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getContact()])
  const single = nav.items.filter((i) => !i.children) as Action[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="OnePlast" height="1119" loading="lazy" src="/logo-white.svg" width="3264" />
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>{c.hours} (sunați înainte)</p>
            <p className="footer-direct">
              <a href={c.phone.href}>{c.phone.label}</a>
              {', '}
              <a href={c.mobile.href}>{c.mobile.label}</a>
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
          <Links links={single} title="Pagini" />
          <Links links={f.useful} title="Utile" />
        </div>
        <p className="footer-notice">{f.notice}</p>
      </div>
    </footer>
  )
}
