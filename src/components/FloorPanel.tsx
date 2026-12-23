'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

/** The buttons of a lift: every level of the building, on the three pages that describe them. */
const LEVELS = [
  ...[12, 11, 10, 9].map((f) => ({ key: `${f}`, name: `Etajul ${f}, apartamente`, page: '/apartamente', id: `etaj-${f}` })),
  ...[8, 7, 6, 5, 4, 3, 2, 1].map((f) => ({ key: `${f}`, name: `Etajul ${f}, birouri`, page: '/birouri', id: `etaj-${f}` })),
  { key: 'P', name: 'Parter, spațiu comercial', page: '/spatii-comerciale', id: 'parter' },
  { key: 'S', name: 'Subsol, parcare', page: '/spatii-comerciale', id: 'subsol' },
]

export function FloorPanel() {
  const path = (usePathname() ?? '').replace(/\/$/, '')
  const [at, setAt] = useState<string>()
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => (e.isIntersecting ? setAt(e.target.id) : setAt((id) => (id === e.target.id ? undefined : id)))),
      { rootMargin: '-35% 0px -60%' },
    )
    LEVELS.filter((l) => l.page === path).forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) seen.observe(el)
    })
    return () => seen.disconnect()
  }, [path])
  return (
    <nav aria-label="Alegeți etajul" className="lift-panel">
      <p aria-hidden="true">Etaj</p>
      <ul>
        {LEVELS.map((l) => (
          <li key={l.key}>
            <Link
              aria-current={l.page === path && l.id === at ? 'location' : undefined}
              aria-label={l.name}
              data-here={l.page === path || undefined}
              href={`${l.page}#${l.id}`}
              title={l.name}
            >
              {l.key}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
