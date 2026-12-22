'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'

import { Lant } from '@/palat/Lant'
import { A } from '@/palat/Text'

import type { Element, Legatura } from './meniu'

/**
 * Bar with disclosure groups (button + panel). Below 64rem the same list is a
 * phone menu and the panels expand in place. One group is open at a time.
 */
export const HeaderClient: React.FC<{ elemente: Element[]; buton: Legatura }> = ({ elemente, buton }) => {
  const cale = usePathname()
  const cap = useRef<HTMLElement>(null)
  const [deschis, setDeschis] = useState(false)
  const [grup, setGrup] = useState<number | null>(null)

  const inchide = () => {
    setDeschis(false)
    setGrup(null)
  }

  useEffect(() => {
    if (!deschis && grup === null) return
    const tasta = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      // The innermost open thing closes first and gets the focus back.
      if (grup !== null) {
        cap.current?.querySelector<HTMLElement>(`[aria-controls="meniu-${grup}"]`)?.focus()
        setGrup(null)
      } else {
        cap.current?.querySelector<HTMLElement>('[data-menu-toggle]')?.focus()
        setDeschis(false)
      }
    }
    const afara = (e: Event) => {
      if (e.target instanceof Node && !cap.current?.contains(e.target)) inchide()
    }
    document.addEventListener('keydown', tasta)
    document.addEventListener('pointerdown', afara)
    document.addEventListener('focusin', afara)
    return () => {
      document.removeEventListener('keydown', tasta)
      document.removeEventListener('pointerdown', afara)
      document.removeEventListener('focusin', afara)
    }
  }, [deschis, grup])

  const inSectiune = (href: string) => {
    const baza = href.split('#')[0]
    return cale === baza || cale.startsWith(`${baza}/`)
  }
  const curent = (href: string) => (cale === href ? 'page' : inSectiune(href) ? 'true' : undefined)

  return (
    <header className="cap" ref={cap}>
      <div className="container">
        <Link href="/" className="sigla" aria-label="Palatul Copiilor Bacău, prima pagină" onClick={inchide}>
          <Lant figuri={5} />
          <span>Palatul Copiilor Bacău</span>
        </Link>
        <button
          type="button"
          className="meniu-buton"
          data-menu-toggle
          aria-expanded={deschis}
          aria-controls="meniu"
          onClick={() => (deschis ? inchide() : setDeschis(true))}
        >
          {deschis ? 'Închide' : 'Meniu'}
        </button>
        <nav id="meniu" className={deschis ? 'deschis' : undefined} aria-label="Navigare principală">
          <ul className="meniu">
            {elemente.map((e, i) =>
              e.linkuri ? (
                <li key={e.label}>
                  <button
                    type="button"
                    data-menu-trigger
                    data-current={e.linkuri.some((l) => inSectiune(l.href)) || undefined}
                    aria-expanded={grup === i}
                    aria-controls={`meniu-${i}`}
                    onClick={() => setGrup(grup === i ? null : i)}
                  >
                    {e.label}
                  </button>
                  <ul id={`meniu-${i}`} className="panou" hidden={grup !== i}>
                    {e.linkuri.map((l) => (
                      <li key={l.href}>
                        <A href={l.href} aria-current={cale === l.href ? 'page' : undefined} onClick={inchide}>
                          {l.label}
                        </A>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={e.label}>
                  <Link href={e.href!} aria-current={curent(e.href!)} onClick={inchide}>
                    {e.label}
                  </Link>
                </li>
              ),
            )}
            <li>
              <Link href={buton.href} className="buton" aria-current={curent(buton.href)} onClick={inchide}>
                {buton.label}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
