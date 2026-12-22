'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import type { Nav } from './types'

export const HeaderNav: React.FC<{ nav: Nav }> = ({ nav }) => {
  const path = usePathname().replace(/\/$/, '') || '/'
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <button
        ref={button}
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="meniu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? 'Închide' : 'Meniu'}
      </button>
      <nav id="meniu" className={`nav${open ? ' is-open' : ''}`} aria-label="Meniul principal">
        <ul>
          {nav.items.map((item) => {
            const inside = path === item.href || path.startsWith(`${item.href}/`)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={inside ? 'is-here' : undefined}
                  aria-current={path === item.href ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
