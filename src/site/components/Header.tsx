'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import { ROUTES, type Lang } from '../i18n'
import { NAV, type NavGroup } from '../nav'
import { Mark } from './Mark'

/** The same page in the other language. */
const twin = (path: string, to: Lang) => {
  const from = to === 'ro' ? 'hu' : 'ro'
  const base = ROUTES.program[from]
  if (path.startsWith(base + '/')) return ROUTES.program[to] + path.slice(base.length)
  const hit = Object.values(ROUTES).find((r) => r[from] === path)
  return (hit ?? ROUTES.home)[to]
}

/** Keep in step with the menu breakpoint in site.css. */
const isWide = () => matchMedia('(min-width: 861px)').matches

/**
 * One dropdown. A mouse opens it by pointing, as on the official site; a click, a tap,
 * Enter or Space opens it and keeps it open. The group's own page is the first link inside.
 */
function Group({
  group,
  lang,
  path,
  done,
}: {
  group: NavGroup
  lang: Lang
  path: string
  done: () => void
}) {
  const [open, setOpen] = useState(false)
  /** Opened by pointing only: moving away closes it. */
  const hovering = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const box = useRef<HTMLLIElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const id = `meniu-${group.pages[0]!.ro.slice(1)}`
  const inside = group.pages.some((p) => path === p[lang] || path.startsWith(p[lang] + '/'))

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (isWide() && !box.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.stopPropagation() // on a phone the first Escape closes this list, the next one the menu
      setOpen(false)
      if (box.current?.contains(document.activeElement)) button.current?.focus()
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <li
      className="group"
      onBlur={(e) => {
        // A null target is a click on plain ground or another window, not a move to another control.
        if (isWide() && e.relatedTarget && !box.current?.contains(e.relatedTarget)) setOpen(false)
      }}
      onPointerEnter={(e) => {
        clearTimeout(timer.current)
        if (e.pointerType !== 'mouse' || !isWide() || open) return
        hovering.current = true
        setOpen(true)
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse' || !hovering.current) return
        timer.current = setTimeout(() => {
          hovering.current = false
          setOpen(false)
        }, 200)
      }}
      ref={box}
    >
      <button
        aria-controls={id}
        aria-current={inside ? 'true' : undefined}
        aria-expanded={open}
        className={inside ? 'nav-top is-here' : 'nav-top'}
        onClick={() => {
          setOpen(hovering.current || !open)
          hovering.current = false
        }}
        ref={button}
        type="button"
      >
        {group.label[lang]}
        <svg aria-hidden="true" className="chevron" viewBox="0 0 12 12">
          <path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
      <ul className="drop" hidden={!open} id={id}>
        {group.links!.map(({ label, href }) => (
          <li key={href.ro}>
            <Link
              aria-current={path === href[lang] ? 'page' : undefined}
              href={href[lang]}
              onClick={() => {
                hovering.current = false
                setOpen(false)
                done()
              }}
            >
              {label[lang]}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  )
}

export function Header({ lang }: { lang: Lang }) {
  const path = (usePathname() || '/').replace(/(.)\/$/, '$1')
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const close = () => setOpen(false)
  useEffect(close, [path])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])
  const other: Lang = lang === 'ro' ? 'hu' : 'ro'
  return (
    <header className="head">
      <div className="wrap head-row">
        <Link className="brand" href={ROUTES.home[lang]}>
          <Mark size={48} />
          <span>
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
          className="btn menu-btn"
          onClick={() => setOpen(!open)}
          ref={button}
          type="button"
        >
          {open ? (lang === 'ro' ? 'Închide' : 'Bezárás') : lang === 'ro' ? 'Meniu' : 'Menü'}
        </button>
        <nav
          aria-label={lang === 'ro' ? 'Navigare principală' : 'Főmenü'}
          className={open ? 'nav is-open' : 'nav'}
          id="meniu"
        >
          <ul className="nav-list">
            {NAV.map((group) => {
              if (group.links)
                return (
                  <Group done={close} group={group} key={group.label.ro} lang={lang} path={path} />
                )
              const href = group.pages[0]![lang]
              return (
                <li key={group.label.ro}>
                  <Link
                    aria-current={path === href ? 'page' : undefined}
                    className={path === href ? 'nav-top is-here' : 'nav-top'}
                    href={href}
                    onClick={close}
                  >
                    {group.label[lang]}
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
