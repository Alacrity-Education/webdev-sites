import React from 'react'
import { A, Md } from '@/components/Md'
import { getCounters, getFirm, getGlobal, getNav } from '@/data/site'
import type { Action } from '@/types'
import { tel } from '@/utilities/phone'

/** The four counters, then the same pages as the menu. */
export async function Footer() {
  const [{ notice, links }, { items, cta }, firm, counters] = await Promise.all([
    getGlobal<{ notice: string; links: Action[] }>('footer'),
    getNav(),
    getFirm(),
    getCounters(),
  ])
  const pages = [...items, cta].filter((l) => l.href?.startsWith('/')) as Action[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <h2>{firm.name}</h2>
            <ul className="footer-counters">
              {counters.items.map((c) => (
                <li key={c.id}>
                  <address>
                    <Md>{c.name}</Md>
                    <br />
                    <Md>{c.place}</Md>
                  </address>
                  <a className="phone" href={tel(c.phones[0]!)}>
                    {c.phones[0]}
                  </a>
                </li>
              ))}
            </ul>
            <p className="footer-mail">
              <a href={`mailto:${firm.email}`}>{firm.email}</a>
            </p>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {pages.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Alte legături">
            <h2>Alte legături</h2>
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {notice} <a href={firm.official.url}>{firm.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
