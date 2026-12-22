import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getNav, getPages } from '@/data/site'
import { type Lang, type PageKey, pathOf } from '@/i18n'
import type { Page } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'
import { GroupNav } from './GroupNav'
import { Hero } from './Hero'

type Args = { params: Promise<{ slug: string }> }

const last = (key: PageKey, lang: Lang) => pathOf(key, lang).split('/').at(-1)!

const Render: React.FC<{ page: Page; lang: Lang }> = async ({ page, lang }) => (
  <>
    <Hero hero={page.hero} lang={lang} nav={<GroupNav href={pathOf(page.key, lang)} items={(await getNav(lang)).items} />} />
    <RenderBlocks blocks={page.layout} lang={lang} />
  </>
)

/** The front page of one language. */
export const homeRoute = (lang: Lang) => {
  const page = async () => (await getPages(lang)).find((p) => p.key === 'home')!
  return {
    Home: async () => <Render lang={lang} page={await page()} />,
    generateMetadata: async (): Promise<Metadata> => pageMetadata(await page(), lang),
  }
}

/** Every other page of one language. */
export const pageRoute = (lang: Lang) => {
  const find = async (slug: string) => (await getPages(lang)).find((p) => p.key !== 'home' && last(p.key, lang) === slug)
  return {
    generateStaticParams: async () => (await getPages(lang)).filter((p) => p.key !== 'home').map((p) => ({ slug: last(p.key, lang) })),
    Page: async ({ params }: Args) => {
      const page = await find((await params).slug)
      if (!page) notFound()
      return <Render lang={lang} page={page} />
    },
    generateMetadata: async ({ params }: Args): Promise<Metadata> => {
      const page = await find((await params).slug)
      return page ? pageMetadata(page, lang) : {}
    },
  }
}
