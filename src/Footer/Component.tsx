import React from 'react'
import { Logo } from '@/components/Logo'
import { Out } from '@/components/Out'
import { getContact, getPages, pathOf, shown } from '@/data/site'
import type { Page } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the same groups as the menu, and the notice that this site is unofficial. */
export async function Footer({ page }: { page: Page }) {
  const [c, pages] = await Promise.all([getContact(), getPages()])
  const home = pathOf(page)
  const l = page.contact.labels
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p>{page.contact.place}</p>
            <p>
              {l.mobile}: <a href={c.mobile.href}>{shown(c.mobile, page)}</a>
            </p>
            <p>
              {l.phone}: <a href={c.phone.href}>{shown(c.phone, page)}</a>
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          <nav aria-label={page.footer.pages}>
            <h2>{page.footer.pages}</h2>
            <ul>
              {page.nav.map((n) => (
                <li key={n.id}>
                  <a href={`${home}#${n.id}`}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={page.ui.language}>
            <h2>{page.ui.language}</h2>
            <ul className="languages">
              {pages.map((p) => (
                <li key={p.lang}>
                  <a aria-current={p.lang === page.lang ? 'page' : undefined} href={pathOf(p)} hrefLang={p.lang} lang={p.lang}>
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {page.footer.notice}{' '}
          <Out href={OFFICIAL_URL} note={page.ui.external}>
            vegetalstrateg.ro
          </Out>
        </p>
      </div>
    </footer>
  )
}
