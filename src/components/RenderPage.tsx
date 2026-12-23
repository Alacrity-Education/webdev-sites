import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getNav } from '@/data/site'
import { Hero } from './Hero'
import { GroupNav } from './GroupNav'

export const RenderPage: React.FC<{ page: Page }> = async ({ page }) => (
  <>
    <Hero hero={page.hero} home={page.slug === 'home'} nav={<GroupNav items={(await getNav()).items} slug={page.slug} />} />
    <RenderBlocks blocks={page.layout} />
  </>
)
