import React from 'react'
import { A, joined } from '@/components/Md'
import { getFirm, getGlobal, getNav } from '@/data/site'
import type { MenuItem } from '@/Header/SiteMenu'
import { type Lang, T } from '@/i18n'
import { tel } from '@/utilities/phone'

/** Contact details, then the same groups as the menu. */
export async function Footer({ lang }: { lang: Lang }) {
  const [notice, { items }, firm] = await Promise.all([getGlobal<Record<Lang, string>>('footer'), getNav(lang), getFirm()])
  const t = T[lang]
  const link = (l: MenuItem) => (
    <li key={l.label}>
      {l.children ? (
        <>
          <span className="footer-group">{l.label}</span>
          <ul>{(l.children as MenuItem[]).map(link)}</ul>
        </>
      ) : (
        <A href={l.href!}>{l.label}</A>
      )}
    </li>
  )
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="stack">
            <h2>{firm.legal}</h2>
            <address>{joined(firm.address[lang])}</address>
            <p>
              {t.phone}:{' '}
              <a className="nowrap" href={tel(firm.phone)}>
                {firm.phone}
              </a>
              <br />
              {t.email}: <a href={`mailto:${firm.email}`}>{firm.email}</a>
            </p>
          </div>
          <nav aria-label={t.pages}>
            <ul>{items.map(link)}</ul>
          </nav>
        </div>
        <p className="footer-notice">
          {notice[lang]} <a href={firm.official.url}>{firm.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
