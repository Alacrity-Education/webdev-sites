import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact, getFooter, getNav } from '@/data/site'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Phones and address first, then the same menu as in the header, and the notice that this site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [f, nav, c] = await Promise.all([getFooter(lang), getNav(lang), getContact()])
  const groups = nav.items.filter((i) => i.children)
  const pages = nav.items.filter((i) => i.href) as MenuLink[]
  return (
    <footer className="site-footer">
      {/* The rising ground from the company's own drawings. */}
      <svg aria-hidden="true" className="ground" preserveAspectRatio="none" viewBox="0 0 100 10">
        <path d="M0 6 100 0V10H0z" fill="var(--sand)" />
        <path d="M0 10 100 4V10z" fill="var(--orange)" />
      </svg>
      <div className="footer-body">
        <div className="wrap">
          <div className="footer-contact">
            <div>
              <h2>{f.title}</h2>
              <p>{joined(f.text)}</p>
            </div>
            <address>
              <ul className="phones">
                {c.phones.map((p) => (
                  <li key={p.href}>
                    <span>{p.label[lang]}</span> <a href={p.href}>{p.text[lang]}</a>
                  </li>
                ))}
              </ul>
              <p>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </p>
              <p>
                {c.name}, {joined(c.address)}
              </p>
            </address>
          </div>
          <div className="footer-links">
            <nav aria-label={f.pages}>
              <ul>
                {pages.map((l) => (
                  <li key={l.href}>
                    <A href={l.href} lang={lang}>
                      {l.label}
                    </A>
                  </li>
                ))}
              </ul>
            </nav>
            {groups.map((g) => (
              <nav aria-label={g.label} key={g.label}>
                <h2>{g.label}</h2>
                <ul>
                  {(g.children as MenuLink[]).map((l) => (
                    <li key={l.href}>
                      <A href={l.href} lang={lang}>
                        {l.label}
                      </A>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <p className="footer-notice">
            {f.notice}{' '}
            <A href={OFFICIAL_URL} lang={lang}>
              imaculat.ro
            </A>
          </p>
        </div>
      </div>
    </footer>
  )
}
