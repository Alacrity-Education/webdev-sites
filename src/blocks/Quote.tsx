import React from 'react'

export const Quote: React.FC<{ text: string; source: string }> = ({ text, source }) => (
  <section className="band">
    <figure className="wrap quote">
      <blockquote>„{text}”</blockquote>
      <figcaption>{source}</figcaption>
    </figure>
  </section>
)
