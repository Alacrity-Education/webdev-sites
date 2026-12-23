import React from 'react'
import { A, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** The way to reach the company: two telephone numbers in large type and the e-mail address. */
export const Call: React.FC<{ title: string; text?: string[]; ways: (Action & { name: string })[] }> = ({ title, text, ways }) => (
  <section className="band call-band">
    <div className="wrap">
      <div className="section-head">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <ul className="ways">
        {ways.map((w) => (
          <li key={w.href}>
            <span>{w.name}</span>
            <A href={w.href}>{w.label}</A>
          </li>
        ))}
      </ul>
    </div>
  </section>
)
