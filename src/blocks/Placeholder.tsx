import React from 'react'
import { Md } from '@/components/Md'

/** Something the bar still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ title: string; text: string; id?: string; tone?: 'pale' }> = ({ title, text, id, tone }) => (
  <div className={`placeholder-wrap${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap">
      <aside className="placeholder">
        <strong>De completat: {title}</strong>
        <p>
          <Md>{text}</Md>
        </p>
      </aside>
    </div>
  </div>
)
