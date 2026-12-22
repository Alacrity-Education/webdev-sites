'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import type { Action } from '@/types'

export const Nav: React.FC<{ items: Action[]; action: Action; language: Action }> = ({ items, action, language }) => {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    addEventListener('keydown', close)
    return () => removeEventListener('keydown', close)
  }, [open])

  const current = (href: string) => (path === href || path?.startsWith(`${href}/`) ? ('page' as const) : undefined)
  return (
    <>
      <button ref={button} type="button" className="menu-button" aria-expanded={open} aria-controls="meniu" onClick={() => setOpen(!open)}>
        {open ? 'Închide' : 'Meniu'}
      </button>
      <nav id="meniu" aria-label="Meniu principal" className={`nav${open ? ' is-open' : ''}`}>
        <ul>
          {items.map((i) => (
            <li key={i.href}>
              <Link href={i.href} aria-current={current(i.href)}>
                {i.label}
              </Link>
            </li>
          ))}
          <li className="nav-lang">
            {/* Another root layout, so a full page load */}
            <a href={language.href} hrefLang="en" lang="en">
              {language.label}
            </a>
          </li>
          <li>
            <Link href={action.href} className="arrow arrow-smile" aria-current={current(action.href)}>
              {action.label}
            </Link>
          </li>
        </ul>
      </nav>
    </>
  )
}
