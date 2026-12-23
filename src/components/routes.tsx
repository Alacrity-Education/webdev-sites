import { notFound } from 'next/navigation'
import React from 'react'

import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages, pathOf } from '@/data/site'
import type { Lang } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

const load = async (path: string) => (await getPage(path)) ?? notFound()

/** The front page of one language. */
export const homePage = (path: string) => ({
  Page: async () => <RenderPage page={await load(path)} />,
  generateMetadata: async () => pageMetadata(await load(path)),
})

type Args = { params: Promise<{ slug: string[] }> }

/** The other pages of one language. English and Italian live under /en and /it. */
export const innerPages = (lang: Lang) => {
  const root = lang === 'ro' ? '/' : `/${lang}/`
  const page = async ({ params }: Args) => load(root + (await params).slug.join('/'))
  return {
    generateStaticParams: async () =>
      (await getPages())
        .filter((p) => p.lang === lang && p.key !== 'home')
        .map((p) => ({ slug: pathOf(p).slice(root.length).split('/') })),
    Page: async (args: Args) => <RenderPage page={await page(args)} />,
    generateMetadata: async (args: Args) => pageMetadata(await page(args)),
  }
}
