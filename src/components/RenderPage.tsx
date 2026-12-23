import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** The front page opens with a wide photo and its title in the photo's sky; inner pages with a plain title. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, lang, layout } }) => {
  const text = (
    <div>
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md lang={lang}>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} lang={lang} />
    </div>
  )
  return (
    <>
      {hero.image ? (
        <div className="hero">
          <Picture lang={lang} media={hero.image} priority />
          <div className="wrap">{text}</div>
        </div>
      ) : (
        <div className="page-head wrap">{text}</div>
      )}
      <RenderBlocks blocks={layout} lang={lang} />
    </>
  )
}
