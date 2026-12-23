import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Hero, Page } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** The title of an inner page, with a photo cut along the slant of the logo's letters. */
export const PageHead: React.FC<{ hero: Hero; children?: React.ReactNode }> = ({ hero, children }) => (
  <div className="page-head" data-photo={hero.photo ? '' : undefined}>
    <div className="wrap">
      <div>
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        {children}
        <Buttons actions={hero.actions} />
      </div>
      {hero.photo && <Picture className="slant" media={hero.photo} priority sizes="(min-width: 56rem) 30rem, 100vw" />}
    </div>
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    {home ? (
      <div className="hero">
        <div className="hero-text">
          <h1>{joined(page.hero.title)}</h1>
          <p className="lead">{page.hero.lead}</p>
          <Buttons actions={page.hero.actions} />
        </div>
        {page.hero.photo && <Picture className="slant" media={page.hero.photo} priority sizes="(min-width: 56rem) 55vw, 100vw" />}
      </div>
    ) : (
      <PageHead hero={page.hero} />
    )}
    <RenderBlocks blocks={page.layout} />
  </>
)
