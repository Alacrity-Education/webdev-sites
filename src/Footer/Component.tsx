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
            <p className="footer-name">{firm.legal}</p>
            <address>{joined(firm.address[lang])}</address>
          </div>
          <div className="stack">
            <h2>{t.contact}</h2>
            <ul>
              {firm.phones.map((p) => (
                <li key={p.number}>
                  {p.role[lang]}:{' '}
                  <a className="nowrap" href={tel(p.number)}>
                    {p.number}
                  </a>
                </li>
              ))}
              <li>
                {t.email}: <a href={`mailto:${firm.email}`}>{firm.email}</a>
              </li>
            </ul>
          </div>
          <nav aria-label={t.pages}>
            <h2>{t.pages}</h2>
            <ul>
              {items.map((l) => (
                <li key={l.label}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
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
