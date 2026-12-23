import React from 'react'
import { joined } from '@/components/Md'

export const Bullets: React.FC<{ items?: string[] }> = ({ items }) =>
  items?.length ? (
    <ul className="bullets">
      {items.map((l) => (
        <li key={l}>{joined(l)}</li>
      ))}
    </ul>
  ) : null
