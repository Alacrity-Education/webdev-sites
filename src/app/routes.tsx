import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Hero } from '@/components/Hero'
import { getPage } from '@/data/site'
import { type Key, type Lang, SLUGS } from '@/i18n'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug?: string[] }> }
const keys = Object.keys(SLUGS) as Key[]

/** Page, metadata and addresses of one language, for the route files of that language. */
export const routes = (lang: Lang) => {
  const find = async ({ params }: Args) => {
    const slug = (await params).slug?.join('/') ?? ''
    return keys.find((k) => SLUGS[k][lang] === slug)
  }
  return {
    generateStaticParams: async () =>
      keys.filter((k) => lang !== 'ro' || k !== 'home').map((k) => ({ slug: SLUGS[k][lang] ? [SLUGS[k][lang]] : [] })),
    generateMetadata: async (args: Args): Promise<Metadata> => {
      const key = await find(args)
      return key ? pageMetadata(await getPage(lang, key)) : {}
    },
    Page: async (args: Args) => {
      const key = await find(args)
      if (!key) notFound()
      const page = await getPage(lang, key)
      return (
        <>
          <Hero hero={page.hero} home={key === 'home'} lang={lang} />
          <RenderBlocks blocks={page.layout} lang={lang} />
        </>
      )
    },
  }
}
