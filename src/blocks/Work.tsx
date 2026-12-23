import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Blank } from '@/drawings/Blank'

/** The flat box with numbered operations, and the text about the hall and its machines. */
export const Work: React.FC<{ title: string; id?: string; text: string[]; items: { title: string; text: string }[]; after?: string[] }> = ({ title, id, text, items, after }) => (
  <section className="band tone-pale" id={id}>
    <div className="wrap stack">
      <div className="section-head">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <div className="work">
        <Blank mode="work" />
        <ol>
          {items.map((i) => (
            <li key={i.title}>
              <strong>{i.title}</strong> <Md>{i.text}</Md>
            </li>
          ))}
        </ol>
      </div>
      {after && (
        <div className="prose">
          <Paragraphs text={after} />
        </div>
      )}
    </div>
  </section>
)
