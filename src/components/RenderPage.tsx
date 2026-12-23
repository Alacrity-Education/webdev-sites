import React from 'react'
import { ContactBand } from '@/blocks/ContactBand'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { PageHead } from './PageHead'

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <>
    {/* The home page has its own first screen, the "opening" block. */}
    {page.slug !== 'home' && (
      <PageHead
        image={page.hero.image}
        lead={page.hero.lead}
        parents={page.parents}
        title={page.hero.title}
      />
    )}
    <RenderBlocks blocks={page.layout} />
    {page.slug !== 'contact' && <ContactBand />}
  </>
)
