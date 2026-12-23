import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** A numbered list, such as the stages of a turnkey job, beside a photograph where one is given. */
export const Steps: React.FC<{ title: string; id?: string; tone?: 'pale'; intro?: string[]; steps: string[]; note?: string; media?: Media; caption?: string; actions?: Action[] }> = ({ title, id, tone, intro, steps, note, media, caption, actions }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap${media ? ' steps-photo' : ''}`}>
      <div className="steps-body">
        <h2>{joined(title)}</h2>
        <Paragraphs text={intro} />
        <ol className="steps">
          {steps.map((s) => (
            <li key={s}>{joined(s)}</li>
          ))}
        </ol>
        {note && (
          <p>
            <Md>{note}</Md>
          </p>
        )}
        <Buttons actions={actions} />
      </div>
      {media && (
        <figure>
          <Picture media={media} />
          {caption && <figcaption>{joined(caption)}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)
