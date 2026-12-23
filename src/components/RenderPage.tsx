import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getPage, getPages, getTwins, pagePath } from '@/data/site'
import type { Lang } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'
import { Hero } from './Hero'

export const RenderPage = async ({ lang, slug }: { lang: Lang; slug?: string[] }) => {
  const page = await getPage(lang, slug?.join('/'))
  if (!page) notFound()
  return (
    <>
      <Hero hero={page.hero} home={!page.slug} lang={lang} />
      <RenderBlocks blocks={page.layout} lang={lang} />
    </>
  )
}

export const metadataFor = async (lang: Lang, slug?: string[]): Promise<Metadata> => {
  const page = await getPage(lang, slug?.join('/'))
  if (!page) return {}
  const path = pagePath(page)
  return pageMetadata(page, path, (await getTwins())[path]!)
}

export const slugsOf = async (lang: Lang) => (await getPages(lang)).map((p) => p.slug)
