import React from 'react'
import { Md } from '@/components/Md'

export type PlaceholderProps = { title: string; text: string }

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const PlaceholderBox: React.FC<PlaceholderProps> = ({ title, text }) => (
  <aside className="placeholder">
    <strong>To be completed: {title}</strong>
    <p>
      <Md>{text}</Md>
    </p>
  </aside>
)

export const Placeholder: React.FC<PlaceholderProps> = (props) => (
  <div className="wrap placeholder-wrap">
    <PlaceholderBox {...props} />
  </div>
)
