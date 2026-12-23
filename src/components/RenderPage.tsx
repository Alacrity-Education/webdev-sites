import React from 'react'
import { ContactBand } from '@/blocks/ContactBand'
import { Opening, PageHead } from '@/blocks/Opening'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'

export const RenderPage: React.FC<{ page: Page }> = ({ page }) => (
  <>
    {page.slug === '' ? <Opening page={page} /> : <PageHead page={page} />}
    <RenderBlocks page={page} />
    {page.slug !== 'contact' && <ContactBand lang={page.lang} />}
  </>
)
