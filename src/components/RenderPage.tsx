import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Drawing } from './Drawing'
import { Buttons, joined, Md } from './Md'

/** First screen, then the blocks. The home page shows the whole house, the other pages one room of it. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, lang, layout } }) => (
  <>
    <section className={`hero ${hero.hello ? 'hero-home' : 'hero-room'}`}>
      <div className="wrap hero-grid">
        <div className="hero-text">
          {hero.hello && <p className="hello">{hero.hello}</p>}
          <h1>{joined(hero.title)}</h1>
          {hero.lead && (
            <p className="lead">
              <Md lang={lang}>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} lang={lang} />
        </div>
        <Drawing alt={hero.alt} first room={hero.room} />
      </div>
    </section>
    <RenderBlocks blocks={layout} lang={lang} />
  </>
)
