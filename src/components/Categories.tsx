import Link from 'next/link'
import React from 'react'
import { getCatalog } from '@/data/site'
import { joined } from './Md'
import { Picture } from './Picture'

/** The eight product groups, in the order of the company's own list. */
export const Categories: React.FC<{ level?: 'h2' | 'h3' }> = async ({ level: H = 'h3' }) => (
  <ul className="categories">
    {(await getCatalog()).map((c) => (
      <li key={c.slug}>
        <Link href={`/produse/${c.slug}`}>
          <Picture media={c.photo} sizes="(min-width: 64rem) 18rem, (min-width: 40rem) 45vw, 8rem" />
          <div>
            <H>{joined(c.title)}</H>
            <p>{joined(c.lead)}</p>
          </div>
        </Link>
      </li>
    ))}
  </ul>
)
