import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Hero, Page } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** The title of an inner page. */
export const PageHead: React.FC<{ hero: Hero; children?: React.ReactNode }> = ({ hero, children }) => (
  <div className="page-head wrap">
    {children}
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    {home ? (
      <div className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>{joined(page.hero.title)}</h1>
            <p className="lead">{page.hero.lead}</p>
            <Buttons actions={page.hero.actions} />
          </div>
        </div>
        {page.hero.photo && (
          <div className="hero-photo">
            <Picture media={page.hero.photo} priority />
            {page.hero.caption && (
              <p>
                <A href={page.hero.caption.href}>{page.hero.caption.label}</A>
              </p>
            )}
          </div>
        )}
      </div>
    ) : (
      <PageHead hero={page.hero} />
    )}
    <RenderBlocks blocks={page.layout} />
  </>
)
