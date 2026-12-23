import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** The European project, with the logos its publicity rules ask for. */
export const Project: React.FC<{ title: string; text: string[]; list?: string[]; logos: Media; actions?: Action[] }> = ({ title, text, list, logos, actions }) => (
  <section className="band">
    <div className="wrap">
      <div className="project">
        <Picture media={logos} />
        <div className="prose">
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
          {list && (
            <ul className="bullets">
              {list.map((l) => (
                <li key={l}>{joined(l)}</li>
              ))}
            </ul>
          )}
          <Buttons actions={actions} />
        </div>
      </div>
    </div>
  </section>
)
