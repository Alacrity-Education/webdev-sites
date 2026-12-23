import React from 'react'
import { Md } from '@/components/Md'

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ title: string; text?: string }> = ({ title, text }) => (
  <div className="wrap placeholder-wrap">
    <aside className="placeholder">
      <strong>De completat: {title}{text ? '' : '.'}</strong>
      {text && (
        <p>
          <Md>{text}</Md>
        </p>
      )}
    </aside>
  </div>
)
