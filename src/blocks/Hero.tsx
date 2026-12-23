import React from 'react'
import { Picture } from '@/components/ui'
import type { Action, Lang, Media } from '@/types'

/** First screen of the home page: the signpost of the logo, with one board for each thing people come for. */
export const Hero: React.FC<{ title: string; lead: string; image: Media; boards: Action[]; label: string; lang: Lang }> = ({
  title,
  lead,
  image,
  boards,
  label,
  lang,
}) => (
  <section className="hero">
    <div className="hero-text">
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      <nav aria-label={label}>
        <ul className="signpost">
          {boards.map((b) => (
            <li key={b.href}>
              <a className="board" href={b.href}>
                <span>{b.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    <Picture className="hero-photo" eager lang={lang} media={image} sizes="(min-width: 60rem) 58vw, 100vw" />
  </section>
)
