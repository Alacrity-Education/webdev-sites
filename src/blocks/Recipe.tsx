import React from 'react'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Part = { title: string; list: string[] }

/** Dish and ingredients on the left, method on the right. */
export const Recipe: React.FC<{ image: Media; parts: Part[]; steps: Part[]; source: string; next: Action }> = ({ image, parts, steps, source, next }) => (
  <section className="band">
    <div className="wrap recipe">
      <div className="ingredients">
        <Picture media={image} />
        {parts.map((p) => (
          <React.Fragment key={p.title}>
            <h2>{joined(p.title)}</h2>
            <ul>
              {p.list.map((l) => (
                <li key={l}>{joined(l)}</li>
              ))}
            </ul>
          </React.Fragment>
        ))}
      </div>
      <div className="prose">
        {steps.map((s) => (
          <React.Fragment key={s.title}>
            <h2>{s.title}</h2>
            <Paragraphs text={s.list} />
          </React.Fragment>
        ))}
        <p className="recipe-source">
          <Md>{source}</Md>
          <br />
          Siguiente receta: <A href={next.href}>{next.label}</A>
        </p>
      </div>
    </div>
  </section>
)
