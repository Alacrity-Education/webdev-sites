import React from 'react'
import { addressOf } from '@/site/strings'
import type { Page } from '@/types'
import { RenderBlocks } from './Blocks'
import { Header } from './Header'
import { Buttons, joined } from './Md'
import { Picture } from './Picture'

/** Header, first screen, blocks. With a photo the first screen is a flat colour beside it. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, lang, layout, other } }) => (
  <>
    <Header lang={lang} other={addressOf(other)} />
    <main id="content">
      <section className={hero.image ? 'hero' : 'page-head'}>
        <div className="wrap">
          <div className="hero-text">
            <h1>{joined(hero.title)}</h1>
            {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
            <Buttons actions={hero.actions} lang={lang} />
          </div>
        </div>
        {hero.image && <Picture className="hero-image" lang={lang} media={hero.image} priority />}
      </section>
      <RenderBlocks blocks={layout} lang={lang} />
    </main>
  </>
)
