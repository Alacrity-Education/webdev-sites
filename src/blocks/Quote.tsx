import React from 'react'

/** The owner's words, as the company publishes them. */
export const Quote: React.FC<{ text: string; by: string }> = ({ text, by }) => (
  <section className="band tone-pale">
    <figure className="wrap quote">
      <blockquote>
        <p>„{text}”</p>
      </blockquote>
      <figcaption>{by}</figcaption>
    </figure>
  </section>
)
