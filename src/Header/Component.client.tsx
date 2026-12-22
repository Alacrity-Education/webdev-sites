'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import { Lant } from '@/palat/Disc'

export const HeaderClient: React.FC<{ linkuri: { href: string; label: string }[] }> = ({ linkuri }) => {
  const cale = usePathname()
  const [deschis, setDeschis] = useState(false)

  useEffect(() => {
    if (!deschis) return
    const inchide = (e: KeyboardEvent) => e.key === 'Escape' && setDeschis(false)
    document.addEventListener('keydown', inchide)
    return () => document.removeEventListener('keydown', inchide)
  }, [deschis])

  return (
    <header className="cap">
      <div className="container">
        <Link
          href="/"
          className="sigla"
          aria-label="Palatul Copiilor Bacău, prima pagină"
          onClick={() => setDeschis(false)}
        >
          <Lant figuri={5} />
          <span>Palatul Copiilor Bacău</span>
        </Link>
        <button
          type="button"
          className="meniu-buton"
          aria-expanded={deschis}
          aria-controls="meniu"
          onClick={() => setDeschis(!deschis)}
        >
          {deschis ? 'Închide' : 'Meniu'}
        </button>
        <nav id="meniu" className={deschis ? 'deschis' : undefined} aria-label="Navigare principală">
          <ul>
            {linkuri.map((l, i) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={i === linkuri.length - 1 ? 'buton' : undefined}
                  aria-current={cale === l.href || cale.startsWith(`${l.href}/`) ? 'page' : undefined}
                  onClick={() => setDeschis(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
