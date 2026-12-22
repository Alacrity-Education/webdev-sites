'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import nav from '../../content/globals/header.json'
import { Mark } from './Mark'

export const SiteHeader: React.FC = () => {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <div className="wrap site-header-row">
        <Link href="/" className="brand" aria-label="Complexul Muzeal Bistrița-Năsăud, pagina de început">
          <Mark />
          <span>
            Complexul Muzeal
            <br />
            Bistrița-Năsăud
          </span>
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="meniu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Închide' : 'Meniu'}
        </button>
        <nav id="meniu" aria-label="Meniu principal" className={open ? 'site-nav is-open' : 'site-nav'}>
          <ul>
            {nav.navItems.map(({ label, href }) => {
              const here = path === href || path?.startsWith(`${href}/`)
              return (
                <li key={href}>
                  <Link href={href} aria-current={here ? 'page' : undefined}>
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
