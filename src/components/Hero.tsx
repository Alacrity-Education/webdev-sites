import React from 'react'
import type { Hero as HeroData } from '@/types'
import { CopierTop } from './Copier'
import { Buttons, joined, Md } from './Md'

/** First screen. On the home page the text is a sheet coming out of a copier; the other pages have a flat blue bar. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
  const text = (
    <>
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </>
  )
  return home ? (
    <section className="hero hero-home">
      <div className="copier">
        <CopierTop />
        <div className="copier-body">
          <div className="slot">
            <div className="sheet">{text}</div>
          </div>
        </div>
      </div>
    </section>
  ) : (
    <section className="hero hero-bar">
      <div className="wrap">{text}</div>
    </section>
  )
}
