import Link from 'next/link'
import React from 'react'
import { getGlobal } from '@/data/site'
import type { Nav } from './Component'

/** The list of services beside each service page, as on the firm's website. Wide screens only: on
 * small ones the menu holds the same list. */
export async function ServiceTree({ current }: { current: string }) {
  const { items } = await getGlobal<Nav>('header')
  const groups = items.find((i) => i.label === 'Servicii')!.children!
  return (
    <nav aria-label="Lista serviciilor" className="tree">
      {groups.map((g) =>
        'children' in g ? (
          <div key={g.label}>
            <p>{g.label}</p>
            <ul>
              {g.children.map((l) => (
                <li key={l.href}>
                  <Link aria-current={l.href === current ? 'page' : undefined} href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null,
      )}
    </nav>
  )
}
