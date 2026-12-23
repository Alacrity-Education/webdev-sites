import React from 'react'
import { joined } from '@/components/Md'

/** The services in the company's order, each with its size limit where one is published. */
export const Services: React.FC<{ items: { title: string; text: string; limit?: string }[] }> = ({ items }) => (
  <div className="wrap band services">
    {items.map((i) => (
      <section key={i.title}>
        <h2>{i.title}</h2>
        <p>{joined(i.text)}</p>
        {i.limit && <p className="limit">{joined(i.limit)}</p>}
      </section>
    ))}
  </div>
)
