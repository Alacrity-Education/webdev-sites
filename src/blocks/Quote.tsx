import React from 'react'
import { A, joined } from '@/components/Md'

/** A promise in the company's own words, with the page it comes from. */
export const Quote: React.FC<{ text: string; href: string }> = ({ text, href }) => (
  <figure className="wrap quote">
    <blockquote cite={href}>„{joined(text)}”</blockquote>
    <figcaption>
      Eco Fresh, <A href={href}>serviciul pe site-ul oficial</A>
    </figcaption>
  </figure>
)
