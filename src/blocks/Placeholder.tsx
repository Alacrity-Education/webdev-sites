import React from 'react'

/** What the company still has to supply, clearly marked. */
export const Placeholder: React.FC<{ items: { title: string; text?: string }[] }> = ({ items }) => (
  <div className="wrap placeholders">
    {items.map((i) => (
      <aside className="placeholder" key={i.title}>
        <strong>De completat: {i.title}</strong>
        {i.text && <p>{i.text}</p>}
      </aside>
    ))}
  </div>
)
