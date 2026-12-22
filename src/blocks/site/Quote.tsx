import React from 'react'

import { nb } from '@/components/site/ui'

/** A quotation from the kindergarten's own pages, beside the paper sun. */
export const Quote: React.FC<{ text: string; author: string }> = ({ text, author }) => (
  <section className="quote">
    <div className="wrap">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/soare.svg" alt="" width={572} height={533} loading="lazy" />
      <figure>
        <blockquote>
          <p>{nb(text)}</p>
        </blockquote>
        <figcaption>{nb(author)}</figcaption>
      </figure>
    </div>
  </section>
)
