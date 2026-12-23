import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from './Blocks'
import { Header } from './Header'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Header, first screen, blocks. A page with a photo opens on it, with the text on a navy field beside it. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, key, lang, layout } }) => {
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
  return (
    <>
      <Header lang={lang} page={key} />
      <main id="content">
        {hero.image ? (
          <section className="opening">
            <Picture media={hero.image} priority />
            <div className="opening-text">{text}</div>
          </section>
        ) : (
          <section className="head">
            <div className="wrap">{text}</div>
          </section>
        )}
        <RenderBlocks blocks={layout} lang={lang} />
      </main>
    </>
  )
}
