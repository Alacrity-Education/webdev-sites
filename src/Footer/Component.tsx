import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup } from '@/Header/SiteMenu'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { official: { label: string; links: Action[] }; notice: string }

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

/** Contact, the same groups as the menu, the official site's own pages and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getContact()])
  const groups = nav.items.filter((i) => i.children)
  const products = groups.find((g) => g.children!.some((x) => 'children' in x))
  const single = nav.items.filter((i) => !i.children) as Action[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <address>
            <Logo />
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p className="footer-direct">
              Vânzări:{' '}
              {c.sales.phones.map((p, i) => (
                <React.Fragment key={p.href}>
                  {i > 0 && ', '}
                  <a href={p.href}>{p.label}</a>
                </React.Fragment>
              ))}
            </p>
            <p>
              <a href={`mailto:${c.sales.email}`}>{c.sales.email}</a>
            </p>
          </address>
          {groups
            .filter((g) => g !== products)
            .map((g) => (
              <Links key={g.label} links={g.children as Action[]} title={g.label} />
            ))}
          <Links links={single} title="Pagini" />
          <Links links={f.official.links} title={f.official.label} />
        </div>
        <div className="footer-products">
          {products && <Links links={products.children!.filter((x) => !('children' in x)) as Action[]} title={products.label} />}
          {products?.children!
            .filter((x): x is MenuGroup => 'children' in x)
            .map((g) => (
              <Links key={g.label} links={g.children} title={g.label} />
            ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>selectdoorscastilio.ro</A>
        </p>
      </div>
    </footer>
  )
}
