import Link from 'next/link'
import React from 'react'
import { getCatalog } from '@/data/site'
import { Picture } from './Picture'

/** The six groups of the TTS catalogue, with the company's own picture of each. */
export const Categories: React.FC<{ level?: 'h2' | 'h3' }> = async ({ level: H = 'h3' }) => (
  <ul className="tiles">
    {(await getCatalog()).map((c) => (
      <li key={c.slug}>
        <Link href={`/produse/${c.slug}`}>
          <Picture media={c.tile} />
          <H>{c.title}</H>
          <p>{c.lead}</p>
        </Link>
      </li>
    ))}
  </ul>
)
