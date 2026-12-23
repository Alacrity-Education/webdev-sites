import React from 'react'
import { Md } from '@/components/Md'

export const Bullets: React.FC<{ items: string[]; className?: string }> = ({ items, className = '' }) => (
  <ul className={`bullets ${className}`}>
    {items.map((l) => (
      <li key={l}>
        <Md>{l}</Md>
      </li>
    ))}
  </ul>
)
