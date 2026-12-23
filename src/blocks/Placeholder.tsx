import React from 'react'
import { Md } from '@/components/Md'

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ id?: string; heading?: string; title: string; text: string }> = ({ id, heading, title, text }) => (
  <section className="wrap band" id={id}>
    {heading && <h2>{heading}</h2>}
    <div className="placeholder">
      <strong>Kiegészítendő: {title}</strong>
      <p>
        <Md>{text}</Md>
      </p>
    </div>
  </section>
)
