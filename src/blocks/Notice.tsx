import React from 'react'
import { joined, Md } from '@/components/Md'

/** Something the visitor must know before reading on. */
export const Notice: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div className="wrap notice-wrap">
    <section className="notice">
      <h2>{joined(title)}</h2>
      <p>
        <Md>{text}</Md>
      </p>
    </section>
  </div>
)
