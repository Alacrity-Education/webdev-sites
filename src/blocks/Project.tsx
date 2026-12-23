import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Photo } from '@/types'

/** The notice of the EU-funded project, with the logos and the wording published by the company. */
export const Project: React.FC<{ logos: Photo[]; heads: string[]; text?: string[]; actions?: Action[] }> = ({ logos, heads, text, actions }) => (
  <section className="band">
    <div className="wrap">
      <div className="project">
        <ul className="project-logos">
          {logos.map((l) => (
            <li key={l.image.id}>
              <Picture media={l.image} />
              <span>{l.caption && joined(l.caption)}</span>
            </li>
          ))}
        </ul>
        <div className="project-text">
          {heads.map((h) => (
            <p key={h}>
              <strong>{joined(h)}</strong>
            </p>
          ))}
          {text?.map((p) => (
            <p key={p}>
              <Md>{p}</Md>
            </p>
          ))}
          <Buttons actions={actions} />
        </div>
      </div>
    </div>
  </section>
)
