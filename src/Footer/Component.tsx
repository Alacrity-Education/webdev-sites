import React from 'react'
import { A, joined } from '@/components/Md'
import { getFirm, getGlobal, getNav } from '@/data/site'
import { type Lang, T } from '@/i18n'
import { tel } from '@/utilities/phone'

/** Contact details, then the same pages as the menu. */
export async function Footer({ lang }: { lang: Lang }) {
  const [notice, { items }, firm] = await Promise.all([getGlobal<Record<Lang, string>>('footer'), getNav(lang), getFirm()])
  const t = T[lang]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="stack">
            <p className="footer-name">{firm.name}</p>
            <address>
              {firm.address[lang].map((l) => (
                <span key={l}>{joined(l)}</span>
              ))}
            </address>
            <p>
              <a className="nowrap" href={tel(firm.phone)}>
                {firm.phone}
              </a>
              <br />
              <a href={`mailto:${firm.email}`}>{firm.email}</a>
            </p>
          </div>
          <nav aria-label={t.pages}>
            <ul>
              {items.map((l) => (
                <li key={l.label}>
                  <a href={l.href!}>{l.label}</a>
                </li>
              ))}
              <li>
                <a href={t.reports.href}>{t.reports.label}</a>
              </li>
              <li>
                <A href={firm.terms[lang]} lang={lang}>
                  {t.terms}
                </A>
              </li>
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {notice[lang]} <a href={firm.official.url}>{firm.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
