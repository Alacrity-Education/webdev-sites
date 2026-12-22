import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getPage } from '@/data/site'
import type { Page } from '@/types'
import { Hero } from './Hero'

export const RenderPage = async ({ page, home }: { page: Page; home?: boolean }) => {
  const parts = page.slug.split('/')
  const trail = await Promise.all(
    parts.slice(0, -1).map(async (_, i) => {
      const slug = parts.slice(0, i + 1).join('/')
      return { label: (await getPage(slug))!.title, href: `/${slug}` }
    }),
  )
  return (
    <>
      <Hero hero={page.hero} home={home} trail={trail} />
      <RenderBlocks blocks={page.layout} />
    </>
  )
}
