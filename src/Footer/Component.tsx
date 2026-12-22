import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem } from '@/Header/SiteMenu'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; slogan: string[]; address: string[]; links: Action[]; notice: string }

/** The same items as the menu: single pages in one list, each dropdown as its own group. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const single = nav.items.filter((i) => !i.children) as Action[]
  const groups = nav.items.filter((i) => i.children) as (MenuItem & { children: NonNullable<MenuItem['children']> })[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="slogan">
          {f.slogan.map((s) => (
            <span key={s}>{s} </span>
          ))}
        </p>
        <div className="footer-grid">
          <address>
            <Logo white />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          {groups.map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              <ul className="footer-tree">
                {g.children.map((c) =>
                  'children' in c ? (
                    <li key={c.label}>
                      <span className="sr">{c.label}</span>
                      <ul>
                        {c.children.map((l) => (
                          <li key={l.href}>
                            <A href={l.href}>{l.label}</A>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ) : (
                    <li key={c.href}>
                      <A href={c.href}>{c.label}</A>
                    </li>
                  ),
                )}
              </ul>
            </nav>
          ))}
          <nav aria-label="Firma">
            <h2>Firma</h2>
            <ul>
              {[...single, ...f.links].map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>www.picoral.ro</A>
        </p>
      </div>
    </footer>
  )
}
