import React from 'react'
import { Md } from './Md'

export const Bullets: React.FC<{ items: string[]; columns?: boolean }> = ({ items, columns }) => (
  <ul className={columns ? 'bullets bullets-columns' : 'bullets'}>
    {items.map((l) => (
      <li key={l}>
        <Md>{l}</Md>
      </li>
    ))}
  </ul>
)
