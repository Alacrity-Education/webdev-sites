import React from 'react'
import { A, joined } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getFirm, getGlobal, getNav } from '@/data/site'
import type { MenuLink } from '@/Header/SiteMenu'

/** Contact details, then the same groups as the menu. */
export async function Footer() {
  const [{ notice }, { items, cta }, firm] = await Promise.all([getGlobal<{ notice: string }>('footer'), getNav(), getFirm()])
  const groups = items.filter((i) => i.children)
  const single = [{ label: 'Acasă', href: '/' }, ...items.filter((i) => !i.children), cta]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="stack">
            <p className="footer-name">{firm.legal}</p>
            <address>
              {joined(firm.address.street)}
              <br />
              {firm.address.town}
            </address>
            <Phones />
          </div>
          <nav aria-label="Subsol">
            {groups.map((g) => (
              <div key={g.label}>
                <h2>{g.label}</h2>
                <ul>
                  {(g.children as MenuLink[]).map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2>Pagini</h2>
              <ul>
                {single.map((l) => (
                  <li key={l.label}>
                    <A href={l.href!}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
        <p className="footer-notice">
          {notice} <a href={firm.official.url}>{firm.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
