import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getNav } from '@/data/site'
import { GroupNav } from './GroupNav'
import { Hero } from './Hero'

export const RenderPage: React.FC<{ page: Page }> = async ({ page }) => (
  <>
    <Hero hero={page.hero} nav={<GroupNav items={(await getNav()).items} slug={page.slug} />} />
    <RenderBlocks blocks={page.layout} />
  </>
)
