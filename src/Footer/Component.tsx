import React from 'react'
import { A } from '@/components/Link'
import { getCompany, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import { UI } from '@/i18n'
import type { Action, Lang, Text } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

export async function Footer({ lang }: { lang: Lang }) {
  const [nav, f, c] = await Promise.all([
    getGlobal<Nav>('header'),
    getGlobal<{ notice: Text; press: Record<Lang, Action> }>('footer'),
    getCompany(),
  ])
  const t = UI[lang]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{c.legalName}</h2>
            <p>
              {c.address[lang].map((l) => (
                <React.Fragment key={l}>
                  {l}
                  <br />
                </React.Fragment>
              ))}
              {t.before}
            </p>
          </div>
          <div>
            <h2>{t.contact}</h2>
            <p>
              <a className="nowrap" href={`tel:${c.phoneHref}`}>
                {c.phone[lang]}
              </a>
              <br />
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </div>
          <nav aria-label={t.pages}>
            <h2>{t.pages}</h2>
            <ul>
              {[...nav[lang], f.press[lang]].map((l) => (
                <li key={l.href}>
                  <A href={l.href} lang={lang}>
                    {l.label}
                  </A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice[lang]}{' '}
          <A href={OFFICIAL_URL} lang={lang}>
            bonsteel.ro
          </A>
        </p>
      </div>
    </footer>
  )
}
