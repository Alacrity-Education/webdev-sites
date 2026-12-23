import React from 'react'
import { Md } from '@/components/Md'

export type Missing = { title: string; text: string }

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const PlaceholderBox: React.FC<Missing> = ({ title, text }) => (
  <aside className="placeholder">
    <strong>De completat: {title}</strong>
    <p>
      <Md>{text}</Md>
    </p>
  </aside>
)

export const Placeholder: React.FC<Missing> = (props) => (
  <div className="wrap placeholder-wrap">
    <PlaceholderBox {...props} />
  </div>
)
