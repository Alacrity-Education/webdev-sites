import React from 'react'
import { ContactBand } from '@/blocks/ContactBand'
import { PageHead } from '@/blocks/Opening'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <>
    {/* The home page has its own first screen, the "opening" block. */}
    {page.slug && <PageHead page={page} />}
    <RenderBlocks page={page} />
    {page.slug !== 'contact' && <ContactBand lang={page.lang} />}
  </>
)
