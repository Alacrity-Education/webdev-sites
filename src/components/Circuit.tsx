import Link from 'next/link'
import React from 'react'
import { getGlobal } from '@/data/site'
import type { Service } from '@/types'
import { Device } from './Device'
import { joined } from './Md'

/** First screen: one cable feeds a device for each service. It is the drawing and the list of services at once. */
export async function Circuit() {
  const { items } = await getGlobal<{ items: Service[] }>('services')
  return (
    <nav aria-label="Servicii" className="circuit">
      <ul>
        {items.map((s) => (
          <li key={s.id}>
            <Link href={s.page ?? `/servicii#${s.id}`}>
              <Device name={s.device} />
              <span>{joined(s.name)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
