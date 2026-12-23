import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Lang, Media } from '@/types'
import { type Grade, GradeList } from './Grades'

type Part = { title: string; text: string[]; grades?: Grade[]; actions?: Action[] }

/** Home page: one photo with one or two short parts beside it. */
export const Feature: React.FC<{ image: Media; parts: Part[]; flip?: boolean; lang: Lang }> = ({ image, parts, flip, lang }) => (
  <section className="band">
    <div className={flip ? 'wrap feature flip' : 'wrap feature'}>
      <Picture lang={lang} media={image} />
      <div>
        {parts.map((p) => (
          <div className="part" key={p.title}>
            <h2>{joined(p.title)}</h2>
            <Paragraphs text={p.text} />
            {p.grades && <GradeList items={p.grades} />}
            <Buttons actions={p.actions} />
          </div>
        ))}
      </div>
    </div>
  </section>
)
