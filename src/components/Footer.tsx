import React from 'react'
import { getCompany, getNav } from '@/data/site'
import { OFFICIAL_URL, T, tel } from '@/site/strings'
import type { Lang } from '@/types'
import { A, joined } from './Md'

export const Footer: React.FC<{ lang: Lang }> = async ({ lang }) => {
  const [{ items }, c] = await Promise.all([getNav(lang), getCompany()])
  const t = T[lang]
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div>
          <h2>{c.name}</h2>
          <address>
            {t.address.map((line) => (
              <React.Fragment key={line}>
                {joined(line)}
                <br />
              </React.Fragment>
            ))}
            <A href={c.map} lang={lang}>
              {t.map}
            </A>
          </address>
        </div>
        <div>
          <h2>Contact</h2>
          <p>
            {t.phone}
            {lang === 'fr' ? ' ' : ''}: <a href={tel(c.phone)}>{joined(c.phone)}</a>
            <br />
            {t.fax}
            {lang === 'fr' ? ' ' : ''}: {joined(c.fax)}
            <br />
            {t.email}
            {lang === 'fr' ? ' ' : ''}: <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </div>
        <nav aria-label={t.pages}>
          <h2>{t.pages}</h2>
          <ul>
            {items.map((i) => (
              <li key={i.href}>
                <A href={i.href!} lang={lang}>
                  {i.label}
                </A>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="wrap notice">
        {joined(t.notice)}{' '}
        <A href={OFFICIAL_URL} lang={lang}>
          www.eganprod.ro
        </A>
      </p>
    </footer>
  )
}
