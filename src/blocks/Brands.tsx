import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** The boiler brands the company names, as large type on the blue band. */
export const Brands: React.FC<{ title: string; names: string[]; text: string[]; actions?: Action[] }> = ({ title, names, text, actions }) => (
  <section className="band brands">
    <div className="wrap stack">
      <h2>{joined(title)}</h2>
      <ul className="brand-names">
        {names.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
      <div className="section-head">
        <Paragraphs text={text} />
      </div>
      <Buttons actions={actions} />
    </div>
  </section>
)
