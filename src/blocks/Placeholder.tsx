import React from 'react'

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ items: { title: string; text: string }[] }> = ({ items }) => (
  <div className="wrap placeholders">
    {items.map((i) => (
      <aside className="placeholder" key={i.title}>
        <strong>De completat: {i.title}</strong>
        <p>{i.text}</p>
      </aside>
    ))}
  </div>
)
