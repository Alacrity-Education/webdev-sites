import React from 'react'
import { joined } from '@/components/Md'

export const Quote: React.FC<{ text: string; by: string }> = ({ text, by }) => (
  <section className="band quote">
    <figure className="wrap">
      <blockquote>
        <p>{joined(text)}</p>
      </blockquote>
      <figcaption>{by}</figcaption>
    </figure>
  </section>
)
