'use client'
import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Main navigation with dropdowns. One list in the DOM: a bar on wide screens,
 * an expandable list behind the menu button on small ones (see site-menu.css).
 * An item with `children` is a button that opens a group; it has no page itself.
 * A child with `children` is a heading (a link to its own page) over its own links,
 * and a link with `sub` has a few more links under it: the four levels of the original menu.
 */
export type MenuLink = { label: string; href: string; external?: boolean; sub?: MenuLink[] }
export type MenuGroup = { label: string; href: string; children: MenuLink[] }
export type MenuItem = { label: string; href?: string; external?: boolean; children?: (MenuLink | MenuGroup)[] }
type Strings = { nav: string; open: string; close: string; external: string }

const clean = (p: string) => p.replace(/[?#].*$/, '').replace(/\/$/, '') || '/'
const links = (item: MenuItem): MenuLink[] =>
  (item.children ?? []).flatMap((c) => ('children' in c ? [{ label: c.label, href: c.href }, ...c.children.flatMap((l) => [l, ...(l.sub ?? [])])] : [c]))

export function SiteMenu({
  items,
  cta,
  extra,
  strings = { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
}: {
  items: MenuItem[]
  cta?: MenuLink
  /** Shown at the end of the menu, for example a language switch. */
  extra?: React.ReactNode
  strings?: Strings
}) {
  const path = clean(usePathname() ?? '/')
  const id = useId()
  const root = useRef<HTMLElement>(null)
  const burger = useRef<HTMLButtonElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [sheet, setSheet] = useState(false)
  const [open, setOpen] = useState<number | null>(null)
  const pinned = useRef(false) // opened by click or key, so leaving with the mouse keeps it

  const wide = () => !burger.current || getComputedStyle(burger.current).display === 'none'
  const close = useCallback(() => {
    clearTimeout(timer.current)
    pinned.current = false
    setOpen(null)
  }, [])

  useEffect(() => {
    close()
    setSheet(false)
  }, [path, close])

  useEffect(() => {
    if (!sheet && open === null) return
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (open !== null) {
        root.current?.querySelector<HTMLElement>(`[data-trigger="${open}"]`)?.focus()
        close()
      } else {
        setSheet(false)
        burger.current?.focus()
      }
    }
    const away = (e: PointerEvent) => {
      if (root.current?.contains(e.target as Node)) return
      close()
      setSheet(false)
    }
    document.addEventListener('keydown', key)
    document.addEventListener('pointerdown', away)
    return () => {
      document.removeEventListener('keydown', key)
      document.removeEventListener('pointerdown', away)
    }
  }, [sheet, open, close])

  // Keep the open panel inside the screen.
  useLayoutEffect(() => {
    if (open === null || !wide()) return
    const panel = root.current?.querySelector<HTMLElement>(`[data-panel="${open}"]`)
    if (!panel) return
    panel.style.translate = ''
    const over = panel.getBoundingClientRect().right - (document.documentElement.clientWidth - 16)
    if (over > 0) panel.style.translate = `${-over}px 0`
  }, [open])

  const link = (l: MenuLink) => (
    <a
      href={l.href}
      aria-current={!l.external && clean(l.href) === path && !l.href.includes('#') ? 'page' : undefined}
      onClick={() => {
        close()
        setSheet(false)
      }}
    >
      {l.label}
      {l.external && (
        <>
          <span aria-hidden="true" className="sm-ext"> ↗</span>
          <span className="sm-hidden"> ({strings.external})</span>
        </>
      )}
    </a>
  )
  // A link to a #section counts only when no item, and not the header button, links to the
  // page itself, so /colectii marks "Colecții" and not the group that points at one part of it.
  const at = (l: MenuLink) => {
    const h = clean(l.href)
    // A home page (/ or /hu) starts every address, so only the exact address counts.
    const home = /^\/([a-z]{2})?$/.test(h)
    return !l.external && (path === h || (!home && path.startsWith(h + '/')))
  }
  const all = (item: MenuItem) => [...links(item), ...(item.href ? [item as MenuLink] : [])]
  const page = (l: MenuLink) => at(l) && !l.href.includes('#')
  const whole = (!!cta && page(cta)) || items.some((i) => all(i).some(page))
  const inside = (item: MenuItem) => all(item).some((l) => at(l) && !(whole && l.href.includes('#')))

  return (
    <nav
      ref={root}
      className="sm"
      aria-label={strings.nav}
      onBlur={(e) => {
        if (wide() && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) close()
      }}
    >
      <button
        ref={burger}
        type="button"
        className="sm-burger"
        aria-expanded={sheet}
        aria-controls={`${id}-list`}
        onClick={() => {
          close()
          setSheet(!sheet)
        }}
      >
        <span aria-hidden="true" className="sm-bars" />
        {sheet ? strings.close : strings.open}
      </button>
      <ul id={`${id}-list`} className="sm-list" data-sheet={sheet || undefined}>
        {items.map((item, i) =>
          item.children?.length ? (
            <li
              key={item.label}
              className="sm-item"
              data-current={inside(item) || undefined}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'mouse' || !wide()) return
                clearTimeout(timer.current)
                if (open !== i) pinned.current = false
                setOpen(i)
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== 'mouse' || !wide() || pinned.current) return
                timer.current = setTimeout(close, 180)
              }}
            >
              <button
                type="button"
                className="sm-top"
                data-trigger={i}
                aria-expanded={open === i}
                aria-controls={`${id}-${i}`}
                onClick={() => {
                  // A mouse has already opened it by hovering: the first click keeps it open.
                  if (open === i && (pinned.current || !wide())) return close()
                  pinned.current = true
                  setOpen(i)
                }}
              >
                {item.label}
                <svg aria-hidden="true" className="sm-chevron" viewBox="0 0 12 8" width="12" height="8">
                  <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
              <ul
                id={`${id}-${i}`}
                className="sm-panel"
                data-panel={i}
                data-mega={item.children.some((c) => 'children' in c) || undefined}
                hidden={open !== i}
              >
                {item.children.map((c) =>
                  'children' in c ? (
                    <li key={c.label} className="sm-group">
                      <div className="sm-group-title">{link({ label: c.label, href: c.href })}</div>
                      <ul>
                        {c.children.map((l) => (
                          <li key={l.href}>
                            {link(l)}
                            {l.sub && <ul className="sm-sub">{l.sub.map((s) => <li key={s.href}>{link(s)}</li>)}</ul>}
                          </li>
                        ))}
                      </ul>
                    </li>
                  ) : (
                    <li key={c.label + c.href}>{link(c)}</li>
                  ),
                )}
              </ul>
            </li>
          ) : (
            <li key={item.label} className="sm-item sm-plain" data-current={inside(item) || undefined}>
              {link(item as MenuLink)}
            </li>
          ),
        )}
        {extra && <li className="sm-extra">{extra}</li>}
        {cta && <li className="sm-cta">{link(cta)}</li>}
      </ul>
    </nav>
  )
}
