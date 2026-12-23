import Link from 'next/link'
import React from 'react'
import { getCompany, getGroups } from '../content'
import { groupPath, itemPath } from '../routes'
import { PATHS, T, other } from '../strings'
import type { Both, Lang } from '../types'
import { type MenuGroup, SiteMenu } from './SiteMenu'
import { A, joined } from './ui'

const Logo: React.FC<{ alt: string }> = ({ alt }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height="44" src="/logo.svg" width="230" />
)

/** How the nine groups stand in the five columns of the menu panel, in their original order. */
const COLUMNS = [1, 2, 2, 2, 2]

/** Header, footer and the language switch around every page. `path` holds the page's address in both languages. */
export const Shell: React.FC<{ lang: Lang; path: Both; children: React.ReactNode }> = async ({ lang, path, children }) => {
  const [groups, c] = await Promise.all([getGroups(), getCompany(lang)])
  const t = T[lang]
  const menu: MenuGroup[] = groups.map((g) => ({
    label: g.title[lang],
    href: groupPath(g, lang),
    children: g.items.map((i) => ({ label: i.title[lang], href: itemPath(g, i, lang) })),
  }))
  const rest = [...menu]
  const columns = COLUMNS.map((n) => rest.splice(0, n))
  const pages = (['services', 'about', 'news', 'contact'] as const).map((k) => ({ label: t[k], href: PATHS[k][lang] }))
  const alt = other(lang)
  return (
    <>
      <a className="skip" href="#continut">
        {t.skip}
      </a>
      <header className="site-header">
        <div className="wrap header-row">
          <Link className="brand" href={PATHS.home[lang]}>
            <Logo alt={t.homeLink} />
          </Link>
          {/* Narrow screens only: the bar has this button inside the menu. */}
          <a aria-label={`${t.call} ${c.phone.label}`} className="call" href={c.phone.href}>
            <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
              <path
                d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
                fill="currentColor"
              />
            </svg>
          </a>
          <SiteMenu
            cta={{ label: c.phone.label, href: c.phone.href }}
            extra={
              <a href={path[alt]} hrefLang={alt} lang={alt}>
                {t.other}
              </a>
            }
            items={[{ label: t.portfolio, columns, children: [{ label: t.allPortfolio, href: PATHS.portfolio[lang] }] }, ...pages]}
            strings={t.menu}
          />
        </div>
      </header>
      <main id="continut">{children}</main>
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <address>
              <Logo alt="" />
              <p>{c.legalName}</p>
              <p>
                {t.phone} <a href={c.phone.href}>{c.phone.label}</a>
              </p>
              <p>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </p>
              <p className="gap">
                {t.office}: {joined(c.office[lang].join(', '))}
              </p>
              <p>
                {t.warehouse}: {joined(c.warehouse[lang].join(', '))}
              </p>
            </address>
            <nav aria-label={t.portfolio} className="footer-groups">
              <h2>{t.portfolio}</h2>
              <ul>
                {menu.map((g) => (
                  <li key={g.href}>
                    <Link href={g.href!}>{g.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={t.pages}>
              <h2>{t.pages}</h2>
              <ul>
                {pages.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href}>{p.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <p className="footer-notice">
            {t.notice}{' '}
            <A href={c.official} lang={lang}>
              {c.official.replace(/^https?:\/\/|\/$/g, '')}
            </A>
          </p>
        </div>
      </footer>
    </>
  )
}
