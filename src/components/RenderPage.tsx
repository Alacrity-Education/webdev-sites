import React from 'react'
import { ContactBand } from '@/blocks/ContactBand'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { ServiceTree } from '@/Header/ServiceTree'
import type { Page } from '@/types'
import { PageHead } from './PageHead'
import { Photo } from './Photo'

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => {
  const isService = page.parents?.[0]?.href === '/servicii'
  const body = (
    <>
      {/* The home page has its own first screen, the "opening" block. */}
      {page.slug !== 'home' && (
        <PageHead lead={page.hero.lead} parents={page.parents} title={page.hero.title} />
      )}
      {page.hero.image && (
        <div className="wrap head-photo">
          <Photo eager media={page.hero.image} />
        </div>
      )}
      <RenderBlocks blocks={page.layout} />
    </>
  )
  return (
    <>
      {isService ? (
        <div className="with-tree">
          <ServiceTree current={`/${page.slug}`} />
          <div className="with-tree-main">{body}</div>
        </div>
      ) : (
        body
      )}
      {page.slug !== 'contact' && <ContactBand />}
    </>
  )
}
