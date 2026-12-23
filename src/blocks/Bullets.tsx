import React from 'react'
import { Md } from '@/components/Md'

export const Bullets: React.FC<{ items?: string[] }> = ({ items }) =>
  items?.length ? (
    <ul className="bullets">
      {items.map((l) => (
        <li key={l}>
          <Md>{l}</Md>
        </li>
      ))}
    </ul>
  ) : null
