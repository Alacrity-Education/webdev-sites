import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Lang, Media } from '@/types'

/** The wide photo of the yard, beside a short text. */
export const Yard: React.FC<{ lang: Lang; title: string; text: string[]; image: Media; actions?: Action[] }> = ({ lang, title, text, image, actions }) => (
  <section className="yard">
    <div className="wrap">
      <Picture lang={lang} media={image} whole />
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs lang={lang} text={text} />
        <Buttons actions={actions} lang={lang} />
      </div>
    </div>
  </section>
)
