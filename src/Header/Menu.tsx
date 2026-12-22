'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'

import './menu.css'

/**
 * The site's main menu: a bar with dropdowns on wide screens, one expandable
 * list on phones. Same markup for both; menu.css does the difference.
 * To reuse it: copy Menu.tsx and menu.css, and pass `items`.
 */
export type MenuLink = { label: string; href: string }
export type MenuItem = MenuLink & {
  /** Columns of the dropdown. Without them the item is an ordinary link. */
  columns?: { title?: string; links: MenuLink[] }[]
  /** First link of the dropdown, to the group's own page (`href`). */
  overview?: string
}

const isExternal = (href: string) => /^https?:/.test(href)

export const Menu: React.FC<{ items: MenuItem[] }> = ({ items }) => {
  const path = usePathname()
  const root = useRef<HTMLElement>(null)
  const [phoneOpen, setPhoneOpen] = useState(false)
  /** The open group. `hover` means the mouse only passed over it: leaving closes it. */
  const [group, setGroup] = useState<{ id: string; hover: boolean } | null>(null)

  const closeAll = () => {
    setGroup(null)
    setPhoneOpen(false)
  }

  // Escape closes one level and puts the focus back on the button that opened it.
  // A press outside the menu closes everything.
  useEffect(() => {
    if (!group && !phoneOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const nav = root.current
      const button = group ? `[aria-controls="${group.id}"]` : '[data-menu-toggle]'
      if (nav?.contains(document.activeElement)) nav.querySelector<HTMLElement>(button)?.focus()
      if (group) setGroup(null)
      else setPhoneOpen(false)
    }
    const onPress = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) closeAll()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPress)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPress)
    }
  }, [group, phoneOpen])

  const inBar = () => matchMedia('(min-width: 64rem)').matches
  const isCurrent = (href: string) => path === href || path.startsWith(`${href}/`)

  const link = ({ label, href }: MenuLink) =>
    isExternal(href) ? (
      <a href={href} rel="noopener" onClick={closeAll}>
        {label}
        <span aria-hidden="true">&nbsp;↗</span>
        <span className="sr-only"> (site extern)</span>
      </a>
    ) : (
      <Link href={href} aria-current={path === href ? 'page' : undefined} onClick={closeAll}>
        {label}
      </Link>
    )

  return (
    <nav ref={root} className="menu" aria-label="Meniu principal">
      <button
        type="button"
        className="menu-toggle"
        data-menu-toggle
        aria-expanded={phoneOpen}
        aria-controls="meniu"
        onClick={() => {
          setGroup(null)
          setPhoneOpen(!phoneOpen)
        }}
      >
        {phoneOpen ? 'Închide' : 'Meniu'}
      </button>
      <ul id="meniu" className="menu-list" data-open={phoneOpen}>
        {items.map((item) => {
          if (!item.columns) return <li key={item.href}>{link(item)}</li>
          const id = `meniu-${item.href.replace(/\W+/g, '')}`
          const open = group?.id === id
          return (
            <li
              key={item.href}
              className={item.columns.length > 1 ? 'is-wide' : undefined}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse' && inBar() && !open) setGroup({ id, hover: true })
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse' && inBar() && open && group.hover) setGroup(null)
              }}
              onBlur={(e) => {
                // Tabbing on to the next item closes the dropdown.
                const next = e.relatedTarget
                if (next && open && inBar() && !e.currentTarget.contains(next)) setGroup(null)
              }}
            >
              <button
                type="button"
                data-menu-trigger
                data-current={isCurrent(item.href) || undefined}
                aria-expanded={open}
                aria-controls={id}
                // A click on a group that hovering opened keeps it open.
                onClick={() => setGroup(open && !group.hover ? null : { id, hover: false })}
              >
                {item.label}
                <svg viewBox="0 0 12 8" aria-hidden="true">
                  <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
              <div id={id} className="menu-panel" hidden={!open}>
                <p className="menu-overview">
                  {link({ label: item.overview ?? item.label, href: item.href })}
                </p>
                <div className="menu-columns">
                  {item.columns.map((column, i) => (
                    <div key={column.title ?? i}>
                      {column.title && <p className="menu-title">{column.title}</p>}
                      <ul>
                        {column.links.map((l) => (
                          <li key={l.href}>{link(l)}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
