'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import type { NavItem } from '@/lib/types'
import { External, ExternalIcon } from './External'
import { Mark } from './Logo'

/** Same width as in globals.css: from here up the groups are dropdowns, below it an expandable list. */
const WIDE = '(min-width: 1000px)'

const linksOf = (item: NavItem) => item.columns?.flatMap((c) => c.links) ?? []

/** The group that holds the current page; articles that no group names belong to the group with /noutati. */
const currentGroup = (nav: NavItem[], path: string) => {
  const holds = (p: string) => nav.findIndex((i) => i.href === p || linksOf(i).some((l) => l.href === p))
  const exact = holds(path)
  return exact < 0 && path.startsWith('/noutati/') ? holds('/noutati') : exact
}

export const Header = ({ nav }: { nav: NavItem[] }) => {
  const path = usePathname()
  const [menu, setMenu] = useState(false)
  const [group, setGroup] = useState<number | null>(null)
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  /** A group opened by hovering stays open on the first click, so the two do not cancel each other. */
  const hovered = useRef<number | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const closeAll = () => {
    clearTimeout(timer.current)
    hovered.current = null
    setGroup(null)
    setMenu(false)
  }

  useEffect(closeAll, [path])
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (group === null && !menu) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      hovered.current = null
      if (group !== null) {
        setGroup(null)
        buttons.current[group]?.focus()
      } else {
        setMenu(false)
        menuButton.current?.focus()
      }
    }
    const onDown = (e: PointerEvent) => {
      if (window.matchMedia(WIDE).matches && !header.current?.contains(e.target as Node)) setGroup(null)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [group, menu])

  const byMouse = (e: React.PointerEvent) => e.pointerType === 'mouse' && window.matchMedia(WIDE).matches
  const enter = (e: React.PointerEvent, i: number) => {
    if (!byMouse(e)) return
    clearTimeout(timer.current)
    if (group === i) return
    hovered.current = i
    setGroup(i)
  }
  const leave = (e: React.PointerEvent) => {
    if (!byMouse(e)) return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      hovered.current = null
      setGroup(null)
    }, 200)
  }
  const toggle = (i: number) => {
    const keep = group !== i || hovered.current === i
    hovered.current = null
    setGroup(keep ? i : null)
  }

  const active = currentGroup(nav, path)

  return (
    <header className="site-header" ref={header}>
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Biblioteca Județeană „Marin Preda” Teleorman, pagina principală">
          <Mark />
          <span>
            <small>Biblioteca Județeană</small>
            „Marin Preda” Teleorman
          </span>
        </Link>
        <button
          ref={menuButton}
          type="button"
          className="menu-button"
          aria-expanded={menu}
          aria-controls="meniu"
          onClick={() => setMenu(!menu)}
        >
          {menu ? 'Închide' : 'Meniu'}
        </button>
        <nav id="meniu" aria-label="Meniul principal" data-open={menu}>
          <ul className="groups">
            {nav.map((item, i) => {
              const current = i === active || undefined
              if (!item.columns)
                return (
                  <li key={item.label}>
                    <Link href={item.href!} className="top" data-current={current} aria-current={current && 'page'} onClick={closeAll}>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                )
              const open = group === i
              const external = linksOf(item).some((l) => !l.href.startsWith('/'))
              return (
                <li
                  key={item.label}
                  onPointerEnter={(e) => enter(e, i)}
                  onPointerLeave={leave}
                  onBlur={(e) => {
                    const to = e.relatedTarget as Node | null
                    if (to && !e.currentTarget.contains(to) && window.matchMedia(WIDE).matches) setGroup((g) => (g === i ? null : g))
                  }}
                >
                  <button
                    ref={(el) => {
                      buttons.current[i] = el
                    }}
                    type="button"
                    className="top"
                    data-current={current}
                    aria-expanded={open}
                    aria-controls={`meniu-${i}`}
                    onClick={() => toggle(i)}
                  >
                    <span>{item.label}</span>
                    {current && <span className="sr"> (secțiunea curentă)</span>}
                    <svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true">
                      <path d="M1 1.500l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </button>
                  <div className="panel" id={`meniu-${i}`} hidden={!open}>
                    <div className="columns">
                      {item.columns.map((c, j) => (
                        <div key={c.title ?? j}>
                          {c.title && <p className="panel-title" id={`meniu-${i}-${j}`}>{c.title}</p>}
                          <ul aria-labelledby={c.title && `meniu-${i}-${j}`}>
                            {c.links.map((l) => (
                              <li key={l.href}>
                                {l.href.startsWith('/') ? (
                                  <Link href={l.href} aria-current={l.href === path ? 'page' : undefined} onClick={closeAll}>{l.label}</Link>
                                ) : (
                                  <a href={l.href}><External>{l.label}</External></a>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    {external && <p className="panel-note" aria-hidden="true"><ExternalIcon /> se deschide pe site-ul oficial</p>}
                  </div>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
