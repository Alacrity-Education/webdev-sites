import React from 'react'
import { A, joined } from '@/components/Md'
import { getFirm, getGlobal, getNav } from '@/data/site'
import { type Lang, T } from '@/i18n'
import type { Bi } from '@/types'
import { tel } from '@/utilities/phone'

/** The two addresses with their numbers, then the same groups as the menu. */
export async function Footer({ lang }: { lang: Lang }) {
  const [notice, items, firm] = await Promise.all([getGlobal<Bi>('footer'), getNav(lang), getFirm()])
  const t = T[lang]
  const groups = [
    { label: t.pages, links: items.filter((i) => i.href).map((i) => ({ label: i.label, href: i.href! })) },
    ...items.filter((i) => i.children).map((i) => ({ label: i.label, links: i.children!.flatMap((c) => ('children' in c ? c.children : [c])) })),
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          {firm.places.map((p) => (
            <div key={p.key}>
              <h2>{p.title[lang]}</h2>
              <address>{joined(p.address[lang])}</address>
              <ul>
                {p.phones.map((n) => (
                  <li key={n.number}>
                    {n.label[lang]}:{' '}
                    <a className="nowrap" href={tel(n.number)}>
                      {n.number}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${p.email}`}>{p.email}</a>
                </li>
              </ul>
            </div>
          ))}
        </div>
        <nav aria-label={t.pages} className="footer-nav">
          {groups.map((g) => (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.links.map((l) => (
                  <li key={l.label}>
                    <A href={l.href} lang={lang}>
                      {joined(l.label)}
                    </A>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="footer-notice">
          <p>
            {firm.legal}, {joined(firm.registration)}
          </p>
          <p>
            {notice[lang]} <a href={firm.official.url}>{firm.official.label}</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
