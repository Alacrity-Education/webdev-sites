'use client'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import { NavA } from '@/components/NavA'
import type { NavItem } from './tree'

const TEXT = {
  ro: { menu: 'Meniu', close: 'Închide', nav: 'Meniu principal' },
  en: { menu: 'Menu', close: 'Close', nav: 'Main menu' },
}

/**
 * Bar with dropdowns; under 60rem the same list is a panel with expandable groups.
 * A group opens by pointing at it (mouse only), or by click, tap, Enter or Space.
 */
export const Nav: React.FC<{ items: NavItem[]; lang: 'ro' | 'en' }> = ({ items, lang }) => {
  const path = usePathname()
  const [menu, setMenu] = useState(false)
  const [group, setGroup] = useState<number | null>(null)
  /** A clicked group stays open when the mouse leaves; one opened by pointing does not. */
  const pinned = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const root = useRef<HTMLDivElement>(null)
  const burger = useRef<HTMLButtonElement>(null)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])

  const show = (i: number | null, pin = false) => {
    clearTimeout(timer.current)
    pinned.current = pin
    setGroup(i)
  }
  const closeAll = () => {
    show(null)
    setMenu(false)
  }
  // The dropdowns float only in the wide layout; in the panel, pointing does nothing
  const floats = (e: React.PointerEvent) => e.pointerType === 'mouse' && !burger.current?.offsetParent

  useEffect(() => {
    clearTimeout(timer.current)
    pinned.current = false
    setGroup(null)
    setMenu(false)
  }, [path])

  useEffect(() => {
    if (!menu && group === null) return
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (group !== null) {
        buttons.current[group]?.focus()
        show(null)
      } else {
        burger.current?.focus()
        setMenu(false)
      }
    }
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) closeAll()
    }
    addEventListener('keydown', key)
    addEventListener('pointerdown', outside)
    return () => {
      removeEventListener('keydown', key)
      removeEventListener('pointerdown', outside)
    }
  }, [menu, group])

  const here = (i: NavItem) =>
    (i.links ?? (i.link ? [i.link] : [])).some(({ href }) => {
      const page = href.split('#')[0]!
      return page !== '/en' && (path === page || path?.startsWith(`${page}/`))
    })

  return (
    <div className="nav" ref={root}>
      <button ref={burger} type="button" className="menu-btn" aria-expanded={menu} aria-controls="meniu" onClick={() => (menu ? closeAll() : setMenu(true))}>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d={menu ? 'M4 4 16 16M16 4 4 16' : 'M2 5h16M2 10h16M2 15h16'} />
        </svg>
        {menu ? TEXT[lang].close : TEXT[lang].menu}
      </button>
      <nav id="meniu" aria-label={TEXT[lang].nav} className={menu ? 'is-open' : undefined}>
        <ul className="nav-list">
          {items.map((item, i) =>
            item.links ? (
              <li
                key={item.label}
                className="group"
                onPointerEnter={(e) => {
                  if (!floats(e)) return
                  if (group !== i) show(i)
                  else clearTimeout(timer.current)
                }}
                onPointerLeave={(e) => {
                  if (floats(e) && !pinned.current) timer.current = setTimeout(() => setGroup(null), 200)
                }}
                onBlur={(e) => {
                  if (!burger.current?.offsetParent && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) show(null)
                }}
              >
                <button
                  ref={(el) => {
                    buttons.current[i] = el
                  }}
                  type="button"
                  className={here(item) ? 'is-here' : undefined}
                  aria-current={here(item) ? 'true' : undefined}
                  aria-expanded={group === i}
                  aria-controls={`meniu-${i}`}
                  onClick={() => (group === i && (pinned.current || burger.current?.offsetParent) ? show(null) : show(i, true))}
                >
                  {item.label}
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2 4l4 4 4-4" />
                  </svg>
                </button>
                <ul id={`meniu-${i}`} className="drop" hidden={group !== i}>
                  {item.links.map((l) => (
                    <li key={l.href}>
                      <NavA link={l} path={path} onClick={closeAll} />
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.label} className={here(item) ? 'is-here' : undefined}>
                <NavA link={item.link!} path={path} onClick={closeAll} />
              </li>
            ),
          )}
          <li className="nav-lang">
            {/* Another root layout, so a full page load */}
            {lang === 'en' ? (
              <a href="/" hrefLang="ro" lang="ro">
                Română
              </a>
            ) : (
              <a href="/en" hrefLang="en" lang="en">
                English
              </a>
            )}
          </li>
        </ul>
      </nav>
    </div>
  )
}
