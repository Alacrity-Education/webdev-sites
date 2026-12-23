import React from 'react'
import { Md } from '@/components/Md'

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Missing: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div className="wrap missing-wrap">
    <aside className="missing">
      <strong>De completat: {title}</strong>
      <p>
        <Md>{text}</Md>
      </p>
    </aside>
  </div>
)
