/* eslint-disable @next/next/no-img-element */
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** First screen of every page. On the home page the pallets stand under the title and the stack rises beside it. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero: { title, lead, actions, drawing, scene } }) => (
  <section className={scene ? 'hero hero-home' : 'hero'}>
    <div className={drawing ? 'wrap hero-side' : 'wrap'}>
      <div className="hero-text">
        <h1>{joined(title)}</h1>
        {lead && (
          <p className="lead">
            <Md>{lead}</Md>
          </p>
        )}
        <Buttons actions={actions} />
      </div>
      {drawing && <img alt={drawing.alt} src={drawing.src} />}
      {scene && (
        <figure className="scene">
          <picture>
            <source media="(min-width: 44rem)" srcSet={scene.wide} />
            <img alt={scene.alt} src={scene.small} />
          </picture>
          <figcaption>{joined(scene.caption)}</figcaption>
        </figure>
      )}
    </div>
  </section>
)
