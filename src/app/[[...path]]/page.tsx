import type { Metadata } from 'next'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Hero } from '@/components/Hero'
import { address, getPage, getPages, getStrings } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ path?: string[] }> }

export const dynamicParams = false

export const generateStaticParams = async () =>
  (await getPages()).map((p) => ({ path: address(p).split('/').filter(Boolean) }))

export default async function Page({ params }: Args) {
  const page = (await getPage((await params).path))!
  const t = await getStrings(page.lang)
  return (
    <>
      <Hero hero={page.hero} t={t} />
      <RenderBlocks blocks={page.layout} t={t} />
    </>
  )
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => pageMetadata((await getPage((await params).path))!)
