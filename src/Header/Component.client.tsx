'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import type { LinkItem } from '@/bjt/types'

export const HeaderClient: React.FC<{ items: LinkItem[]; catalog: string }> = ({
  items,
  catalog,
}) => {
  const [open, setOpen] = useState(false)
  const path = usePathname()
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={134} src="/logo.png" width={209} />
          <span>
            Biblioteca Județeană
            <br />
            „Panait Cerna” Tulcea
          </span>
        </Link>
        <button
          aria-controls="meniu"
          aria-expanded={open}
          className="menu-button"
          onClick={() => setOpen(!open)}
          ref={button}
          type="button"
        >
          {open ? 'Închide' : 'Meniu'}
        </button>
        <nav aria-label="Principală" className={open ? 'open' : ''} id="meniu">
          <ul>
            {items.map(({ href, label }) => (
              <li key={href}>
                <Link
                  aria-current={path === href || path.startsWith(`${href}/`) ? 'page' : undefined}
                  href={href}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <a className="btn" href={catalog} rel="noopener">
            Catalog online
            <span aria-hidden="true" className="ext">
              ↗
            </span>
            <span className="sr-only"> (site extern)</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
