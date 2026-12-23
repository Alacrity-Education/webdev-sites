import Link from 'next/link'
import React from 'react'
import { getProducts, pathOf } from '@/data/site'
import type { Product } from '@/types'

/** The columns of the sheet: ages 4 to 18 one by one, then adults and the elderly. */
const YEARS = Array.from({ length: 15 }, (_, i) => i + 4)
const marked = ({ ages: a }: Product, col: number | 'adults' | 'elderly') =>
  typeof col === 'number' ? col >= a!.from && col <= a!.to : a!.older === 'all' || a!.older === col

/** Which instrument suits which age, drawn as a filled-in answer sheet. Each row leads to the instrument. */
export const Sheet: React.FC = async () => {
  const rows = (await getProducts()).filter((p) => p.ages)
  const cols = [...YEARS, 'adults', 'elderly'] as const
  return (
    <div className="sheet">
      <div aria-hidden="true" className="sheet-head">
        <span>Vârsta</span>
        <span className="marks">
          {YEARS.map((y) => (
            <span key={y}>{y}</span>
          ))}
          <span>adulți</span>
          <span>vârstnici</span>
        </span>
      </div>
      <ul>
        {rows.map((p, r) => (
          <li key={p.id}>
            <Link href={`/${pathOf(p)}`}>
              <span className="sheet-name">
                <strong>{p.ages!.name}</strong> <span>{p.ages!.label}</span>
              </span>
              <span aria-hidden="true" className="marks">
                {cols.map((c, i) => (
                  <i data-on={marked(p, c) || undefined} key={c} style={{ '--i': i + r * 2 } as React.CSSProperties} />
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
