import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

/** The phone numbers, large, on a flat blue area; address and e-mail beside them. */
export const Call: React.FC<{ title: string; text: string[]; phones: { label: string; href: string }[]; details: string[] }> = ({ title, text, phones, details }) => (
  <section className="call-band">
    <div className="wrap call-grid">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <div className="call-details">
          <Paragraphs text={details} />
        </div>
      </div>
      <ul className="phones">
        {phones.map((p) => (
          <li key={p.href}>
            <a href={p.href}>{p.label}</a>
          </li>
        ))}
      </ul>
    </div>
  </section>
)
