import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { PageHead } from '@/components/PageHead'
import { getPages, pathOf } from '@/data/site'
import type { Lang } from '@/types'
import { SITE_NAME } from '@/utilities/site'

const find = async (lang: Lang, slug: string) => (await getPages()).find((p) => p.slug[lang] === slug)

export async function SitePage({ lang, slug }: { lang: Lang; slug: string }) {
  const page = await find(lang, slug)
  if (!page) notFound()
  return (
    <>
      {slug && <PageHead page={page} lang={lang} />}
      <RenderBlocks blocks={page.layout} lang={lang} />
    </>
  )
}

export const pageMetadata = async (lang: Lang, slug: string): Promise<Metadata> => {
  const page = await find(lang, slug)
  if (!page) return {}
  const title = slug ? `${page.title[lang]} | ${SITE_NAME}` : page.title[lang]
  const description = page.description[lang]
  return {
    title,
    description,
    alternates: {
      canonical: pathOf(page, lang),
      languages: { ro: pathOf(page, 'ro'), en: pathOf(page, 'en') },
    },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: lang === 'ro' ? 'ro_RO' : 'en_GB',
      title,
      description,
      url: pathOf(page, lang),
      images: ['/og.png'],
    },
  }
}
