import React from 'react'
import { Md } from '@/components/Md'

/** What the firm still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ items: string[] }> = ({ items }) => (
  <div className="wrap placeholder-wrap">
    <aside className="placeholder">
      <strong>De completat de firmă</strong>
      <ul>
        {items.map((i) => (
          <li key={i}>
            <Md>{i}</Md>
          </li>
        ))}
      </ul>
    </aside>
  </div>
)
