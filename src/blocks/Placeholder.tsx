import React from 'react'
import { Md } from '@/components/Md'

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ id?: string; title: string; text: string }> = ({ id, title, text }) => (
  <div className="wrap placeholder-wrap" id={id}>
    <aside className="placeholder">
      <h2>{title}</h2>
      <p>
        <strong>De completat:</strong> <Md>{text}</Md>
      </p>
    </aside>
  </div>
)
