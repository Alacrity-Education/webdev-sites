import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Captioned } from '@/components/Picture'
import type { Photo } from '@/types'

/** Heading and text, with a photo beside them if there is one. */
export const Prose: React.FC<{ id?: string; title: string; text: string[]; photo?: Photo }> = ({ id, title, text, photo }) => (
  <section className="band" id={id}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      {photo && <Captioned photo={photo} />}
    </div>
  </section>
)
