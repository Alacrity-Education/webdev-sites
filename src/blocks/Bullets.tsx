import React from 'react'
import { Md } from '@/components/Md'

export const Bullets: React.FC<{ list: string[]; wide?: boolean }> = ({ list, wide }) => (
  <ul className={wide ? 'bullets bullets-wide' : 'bullets'}>
    {list.map((l) => (
      <li key={l}>
        <Md>{l}</Md>
      </li>
    ))}
  </ul>
)
