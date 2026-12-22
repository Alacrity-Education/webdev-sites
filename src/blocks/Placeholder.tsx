import React from 'react'
import { Md } from '@/components/Md'

/** Facts the practice still has to supply. Marked so nobody takes them for content. */
export const Placeholder: React.FC<{ title: string; items: string[]; bare?: boolean }> = ({ title, items, bare }) => {
  const box = (
    <aside className="placeholder">
      <strong>{title}</strong>
      <ul>
        {items.map((i) => (
          <li key={i}>
            <Md>{i}</Md>
          </li>
        ))}
      </ul>
    </aside>
  )
  return bare ? box : <div className="wrap placeholder-wrap">{box}</div>
}
