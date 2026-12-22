import React from 'react'
import type { Nav } from '@/Header/Component'
import { A } from '@/components/Md'
import { getBar, getGlobal } from '@/data/site'
import type { Action } from '@/types'

type FooterData = { notice: string }

/** Contact and the same groups as the menu. */
export async function Footer() {
  const [f, nav, bar] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getBar()])
  const c = bar.contact
  const single = nav.items.filter((i) => !i.children) as Action[]
  const columns = [
    { title: 'Baroul', links: [{ label: 'Prima pagină', href: '/' }, ...single] },
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: i.children as Action[] })),
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <strong>{bar.name}</strong>
            <p>{c.address}</p>
            <p>
              Telefon <a href={c.phoneHref}>{c.phone}</a>
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          {columns.map((col) => (
            <nav aria-label={col.title} key={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <a href={bar.official}>{bar.officialLabel}</a>
        </p>
      </div>
    </footer>
  )
}
