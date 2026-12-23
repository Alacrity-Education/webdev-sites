import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { Hero } from './Hero'
import { Photos } from './Picture'

/** The home page runs across the screen. The others are one column of text with the photos beside it;
 *  the last block, how to order, closes the page across the whole width. */
export const RenderPage: React.FC<{ page: Page }> = ({ page }) => {
  const { hero, lang, layout, photos } = page
  if (hero.scenes)
    return (
      <>
        <Hero hero={hero} />
        <RenderBlocks blocks={layout} lang={lang} />
      </>
    )
  // Pages that have only small photos show them in a row under the title.
  const beside = photos?.some((m) => m.width > 200)
  const order = layout.filter((b) => b.blockType === 'order')
  return (
    <>
      <div className={photos ? `wrap page ${beside ? 'page-photos' : 'page-row'}` : 'wrap page'}>
        <Hero hero={hero} />
        {photos && <Photos lang={lang} photos={photos} />}
        <div className="page-body">
          <RenderBlocks blocks={layout.filter((b) => b.blockType !== 'order')} lang={lang} />
        </div>
      </div>
      <RenderBlocks blocks={order} lang={lang} />
    </>
  )
}
