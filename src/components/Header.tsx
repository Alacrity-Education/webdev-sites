'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import type { LinkItem } from '@/lib/types'
import { Mark } from './Logo'

export const Header = ({ nav }: { nav: LinkItem[] }) => {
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
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const current = (href: string) =>
    path === href || (href === '/evenimente' && path.startsWith('/noutati')) ? 'page' : undefined

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Biblioteca Județeană „Marin Preda” Teleorman, pagina principală">
          <Mark />
          <span>
            <small>Biblioteca Județeană</small>
            „Marin Preda” Teleorman
          </span>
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
        <nav id="meniu" aria-label="Meniul principal" data-open={open} onClick={() => setOpen(false)}>
          <ul>
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={current(l.href)}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
