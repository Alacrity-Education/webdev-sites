import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

/** What the company does, beside the kinds of events it organises. */
export const Intro: React.FC<{ title: string; text: string[]; listTitle: string; list: string[] }> = ({ title, text, listTitle, list }) => (
  <section className="band">
    <div className="wrap intro">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <div>
        <h2 className="sr">{listTitle}</h2>
        <ul className="events">
          {list.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>
    </div>
  </section>
)
