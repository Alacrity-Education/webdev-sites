import React from 'react'
import type { MenuItem } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getFirm, getGlobal, getNav } from '@/data/site'
import type { FooterData } from '@/types'
import { tel } from '@/utilities/phone'

const Links: React.FC<{ items: NonNullable<MenuItem['children']> }> = ({ items }) => (
  <ul>
    {items.map((l) =>
      'children' in l ? (
        <li key={l.label}>
          <span>{l.label}</span>
          <Links items={l.children} />
        </li>
      ) : (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ),
    )}
  </ul>
)

/** Contact details, then the same groups as the menu. */
export async function Footer() {
  const [{ notice, links }, { items, cta }, firm] = await Promise.all([getGlobal<FooterData>('footer'), getNav(), getFirm()])
  const pages = [...items.filter((i) => i.href), cta, ...links] as NonNullable<MenuItem['children']>
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="stack">
            <p className="footer-name">{firm.legal}</p>
            <address>
              {firm.address.street}
              <br />
              {firm.address.town}
            </address>
            <p>
              <a className="nb" href={tel(firm.phone)}>
                {firm.phone}
              </a>
              <br />
              <a href={`mailto:${firm.email}`}>{firm.email}</a>
            </p>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <Links items={pages} />
          </nav>
          {items.map(
            (group) =>
              group.children && (
                <nav aria-label={group.label} key={group.label}>
                  <h2>{group.label}</h2>
                  <Links items={group.children} />
                </nav>
              ),
          )}
        </div>
        <p className="footer-notice">
          {notice} <a href={firm.official.url}>{firm.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
