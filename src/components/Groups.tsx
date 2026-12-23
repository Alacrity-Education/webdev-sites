import Link from 'next/link'
import React from 'react'
import { getCatalog, products } from '@/data/site'
import { joined } from './Md'

/** The eight groups in the order of the company's own catalogue, each with its subgroups. */
export const Groups: React.FC<{ level?: 'h2' | 'h3' }> = async ({ level: H = 'h3' }) => (
  <ul className="groups">
    {(await getCatalog()).map((g) => (
      <li key={g.slug}>
        <div>
          <H>
            <Link href={`/catalog/${g.slug}`}>{g.title}</Link>
          </H>
          <p className="muted">{products(g.count)}</p>
        </div>
        <div>
          <p className="groups-kind">{g.kind}</p>
          <ul>
            {g.subs.map((s) => (
              <li key={s.slug}>
                <Link href={`/catalog/${g.slug}#${s.slug}`}>{joined(s.title)}</Link>
              </li>
            ))}
          </ul>
        </div>
      </li>
    ))}
  </ul>
)
