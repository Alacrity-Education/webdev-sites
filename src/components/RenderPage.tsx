import Link from 'next/link'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Flange } from '@/components/Logo'
import { RoundPhoto } from '@/components/RoundPhoto'
import { getSite } from '@/data/site'
import type { Page } from '@/types'

export const RenderPage: React.FC<{ page: Page }> = async ({ page }) => {
  const { hero } = page
  const site = await getSite(page.lang)
  return (
    <>
      {hero.shot ? (
        <div className="wrap hero">
          <div className="hero-text">
            <h1>{hero.title}</h1>
            <p className="lead">{hero.lead}</p>
            <p className="actions">
              {hero.actions?.map((a, i) => (
                <Link className={i ? 'btn btn-line' : 'btn'} href={a.href} key={a.href}>
                  {a.label}
                </Link>
              ))}
            </p>
          </div>
          <div className="hero-flange">
            <Flange />
            <RoundPhoto eager shot={hero.shot} />
          </div>
        </div>
      ) : (
        <div className="page-head">
          <div className="wrap">
            <h1>{hero.title}</h1>
            {hero.lead && <p className="lead">{hero.lead}</p>}
          </div>
        </div>
      )}
      <RenderBlocks blocks={page.layout} todo={site.todo} />
    </>
  )
}
