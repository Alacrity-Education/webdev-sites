import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { SampleDrawing } from './drawings'

type Props = { title: string; text: string[]; note?: string; actions?: Action[]; media?: Media; drawing?: 'sample'; flip?: boolean; first?: boolean }

/** Text beside one picture: a photo, or the drawing of a sample and its copy. */
export const Split: React.FC<Props> = ({ title, text, note, actions, media, drawing, flip, first }) => (
  <section className={`band${first ? ' band-first' : ''}`}>
    <div className={`wrap split${flip ? ' split-flip' : ''}`}>
      <div>
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {note && (
          <p className="note">
            <Md>{note}</Md>
          </p>
        )}
        <Buttons actions={actions} quiet />
      </div>
      {media ? <Picture media={media} /> : drawing && <SampleDrawing />}
    </div>
  </section>
)
