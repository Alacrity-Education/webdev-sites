import React from 'react'
import { joined, Md } from '@/components/Md'

/** The motto behind the drawing, on a flat band of sunlight. */
export const Quote: React.FC<{ text: string; by: string }> = ({ text, by }) => (
  <section className="sun">
    <figure className="wrap">
      <blockquote>
        <p>{joined(text)}</p>
      </blockquote>
      <figcaption>
        <Md>{by}</Md>
      </figcaption>
    </figure>
  </section>
)
