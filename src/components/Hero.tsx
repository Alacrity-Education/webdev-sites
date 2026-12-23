import React from 'react'
import type { Hero as HeroData, Lang } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. The title stands on red blocks, stacked like the two steps under the letters of the company's logo. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang }> = ({ hero, lang }) => {
  const lines = [hero.title].flat()
  return (
    <section className={hero.photo ? 'hero hero-photo' : 'hero'}>
      <div className="wrap">
        {hero.photo && (
          <div className="hero-picture">
            <Picture eager lang={lang} media={hero.photo} />
          </div>
        )}
        <h1 className="steps">
          {lines.map((l, i) => (
            <React.Fragment key={l}>
              <span>{joined(l)}</span>
              {i < lines.length - 1 && ' '}
            </React.Fragment>
          ))}
        </h1>
        <div className="hero-text">
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} />
        </div>
      </div>
    </section>
  )
}
