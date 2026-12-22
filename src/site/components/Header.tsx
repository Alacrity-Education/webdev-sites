'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { NAV, ROUTES, type Lang } from '../i18n'
import { Mark } from './Mark'

/** The same page in the other language. */
const twin = (path: string, to: Lang) => {
  const from = to === 'ro' ? 'hu' : 'ro'
  const base = ROUTES.program[from]
  if (path.startsWith(base + '/')) return ROUTES.program[to] + path.slice(base.length)
  const hit = Object.values(ROUTES).find((r) => r[from] === path)
  return (hit ?? ROUTES.home)[to]
}

export function Header({ lang }: { lang: Lang }) {
  const path = (usePathname() || '/').replace(/(.)\/$/, '$1')
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])
  const other: Lang = lang === 'ro' ? 'hu' : 'ro'
  return (
    <header className="head">
      <div className="wrap head-row">
        <Link className="brand" href={ROUTES.home[lang]}>
          <Mark size={46} />
          <span className="brand-name">
            {lang === 'ro' ? (
              <>
                Centrul Cultural <br />
                Carei
              </>
            ) : (
              <>
                Nagykárolyi <br />
                Művelődési Központ
              </>
            )}
          </span>
        </Link>
        <button
          aria-controls="meniu"
          aria-expanded={open}
          className="menu-btn"
          onClick={() => setOpen(!open)}
          type="button"
        >
          {open ? (lang === 'ro' ? 'Închide' : 'Bezárás') : lang === 'ro' ? 'Meniu' : 'Menü'}
        </button>
        <nav
          aria-label={lang === 'ro' ? 'Navigare principală' : 'Főmenü'}
          className={open ? 'nav is-open' : 'nav'}
          id="meniu"
        >
          <ul>
            {NAV.map(({ key, label }) => {
              const href = ROUTES[key][lang]
              const here = path === href
              const within = path.startsWith(href + '/')
              return (
                <li key={key}>
                  <Link
                    aria-current={here ? 'page' : undefined}
                    className={here || within ? 'is-here' : undefined}
                    href={href}
                  >
                    {label[lang]}
                  </Link>
                </li>
              )
            })}
          </ul>
          <a className="lang" href={twin(path, other)} hrefLang={other} lang={other}>
            {other === 'hu' ? 'Magyar' : 'Română'}
          </a>
        </nav>
      </div>
    </header>
  )
}
