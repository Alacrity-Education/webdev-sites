import { notFound } from 'next/navigation'
import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getPage } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'
import { Hero } from './Hero'

export const RenderPage = async ({ slug }: { slug: string }) => {
  const page = await getPage(slug)
  if (!page) notFound()
  return (
    <>
      <Hero hero={page.hero} lang={page.lang} />
      <RenderBlocks blocks={page.layout} lang={page.lang} />
    </>
  )
}

export const metadataFor = async (slug: string) => {
  const page = await getPage(slug)
  return page ? pageMetadata(page) : {}
}
