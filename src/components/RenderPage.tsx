import Link from 'next/link'
import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Hero, Page } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** The title of an inner page. */
export const PageHead: React.FC<{ hero: Hero; up?: { label: string; href: string } }> = ({ hero, up }) => (
  <div className="page-head wrap">
    {up && (
      <p className="up">
        <Link href={up.href}>{up.label}</Link>
      </p>
    )}
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
    {hero.image && <Picture className="page-photo" media={hero.image} priority sizes="(min-width: 80rem) 76rem, 100vw" />}
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    {home ? (
      <div className="hero">
        <div className="wrap">
          <h1>{joined(page.hero.title)}</h1>
          <div>
            <p className="lead">{page.hero.lead}</p>
            <Buttons actions={page.hero.actions} />
          </div>
          {page.hero.image && <Picture media={page.hero.image} priority sizes="100vw" />}
        </div>
      </div>
    ) : (
      <PageHead hero={page.hero} />
    )}
    <RenderBlocks blocks={page.layout} />
  </>
)
