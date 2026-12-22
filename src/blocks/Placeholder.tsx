import React from 'react'
import { Md } from '@/components/Md'

/** Facts the centre still has to supply. Marked so nobody takes them for content. */
export const Placeholder: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <div className="wrap placeholder-wrap">
    <aside className="placeholder">
      <strong>De completat de centru: {title}</strong>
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
