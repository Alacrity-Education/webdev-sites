'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'

import type { HeaderData } from '@/components/ccs/content'
import { Logo } from '@/components/Logo/Logo'

export const HeaderClient: React.FC<{ data: HeaderData }> = ({ data }) => {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => setOpen(false), [path])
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

  const current = (href: string) =>
    path === href ? 'page' : path.startsWith(`${href}/`) ? 'true' : undefined

  return (
    <header className="site-header">
      <a className="skip" href="#continut">
        Sari la conținut
      </a>
      <div className="wrap site-header__bar">
        <Link href="/" className="site-header__logo" aria-label="CCS Iași, pagina principală">
          <Logo />
        </Link>
        <button
          ref={button}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="meniu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Închide' : 'Meniu'}
        </button>
        <nav id="meniu" className="site-nav" data-open={open} aria-label="Meniu principal">
          <ul>
            {data.nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={current(l.href)}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={data.cta.href} className="button" aria-current={current(data.cta.href)}>
                {data.cta.label}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
