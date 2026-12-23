import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Buttons, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Action, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = {
  offer: { title: string; text: string; actions: Action[] }
  name: string
  address: string[]
  contact: string
  lines: { label: string; link: Action }[]
  pages: string
  notice: string
}

/** How to ask for an offer, address, phones, the pages of the menu, and the notice that the site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const f = (await getGlobal<Record<Lang, FooterData>>('footer'))[lang]
  const nav = (await getGlobal<Record<Lang, Nav>>('header'))[lang]
  return (
    <footer className="site-footer">
      <section className="offer">
        <div className="wrap">
          <div>
            <h2>{f.offer.title}</h2>
            <p>{joined(f.offer.text)}</p>
          </div>
          <Buttons actions={f.offer.actions} />
        </div>
      </section>
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p>
              <span>{f.name}</span>
              {f.address.map((l) => (
                <span key={l}>{joined(l)}</span>
              ))}
            </p>
          </address>
          <address>
            <h2>{f.contact}</h2>
            <dl>
              {f.lines.map((l) => (
                <div key={l.link.href}>
                  <dt>{l.label}</dt>
                  <dd>
                    <a href={l.link.href}>{l.link.label}</a>
                  </dd>
                </div>
              ))}
            </dl>
          </address>
          <nav aria-label={f.pages}>
            <h2>{f.pages}</h2>
            <ul>
              {(nav.items as MenuLink[]).map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice}{' '}
          <A href={OFFICIAL_URL} lang={lang}>
            emitranscom.ro
          </A>
        </p>
      </div>
      <div aria-hidden="true" className="footer-band" />
    </footer>
  )
}
