import React from 'react'
import { Md } from '@/components/Md'

/** How old the information is, with the phone number to check it. */
export const Note: React.FC<{ text: string }> = ({ text }) => (
  <div className="wrap note-wrap">
    <p className="note">
      <Md>{text}</Md>
    </p>
  </div>
)

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <div className="wrap note-wrap">
    <aside className="placeholder">
      <strong>{title}</strong>
      <ul className="bullets">
        {items.map((i) => (
          <li key={i}>
            <Md>{i}</Md>
          </li>
        ))}
      </ul>
    </aside>
  </div>
)
