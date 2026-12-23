import React from 'react'
import { joined, Md } from '@/components/Md'

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ title: string; text: string; id?: string }> = ({ title, text, id }) => (
  <div className="wrap placeholder-wrap" id={id}>
    <aside className="placeholder">
      <strong>{joined(title)}</strong>
      <p>
        <Md>{text}</Md>
      </p>
    </aside>
  </div>
)
