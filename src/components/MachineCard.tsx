import Link from 'next/link'
import React from 'react'
import { BRANDS, machineHref } from '@/data/catalog'
import type { Machine } from '@/types'
import { joined } from './Md'
import { Picture } from './Picture'

export type CardData = Pick<Machine, 'slug' | 'brand' | 'category' | 'name' | 'summary'> & { image: Machine['images'][number] }
export const cardOf = ({ slug, brand, category, name, summary, images }: Machine): CardData => ({ slug, brand, category, name, summary, image: images[0]! })

/** One machine in a list. The whole card is a link; its name is the link text. */
export const MachineCard: React.FC<{ machine: CardData; level?: 'h2' | 'h3' }> = ({ machine: m, level: H = 'h3' }) => (
  <li className="card">
    <Picture className={m.brand === 'maschio-gaspardo' && m.image.width < 500 ? 'packshot' : undefined} media={m.image} sizes="(min-width: 64rem) 22rem, (min-width: 40rem) 45vw, 92vw" />
    <div>
      <p className="kind">{BRANDS[m.brand]}</p>
      <H>
        <Link href={machineHref(m)}>{joined(m.name)}</Link>
      </H>
      <p>{joined(m.summary)}</p>
    </div>
  </li>
)
