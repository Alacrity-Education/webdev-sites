import Link from 'next/link'
import React from 'react'
import type { StockItem } from '@/types'
import { joined } from './Md'
import { Picture } from './Picture'

export const StockCard: React.FC<{ item: StockItem; level: 'h2' | 'h3' }> = ({ item, level: H }) => (
  <li className="stock-card">
    <Picture alt="" media={item.photos[0]!} />
    <H>
      <Link href={`/utilaje-pe-stoc/${item.slug}`}>{item.name}</Link>
    </H>
    <p>{joined(item.fact)}</p>
  </li>
)
