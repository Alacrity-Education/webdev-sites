import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

type Group = { title: string; lines: string[] }

/** How to ask for an offer: the company's contact lines, side by side on navy. */
export const Contact: React.FC<{ id?: string; title: string; text?: string[]; groups: Group[]; actions?: Action[] }> = ({ id, title, text, groups, actions }) => (
  <section className="band tone-navy" id={id}>
    <div className="wrap stack">
      <div className="section-head">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <div className="contact-groups">
        {groups.map((g) => (
          <div key={g.title}>
            <h3>{joined(g.title)}</h3>
            <Paragraphs text={g.lines} />
          </div>
        ))}
      </div>
      <Buttons actions={actions} />
    </div>
  </section>
)
