import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Hero, Page } from '@/types'
import { Buttons, joined, Md } from './Md'

/** The company's own boxes, standing in a row. Name, width and height of the file, share of the row. */
const ROW: [string, number, number, number][] = [
  ['arhivare-dosare', 232, 452, 10.5],
  ['individuale', 421, 355, 20],
  ['transport', 558, 424, 27],
  ['biblioraft', 230, 427, 10],
  ['autoformare-maner', 565, 448, 24],
]

/** The title of a page. On the home page it stands on the blue of the logo, with the boxes under it. */
export const PageHead: React.FC<{ hero: Hero; home?: boolean }> = ({ hero, home }) => (
  <div className={home ? 'page-head home-head' : 'page-head'}>
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      <div className="intro">
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {home && (
      <div aria-label="Cutii confecționate de Smarbox Prod" className="wrap boxes" role="img">
        {ROW.map(([name, width, height, share]) => (
          <img alt="" height={height} key={name} src={`/images/cutii-${name}.webp`} style={{ width: `${share}%` }} width={width} />
        ))}
      </div>
    )}
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    <PageHead hero={page.hero} home={home} />
    <RenderBlocks blocks={page.layout} />
  </>
)
