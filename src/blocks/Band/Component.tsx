import React from 'react'
import type { Action } from '@/types'
import { A, Paragraphs } from '@/components/Md'

export const BandBlock: React.FC<{ title: string; text: string[]; actions: Action[] }> = ({ title, text, actions }) => (
  <section className="band tone-mint">
    <div className="wrap band-row">
      <h2>{title}</h2>
      <div>
        <Paragraphs text={text} />
        <p className="actions">
          {actions.map((a, i) => (
            <A key={a.href} href={a.href} className={`arrow ${i ? 'arrow-line' : ''}`}>
              {a.label}
            </A>
          ))}
        </p>
      </div>
    </div>
  </section>
)
