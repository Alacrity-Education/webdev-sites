import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Hero, Page } from '@/types'
import { Buttons, joined, Md } from './Md'

/** The title of a page. On the home page it stands on the yellow of the logo, beside a gear from the offers. */
export const PageHead: React.FC<{ hero: Hero; home?: boolean }> = ({ hero, home }) => (
  <div className={home ? 'page-head home-head' : 'page-head'}>
    <div className="wrap">
      <div className="head-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {home && (
        <figure className="gear">
          <img
            alt="Pinion de cutie de viteze cu dinți înclinați"
            fetchPriority="high"
            height={1068}
            sizes="(min-width: 1024px) 700px, 92vw"
            src="/images/pinion-1400.webp"
            srcSet="/images/pinion-700.webp 700w, /images/pinion-1400.webp 1400w"
            width={1400}
          />
          <figcaption>
            În ofertă: pinion viteza a{'\u00a0'}4-a, original ZF <span className="nowrap">1316.304.103</span>
          </figcaption>
        </figure>
      )}
    </div>
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    <PageHead hero={page.hero} home={home} />
    <RenderBlocks blocks={page.layout} />
  </>
)
