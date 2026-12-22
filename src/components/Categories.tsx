import Link from 'next/link'
import React from 'react'
import { getCatalog } from '@/data/site'

/** The twelve categories in the order of the company's own list, each over its red rule. */
export const Categories: React.FC<{ level?: 'h2' | 'h3' }> = async ({ level: H = 'h3' }) => (
  <ul className="categories">
    {(await getCatalog()).map((c) => (
      <li key={c.slug}>
        <Link href={`/produse/${c.slug}`}>
          <H>{c.title}</H>
          <p>{c.lead}</p>
        </Link>
      </li>
    ))}
  </ul>
)
