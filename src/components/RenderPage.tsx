import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Picture } from './Picture'
import { Buttons, joined, T } from './Text'
import { Wave } from './Wave'

/** First screen of every page. On the home page the logo's wave runs between the title and the water. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, lang, layout, slug } }) => {
  const home = slug === '/' || slug === '/en'
  return (
    <>
      <section className={`hero ${home ? 'hero-home' : hero.media ? 'hero-split wrap' : 'wrap'}`}>
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && (
            <p className="lead">
              <T lang={lang}>{hero.lead}</T>
            </p>
          )}
          <Buttons actions={hero.actions} lang={lang} />
        </div>
        {hero.media && (
          <div className="hero-photo">
            {home && <Wave />}
            <Picture eager lang={lang} media={hero.media} />
          </div>
        )}
      </section>
      <RenderBlocks blocks={layout} lang={lang} />
    </>
  )
}
