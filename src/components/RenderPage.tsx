import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Picture } from './Picture'
import { Buttons, joined, T } from './Text'

/** First screen of every page. The home page has a photograph that runs to the left edge of the screen. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, lang, layout } }) => (
  <>
    <section className={hero.media ? 'hero hero-home' : 'hero wrap'}>
      {hero.media && (
        <div className="hero-photo">
          <Picture eager lang={lang} media={hero.media} />
        </div>
      )}
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <T lang={lang}>{hero.lead}</T>
          </p>
        )}
        <Buttons actions={hero.actions} lang={lang} />
      </div>
    </section>
    <RenderBlocks blocks={layout} lang={lang} />
  </>
)
