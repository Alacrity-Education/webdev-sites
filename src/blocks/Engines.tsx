import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Lang, Media } from '@/types'

/** Engine makes with their series, beside the mark of the parts manufacturer. */
export const Engines: React.FC<{ lang: Lang; title: string; text: string[]; items: { name: string; series: string }[]; image: Media; actions?: Action[] }> = ({ lang, title, text, items, image, actions }) => (
  <section className="band">
    <div className="wrap two">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <div className="engines">
        <dl className="facts">
          {items.map((i) => (
            <div key={i.name}>
              <dt>{i.name}</dt>
              <dd>{i.series}</dd>
            </div>
          ))}
        </dl>
        <Picture className="mark" lang={lang} media={image} />
      </div>
    </div>
  </section>
)
